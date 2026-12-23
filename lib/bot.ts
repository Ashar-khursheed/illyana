import { bareFrom, CatalogItem, priceText, Region } from './catalog';
import { CONTACT_EMAIL } from './content';
import { WHATSAPP2_DISPLAY, WHATSAPP2_LINK, WHATSAPP_DISPLAY, WHATSAPP_LINK } from './site';

/**
 * Free, fully in-browser assistant: keyword intent matching over the site's own knowledge.
 * No paid API — prices come from the live price list, in the visitor's region.
 */

export type Card =
  | { type: 'services' }
  | { type: 'price'; id: string }
  | { type: 'estimator' }
  | { type: 'lead' }
  | { type: 'guarantees' }
  | { type: 'process' };

export type BotReply = { text: string; card?: Card; chips?: string[] };
export type BotContext = { name?: string; email?: string; phone?: string; lastService?: string };
export type BotEnv = { catalog: CatalogItem[]; region: Region };

export const CHIPS = {
  estimate: 'Get a price estimate',
  services: 'What do you offer?',
  timeline: 'How long does it take?',
  trust: 'Why trust ilyana?',
  human: 'Talk to a human',
  process: 'How do you work?',
  payment: 'How do payments work?',
  partner: 'Can we partner?',
  audit: 'Get a free store audit',
};

const START_CHIPS = [CHIPS.estimate, CHIPS.services, CHIPS.audit, CHIPS.human];

/** Catalog item → the service page that explains it. */
export const SERVICE_PAGE: Record<string, string> = {
  landing: 'website-development-company', business: 'website-development-company', care: 'website-development-company',
  'shopify-starter': 'shopify-store-development', 'shopify-growth': 'shopify-store-development', webapp: 'mobile-app-development-company',
  mobile: 'mobile-app-development-company', 'brand-starter': 'branding-agency', 'brand-full': 'branding-agency',
  'social-starter': 'social-media-marketing', 'social-growth': 'social-media-marketing', 'seo-local': 'seo-services', 'seo-ecom': 'seo-services',
  'google-ads': 'google-ads-management', performance: 'digital-marketing-agency', 'growth-360': 'digital-marketing-agency',
  listing: 'product-listing-catalog-management', 'store-starter': 'ecommerce-store-management', 'store-pro': 'ecommerce-store-management',
  marketplace: 'marketplace-management', specialist: 'dedicated-ecommerce-team', audit: 'free-store-audit',
  chatbot: 'ai-agents-chatbots', 'ai-content': 'ai-product-content', automation: 'business-automation', 'custom-ai': 'custom-ai-tools-saas',
};

const has = (text: string, words: string[]) =>
  words.reduce((n, w) => n + (new RegExp(`(^|[^a-z])${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^a-z]|$)`).test(text) ? 1 : 0), 0);

// Order matters: more specific phrases are checked first ("store management" before "store").
const SERVICE_WORDS: [string, string[]][] = [
  ['audit', ['audit', 'review my store', 'check my store', 'store review']],
  ['marketplace', ['daraz', 'amazon', 'ebay', 'marketplace', 'marketplaces']],
  ['store-starter', ['store management', 'manage my store', 'run my store', 'manage store', 'inventory', 'store manager']],
  ['specialist', ['dedicated', 'outsource', 'staff', 'team member', 'full-time', 'full time', 'virtual assistant']],
  ['ai-content', ['product descriptions', 'product content', 'ai content', 'descriptions']],
  ['listing', ['product listing', 'listing', 'listings', 'catalog', 'upload products', 'product upload']],
  ['performance', ['ecommerce marketing', 'e-commerce marketing', 'store marketing', 'shopify marketing', 'more sales', 'increase sales', 'performance marketing', 'roas']],
  ['google-ads', ['google ads', 'sem', 'ppc', 'shopping ads', 'pmax', 'search ads']],
  ['social-starter', ['social media', 'instagram', 'tiktok', 'facebook page', 'linkedin', 'reels', 'posts', 'content creation']],
  ['growth-360', ['360', 'full marketing', 'everything marketing', 'account manager']],
  ['landing', ['landing page', 'landing', 'one page', 'one-page', 'single page']],
  ['automation', ['automation', 'automate', 'courier booking', 'google sheets', 'sheets', 'workflow', 'zapier', 'n8n']],
  ['chatbot', ['chatbot', 'chat bot', 'bot', 'whatsapp bot', 'ai agent', 'agent']],
  ['custom-ai', ['ai tool', 'custom ai', 'gpt', 'llm', 'machine learning', 'ai saas', 'ai']],
  ['shopify-starter', ['ecommerce', 'e-commerce', 'online store', 'store', 'shop', 'shopify', 'woocommerce', 'sell online']],
  ['webapp', ['web app', 'webapp', 'saas', 'portal', 'dashboard', 'crm', 'erp', 'software', 'platform', 'mvp', 'booking system']],
  ['brand-starter', ['logo', 'brand', 'branding', 'identity', 'ui', 'ux', 'ui/ux', 'figma', 'graphic design']],
  ['seo-local', ['seo', 'google ranking', 'ranking', 'rank', 'traffic', 'google maps', 'google business']],
  ['performance', ['marketing', 'digital marketing', 'ads', 'facebook ads', 'meta ads', 'advertising', 'leads']],
  ['care', ['maintenance', 'maintain', 'care plan', 'support plan', 'hosting']],
  ['mobile', ['mobile app', 'mobile', 'app', 'apps', 'android', 'ios', 'iphone', 'flutter', 'react native', 'play store', 'app store']],
  ['business', ['website', 'web site', 'site', 'wordpress', 'cms', 'blog', 'company website', 'web']],
];

