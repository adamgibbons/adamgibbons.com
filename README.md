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
- `src/content/projects/<name>/index.md`: one folder per project. The frontmatter is the home page card, and the body is the page at `/projects/<name>/`.
- `src/content/projects/<name>/`: that project's images, next to its `index.md`. `thumb.png` is the card image and `page.png` the image on its page (jpg, webp and avif work too). If there's only one, it's used for both. Any other image can go in the Markdown body by relative path (`./screenshot.png`).
