import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://gruenform-gartenbau.de',
  output: 'static',
  integrations: [
    sitemap({
      filter: (page) => !page.endsWith('/impressum/') && !page.endsWith('/datenschutz/'),
    }),
  ],
  build: {
    inlineStylesheets: 'auto',
  },
  compressHTML: true,
});
