import { faqs, future, manifesto, marqueeItems, partnership, pillarCards, pillars, sectors, stack, stats, steps } from './content';
import { ADDRESS, WHATSAPP2_DISPLAY, WHATSAPP2_LINK, WHATSAPP_DISPLAY, WHATSAPP_LINK } from './site';
import { CONTACT_EMAIL } from './content';

/** Everything on the home page that the admin panel can edit. */
export const defaultHome = {
  hero: {
    eyebrow: 'Now onboarding new clients for Q1 2027',
    lines: ['Your 360°', 'e-commerce', ''],
    accent: 'partner.',
    lede: 'We build your store, grow your sales and run your day-to-day operations, with AI doing the heavy lifting. If your business has a problem, we can build the tool, store, software or automation that solves it. One accountable team, worldwide.',
    trust: '9+ years in e-commerce · Stores built and run in the UK, US, UAE, Saudi, Qatar and PK · Fixed price, clear terms',
  },
  /** Client names shown above the platforms strip (swap for logos once each client approves). */
  clients: ['Chase Department Stores', 'NFM Jackets', 'Horeca Store', 'The Mothercare PK', 'Swiss Miss PK'],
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
  /** Calendly or similar; the Contact page shows a booking box when set. */
  bookingUrl: '' as string,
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
