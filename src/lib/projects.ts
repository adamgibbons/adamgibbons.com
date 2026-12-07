import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;

/** The most recent year a project covers; ongoing ("present") counts as the build year. */
function latestYear({ year, endYear }: Project['data']): number {
  if (endYear === 'present') return new Date().getFullYear();
  return endYear ?? year ?? 0;
}

/** All projects in home page order: newest first, ties broken by `order`. */
export async function getProjects(): Promise<Project[]> {
  return (await getCollection('projects')).sort(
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
