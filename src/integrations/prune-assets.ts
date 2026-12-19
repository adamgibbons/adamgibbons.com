import { readdir, readFile, rm } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { AstroIntegration } from 'astro';

// Files whose text can refer to an asset: pages, inlined or external CSS, and so on.
const TEXT_EXTENSIONS = new Set(['.html', '.css', '.js', '.mjs', '.json', '.xml', '.svg', '.txt', '.webmanifest']);

/**
 * After a build, deletes files in dist/_astro/ whose names appear nowhere in
 * the build.
 *
 * Astro copies every image a module imports into _astro/, and deletes the
 * original afterwards only if pages used resized copies of it instead.
 * projectImages() (src/lib/projects.ts) imports every project's images, so
 * without this an unpublished project's images would still be built and
 * deployed, just not linked from anywhere.
 */
export default function pruneAssets(): AstroIntegration {
  return {
    name: 'prune-assets',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const assetsDir = join(root, '_astro');
        const assets = await readdir(assetsDir).catch(() => []);
        if (assets.length === 0) return;

        let corpus = '';
        for (const file of await listFiles(root)) {
          if (TEXT_EXTENSIONS.has(extname(file))) corpus += await readFile(file, 'utf8');
        }

        const unused = assets.filter((name) => !corpus.includes(name));
        await Promise.all(unused.map((name) => rm(join(assetsDir, name))));
        if (unused.length > 0) {
          logger.info(`Removed ${unused.length} unreferenced file(s) from _astro/: ${unused.join(', ')}`);
        }
      },
    },
  };
}

async function listFiles(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { recursive: true, withFileTypes: true });
  return entries.filter((entry) => entry.isFile()).map((entry) => join(entry.parentPath, entry.name));
}
