import type { IncomingMessage, ServerResponse } from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import type { AstroIntegration } from 'astro';

/**
 * Dev-only handler behind the Publish/Unpublish button on each project page
 * (src/pages/projects/[slug].astro). The button is a plain form that POSTs
 * `slug` and `published` here; this rewrites the `published:` line in that
 * project's index.md and redirects back to the page.
 *
 * It's registered in `astro:server:setup`, which runs only for `astro dev`, so
 * it doesn't exist in production builds or in `astro preview`.
 */
const PATH = '/_dev/publish';

export default function publishToggle(): AstroIntegration {
  let root: URL;

  return {
    name: 'publish-toggle',
    hooks: {
      'astro:config:done': ({ config }) => {
        root = config.root;
      },
      'astro:server:setup': ({ server, logger }) => {
        server.middlewares.use(PATH, (req, res, next) => {
          if (req.method !== 'POST') return next();
          handle(req, res, root).then(
            (message) => logger.info(message),
            (error: unknown) => {
              logger.error(String(error));
              if (!res.headersSent) send(res, 500, 'Could not update the project.');
            },
          );
        });
      },
    },
  };
}

async function handle(req: IncomingMessage, res: ServerResponse, root: URL): Promise<string> {
  // Only this dev server's own pages may post here, not some other site open
  // in the browser.
  const origin = req.headers.origin;
  if (origin && new URL(origin).host !== req.headers.host) {
    send(res, 403, 'Cross-origin request refused.');
    return `refused a request from ${origin}`;
  }

  const form = new URLSearchParams(await readBody(req));
  const slug = form.get('slug') ?? '';
  const published = form.get('published');
  if (!/^[a-z0-9-]+$/.test(slug) || (published !== 'true' && published !== 'false')) {
    send(res, 400, 'Expected a project slug and published=true|false.');
    return `rejected slug=${JSON.stringify(slug)} published=${JSON.stringify(published)}`;
  }

  const file = new URL(`src/content/projects/${slug}/index.md`, root);
  let text: string;
  try {
    text = await readFile(file, 'utf8');
  } catch {
    send(res, 404, `No project "${slug}".`);
    return `no project "${slug}"`;
  }

  // Change the published line inside the frontmatter only.
  const frontmatter = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text)?.[1];
  const line = /^published:.*$/m;
  if (frontmatter === undefined || !line.test(frontmatter)) {
    send(res, 422, `${slug}/index.md has no "published:" line in its frontmatter.`);
    return `${slug}/index.md has no published line`;
  }
  const updated = frontmatter.replace(line, `published: ${published}`);
  // A replacer function, so "$" in the frontmatter isn't read as a pattern.
  await writeFile(file, text.replace(frontmatter, () => updated));

  res.writeHead(303, { Location: `/projects/${slug}/` });
  res.end();
  return `${slug}: published: ${published}`;
}

async function readBody(req: IncomingMessage): Promise<string> {
  let body = '';
  for await (const chunk of req) {
    body += chunk;
    if (body.length > 10_000) throw new Error('Request body too large.');
  }
  return body;
}

function send(res: ServerResponse, status: number, message: string): void {
  res.writeHead(status, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end(message);
}
