import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Maturity labels from the content brief. A record's label is shown wherever
 * it appears, so planned work can never look finished.
 */
export const STATUSES = [
  'Production work',
  'Professional work',
  'Completed academic project',
  'Completed academic team project',
  'Completed lab',
  'In development',
  'Planned',
  'Confidential',
] as const;

/** Domains double as the categorical colors in the work map. */
export const DOMAINS = ['finance', 'energy', 'vision', 'language', 'data'] as const;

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
    domain: z.enum(DOMAINS),
    group: z.enum(['flagship', 'professional', 'research', 'planned']),
    summary: z.string(),
    /** Skill tags with weights 1 (core) or 0.5 (supporting). Drive the work map. */
    tags: z.record(z.string(), z.number().min(0).max(1)),
    question: z.string().optional(),
    constraint: z.string().optional(),
    decision: z.string().optional(),
    result: z.string().optional(),
    metric: z.object({ value: z.string(), label: z.string() }).optional(),
    role: z.string(),
    team: z.string(),
    dates: z.string(),
    stack: z.array(z.string()).default([]),
    repo: z.url().optional(),
    hasPage: z.boolean().default(false),
    claims: z.array(claim).min(1),
  }),
});

export const collections = { work };
