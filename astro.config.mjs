import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://sanatanone.in',
  output: 'static',
  trailingSlash: 'never',
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'en-IN',
        locales: {
          'en-IN': 'en-IN',
          'hi-IN': 'hi-IN',
        },
      },
      filter: (page) => !page.includes('/404'),
      changefreq: 'weekly',
      priority: 0.8,
      serialize(item) {
        if (item.url === 'https://sanatanone.in/' || item.url === 'https://sanatanone.in/hi') {
          item.priority = 1.0;
          item.changefreq = 'daily';
        } else if (item.url.includes('/panchang') || item.url.includes('/download')) {
          item.priority = 0.9;
          item.changefreq = 'daily';
        } else if (item.url.includes('/privacy') || item.url.includes('/about')) {
          item.priority = 0.5;
          item.changefreq = 'monthly';
        }
        return item;
      },
    }),
  ],
  build: {
    inlineStylesheets: 'auto',
  },
});
