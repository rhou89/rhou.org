# rhou.org site context

Last consolidated: 2026-12-20

## Purpose and positioning

rhou.org is a durable professional identity site for Ryan Hou. Its job is to
provide a credible, low-maintenance destination that can be linked from a CV,
resume, LinkedIn profile, conference agenda, event biography, or introduction.

The site is intentionally broader than a single current job. It should support
several credible future directions without requiring a rebrand:

- senior technical or engineering leadership;
- academic research and a possible faculty path;
- deep-technology entrepreneurship.

The central positioning is the combination of large-scale AI systems and
quantum technologies, with interdisciplinary research, engineering excellence,
and technical leadership as the connecting capabilities.

This is not a blog. Writing content and case studies exist in source, but the
site covers identity, research themes, publications, research notes, selected
news, background, and contact information.

## Current public narrative

Identity:

- Visual homepage name: **Ryan (Junpeng) Hou**
- SEO/site name: **Ryan (Junpeng) Hou**
- CV name: **Ryan Hou, Ph.D.**
- Role: **Technology Leader & Interdisciplinary Researcher**

Homepage introduction:

> My work spans large-scale AI systems and quantum technologies, combining
> interdisciplinary research, engineering excellence, and technical leadership
> to create measurable impact.

Standing tagline:

> From first principles to real-world impact.

Cross-domain framing:

- Label: **Across systems and science**
- Statement: **A continuous thread through computer science, quantum physics,
  and production AI.**
- Explanation: **My approach remains consistent across domains: start from
  first principles, connect ideas across fields, and carry them through to
  real-world systems.**

This language was chosen to avoid suggesting that Ryan jumps between unrelated
tracks. AI engineering and quantum research advance as connected parts of one
practice, with a consistent method and mutually reinforcing perspectives.

Do not return to phrases such as `a nonlinear path`, `and back to production
AI`, or `an evolving focus`; they imply switching tracks or loss of focus.

## Current appointments and links

Homepage/About summaries:

- Pinterest — Tech Lead, Machine Learning; Closeup retrieval & multi-modal
  search.
- Washington University in St. Louis — Visiting Researcher; Quantum sensing &
  engineering.

Contact/profile links:

- Email: `ryanhou94@gmail.com`
- Google Scholar: `https://scholar.google.com/citations?user=mJJxP8EAAAAJ`
- LinkedIn: `https://www.linkedin.com/in/ryanjhou/`

The personal GitHub profile was intentionally replaced by LinkedIn in all
public UI. Repository metadata still correctly points to GitHub.

The homepage profile links now include `Research topics`, `Publications`, and
`CV`, keeping the Research synthesis directly reachable without conflating it
with the publication record.

## Information architecture

### Public routes in source

| Route            | Purpose                                                             |
| ---------------- | ------------------------------------------------------------------- |
| `/`              | Identity, appointments, featured publications, positioning, contact |
| `/research/`     | Visual synthesis of the connected research areas                    |
| `/publications/` | Curated AI and Quantum publication record                           |
| `/notes/`        | Research notes by latest revision, filterable by topic              |
| `/notes/<slug>/` | Complete HTML research note with a stable URL                       |
| `/news/`         | Selected recognition, talks, media, and research developments       |
| `/about/`        | Professional narrative, appointments, principles, education         |
| `/cv/`           | Concise web CV                                                      |
| `/404.html`      | Branded not-found page                                              |

Header navigation is `Research`, `Publications`, `Notes`, `News`, `About`, and `CV`,
with `Contact` linking to the homepage contact section. The footer contains
copyright, Google Scholar, LinkedIn, and a back-to-top link. It deliberately
has no promotional slogan.

### Preserved but hidden routes

- `/work/`
- `/work/*`
- `/writing/`

These pages remain generated so their content can be polished later, but they
are not part of the launch. They are absent from public entry points, excluded
from the sitemap, and marked `noindex, nofollow`.

`/research/` was reintroduced after the initial launch as a distinct visual
overview of Ryan's research themes. It is not an alias or redirect for
`/publications/`, which remains the canonical paper record.

## Research notes

The desktop and mobile menus label `/notes/` as `Notes`. The page heading
remains `Research notes`. The header uses its compact menu
below 1024px to accommodate the extra item. The release status is tracked
in the project log. Research remains the program overview and Publications
remains the paper record. Work and Writing remain hidden.

