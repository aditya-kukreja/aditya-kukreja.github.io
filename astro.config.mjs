// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// When you buy a custom domain, change `site` to it (e.g. https://adityakukreja.com).
export default defineConfig({
  site: 'https://aditya-kukreja.github.io',
  integrations: [sitemap()],
  // Put all CSS inside each page so there are no extra files to load.
  build: { inlineStylesheets: 'always' },
});
