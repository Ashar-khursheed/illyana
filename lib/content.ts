import { bothPrices } from './catalog';

export const CONTACT_EMAIL = 'info@ilyanadigital.com';

export const marqueeItems = ['Websites', 'Shopify Stores', 'Mobile Apps', 'SEO & Ads', 'Store Management', 'Marketplaces', 'AI Agents', 'Automation'];

export const manifesto =
  'Most agencies build a website and disappear. We build it, grow it, run it and automate it — one accountable team for the whole digital side of your business, with a fixed scope and a written price before any work starts.';

export type IconName = 'web' | 'mobile' | 'ai' | 'brand' | 'cloud' | 'growth' | 'store';

/** The four pillars shown on the home page; their service lists come from lib/services.ts. */
export const pillarCards: { group: 'build' | 'grow' | 'operate' | 'automate'; icon: IconName; title: string; body: string; accent?: boolean }[] = [
  { group: 'build', icon: 'web', title: 'Build', body: 'Websites, Shopify stores, mobile apps, brands and UI/UX — fast, SEO-ready and owned by you.' },
  { group: 'grow', icon: 'growth', title: 'Grow', body: 'SEO, Google Ads, Meta and social media run as one system and reported against leads and sales.' },
  { group: 'operate', icon: 'store', title: 'Operate', body: 'We run your store day to day: listings, catalog, marketplaces like Daraz and Amazon, and a dedicated team.' },
  { group: 'automate', icon: 'ai', title: 'Automate', body: 'AI agents and WhatsApp chatbots, product content at scale and automations that remove hours of manual work.', accent: true },
];

export const steps = [
  { when: '01 — Day 0', title: 'Free audit & discovery', body: 'A short call and a look at your store, website or idea. You receive a written proposal with scope, timeline and a fixed price.' },
  { when: '02 — Kick-off', title: 'Plan & design', body: 'Sitemap, structure, designs and tracking plan reviewed with you before production starts.' },
  { when: '03 — Weekly', title: 'Build in the open', body: 'Regular demos, a shared project board and staging links you can click any time.' },
  { when: '04 — Launch', title: 'Launch & hand over', body: 'Speed, SEO and tracking checks, a clean launch, and your team trained on everything.' },
  { when: '05 — Ongoing', title: 'Grow, operate, improve', body: '30-day bug-fix warranty, then marketing, store management or a care plan — whatever your business needs next.' },
];

export const stats = [
  { value: 100, unit: '%', label: 'Final designs, code & content owned by you on full payment' },
  { value: 30, unit: 'd', label: 'Free bug-fix warranty after every launch' },
  { value: 20, unit: '+', label: 'Services under one roof — build, grow, operate, automate' },
  { value: 4, unit: 'h', label: 'Target first response on business days' },
];

export const pillars = [
  { title: 'Fixed scope, fixed price', body: 'Your proposal lists scope, deliverables, timeline and price. Fixed-price projects stay fixed unless the scope changes.' },
  { title: 'Clear payment terms', body: '50% to start, the rest by milestones as agreed, and in full before go-live. No hourly meter running in the background.' },
  { title: 'Your accounts, your ownership', body: 'Ad accounts, pixels, domains and stores stay in your name. Final deliverables are yours once paid in full.' },
  { title: 'NDA on request', body: 'We sign a separate NDA before you share details, and keep your information confidential for 3 years after.' },
  { title: 'No passwords shared', body: 'We work through partner and collaborator access wherever platforms allow it — you can remove it any time.' },
  { title: 'People check AI work', body: 'We use AI to move faster, but a person on our team reviews every client deliverable before it ships.' },
  { title: 'Honest reporting', body: 'Reports come straight from Google, Meta and Shopify. We never promise rankings or ROAS we cannot control.' },
  { title: 'Fair cancellation', body: 'Monthly services have a 3-month minimum, then 30 days notice. Our refund policy is public and simple.' },
];

export const future = [
  { tag: 'AI-native', body: 'Chatbots, product content and automations built into how your business runs — not bolted on later.' },
  { tag: 'Commerce-first', body: 'Stores, marketplaces, couriers and payments engineered for the way your customers actually buy.' },
  { tag: 'Measured', body: 'GA4, pixels and conversion tracking set up correctly from day one, so every rupee and dollar is accountable.' },
  { tag: 'Owned by you', body: 'Your domains, ad accounts, data and code — handed over cleanly, never held hostage.' },
];

