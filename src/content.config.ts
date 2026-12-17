import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Maturity labels from the content brief. A record's label is shown on every
 * page that mentions it, so planned work can never look finished.
 */
export const STATUSES = [
  'Production implementation',
  'Completed professional project',
  'Completed academic project',
  'Completed academic team project',
  'Research prototype',
  'In development',
  'Planned',
  'Confidential',
] as const;

const claim = z.object({
  text: z.string(),
  evidence: z.string(),
  state: z.enum(['verified', 'approved', 'pending', 'withheld']),
});

const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    shortTitle: z.string(),
    order: z.number(),
    status: z.enum(STATUSES),
    domain: z.string(),
    question: z.string(),
    constraint: z.string(),
    decision: z.string(),
    result: z.string(),
    role: z.string(),
    team: z.string(),
    dates: z.string(),
    stack: z.array(z.string()),
    repo: z.url(),
    hasPage: z.boolean().default(false),
    featured: z.boolean().default(false),
    claims: z.array(claim).min(1),
  }),
});

export const collections = { work };
