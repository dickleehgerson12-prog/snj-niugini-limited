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
    image: z.string().optional(),
    summary: z.string(),
    marketFocus: z.string().optional(),
    targetCustomers: z.array(z.string()).default([]),
    services: z.array(z.string()).default([]),
    deliveryApproach: z.string().optional(),
    capabilities: z.array(z.string()).default([]),
  }),
});

const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    category: z.enum(['Announcement', 'Business Update', 'Expansion', 'Industry', 'Community', 'Careers', 'Milestone']).default('Announcement'),
    excerpt: z.string(),
    featured: z.boolean().default(false),
  }),
});

const careers = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/careers' }),
  schema: z.object({
    title: z.string(),
    department: z.string().optional(),
    location: z.string().default('Port Moresby, NCD'),
    employmentType: z.enum(['Full-time', 'Part-time', 'Contract', 'Internship', 'Expression of Interest']).default('Expression of Interest'),
    postedDate: z.coerce.date(),
    closingDate: z.coerce.date().optional(),
    status: z.enum(['open', 'closed']).default('open'),
    summary: z.string(),
  }),
});

export const collections = { businesses, news, careers };