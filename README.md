# adamgibbons.com

Personal site, built with [Astro](https://astro.build) as plain static HTML and hosted on S3 + CloudFront.

```sh
nvm use          # Node version from .nvmrc
npm install
npm run dev      # local dev server
npm run build    # static site in dist/
npm run deploy   # build, sync to S3, invalidate CloudFront (see scripts/deploy.sh)
```

Content:

- `src/data/profile.ts`: name, tagline and contact links.
- `src/data/resume.ts`: everything on `/resume`.
- `src/content/projects/*.md`: one file per project. The frontmatter is the home page card, and the body is the page at `/projects/<file name>/`.
