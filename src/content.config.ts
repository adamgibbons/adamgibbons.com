import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per project. Frontmatter feeds the home page card; the
// body is the project's own page at /projects/<file name>/.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    // Card image, relative to the Markdown file (e.g. ./ics.png). Cards without
    // one show a placeholder.
    image: image().optional(),
    summary: z.string().optional(),
    // Home page sorts newest first by year; this breaks ties (ascending).
    order: z.number(),
    // Shown as "2019", or as a span ("2012–2019", "2012–present") when endYear is set.
    year: z.number().int().optional(),
    endYear: z.union([z.number().int(), z.literal('present')]).optional(),
    // The project's own site (e.g. https://universal-paleography.adamgibbons.com).
    // Shown first on the project page when set.
    url: z.url().optional(),
    // GitHub "owner/name". Linked (with the GitHub icon) from the project page.
    repo: z
      .string()
      .regex(/^[\w.-]+\/[\w.-]+$/, 'Use "owner/name"')
      .optional(),
    // Any other links (npm, live demo, ...).
    links: z.array(z.object({ label: z.string(), href: z.url() })).default([]),
  }),
});

export const collections = { projects };
