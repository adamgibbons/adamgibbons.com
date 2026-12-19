// @ts-check
import { defineConfig } from 'astro/config';
import pruneAssets from './src/integrations/prune-assets.ts';
import publishToggle from './src/integrations/publish-toggle.ts';

// https://astro.build/config
export default defineConfig({
  site: 'https://adamgibbons.com',
  integrations: [
    // Dev only: the Publish/Unpublish button on project pages.
    publishToggle(),
    // Build only: drop _astro/ files nothing links to, such as the images of
    // unpublished projects.
    pruneAssets(),
  ],
  build: {
    // Emit each route as <route>/index.html. The S3 website endpoint behind
    // CloudFront serves /resume/ from resume/index.html (see CLAUDE.md).
    format: 'directory',
  },
});
