import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One folder per project, holding an index.md (ics/index.md). Frontmatter
// feeds the home page card; the body is the project's own page at
// /projects/<folder name>/. The glob loader drops the trailing /index from the
// ID, so the folder name is the slug.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  // Images aren't frontmatter: they're found by file name in the project's
  // folder (ics/thumb.png, ics/page.png). See projectImages in src/lib/projects.ts.
  schema: z.object({
    title: z.string(),
    // false leaves the project out of production builds entirely (no card, no
    // page). Dev shows every project, with a toggle on the project page that
    // rewrites this line (src/integrations/publish-toggle.ts).
    published: z.boolean(),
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
