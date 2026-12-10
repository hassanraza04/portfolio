import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const link = z.object({ label: z.string(), href: z.string() });
const person = z.object({ name: z.string(), href: z.string().optional() });

const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      order: z.number(),
      tagline: z.string(),
      summary: z.string(),
      context: z.string(),
      role: z.string(),
      when: z.coerce.string(),
      team: z.array(person).default([]),
      stack: z.array(z.string()),
      flow: z.array(z.string()),
      links: z.array(link).default([]),
      facts: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
      visual: z.enum(['karachi', 'spend', 'qlub', 'wastegrid', 'dormshare', 'failspec', 'recurve']),
      images: z
        .array(
          z.object({
            src: image(),
            alt: z.string(),
            caption: z.string().optional(),
            kind: z.enum(['desktop', 'mobile', 'wide']).default('desktop'),
          }),
        )
        .default([]),
    }),
});

export const collections = { work };
