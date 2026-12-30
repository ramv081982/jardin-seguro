import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://jardinseguro.com',
  output: 'static',
  integrations: [
    react(),
    sitemap({
      serialize(item) {
        item.lastmod = new Date().toISOString();
        if (item.url === 'https://jardinseguro.com/' || item.url === 'https://jardinseguro.com/auditor/') {
          item.priority = 1.0;
        } else if (
          item.url.includes('/plantas-seguras-para-') ||
          item.url.includes('/plantas-toxicas-para-')
        ) {
          item.priority = 0.9;
        } else if (item.url.includes('/plantas/')) {
          item.priority = 0.85;
        } else {
          item.priority = 0.7;
        }
        return item;
      },
    }),
  ],
});