The index opens with “I share new results here and update each note as the
work develops.” It uses PageIntro, a topic filter and yearly groups with dated rows.
The newest revision appears first. The reader shows the original date and
the latest update. A same-day revision shows one date marked `Updated`.
Topic filters use a shareable `?topic=` value. With scripts
disabled, all notes, the contents list and the full text remain readable.

Keep the topic list short. Reuse broad fields and recurring research areas
across notes. SU3_QSTH uses `Quantum Physics` and `Topological Insulator`.
Leave individual methods and model names in the summary or text.

Both notes use the same broad topics and reader template.

- `/notes/su3-qsth/` (posted December 17, revised December 20, 2026)
  follows the spin doublet through the three-color construction, Hall
  response and spin-orbit coupling. Version 2 uses eleven sections, nine
  figures and one table in `research note/SU3_QSTH/`.
- `/notes/biorthogonal-wilson-loops/` (revised December 19, 2026) opens
  with the Rui square lattice. Version 2 uses ten sections, seven figures
  and three tables in `research note/Wilson_loops/`.

Each `research note/*/note.json` supplies the slug, dates, topics, title,
lead, first section heading and image metadata. Commit only this manifest,
its TeX source and the web images it references. Keep all other materials
local. TeX is rendered at build time and stays outside the public output.
See the README for revisions.

`src/utils/noteTex.ts` links `Fig.~1` to a figure in the current note.
Use an ordinary space in `Fig. 1 of Ref.~[1]` for an external figure. The
reader uses KaTeX at build time to serve HTML with MathML, numbered
equations, linked cross-references, full-resolution figures and tables.
Contents stay alongside the text on desktop and fold into a menu on mobile.
Check each new manuscript against the source, including mathematical
line breaks, figure labels, DOI links and fragment targets in both themes.

## News policy

`/news/` is a compact chronological record rather than a blog. Entries are
grouped by year, ordered newest first, and limited to a date, one or two factual
sentences, one category, and optional source links. The current categories are
`Recognition`, `Talks`, `Media`, and `Adoption`; the page displays only
categories in use.

Prefer to lead with what the outlet, host, or awarding institution did,
then connect the news to Ryan or his work. For example, “The Primary team
interviewed me about our work on quantum representation learning.”

Filtering happens in place with accessible buttons and a shareable `type` query
parameter. Every entry also receives a stable anchor derived from its content
filename. With JavaScript unavailable, the complete chronology remains visible.

The homepage shows the four most recent entries automatically below Highlights, immediately
after Publications and before the closing positioning/contact section. These
compact rows include only the date, summary, and category, and link to the
entry's stable anchor on `/news/`; filters and external source links remain on
the full News page. Do not create individual news-detail routes, category
colors, social-sharing controls, or promotional cards without a clear need.

Home and News share a compact Highlights strip, rendered by
`src/components/NewsHighlights.astro`. Optional `highlight` metadata on a News
entry supplies its venue/year label, distinction, short topic, and independent
display order. The strip uses three editorial columns on desktop and compact
rows on mobile. Additional selections wrap into another row; an empty selection
does not render the strip. Highlighting an entry does not change its date,
timeline position, or inclusion among the four newest homepage updates.

The initial selection contains KDD 2026 Best Paper Runner-Up, PRL 2021 Editors’
Suggestion, and PRL 2018 Editors’ Suggestion. The KDD short topic is
`Causal retrieval policy optimization at scale`. Each highlight links to the
original News anchor. On News, selecting a highlight clears an active category
filter so the destination remains visible.

The record currently contains eighteen updates from 2018–2026, including three
talks, seven recognitions, six media-coverage entries, and two experimental
realizations of previously proposed momentum-space Josephson dynamics. The
WashU Physics Theory Seminar shown as `29 February` in the source screenshot is
recorded as February 29, 2024; 2023 was not a leap year.

The December 18, 2026 Media update links to Primary’s interview with Ryan
about quantum representation learning and the preprint by Junpeng Hou and
Changbin Lu (`arXiv:2609.01797`). Its anchor is
`/news/#primary-quantum-representation-learning`.

The December 14, 2026 Media update links to the Weight Coding preprint
(`arXiv:2611.29613`), Pinterest Engineering’s repost, the Data Science in the
Wild podcast, Recsys Frontier, and English and Chinese articles by Paper Daily
and Mingxing Liu. The homepage links to `/news/#weight-coding-coverage`.
The date records the site update.

