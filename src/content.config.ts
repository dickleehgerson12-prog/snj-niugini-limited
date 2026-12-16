import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const businesses = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/businesses' }),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    status: z.enum(['active', 'under-development', 'planned']).default('under-development'),
    icon: z.string(),
    summary: z.string(),
    marketFocus: z.string().optional(),
    targetCustomers: z.array(z.string()).default([]),
    services: z.array(z.string()).default([]),
    deliveryApproach: z.string().optional(),
    capabilities: z.array(z.string()).default([]),
  }),
});

export const collections = { businesses };