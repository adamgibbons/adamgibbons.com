// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://adamgibbons.com',
  build: {
    // Emit each route as <route>/index.html. The S3 website endpoint behind
    // CloudFront serves /resume/ from resume/index.html (see CLAUDE.md).
    format: 'directory',
  },
});
