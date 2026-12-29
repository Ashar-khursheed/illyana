import { defaultWork, type WorkItem } from './work-seed';
import { cache } from 'react';
import { RowDataPacket } from 'mysql2/promise';
import { catalog as seedCatalog, CatalogItem, Group, Money } from './catalog';
import { parseJson, query, safeRead } from './db';
import { defaultHome, defaultSettings, HomeContent, SiteSettings } from './home';
import { landings as seedLandings } from './landings';
import type { Landing } from './landing-types';
import { legalSeed } from './legal-seed';
import { blogSeed } from './blog-seed';

/** Data for the public site. Every getter reads MySQL and falls back to the built-in content. */

export type LegalPage = { slug: string; title: string; body: string; updatedAt: string };
export type Post = {
  id: number; slug: string; title: string; excerpt: string; body: string; coverUrl: string; author: string;
  tags: string[]; status: 'draft' | 'published'; publishedAt: string | null; seoTitle: string; seoDescription: string; updatedAt: string;
};
export type SeoMeta = {
  path: string; title: string; description: string; ogImage: string; canonical: string;
  noindex: boolean; inSitemap: boolean; priority: number; changefreq: string;
};
export type SiteScript = { id: number; name: string; placement: 'head' | 'body_start' | 'body_end'; category: 'necessary' | 'analytics' | 'advertising' | 'functional'; code: string; active: boolean; sort: number };

const SEED_DATE = '2026-12-15T00:00:00.000Z';
const iso = (d: unknown) => (d instanceof Date ? d.toISOString() : d ? new Date(String(d)).toISOString() : SEED_DATE);

const seedPosts: Post[] = blogSeed.map((p, i) => ({
  id: i + 1, slug: p.slug, title: p.title, excerpt: p.excerpt, body: p.body, coverUrl: '', author: 'ilyana Digital',
  tags: p.tags.split(',').map(t => t.trim()), status: 'published', publishedAt: SEED_DATE, seoTitle: '', seoDescription: '', updatedAt: SEED_DATE,
}));

// ---------- settings ----------
async function readSetting<T>(key: string, fallback: T): Promise<T> {
  const rows = await query<RowDataPacket>('SELECT v FROM settings WHERE k = ?', [key]);
  return rows[0] ? mergeDefaults(fallback, parseJson<T>(rows[0].v, fallback)) : fallback;
}

/** Saved values win, but fields added to the defaults later (e.g. a new hero line) still appear. */
function mergeDefaults<T>(defaults: T, saved: T): T {
  const isObj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v);
  const out: Record<string, unknown> = { ...(defaults as Record<string, unknown>) };
  for (const [k, v] of Object.entries(saved as Record<string, unknown>)) {
    out[k] = isObj(v) && isObj(out[k]) ? { ...(out[k] as Record<string, unknown>), ...v } : v;
  }
  return out as T;
}
export const getSettings = cache(() => safeRead<SiteSettings>(() => readSetting('site', defaultSettings), defaultSettings));
export const getHome = cache(() => safeRead<HomeContent>(() => readSetting('home', defaultHome), defaultHome));

// ---------- services ----------
export const rowToLanding = (r: RowDataPacket): Landing => ({ ...parseJson<Landing>(r.data, {} as Landing), slug: r.slug, group: r.grp });
export const getServices = cache(() => safeRead<Landing[]>(async () => {
  const rows = await query('SELECT slug, grp, data FROM services WHERE published = 1 ORDER BY sort, slug');
  return rows.length ? rows.map(rowToLanding) : seedLandings;
}, seedLandings));
/** When each service page's content last changed, for the sitemap. */
export const getServiceDates = cache(() => safeRead<Record<string, string>>(async () => {
  const rows = await query('SELECT slug, updated_at FROM services');
  return Object.fromEntries(rows.map(r => [r.slug, iso(r.updated_at)]));
}, {}));
export const getService = async (slug: string) => (await getServices()).find(s => s.slug === slug);

