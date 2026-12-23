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
  cta: { title: string; sub: string; button?: string };
  /** Short reasons to choose us ("Why us"). */
  why?: string[];
  /** "Who it's for" paragraph. */
  who?: string;
  /** Chip lists such as Platforms, Marketplaces, Roles or Industries. */
  lists?: { title: string; items: string[] }[];
  /** Callout boxes, e.g. "Already on Shopify?" or the free-audit offer. */
  notes?: { title: string; body: string; href?: string; link?: string }[];
  /** Slugs of related service pages to link to. */
  related?: string[];
  /** Which form the contact section shows. */
  form?: 'contact' | 'audit';
};

/** "How it works" steps written as plain sentences, shown in the strategy section. */
export const steps = (name: string, intro: string, list: string[]): Landing['framework'] => ({
  name,
  intro,
  phases: list.map((title, i) => ({ when: `Step ${i + 1}`, title, actions: [], deliverable: '' })),
});

export const ONE_TIME_NOTE = 'Starting prices. Your exact fixed price is confirmed in a written proposal. 50% advance, balance by milestones.';
export const MONTHLY_NOTE = 'Monthly fee billed in advance. Initial three-month commitment, then month-to-month: cancel with 30 days’ written notice. Ad spend is paid by you directly to the platforms.';