export const sectors = [
  { title: 'Fashion & Apparel', body: 'Shopify stores, catalog, Daraz & Instagram sales' },
  { title: 'Beauty & Personal Care', body: 'D2C stores, influencer content, reviews' },
  { title: 'Electronics & Gadgets', body: 'Large catalogs, marketplaces, Shopping ads' },
  { title: 'Home & Lifestyle', body: 'Product content at scale, bundles, COD flows' },
  { title: 'Services & Local Business', body: 'Websites, Google Business Profile, local SEO' },
  { title: 'Startups & SaaS', body: 'Web apps, mobile apps, AI tools and MVPs' },
];

export const stack = ['Shopify', 'Next.js', 'React', 'WordPress', 'Flutter', 'React Native', 'Daraz', 'Amazon', 'Google Ads', 'Meta Ads', 'TikTok Ads', 'GA4', 'WhatsApp Business', 'OpenAI', 'Anthropic', 'Make', 'n8n'];

// Phrased the way people ask Google and AI assistants, so answer engines can quote them directly.
export const faqs = [
  { q: 'How much does a website cost with ilyana Digital?', a: `A landing page starts at ${bothPrices('landing')}, a business website at ${bothPrices('business')} and a Shopify store at ${bothPrices('shopify-starter')}. Every project gets a written proposal with a fixed price before work starts.` },
  { q: 'How much does it cost to build a mobile app?', a: `A cross-platform iOS and Android app starts at ${bothPrices('mobile')} and usually takes 4–6 weeks. A custom e-commerce or web app starts at ${bothPrices('webapp')}.` },
  { q: 'How long does it take to build a website or store?', a: 'A landing page takes 2–4 working days, a business website 5–7 working days, a Shopify starter store 7–10 working days and a growth store 10–15 working days.' },
  { q: 'Do you manage Shopify stores and marketplaces like Daraz and Amazon?', a: `Yes. Store management starts at ${bothPrices('store-starter')}, and marketplace management for Daraz, Amazon or eBay starts at ${bothPrices('marketplace')}.` },
  { q: 'Can you build an AI or WhatsApp chatbot for my business?', a: `Yes. WhatsApp and website AI chatbots start at ${bothPrices('chatbot')} and handle FAQs, order status, lead capture and human handover.` },
  { q: 'How do payments work?', a: 'Projects start with a 50% advance; the balance is paid by milestones and in full before go-live. Monthly services are billed in advance with a 3-month minimum term.' },
  { q: 'Who owns the website, store and ad accounts?', a: 'You do. Ad accounts, pixels, domains and stores stay in your name, and the final deliverables made for you become yours on full payment.' },
  { q: 'Do you guarantee rankings or sales?', a: 'No honest agency can. Results depend on your market, budget, product and platforms. We guarantee the work, the process and transparent reporting.' },
  { q: 'Do you work with international clients?', a: 'Yes. We are based in Karachi, Pakistan and work remotely with clients worldwide, billing in USD, GBP, AED or local currency.' },
];

export const needs = ['Website / store', 'Mobile app', 'Branding & design', 'SEO & ads', 'Store / marketplace management', 'AI & automation'];

export const partnership = {
  title: "We don't just build your website.",
  accent: 'We help run your business.',
  lede:
    "Most agencies hand over a website and disappear. ilyana works as your long-term partner — we build, market, operate and automate the digital side of your business alongside you. Because when you grow, we grow.",
  equation: [
    { you: 'Your idea', us: 'Our effort' },
    { you: 'Your investment', us: 'Our work' },
  ],
  result: 'A business we grow together',
  models: [
    { tag: 'Build & Run', title: 'We build it — and keep it running', body: 'Store, marketing, operations and support handled by one team for one predictable monthly partnership fee.' },
    { tag: 'Revenue share', title: 'Lower upfront, shared success', body: 'For selected projects we reduce the upfront cost in exchange for a share of the revenue the business earns. We only win when you do.' },
    { tag: 'Tech co-founder', title: 'Your technical co-founder', body: 'For the right founders, our team joins as your technology partner for equity — turning your idea into a company, not just an app.' },
  ],
  runs: ['Store & website', 'Marketing & SEO', 'Listings & catalog', 'Marketplaces', 'Customer chat & support', 'Automation & reporting'],
  note: 'Every partnership is tailored. Terms are agreed in writing after a free discovery call.',
};