const INTENTS: Record<string, string[]> = {
  greet: ['hi', 'hello', 'hey', 'hiya', 'good morning', 'good evening', 'salam', 'assalam', 'aoa', 'yo'],
  thanks: ['thanks', 'thank you', 'thx', 'appreciate', 'great', 'awesome', 'perfect', 'cool', 'shukriya'],
  bye: ['bye', 'goodbye', 'see you', 'that is all', "that's all", 'nothing else'],
  partnership: ['partner', 'partners', 'partnership', 'equity', 'revenue share', 'co-founder', 'cofounder', 'invest', 'investment', 'investor', 'run my business', 'run the business', 'joint venture', 'long term', 'together'],
  cheap: ['cheap', 'cheaper', 'discount', 'low budget', 'small budget', 'tight budget', 'affordable', 'lower price', 'budget is low', 'limited budget', 'low cost'],
  pricing: ['price', 'pricing', 'cost', 'costs', 'how much', 'rate', 'rates', 'budget', 'quote', 'estimate', 'charge', 'charges', 'fee', 'fees', 'expensive', 'afford', '$', 'usd', 'pkr', 'rupees', 'dollars', 'kitna', 'kitne'],
  timeline: ['how long', 'timeline', 'deadline', 'weeks', 'days', 'months', 'how fast', 'urgent', 'asap', 'quickly', 'turnaround', 'when can'],
  process: ['process', 'how do you work', 'how does it work', 'steps', 'method', 'approach'],
  trust: ['trust', 'guarantee', 'guarantees', 'warranty', 'ownership', 'own the code', 'source code', 'nda', 'safe', 'secure', 'legit', 'reliable', 'scam', 'why you', 'why ilyana', 'why should'],
  refund: ['refund', 'refunds', 'cancel', 'cancellation', 'money back'],
  payment: ['payment', 'payments', 'pay', 'milestone', 'milestones', 'advance', 'upfront', 'installment', 'invoice', 'deposit', 'bank transfer'],
  services: ['services', 'service', 'what do you do', 'what do you offer', 'what can you', 'offer', 'capabilities', 'expertise'],
  contact: ['contact', 'call', 'meeting', 'meet', 'human', 'person', 'someone', 'talk', 'speak', 'phone', 'number', 'whatsapp', 'email you', 'reach', 'consultation', 'book'],
  support: ['support', 'after launch', 'bug', 'bugs', 'updates', 'fix'],
  about: ['who are you', 'about you', 'about ilyana', 'company', 'location', 'located', 'office', 'address', 'where are you', 'karachi', 'pakistan', 'country'],
  portfolio: ['portfolio', 'previous work', 'past work', 'case study', 'case studies', 'samples', 'examples', 'clients', 'past projects', 'your work'],
};

const EMAIL_RE = /[\w.+-]+@[\w-]+\.[\w.-]+/;
/** A phone / WhatsApp number: optional +, then 7–15 digits with spaces, dashes or brackets. */
export const PHONE_RE = /(?:\+|00)?\d[\d\s().-]{6,18}\d/;
export const phoneDigits = (s: string) => s.replace(/\D/g, '');
const NAME_RE = /\b(?:my name is|i am|i'm|this is|name's)\s+([a-z][a-z'-]{1,30}(?:\s+[a-z][a-z'-]{1,30})?)/i;
const cap = (s: string) => s.replace(/\b\w/g, c => c.toUpperCase());

