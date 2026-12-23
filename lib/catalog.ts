/**
 * The single price list for the whole site: pricing page, service pages, chatbot and schema.
 * PKR prices come from "ilyana Digital - Pricing (PKR)". USD prices are the Global equivalents.
 */
export type Region = 'global' | 'pk';
export type Group = 'build' | 'grow' | 'operate' | 'automate';

export type Money = {
  /** Display text, e.g. "PKR 95,000", "From $3,750", "$2–5". */
  label: string;
  /** Extra text after the price, e.g. "/month", "per SKU", "or 15% of ad spend". */
  suffix?: string;
  /** Lowest number in the price, for schema and the chat estimator. */
  min: number;
};

export type CatalogItem = {
  id: string;
  group: Group;
  name: string;
  includes: string;
  timeline: string;
  usd: Money;
  pkr: Money;
};

export const groups: { id: Group; name: string; tagline: string; billing: string }[] = [
  { id: 'build', name: 'Build', tagline: 'Websites, stores, apps and brands', billing: 'One-time' },
  { id: 'grow', name: 'Grow', tagline: 'Marketing that brings customers', billing: 'Monthly · ad spend not included' },
  { id: 'operate', name: 'Operate', tagline: 'We run your e-commerce for you', billing: 'Monthly' },
  { id: 'automate', name: 'Automate', tagline: 'AI and automation that save hours', billing: 'Project + monthly' },
];

const mo = '/month';

