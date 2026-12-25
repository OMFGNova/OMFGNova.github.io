import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { file, glob } from 'astro/loaders';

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

// One Markdown file per project. The body is reserved for a future
// project page; cards only use the front-matter.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    order: z.number(),
    status: z.enum(['shipped', 'in-progress', 'planned']),
    lede: z.string(),
    // optional: a real CV output (detections, masks, frames). Without it the
    // card shows the "awaiting output" frame.
    media: image().optional(),
    mediaAlt: z.string().optional(),
  }).refine((d) => !d.media || d.mediaAlt, { message: 'mediaAlt is required when media is set' }),
});

export const collections = { experience, projects };
