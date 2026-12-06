import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;

/** All projects in home page order. */
export async function getProjects(): Promise<Project[]> {
  return (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order);
}

export function repoUrl(repo: string): string {
  return `https://github.com/${repo}`;
}

/** "2019", "2012–2019" or "2012–present"; undefined when the project has no year. */
export function formatYears({ year, endYear }: Project['data']): string | undefined {
  if (year === undefined) return undefined;
  return endYear === undefined ? String(year) : `${year}–${endYear}`;
}
