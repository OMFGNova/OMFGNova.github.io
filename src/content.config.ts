import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { file } from 'astro/loaders';

const experience = defineCollection({
  loader: file('src/data/experience.yaml'),
  schema: z.object({
    order: z.number(),
    side: z.boolean().default(false),
    phase: z.string(),
    file: z.string(),
    accent: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
    title: z.string(),
    org: z.string().optional(),
    badge: z.string().optional(),
    dates: z.string(),
    bullets: z.array(z.string()),
    tags: z.array(z.string()),
  }),
});

export const collections = { experience };
