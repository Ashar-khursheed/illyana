import { CONTACT_EMAIL } from './content';

/**
 * Canonical site URL. Set NEXT_PUBLIC_SITE_URL to override (e.g. a staging domain).
 * On Vercel the production domain is picked up automatically if the variable is not set.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'https://www.ilyanadigital.com')
).replace(/\/$/, '');

// Company details as stated in our Privacy Policy and Terms of Service.
export const WHATSAPP_DISPLAY = '+92 320 1241896';
export const WHATSAPP_LINK = 'https://wa.me/923201241896';
export const WHATSAPP2_DISPLAY = '+92 312 7279764';
export const WHATSAPP2_LINK = 'https://wa.me/923127279764';
export const ADDRESS = {
  street: '202, 8/8, 3C, Nazimabad Block 3',
  city: 'Karachi',
  country: 'Pakistan',
  countryCode: 'PK',
  oneLine: '202, 8/8, 3C, Nazimabad Block 3, Karachi, Pakistan',
};

/** One-line positioning: footer of every page and the home page meta description. */
export const POSITIONING =
  'One partner for your whole e-commerce and digital business: websites and stores, custom software and AI tools, automation that makes work faster and simpler, marketing that grows sales, and the day-to-day operations that keep it all running.';

/** Used in marketing copy instead of a city; the office address appears only on Contact and legal pages. */
export const LOCATION_LINE = 'Remote-first · Serving clients worldwide';

export const site = {
  name: 'ilyana Digital',
  legalName: 'ilyana Digital (Private) Limited',
  url: SITE_URL,
  email: CONTACT_EMAIL,
  phone: WHATSAPP_DISPLAY,
  title: 'ilyana Digital — Your 360° E-commerce & Technology Partner',
  tagline: 'We build, grow, operate and automate your digital business.',
  description: POSITIONING,
  locale: 'en_US',
  themeColor: '#F4F3EE',
  accent: '#0E7C5A',
};