// ---------- price catalog ----------
export const rowToItem = (r: RowDataPacket): CatalogItem => ({
  id: r.id, group: r.grp as Group, name: r.name, includes: r.includes, timeline: r.timeline,
  usd: parseJson<Money>(r.usd, { label: '', min: 0 }), pkr: parseJson<Money>(r.pkr, { label: '', min: 0 }),
});
export const getCatalog = cache(() => safeRead<CatalogItem[]>(async () => {
  const rows = await query('SELECT * FROM price_items WHERE active = 1 ORDER BY sort, id');
  return rows.length ? rows.map(rowToItem) : seedCatalog;
}, seedCatalog));

// ---------- legal ----------
const seedLegal: LegalPage[] = legalSeed.map(l => ({ ...l, updatedAt: SEED_DATE }));
export const getLegalPages = cache(() => safeRead<LegalPage[]>(async () => {
  const rows = await query('SELECT slug, title, body, updated_at FROM legal_pages WHERE published = 1 ORDER BY slug');
  return rows.length ? rows.map(r => ({ slug: r.slug, title: r.title, body: r.body, updatedAt: iso(r.updated_at) })) : seedLegal;
}, seedLegal));
export const getLegalPage = async (slug: string) => (await getLegalPages()).find(l => l.slug === slug);

// ---------- blog ----------
export const rowToPost = (r: RowDataPacket): Post => ({
  id: r.id, slug: r.slug, title: r.title, excerpt: r.excerpt, body: r.body, coverUrl: r.cover_url, author: r.author,
  tags: String(r.tags || '').split(',').map((t: string) => t.trim()).filter(Boolean), status: r.status,
  publishedAt: r.published_at ? iso(r.published_at) : null, seoTitle: r.seo_title, seoDescription: r.seo_description || '', updatedAt: iso(r.updated_at),
});
export const getPublishedPosts = cache(() => safeRead<Post[]>(async () => {
  const rows = await query("SELECT * FROM posts WHERE status = 'published' AND (published_at IS NULL OR published_at <= NOW()) ORDER BY published_at DESC, id DESC");
  return rows.map(rowToPost);
}, seedPosts));
export const getPost = async (slug: string) => (await getPublishedPosts()).find(p => p.slug === slug);

// ---------- SEO overrides ----------
export const rowToSeo = (r: RowDataPacket): SeoMeta => ({
  path: r.path, title: r.title, description: r.description || '', ogImage: r.og_image, canonical: r.canonical,
  noindex: !!r.noindex, inSitemap: !!r.in_sitemap, priority: Number(r.priority), changefreq: r.changefreq,
});
export const getSeoMap = cache(() => safeRead<Record<string, SeoMeta>>(async () => {
  const rows = await query('SELECT * FROM seo_meta');
  return Object.fromEntries(rows.map(r => [r.path, rowToSeo(r)]));
}, {}));
export const getSeo = async (path: string) => (await getSeoMap())[path];

// ---------- head / body scripts ----------
export const rowToScript = (r: RowDataPacket): SiteScript => ({
  id: r.id, name: r.name, placement: r.placement, category: r.category, code: r.code, active: !!r.active, sort: r.sort,
});
export const getScripts = cache(() => safeRead<SiteScript[]>(async () => {
  const rows = await query('SELECT * FROM scripts WHERE active = 1 ORDER BY sort, id');
  return rows.map(rowToScript);
}, []));

// ---------- work / portfolio (Admin → Pages → Work) ----------
export type { WorkItem } from './work-seed';
/** Saved portfolio from the admin; the built-in client list until the admin saves one. */
export const getWork = cache(() => safeRead<WorkItem[]>(async () => {
  const rows = await query('SELECT v FROM settings WHERE k = ?', ['work']);
  const saved = rows[0] ? parseJson<WorkItem[]>(rows[0].v, []) : [];
  return saved.length ? saved : defaultWork;
}, defaultWork));
