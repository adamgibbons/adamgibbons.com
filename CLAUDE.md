# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

Node is pinned in `.nvmrc` (26.14.0). Run `nvm use` first: Astro exits immediately on an unsupported Node version.

- `npm run dev`: dev server. If port 4321 is taken it silently moves to the next free port, so get the real URL from the startup output or `npx astro dev status`.
- `npm run build`: static build to `dist/`.
- `npm run preview`: serve the built `dist/` locally.
- `npm run deploy`: runs `scripts/deploy.sh` to build, sync to S3 and invalidate CloudFront. It needs `S3_BUCKET` and `CLOUDFRONT_DISTRIBUTION_ID` (exported, or in a gitignored `.env.deploy`), and optionally `AWS_PROFILE`. `DRY_RUN=1` lists what would change without uploading. It publishes the live site, so only run it when asked.

There are no tests or linter. `npm run build` is the check; it fails on template errors but does not type-check.

## Architecture

Fully static Astro site with no client-side JavaScript, no UI framework integrations and no Tailwind.

- **Content is data.** Pages in `src/pages/` only render content kept elsewhere, so content changes go there, not in the markup.
  - `src/data/profile.ts` holds the name, tagline and contact links. `src/data/resume.ts` holds everything on `/resume`.
  - **Projects** are a content collection: one Markdown file per project in `src/content/projects/`, with the schema in `src/content.config.ts`.
    - The frontmatter drives the home page cards. Cards are sorted newest first by their latest year, with `endYear: present` counting as the build year, and `order` breaks ties. The fields are `title`, an optional `image` (a path relative to the Markdown file, such as `./ics.png`; Astro resizes it to WebP at build time; it appears on the card and below the header on the project page, both in a 16:10 frame, and both show a placeholder without one), an optional `summary`, `order`, `year` with an optional `endYear` (a number or `present`), `url` (the project's own site, shown first on its page with a globe icon, and only when set), `repo` (GitHub `owner/name`) and `links` for any non-GitHub links. The fields are defined in `src/content.config.ts`, and helpers live in `src/lib/projects.ts`.
    - Each card is a single link to its project page. The `repo` link with the GitHub icon appears only on the project page.
    - The file name is the URL: `src/pages/projects/[slug].astro` renders each file at `/projects/<file name>/`.
    - A file with an empty body is a stub, and its page shows a "Write-up coming soon" note. Adding a project means adding a file.
  - The home page passes `wide` to `BaseLayout`, which widens the page column from 56rem to 72rem on screens 64rem (1024px) and wider. On those screens the card grid stays at three columns, so the cards grow wider rather than adding a fourth column. Every other page keeps the 56rem column.
  - After editing `src/content.config.ts`, restart the dev server. A running dev server doesn't pick up a new or changed collection.
- **Styling.** `src/layouts/BaseLayout.astro` wraps every page (head, canonical URL built from `site` in `astro.config.mjs`, footer) and imports `src/styles/global.css`. That file holds the design tokens as CSS custom properties, the dark-mode overrides (`prefers-color-scheme`), the print overrides, the shared classes `.section`, `.section-title`, `.meta`, `.back-link`, `.badge`/`.badge--outline` and `.no-print`, and the `.prose` styles for rendered Markdown. Markdown output isn't covered by a page's scoped styles, which is why `.prose` is global. Page-specific CSS lives in each page's scoped `<style>`, which means styling an element rendered by a child component needs `:global()` (as in `ContactLinks.astro`). Colors must come from tokens so both color schemes and print keep working.
- **`/resume`** is a port of the previous adamgibbons.com, a Figma Make React/Tailwind export, rebuilt as an Astro page. It is meant to stay printable (`.no-print`, print token overrides).

## Hosting constraints

- The site is served from the S3 bucket `adamgibbons.com` (us-east-1) through CloudFront, which answers for both `adamgibbons.com` and `www.adamgibbons.com`. `.env.deploy` holds the bucket name, distribution ID and the AWS profile `adamgibbons-dot-com`. That profile belongs to an IAM user that can only list, read, write and delete objects in the bucket, read and set its website configuration, read the distribution and create invalidations. It cannot edit the CloudFront configuration, the bucket policy or anything else, so those changes have to be made by hand in the console.
- CloudFront's origin is the S3 **website** endpoint, not the REST endpoint. The website endpoint resolves `/resume` → `/resume/` → `resume/index.html`, which is why `astro.config.mjs` uses `build.format: 'directory'`. Switching to `'file'`, or to a REST/OAC origin, breaks every route except `/` unless a CloudFront URL-rewrite function is added.
- Link internally with trailing slashes (`/resume/`) to skip the S3 redirect.
- `src/pages/404.astro` builds `dist/404.html`, but S3 serves it only if the bucket's website error document is set to `404.html`.
- `deploy.sh` caching: fingerprinted `dist/_astro/*` files are uploaded first with a one-year immutable cache and are never deleted. Everything else gets `max-age=0, must-revalidate` and is pruned with `--delete`. Small CSS is inlined into the HTML, so `_astro/` exists only once something like a card image puts files there.