export const catalog: CatalogItem[] = [
  // ---------- Build (one-time) ----------
  { id: 'landing', group: 'build', name: 'Landing Page', includes: '1 page, copy, WhatsApp button, form, GA4 + Pixel, basic SEO', timeline: '2–4 working days', usd: { label: '$375', min: 375 }, pkr: { label: 'PKR 45,000', min: 45000 } },
  { id: 'business', group: 'build', name: 'Business Website', includes: 'Up to 8 pages, blog, on-page SEO, Google Business Profile setup', timeline: '5–7 working days', usd: { label: '$1,000', min: 1000 }, pkr: { label: 'PKR 95,000', min: 95000 } },
  { id: 'shopify-starter', group: 'build', name: 'Shopify Store – Starter', includes: 'Theme setup + customisation, up to 50 products uploaded, COD + courier app, payment gateway, basic SEO', timeline: '7–10 working days', usd: { label: '$750', min: 750 }, pkr: { label: 'PKR 85,000', min: 85000 } },
  { id: 'shopify-growth', group: 'build', name: 'Shopify Store – Growth', includes: 'Custom design, up to 300 products, filters, reviews, abandoned-cart flows, speed optimisation', timeline: '10–15 working days', usd: { label: '$1,500', min: 1500 }, pkr: { label: 'PKR 175,000', min: 175000 } },
  { id: 'webapp', group: 'build', name: 'Custom E-commerce / Web App', includes: 'Quoted based on scope', timeline: '3–4 weeks', usd: { label: 'From $3,750', min: 3750 }, pkr: { label: 'From PKR 350,000', min: 350000 } },
  { id: 'mobile', group: 'build', name: 'Mobile App (iOS + Android)', includes: 'Quoted based on scope', timeline: '4–6 weeks', usd: { label: 'From $3,000', min: 3000 }, pkr: { label: 'From PKR 600,000', min: 600000 } },
  { id: 'brand-starter', group: 'build', name: 'Brand Identity – Starter', includes: 'Logo, colours, fonts, social kit', timeline: '3–5 working days', usd: { label: '$500', min: 500 }, pkr: { label: 'PKR 40,000', min: 40000 } },
  { id: 'brand-full', group: 'build', name: 'Brand Identity – Full', includes: 'Strategy, logo system, brand guide, packaging/social templates', timeline: '7–10 working days', usd: { label: '$1,200', min: 1200 }, pkr: { label: 'PKR 105,000', min: 105000 } },
  { id: 'care', group: 'build', name: 'Website Care Plan', includes: 'Updates, backups, uptime, small fixes', timeline: 'Monthly', usd: { label: '$75', suffix: mo, min: 75 }, pkr: { label: 'PKR 20,000', suffix: mo, min: 20000 } },

  // ---------- Grow (monthly, ad spend not included) ----------
  { id: 'social-starter', group: 'grow', name: 'Social Media – Starter', includes: '2 platforms, 14 posts + 4 reels, captions', timeline: 'Monthly', usd: { label: '$300', suffix: mo, min: 300 }, pkr: { label: 'PKR 40,000', suffix: mo, min: 40000 } },
  { id: 'social-growth', group: 'grow', name: 'Social Media – Growth', includes: '3 platforms, 20 posts + 8 reels, Meta ads management (up to PKR 200k / $1,000 spend)', timeline: 'Monthly', usd: { label: '$600', suffix: mo, min: 600 }, pkr: { label: 'PKR 80,000', suffix: mo, min: 80000 } },
  { id: 'seo-local', group: 'grow', name: 'SEO – Local / Starter', includes: 'Google Business Profile, 10 keywords, on-page, 2 blogs, monthly report', timeline: 'Monthly', usd: { label: '$300', suffix: mo, min: 300 }, pkr: { label: 'PKR 40,000', suffix: mo, min: 40000 } },
  { id: 'seo-ecom', group: 'grow', name: 'SEO – E-commerce', includes: 'Technical SEO, product/collection SEO, 4 blogs, links, 30 keywords', timeline: 'Monthly', usd: { label: '$650', suffix: mo, min: 650 }, pkr: { label: 'PKR 85,000', suffix: mo, min: 85000 } },
  { id: 'google-ads', group: 'grow', name: 'Google Ads / SEM', includes: 'Search, Shopping, PMax, conversion tracking', timeline: 'Monthly', usd: { label: '$250', suffix: '/month or 15% of spend (whichever is higher)', min: 250 }, pkr: { label: 'PKR 30,000', suffix: '/month or 15% of spend (whichever is higher)', min: 30000 } },
  { id: 'performance', group: 'grow', name: 'Performance Marketing (Meta + Google)', includes: 'Both channels, creatives, weekly report, ROAS focus', timeline: 'Monthly', usd: { label: '$600', suffix: '/month or 15% of spend (whichever is higher)', min: 600 }, pkr: { label: 'PKR 80,000', suffix: '/month or 15% of spend (whichever is higher)', min: 80000 } },
  { id: 'growth-360', group: 'grow', name: '360 Growth (SEO + Social + Ads)', includes: 'Everything above + dedicated account manager', timeline: 'Monthly', usd: { label: '$1,500', suffix: mo, min: 1500 }, pkr: { label: 'PKR 200,000', suffix: mo, min: 200000 } },

  // ---------- Operate (monthly) ----------
  { id: 'listing', group: 'operate', name: 'Product Listing – per SKU', includes: 'Title, description, SEO meta, attributes, image editing (price depends on complexity)', timeline: 'Per batch', usd: { label: '$2–5', suffix: 'per SKU', min: 2 }, pkr: { label: 'PKR 250–600', suffix: 'per SKU', min: 250 } },
  { id: 'store-starter', group: 'operate', name: 'Store Management – Starter', includes: 'Up to 100 new SKUs, inventory/price updates, collections, banners, QC', timeline: 'Monthly', usd: { label: '$450', suffix: mo, min: 450 }, pkr: { label: 'PKR 60,000', suffix: mo, min: 60000 } },
  { id: 'store-pro', group: 'operate', name: 'Store Management – Pro', includes: 'Up to 300 SKUs, Daraz/marketplace sync, sale setups, reporting', timeline: 'Monthly', usd: { label: '$900', suffix: mo, min: 900 }, pkr: { label: 'PKR 120,000', suffix: mo, min: 120000 } },
  { id: 'marketplace', group: 'operate', name: 'Marketplace Management', includes: 'Daraz, Amazon or eBay: listings, campaigns, vouchers, account health', timeline: 'Monthly', usd: { label: '$350', suffix: '/month + 3% of sales', min: 350 }, pkr: { label: 'PKR 40,000', suffix: '/month + 3% of sales', min: 40000 } },
  { id: 'specialist', group: 'operate', name: 'Dedicated E-commerce Specialist', includes: 'Full-time trained resource, quality-checked by our team', timeline: 'Monthly', usd: { label: '$1,000', suffix: mo, min: 1000 }, pkr: { label: 'PKR 140,000', suffix: mo, min: 140000 } },
  { id: 'audit', group: 'operate', name: 'Shopify Store Audit', includes: '40-point audit report + call', timeline: '2–3 working days', usd: { label: 'Free', suffix: '· $120 detailed', min: 0 }, pkr: { label: 'Free', suffix: '· PKR 15,000 detailed', min: 0 } },

  // ---------- Automate ----------
  { id: 'chatbot', group: 'automate', name: 'WhatsApp / Website AI Chatbot', includes: 'FAQs, order status, lead capture, human handover', timeline: '1–2 weeks', usd: { label: 'From $750', suffix: '+ $75/month', min: 750 }, pkr: { label: 'From PKR 90,000', suffix: '+ PKR 10,000/month', min: 90000 } },
  { id: 'ai-content', group: 'automate', name: 'AI Product Content (bulk)', includes: 'AI + human QC titles, descriptions, meta', timeline: 'Per batch', usd: { label: '$0.75–1.50', suffix: 'per SKU', min: 0.75 }, pkr: { label: 'PKR 80–200', suffix: 'per SKU', min: 80 } },
  { id: 'automation', group: 'automate', name: 'Business Automation', includes: 'Orders → Sheets/CRM, courier booking, auto-reports', timeline: '1–2 weeks', usd: { label: 'From $500', min: 500 }, pkr: { label: 'From PKR 60,000', min: 60000 } },
  { id: 'custom-ai', group: 'automate', name: 'Custom AI Tool / Agent', includes: 'Quoted based on scope', timeline: '3–6 weeks', usd: { label: 'From $2,000', min: 2000 }, pkr: { label: 'From PKR 250,000', min: 250000 } },
];

export const item = (id: string) => {
  const found = catalog.find(c => c.id === id);
  if (!found) throw new Error(`Unknown catalog item: ${id}`);
  return found;
};

export const money = (c: CatalogItem, region: Region) => (region === 'pk' ? c.pkr : c.usd);

/** "$1,000" or "PKR 95,000/month" — the full price line for one region. */
export const priceText = (c: CatalogItem, region: Region) => {
  const m = money(c, region);
  return m.suffix ? `${m.label}${m.suffix.startsWith('/') ? '' : ' '}${m.suffix}` : m.label;
};

/** Price text without its own "From", for sentences and labels that already say "from" / "starts at". */
export const bareFrom = (text: string) => text.replace(/^from\s+/i, '');

/** "a, b (up to $1,000), c" → bullets. Commas inside numbers such as 1,000 do not split. */
export const includesList = (text: string) => text.split(/,(?!\d{3}(?!\d))\s*/).map(x => x.trim()).filter(Boolean);

/** Both currencies in one sentence, for text read by search engines and answer engines. */
export const bothPrices = (id: string) => {
  const c = item(id);
  return `${bareFrom(priceText(c, 'global'))} (${bareFrom(priceText(c, 'pk'))} in Pakistan)`;
};
