import { defineConfig } from 'astro/config';

// Served from GitHub Pages as a project site: https://hassanraza04.github.io/portfolio/
export default defineConfig({
  site: 'https://hassanraza04.github.io',
  base: '/portfolio',
  trailingSlash: 'always',
  build: {
    format: 'directory',
    inlineStylesheets: 'auto',
  },
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
});