The Pin-SCALE Media entry links to Chinese coverage on WeChat and an English
explainer in the `lmxhappy/step-by-step-learning-ai` repository. Its October 22,
2026 date records the site update. The WeChat publication date is unverified.

The latest Talks entry announces Ryan's lightning talk on causal retrieval
policy optimization at scale at Pinterest ML Day 2026. The virtual event
was scheduled for November 5, 2026. The entry is dated October 27, 2026,
as the announcement date and links to the official event registration page.

## Research-page policy

`/research/` uses the effective structure of the
`sbryngelson/academic-website-template` research page—one representative image,
one field title, and one concise explanation per area—translated into this
site's quieter editorial-row language. It deliberately avoids the reference
site's dense card grid, hover lift, shadows, and hard-coded light-only artwork.

The four areas are:

- **Retrieval & Recommendation at Scale** — multimodal retrieval, semantic
  identifiers, causal decision-making, heterogeneous scaling, cold-start
  discovery, and exploration at production scale.
- **Physics-Inspired Intelligence & Optimization** — nonlinear and Ising-type
  solvers, hybrid quantum-classical learning, and physics-guided computation.
- **Synthetic Dimensions & Nonlinear Dynamics** — ultracold atoms,
  momentum-space tunneling, superfluid order, spin transport, and
  interaction-driven dynamics.
- **Topological & Non-Hermitian Systems** — Majorana modes, spin-tensor
  topology, hyperbolic and non-Hermitian photonics, and topological lasing.

Each area uses a generated 2:1 raster illustration with a shared paper, ink,
soft-slate, and signal-blue palette. Images contain no text or logos, use
scientifically recognizable structures rather than stock or cyber imagery, and
use an invert-and-hue-preserve treatment in dark mode so paper, ink, and signal
blue retain the same hierarchy. The page uses the standard `PageIntro`,
full-width image/text rows, fine horizontal rules, and a single quiet link to
the publication record.

Research copy was synthesized after reviewing the local publication collection
and a larger cross-checked corpus from publisher, conference, arXiv, and
institutional sources. Google Scholar access can be used for future membership
and ordering checks; the Research page itself intentionally summarizes themes
rather than claiming to enumerate every paper.

## Publication policy

Homepage publications are controlled by `featured: true` and ordered by the
`order` field. The homepage currently shows all twelve featured publications in
two editorial groups derived from their topics:

- `AI Systems` — retrieval, recommendation, and distribution at web scale,
  plus applied machine learning and AI for science;
- `Quantum Technologies` — quantum dynamics and matter, physics-informed
  computing, and optimization.

The groups appear as two columns on desktop and stack on mobile. They use only
the domain names as labels: there are no sequence numbers, counts,
`Representative Work`, or `More in This Area` headings. The first entry in each
group receives slightly stronger typographic emphasis, while every paper,
authorship line, link, and public distinction remains visible.

The publication-section introduction remains on one line at the standard
desktop viewport. Group names use bold monospaced headings and their short
descriptions use smaller, muted body text, keeping the section hierarchy
visually distinct from the Fraunces publication titles below.

The AI Systems group on Home and Publications lists `Weight Coding` after
the KDD causal-retrieval paper and before OptiDiff. The entry links to
`https://arxiv.org/abs/2611.29613` and identifies Ryan as first and
corresponding author of the 2026 arXiv preprint.

The 2026 Optics Express paper `OptiDiff: a spectrum-conditioned diffusion
framework for inverse design of multilayer structures with asymmetric
reflectance and non-intuitive field-distribution exploration` is featured in
the AI Systems group between Weight Coding and Pin-SCALE. It
links to `https://doi.org/10.1364/OE.603418`.

Public distinctions included on the homepage:

- `Deep-learning causal retrieval optimization for efficient e-commerce
distribution in Pinterest` — Best Paper Runner-Up.
- `Nonlinear dynamics in a synthetic momentum state lattice` — Editors'
  Suggestion.
- `Momentum Space Josephson Effects` — Editors' Suggestion.
- `Experimental realization of a non-magnetic one-way spin switch` — Editors'
  Highlight.

KDD 2026 causal-retrieval publication:

- ACM version-of-record link:
  `https://dl.acm.org/doi/10.1145/3770855.3818355`
