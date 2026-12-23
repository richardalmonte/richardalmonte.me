import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import noTodo from './src/integrations/no-todo';
import { readdirSync, readFileSync } from 'node:fs';

const projectsDir = new URL('./src/content/projects/', import.meta.url);

/** Review date of each case study, by page path, read from its frontmatter. */
const lastmodByPath = new Map(
  readdirSync(projectsDir)
    .filter((file) => file.endsWith('.md'))
    .map((file) => readFileSync(new URL(file, projectsDir), 'utf8'))
    .map((text) => [
      `/work/${text.match(/^slug: *(\S+)/m)?.[1]}/`,
      text.match(/^updated: *(\d{4}-\d{2}-\d{2})/m)?.[1],
    ]),
);

// https://astro.build/config
export default defineConfig({
  site: 'https://richardalmonte.me',
  integrations: [
    sitemap({
      serialize(item) {
        const updated = lastmodByPath.get(new URL(item.url).pathname);
        return updated ? { ...item, lastmod: updated } : item;
      },
    }),
    noTodo(),
  ],
  // CSS is ~13KB: inlining removes two render-blocking requests on first paint.
  build: { inlineStylesheets: 'always' },
  // GitHub Pages has no server redirects: Astro emits meta-refresh pages.
  redirects: {
    '/work': '/#work',
    '/about': '/#about',
  },
});
