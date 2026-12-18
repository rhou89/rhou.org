import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// "work" entries live in src/content/work/*.md
// Each file's `id` is derived from its filename, e.g. studio-os.md -> "studio-os",
// which becomes the URL at /work/studio-os.
const work = defineCollection({
  loader: glob({ base: './src/content/work', pattern: '**/*.md' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string().max(160),
      role: z.string(),
      date: z.coerce.date(),
      tags: z.array(z.string()).default([]),
      eyebrow: z.string(),
      impact: z.string().optional(),
      cover: image().optional(),
      url: z.url().optional(),
      repo: z.url().optional(),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
    }),
});

const publications = defineCollection({
  loader: glob({ base: './src/content/publications', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    venue: z.string(),
    year: z.number(),
    authorship: z.string().optional(),
    note: z.string().optional(),
    url: z.url().optional(),
    topics: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    order: z.number().default(100),
  }),
});

const writing = defineCollection({
  loader: glob({ base: './src/content/writing', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    summary: z.string().max(220),
    date: z.coerce.date(),
    url: z.url(),
    language: z.string().default('中文'),
    featured: z.boolean().default(false),
  }),
});

const news = defineCollection({
  loader: glob({ base: './src/content/news', pattern: '**/*.md' }),
  schema: z.object({
    date: z.coerce.date(),
    category: z.enum(['Recognition', 'Talks', 'Media', 'Adoption']),
    summary: z.string().max(500),
    highlight: z
      .object({
        venue: z.string().min(1),
        distinction: z.string().min(1),
        topic: z.string().min(1),
        order: z.number().int().nonnegative().default(100),
      })
      .optional(),
    links: z
      .array(
        z.object({
          label: z.string(),
          url: z.url(),
        }),
      )
      .default([]),
  }),
});

const notes = defineCollection({
  loader: glob({
    base: './research note',
    pattern: '*/note.json',
    generateId: ({ data }) => String(data.slug),
  }),
  schema: ({ image }) =>
    z
      .object({
        slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
        source: z.string().regex(/^[\w.-]+\.tex$/),
        title: z.string().min(1),
        summary: z.string().min(1),
        firstSection: z.string().min(1),
        date: z.coerce.date(),
        updated: z.coerce.date().optional(),
        topics: z.array(z.string().trim().min(1)).min(1),
        preview: z.string().optional(),
        figures: z
          .record(z.string(), z.object({ src: image(), alt: z.string().min(1) }))
          .default({}),
      })
      .refine((note) => !note.updated || note.updated >= note.date, 'Revision predates first post')
      .refine((note) => !note.preview || note.preview in note.figures, 'Missing preview figure'),
});

export const collections = { work, publications, writing, news, notes };