- The public distinction is `Best Paper Runner-Up` in the Applied Data Science
  Track. The former internal wording `2nd Best Paper` is superseded and should
  not be used in public copy.
- The News record includes the award announcement with the official
  `https://kdd2026.kdd.org/awards/` link first, followed by Pinterest
  Engineering, Xianxing Zhang, and Sai Xiao.

The KDD 2026 `PinEqualizer: Full Funnel Content Exploration and Debiasing
System at Pinterest` publication links to its ACM version of record at
`https://dl.acm.org/doi/10.1145/3770855.3818461`.

The former 2023 `Topological Microlaser with a Non-Hermitian Topological Bulk`
homepage entry was replaced by the 2025 Physical Review E paper `Direct
comparison of stochastic driven nonlinear dynamical systems for combinatorial
optimization`, linked through `https://doi.org/10.1103/9vbb-h73q`.

## Design language

The design began from a dark, technical palette but was deliberately softened
after the first prototype felt too loud. The current reference point is the
quiet identity hierarchy of `sbryngelson/academic-website-template`, adapted to
Ryan's broader professional positioning.

### Desired qualities

- quiet confidence rather than attention seeking;
- editorial hierarchy rather than marketing modules;
- generous whitespace and measured line lengths;
- small monospaced labels and metadata;
- restrained signal blue used mainly for links and active states;
- light and dark modes with the same hierarchy;
- compact, durable typography that will age well.

### Anti-patterns

- giant hero slogans;
- KPI or achievement tiles;
- cyber/neon visual effects, grids, glows, or orbit graphics;
- bright solid CTA buttons without a strong functional need;
- rounded filled card grids for ordinary prose;
- copy that sounds like job-seeking promotion;
- broad claims such as `emerging technologies` when `AI and Quantum` is more
  accurate.

### Typography and color

- Display: Fraunces, weights 400/500/600, including italic.
- Body: Inter, weights 400/500/600.
- Labels/metadata: Space Mono, weights 400/700.

Color tokens live in `src/styles/global.css` and should be used through existing
Tailwind token classes (`paper`, `ink`, `ink-soft`, `signal`, `line`, `surface`).
Do not introduce arbitrary component hex values when a token already exists.

## Technical architecture

- Astro 7 static site with TypeScript.
- Tailwind CSS 4 through the Vite plugin.
- Astro Content Collections for research notes, news, work, publications, and writing.
- Astro's image pipeline optimizes the Research-page WebP source illustrations.
- Astro Fonts API self-hosts Fraunces, Inter, and Space Mono at build time.
- Astro sitemap integration with explicit launch-scope exclusions.
- Astro ClientRouter for view transitions.
- GitHub Pages hosting with a custom domain, `https://rhou.org`.
- GitHub Actions builds on Node.js 22 after `npm ci`.

Content is data-driven. Publication labels, distinctions, links, featured state,
and order belong in `src/content/publications/*.md`, not hardcoded in page
templates. News dates, categories, summaries, and source links belong in
`src/content/news/*.md`. Identity and navigation belong in `src/site.config.ts`.

## Validation baseline

For every release:

1. Review `git status -sb`, the full diff, and `git diff --check`.
2. Run `npm run format:check`.
3. Run `npm run check`.
4. Run `npm run build`.
5. For visual changes, inspect affected routes at roughly 1365x768 and 390x844.
6. Check horizontal overflow, exact link targets, page titles, canonical URLs,
   robots metadata, and sitemap membership when relevant.
7. After pushing `main`, monitor the complete GitHub Pages workflow; both build
   and deploy jobs must pass.

The local/runtime environment must use Node.js 22 or newer. A system Node 18
will not satisfy the repository engine requirement.

## Deferred work

- Polish and eventually reintroduce Work/case studies.
- Polish and eventually reintroduce Writing.
- Replace the homepage's non-link `Quantum Technologies` `<a>` pill with a
  semantic `<span>`; it is visually correct but currently creates an anchor
  element without an `href`.
- Unify favicon SVG, PNG, ICO, Apple, and manifest assets, then cache-bust their
  URLs. Current production/local differences are believed to be favicon caching
  plus inconsistent fallback designs; the issue is intentionally deferred.
- Update GitHub Actions dependencies when convenient to eliminate the current
  Node.js 20 action-runtime deprecation warnings.
