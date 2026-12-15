import { faqs, future, manifesto, marqueeItems, partnership, pillarCards, pillars, sectors, stack, stats, steps } from './content';
import { ADDRESS, WHATSAPP2_DISPLAY, WHATSAPP2_LINK, WHATSAPP_DISPLAY, WHATSAPP_LINK } from './site';
import { CONTACT_EMAIL } from './content';

/** Everything on the home page that the admin panel can edit. */
export const defaultHome = {
  hero: {
    eyebrow: '360° E-commerce & Technology Company',
    lines: ['We build, grow,', 'operate & automate', 'your digital'],
    accent: 'business.',
    lede: 'Websites, Shopify stores, apps, marketing, store operations and AI — one accountable team in Karachi, working with brands worldwide.',
  },
  marquee: marqueeItems,
  manifesto,
  pillarCards,
  steps,
  stats,
  pillars,
  partnership,
  future,
  sectors,
  stack,
  faqs,
};
export type HomeContent = typeof defaultHome;

/** Company details and site-wide settings. */
export const defaultSettings = {
  email: CONTACT_EMAIL,
  whatsappDisplay: WHATSAPP_DISPLAY,
  whatsappLink: WHATSAPP_LINK,
  /** Second number; leave empty to hide it. */
  whatsapp2Display: WHATSAPP2_DISPLAY,
  whatsapp2Link: WHATSAPP2_LINK,
  address: ADDRESS.oneLine,
  status: 'Booking new projects',
  social: { instagram: '', facebook: '', linkedin: '', tiktok: '', youtube: '' },
  verification: { google: '', bing: '' },
  /** Extra lines appended to robots.txt, e.g. "Disallow: /drafts/". */
  robotsExtra: '',
  /** Extra absolute or relative URLs to include in sitemap.xml. */
  sitemapExtra: [] as string[],
};
export type SiteSettings = typeof defaultSettings;
