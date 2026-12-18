import katex from 'katex';

// Support the research-note template, leaving the mathematics to KaTeX.
// TeX is read as text. No commands or external files are executed.
type Block =
  | { type: 'heading'; title: string }
  | { type: 'paragraph'; html: string }
  | { type: 'display'; rows: string[][]; number?: number; id?: string }
  | { type: 'figure'; key: string; number: number; caption: string }
  | { type: 'table'; headings: string[]; rows: string[][] };

const display = /\\begin\{(equation|align)\}([\s\S]*?)\\end\{\1\}|\\\[([\s\S]*?)\\\]/g;
const label = /\\label\{([\w:-]+)\}/;

function escapeText(text: string) {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

export function parseNote(source: string, firstSection: string) {
  const [preamble, document] = source.replaceAll('\r\n', '\n').split('\\begin{document}');
  // Title and introductory paragraph are already in the index metadata.
  const start = document?.indexOf('\\hs{');
  if (!(start >= 0) || !document.includes('\\end{document}')) {
    throw new Error('Expected a research note with a document body and a first subheading');
  }
  const body = document.slice(start, document.indexOf('\\end{document}')).trim();
  const macros: Record<string, string> = { '\\bm': '\\boldsymbol' };
  for (const [, name, value] of preamble.matchAll(
    /^\\newcommand\{(\\\w+)\}(?:\[\d+\])?\{(.+)\}$/gm,
  )) {
    if (!['\\hs', '\\sheet', '\\panel'].includes(name)) macros[name] = value;
  }
  const math = (tex: string, displayMode = false) =>
    katex.renderToString(tex.trim(), { displayMode, macros: { ...macros }, throwOnError: true });

  const pages = new Map<string, number>();
  const sections = body.split(/^\\sheet(?=\{)/m).map((part, index) => {
    const header = part.match(/^\{(\d+)\}\{([^{}]+)\}(?:\\label\{([\w:-]+)\})?/);
    const number = index + 1;
    if (index && Number(header?.[1]) !== number) throw new Error(`Invalid sheet ${number}`);
    if (header?.[3]) pages.set(header[3], number);
    return {
      number,
      title: header?.[2] ?? firstSection,
      text: part.slice(header?.[0].length ?? 0),
    };
  });

  // Resolve forward references before typesetting the inline text.
  const equations = new Map<string, number>();
  let count = 0;
  for (const [, environment, tex] of body.matchAll(display)) {
    if (!environment) continue;
    count++;
    const key = tex.match(label)?.[1];
    if (key) equations.set(key, count);
  }

  function prose(text: string) {
    const result = escapeText(text)
      .replaceAll('--', '–')
      .replaceAll('~', '&nbsp;')
      .replaceAll('\\%', '%')
      .replace(/page&nbsp;\\pageref\{([\w:-]+)\}/g, (_, key) => {
        const n = pages.get(key);
        if (!n) throw new Error(`Missing section ${key}`);
        return `<a href="#section-${n}">Section ${n}</a>`;
      })
      .replace(/\(\\ref\{([\w:-]+)\}\)/g, (_, key) => {
        const n = equations.get(key);
        if (!n) throw new Error(`Missing equation ${key}`);
        return `<a href="#${key.replaceAll(':', '-')}">(${n})</a>`;
      })
      .replace(/Fig\.&nbsp;(\d+)/g, '<a href="#figure-$1">Fig.&nbsp;$1</a>')
      .replace(
        /\[(\d+(?:,\s*\d+)*)\]/g,
        (_, numbers: string) =>
          '[' +
          numbers
            .split(/,\s*/)
            .map((n) => `<a href="#ref-${n}">${n}</a>`)
            .join(', ') +
          ']',
      );
    if (/\\[a-zA-Z]/.test(result)) throw new Error(`Unsupported note text: ${text}`);
    return result;
  }

  function inline(text: string) {
    const parts = text.split('$');
    if (parts.length % 2 === 0) throw new Error(`Unclosed math in ${text}`);
    return parts.map((s, i) => (i % 2 ? math(s) : prose(s))).join('');
  }

  const references: {
    number: number;
    authors: string;
    journal: string;
    url: string;
    description: string;
  }[] = [];
  let equation = 0;
  function blocks(text: string) {
    const items: Block[] = [];
    const [main, bibliography] = text.split('\\hs{References}');
    if (bibliography) {
      const entries = bibliography.matchAll(
        /^\[(\d+)\] (.+?)\\href\{(https:\/\/doi\.org\/[^}]+)\}\{(.+?)\}\. (.+?)\\par/gm,
      );
      for (const [, n, authors, url, journal, description] of entries) {
        references.push({
          number: Number(n),
          authors,
          url,
          journal: journal.replace(/\\textbf\{(\d+)\}/g, '$1'),
          description,
        });
      }
      if (!references.length || references.length !== bibliography.match(/^\[\d+\]/gm)?.length)
        throw new Error('Unrecognized bibliography entry');
    }
    // Isolate each structural block from neighboring lines of running text.
    const separated = main
      .replace(display, '\n\n$&\n\n')
      .replace(/^\\(?:hs|panel)\{.*$/gm, '\n\n$&\n\n')
      .replace(/\{\\small\s*\\begin\{center\}[\s\S]*?\\end\{center\}\}/g, '\n\n$&\n\n');

    for (const chunk of separated.split(/\n\s*\n/)) {
      const part = chunk.trim();
      if (!part) continue;
      const heading = part.match(/^\\hs\{(.+)\}$/);
      const panel = part.match(/^\\panel\{([\w-]+)\}\{[\d.]+\}\{(\d+)\}\{(.+)\}$/);
      const table = part.match(/\\toprule([\s\S]*?)\\bottomrule/);
      const formula = part.match(new RegExp(display.source));
      if (heading) {
        items.push({ type: 'heading', title: heading[1] });
      } else if (panel) {
        items.push({
          type: 'figure',
          key: panel[1],
          number: Number(panel[2]),
          caption: inline(panel[3].replace('on the next page', 'in the next section')),
        });
      } else if (table) {
        const [headings, ...rows] = table[1]
          .replace('\\midrule', '')
          .trim()
          .split('\\\\')
          .filter((s) => s.trim())
          .map((row) => row.split('&').map((cell) => inline(cell.trim())));
        items.push({ type: 'table', headings, rows });
      } else if (formula) {
        const [, environment, numbered, unnumbered] = formula;
        const tex = (numbered ?? unnumbered).replace(label, '').replaceAll('\\nonumber', '').trim();
        const number = environment ? ++equation : undefined;
        const id =
          numbered?.match(label)?.[1].replaceAll(':', '-') ?? (number ? 'eq-' + number : undefined);
        // Wrap at the author's spacing between independent expressions. Never
        // split matrix rows or shrink a long equation to fit a narrow screen.
        const lines = environment === 'align' ? tex.split(/\\\\\s*\n/) : [tex];
        const rows = lines.map((line) => {
          const content =
            environment === 'align' ? line.replaceAll('&=', '=').replace(/,&/g, ',\\qquad ') : line;
          return content
            .replace(/\\Im\s+(?=\\sum)/g, '\\Im\\allowbreak ')
            .split(/\\qquad\b|(?<=,)\\quad\b|\\quad(?=\\(?:longmapsto|Longrightarrow))/)
            .map((s) => math(s, true));
        });
        items.push({ type: 'display', rows, number, id });
      } else {
        items.push({ type: 'paragraph', html: inline(part.replace(/\s*\n\s*/g, ' ')) });
      }
    }
    return items;
  }

  return {
    sections: sections.map(({ number, title, text }) => ({ number, title, blocks: blocks(text) })),
    references,
  };
}
