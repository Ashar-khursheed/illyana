import type { Group } from './catalog';

export type Variant = 'website' | 'mobile' | 'brand' | 'marketing' | 'store' | 'ai';

/**
 * One service page. Each page targets one search intent with its own strategy, timeline,
 * KPIs, commitment and packages. Package prices come from lib/catalog.ts by id.
 */
export type Landing = {
  slug: string;
  variant: Variant;
  group: Group;
  /** Name in menus and footers. */
  nav: string;
  /** One line under the name in the mega menu. */
  short: string;
  keyword: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  h1Accent: string;
  sub: string;
  proof: string[];
  /** Headline for the animated scene under the hero. */
  scene: { kicker: string; title: string; accent: string; sub?: string };
  pains: { title: string; body: string }[];
  framework: { name: string; intro: string; phases: { when: string; title: string; actions: string[]; deliverable: string }[] };
  deliverables: string[];
  kpis: { metric: string; why: string }[];
  stay: { headline: string; body: string; timeline: { when: string; title: string; body: string }[] };
  compare: { them: string; us: string }[];
  packages: { id: string; for: string; highlight?: boolean }[];
  priceNote: string;
  faqs: { q: string; a: string }[];
  cta: { title: string; sub: string };
};

export const ONE_TIME_NOTE = 'Starting prices. Your exact fixed price is confirmed in a written proposal. 50% advance, balance by milestones.';
export const MONTHLY_NOTE = 'Monthly fee billed in advance, 3-month minimum, then 30 days notice. Ad spend is paid by you directly to the platforms.';
