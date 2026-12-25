// @ts-check
import { defineConfig } from 'astro/config';

// Repo is OMFGNova.github.io, so the site lives at the root: no `base` needed.
export default defineConfig({
  site: 'https://omfgnova.github.io',
  // One small page: inline the CSS so it doesn't block the first paint.
  build: { inlineStylesheets: 'always' },
});
