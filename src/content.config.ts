import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Projects shown on the home page and on case study pages.
 * `cover` is optional: cards fall back to a typographic tile.
 */
const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.md' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      slug: z.string(),
      tagline: z.string(),
      proves: z.string().optional(),
      ownership: z.enum(['own', 'collaboration']),
      status: z.enum(['live', 'beta', 'in-development']),
      url: z.string().url().optional(),
      /** trckl short link used for the visible "Visit" buttons; `url` stays the clean address for structured data. */
      trackingUrl: z.string().url().optional(),
      stack: z.array(z.string()),
      highlights: z.array(z.string()).max(3).optional(),
      order: z.number(),
      featured: z.boolean().optional(),
      pairWith: z.string().optional(),
      accent: z.string().optional(),
      cover: image().optional(),
    }),
});

export const collections = { projects };
