import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://richardalmonte.me',
  integrations: [sitemap()],
  // GitHub Pages has no server redirects: Astro emits meta-refresh pages.
  redirects: {
    '/work': '/#work',
    '/about': '/#about',
  },
});
