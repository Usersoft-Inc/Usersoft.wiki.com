import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const docs = defineCollection({
  loader: glob({ base: './src/content/docs', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.string().default('Общее'),
    product: z.string().optional(),
    updated: z.string().optional(),
    order: z.number().default(100),
    draft: z.boolean().default(false)
  })
});

export const collections = { docs };
