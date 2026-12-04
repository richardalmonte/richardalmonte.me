import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import noTodo from './src/integrations/no-todo';

// https://astro.build/config
export default defineConfig({
  site: 'https://richardalmonte.me',
  integrations: [sitemap(), noTodo()],
  // CSS is ~13KB: inlining removes two render-blocking requests on first paint.
  build: { inlineStylesheets: 'always' },
  // GitHub Pages has no server redirects: Astro emits meta-refresh pages.
  redirects: {
    '/work': '/#work',
    '/about': '/#about',
  },
});