export function detectService(text: string) {
  for (const [id, words] of SERVICE_WORDS) if (has(text, words)) return id;
  return undefined;
}

function topIntent(text: string) {
  let best: string | undefined;
  let score = 0;
  for (const [intent, words] of Object.entries(INTENTS)) {
    const s = has(text, words);
    if (s > score) { best = intent; score = s; }
  }
  return best;
}

export const WELCOME: BotReply = {
  text: "Hi, I'm **Ila** — ilyana's assistant. 👋\nWe build, grow, run and automate online businesses. I can give you a **price estimate in 3 taps**, book a **free store audit**, or connect you with a person.",
  chips: START_CHIPS,
};

/** Produces the next assistant reply and updates the shared context in place. */
export function reply(input: string, ctx: BotContext, env: BotEnv): BotReply {
  const text = input.toLowerCase().trim();
  const find = (id?: string) => env.catalog.find(c => c.id === id);
  const startText = (c: CatalogItem) => bareFrom(priceText(c, env.region));
  const link = (id: string) => (SERVICE_PAGE[id] ? ` [See details →](/${SERVICE_PAGE[id]})` : '');

  // ---- Lead details typed straight into the chat ----
  const email = input.match(EMAIL_RE)?.[0];
  const name = input.match(NAME_RE)?.[1];
  if (name) ctx.name = cap(name);
  const phoneMatch = input.replace(EMAIL_RE, ' ').match(PHONE_RE)?.[0];
  const phone = phoneMatch && phoneDigits(phoneMatch).length >= 10 && phoneDigits(phoneMatch).length <= 15 ? phoneMatch.trim() : undefined;
  if (phone) ctx.phone = phone;
  if (email) ctx.email = email;
  if (email || phone) {
    const noted = [email, phone].filter(Boolean).map(v => `**${v}**`).join(' and ');
    const ask = !ctx.phone ? ' Could you also share your **WhatsApp number**? It is the fastest way to reach you.'
      : !ctx.email ? ' Could you also share your **email** for the written proposal?' : '';
    return { text: `Thanks${ctx.name ? `, ${ctx.name}` : ''}! ✅ I've noted ${noted}. A senior lead will get back to you within 4 business hours.${ask}`, chips: ask ? undefined : [CHIPS.estimate, CHIPS.process] };
  }

  if (text === CHIPS.estimate.toLowerCase()) {
    return { text: "Let's get you a ballpark. Pick your project type and any extras — about **3 taps**. 👇", card: { type: 'estimator' } };
  }
  if (text === CHIPS.audit.toLowerCase()) {
    return { text: 'Our **free 40-point audit** checks your store’s speed, SEO, product pages, checkout and tracking — then we walk you through it on a call. [Request it here →](/free-store-audit)', chips: [CHIPS.human, CHIPS.estimate] };
  }

  const service = detectService(text);
  const intent = topIntent(text);
  if (service) ctx.lastService = service;

  if (intent === 'pricing' || (intent === 'cheap' && service)) {
    const c = find(service ?? ctx.lastService);
    if (c) {
      return {
        text: `**${c.name}** starts at **${startText(c)}** (${c.timeline}). Your exact price comes in a written proposal before any work starts.${link(c.id)}`,
        card: { type: 'price', id: c.id },
        chips: [CHIPS.estimate, CHIPS.payment, CHIPS.human],
      };
    }
    return { text: "Let's get you a ballpark. Pick your project type and any extras — about **3 taps**. 👇", card: { type: 'estimator' } };
  }

  switch (intent) {
    case 'partnership':
      return {
        text: "Yes — we don't just build websites, **we help run your business**. Your idea, our effort. Your investment, our work.\n- **Build & Run:** store, marketing and operations for one monthly fee\n- **Revenue share:** lower upfront cost for selected projects\n- **Tech co-founder:** for the right founders, we join for equity\nEvery partnership is agreed in writing after a free call.",
        chips: [CHIPS.human, CHIPS.estimate],
      };
    case 'cheap':
      return {
        text: 'Working with a tighter budget is common. We usually suggest:\n- Start with a **landing page** or **Shopify starter store** and grow in phases\n- Use a proven theme instead of fully custom\n- Add marketing once the store converts\nWant a quick estimate?',
        chips: [CHIPS.estimate, CHIPS.human],
      };
    case 'timeline': {
      const c = find(service ?? ctx.lastService);
      return {
        text: c
          ? `**${c.name}** usually takes **${c.timeline}**, once content and access are ready.${link(c.id)}`
          : 'Typical timelines:\n- Landing page: **2–4 working days**\n- Business website: **5–7 working days**\n- Shopify store: **7–15 working days**\n- Mobile app: **4–6 weeks**',
        chips: [CHIPS.estimate, CHIPS.process, CHIPS.human],
      };
    }
    case 'process':
      return { text: "Here's how every project runs — from first call to launch:", card: { type: 'process' }, chips: [CHIPS.timeline, CHIPS.payment, CHIPS.estimate] };
    case 'trust':
      return { text: 'Fair question. These come straight from our published [Terms of Service](/terms-of-service):', card: { type: 'guarantees' }, chips: [CHIPS.payment, CHIPS.estimate, CHIPS.human] };
    case 'refund':
      return {
        text: 'Our refund policy is simple:\n- Cancel before work starts: advance refunded minus 10% admin cost\n- After work starts: unused advance above work done is refunded\n- Monthly services: paid months are non-refundable; after the initial three months, cancel with 30 days’ written notice\n[Read the full policy →](/refund-and-cancellation-policy)',
        chips: [CHIPS.payment, CHIPS.human],
      };
    case 'payment':
      return {
        text: 'Payments are simple:\n- Projects: **50% advance**, the rest by milestones and in full before go-live\n- Monthly services: billed in advance, **initial three-month commitment**, then month-to-month (30 days’ written notice)\n- Bank transfer, approved wallets, Payoneer or Wise — in USD, GBP, AED or PKR',
        chips: [CHIPS.estimate, CHIPS.trust, CHIPS.human],
      };
    case 'services':
      return { text: 'We cover four areas — **Build, Grow, Operate, Automate**. Tap one to see starting prices:', card: { type: 'services' } };
    case 'contact':
      return { text: `Of course — a real person will reply. Leave your details below, message us on WhatsApp at [${WHATSAPP_DISPLAY}](${WHATSAPP_LINK}) or [${WHATSAPP2_DISPLAY}](${WHATSAPP2_LINK}), or email **${CONTACT_EMAIL}**.`, card: { type: 'lead' } };
    case 'support': {
      const care = find('care');
      return { text: `Every development project includes a **30-day free bug-fix warranty**.${care ? ` After that, a care plan starts at **${startText(care)}** for updates, backups, uptime and small fixes.` : ''}`, chips: [CHIPS.trust, CHIPS.human] };
    }
    case 'about':
      return { text: `**ilyana Digital (Private) Limited** is a 360° e-commerce and technology company. Remote-first, serving clients worldwide. [About us →](/about)`, chips: [CHIPS.services, CHIPS.human] };
    case 'portfolio':
      return { text: "Many client projects are under NDA, so we share relevant case studies on a call, matched to your industry. [See the kind of work we do →](/work)", chips: [CHIPS.human, CHIPS.estimate] };
    case 'greet':
      return { text: `Hey${ctx.name ? ` ${ctx.name}` : ''}! 👋 What are you working on — a new store, more sales, or saving time with AI?`, chips: START_CHIPS };
    case 'thanks':
      return { text: "You're welcome! 😊 Anything else I can help with?", chips: [CHIPS.estimate, CHIPS.human] };
    case 'bye':
      return { text: "It was great chatting! Tap **End chat** at the top and our team will have this conversation. 👋", chips: [CHIPS.human] };
  }

  const c = find(service);
  if (c) {
    return {
      text: `**${c.name}** — ${c.includes}. Starts at **${startText(c)}**, ${c.timeline}.${link(c.id)}`,
      card: { type: 'price', id: c.id },
      chips: [CHIPS.estimate, CHIPS.timeline, CHIPS.human],
    };
  }

  if (name) return { text: `Nice to meet you, ${ctx.name}! 👋 What are you looking for?`, chips: START_CHIPS };

  return { text: "I'm not 100% sure I got that. I can help with **services, prices, timelines and how we work** — or connect you with a person who can answer anything.", chips: START_CHIPS };
}
