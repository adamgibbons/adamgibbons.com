import type { ImageMetadata } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;

// A project's images live in its folder, next to its index.md
// (src/content/projects/ics/), and are found by file name:
// thumb.* is the home page card, page.* sits below the project page header.
const imageFiles = import.meta.glob<ImageMetadata>(
  '/src/content/projects/*/{thumb,page}.{png,jpg,jpeg,webp,avif,svg}',
  { eager: true, import: 'default' },
);

function findImage(slug: string, name: 'thumb' | 'page'): ImageMetadata | undefined {
  const prefix = `/src/content/projects/${slug}/${name}.`;
  return Object.entries(imageFiles).find(([path]) => path.startsWith(prefix))?.[1];
}

/** A project's card and page images. Each falls back to the other, so one file can serve both. */
export function projectImages(project: Project): { thumb?: ImageMetadata; page?: ImageMetadata } {
  const thumb = findImage(project.id, 'thumb');
  const page = findImage(project.id, 'page');
  return { thumb: thumb ?? page, page: page ?? thumb };
}

/** The most recent year a project covers; ongoing ("present") counts as the build year. */
function latestYear({ year, endYear }: Project['data']): number {
  if (endYear === 'present') return new Date().getFullYear();
  return endYear ?? year ?? 0;
}

/**
 * All projects in home page order: newest first, ties broken by `order`.
 * Production builds leave out unpublished projects, so they get neither a card
 * nor a page; dev lists them all so they can be previewed and published.
 */
export async function getProjects(): Promise<Project[]> {
  const projects = await getCollection(
    'projects',
    (project) => import.meta.env.DEV || project.data.published,
  );
  return projects.sort(
    (a, b) => latestYear(b.data) - latestYear(a.data) || a.data.order - b.data.order,
  );
}

/** A URL as link text: "example.com/path", without scheme or trailing slash. */
export function displayUrl(url: string): string {
  const { host, pathname } = new URL(url);
  return host + pathname.replace(/\/$/, '');
}

export function repoUrl(repo: string): string {
  return `https://github.com/${repo}`;
}

/** "2019", "2012–2019" or "2012–present"; undefined when the project has no year. */
export function formatYears({ year, endYear }: Project['data']): string | undefined {
  if (year === undefined) return undefined;
  return endYear === undefined ? String(year) : `${year}–${endYear}`;
}
