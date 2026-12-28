import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// ------------------------------------------------------------------
// iankitkumar.in — Content schema
// Source of truth for every fact-bearing piece of copy on the site.
// Anything unverifiable carries data-confirm="true" so it can be
// surfaced in a review pass before publish.
// ------------------------------------------------------------------

const linkShape = z.object({
  label: z.string(),
  // Allow both absolute URLs and internal paths like /work/foo/ or /experience/#anchor.
  // We can't use z.string().url() because internal paths without a scheme fail validation.
  href: z.string().refine(
    (v: string) => v.startsWith('/') || /^https?:\/\//i.test(v),
    'href must be an absolute URL or an internal path starting with /'
  ),
  external: z.boolean().default(true),
});

const experience = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/experiences' }),
  schema: ({ image }) =>
    z.object({
      company: z.string(),
      role: z.string(),
      period: z.string(),
      duration: z.string().optional(),
      location: z.string(),
      current: z.boolean().default(false),
      summary: z.string(),
      bullets: z.array(z.string()),
      stack: z.array(z.string()).default([]),
      confirm: z.boolean().default(false),
      order: z.number().default(100),
    }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    name: z.string(),
    /**
     * A short imperative phrase stating what the record does.
     *
     * Every card carries one, so a grid of work records reads as a set
     * rather than a pile of titles. It is the site's equivalent of the
     * reference design's library verbs ("Evaluate. Score. Improve."),
     * written in the report's own voice rather than a marketing one.
     *
     * Two or three words. Lower case, no trailing period. It sits above
     * the name on the card and in the category line on the detail page.
     */
    verb: z.string().optional(),
    type: z.string(),
    status: z.enum(['live', 'shipped', 'in-progress', 'archived', 'research']),
    period: z.string().optional(),
    summary: z.string(),
    /**
     * The card line: one sentence, at most ~140 characters.
     *
     * `summary` is the detail page's opening paragraph and runs to
     * 250-280 characters. Putting that on a card duplicates the detail
     * page word for word, so the card gets its own shorter line and the
     * detail page keeps the full paragraph. Fall back to `summary` when
     * a record does not declare one, so a missing short line never
     * blanks a card.
     */
    summaryShort: z.string().optional(),
    problem: z.string().optional(),
    architecture: z.string().optional(),
    implementation: z.string().optional(),
    results: z.string().optional(),
    stack: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    links: z.array(linkShape).default([]),
    featured: z.boolean().default(false),
    confirm: z.boolean().default(false),
    order: z.number().default(100),
  }),
});

const certs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/certs' }),
  schema: z.object({
    name: z.string(),
    issuer: z.string(),
    status: z.enum(['active', 'expired', 'in-progress']),
    verifyUrl: z.string().url().optional(),
    confirm: z.boolean().default(false),
    order: z.number().default(100),
  }),
});

const education = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/education' }),
  schema: z.object({
    institution: z.string(),
    credential: z.string(),
    field: z.string(),
    period: z.string(),
    location: z.string().optional(),
    result: z.string().optional(),
    order: z.number().default(100),
  }),
});

const publications = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/publications' }),
  schema: z.object({
    title: z.string(),
    venue: z.string(),
    detail: z.string().optional(),
    date: z.string(),
    url: z.string().url().optional(),
    authors: z.string().optional(),
    order: z.number().default(100),
  }),
});

const experiments = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/experiments' }),
  schema: z.object({
    name: z.string(),
    /** A short imperative phrase stating what the record does. See the projects schema. */
    verb: z.string().optional(),
    category: z.enum(['ai-agent', 'mcp', 'security-tooling', 'ml-security', 'other']),
    status: z.enum(['live', 'shipped', 'in-progress', 'experimental', 'archived']),
    summary: z.string(),
    /** The card line: one sentence, at most ~140 characters. See projects.summaryShort. */
    summaryShort: z.string().optional(),
    problem: z.string().optional(),
    architecture: z.string().optional(),
    implementation: z.string().optional(),
    results: z.string().optional(),
    period: z.string().optional(),
    type: z.string().optional(),
    tags: z.array(z.string()).default([]),
    stack: z.array(z.string()).default([]),
    links: z.array(linkShape).default([]),
    confirm: z.boolean().default(true), // experiments are usually new — default to needing review
    order: z.number().default(100),
  }),
});

const tools = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/tools' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      /** A short imperative phrase stating what the record does. See the projects schema. */
      verb: z.string().optional(),
      tagline: z.string(),
      status: z.enum(['live', 'beta', 'in-progress', 'archived']),
      summary: z.string(),
      problem: z.string().optional(),
      approach: z.string().optional(),
      how: z.array(z.string()).default([]),
      stack: z.array(z.string()).default([]),
      links: z.array(linkShape).default([]),
      screenshot: z.string().optional(),
      telegram_card: z.string().optional(),
      confirm: z.boolean().default(false),
      order: z.number().default(100),
    }),
});

export const collections = {
  experience,
  projects,
  certs,
  education,
  publications,
  experiments,
  tools,
};