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

export const site = {
  name: 'ilyana Digital',
  legalName: 'ilyana Digital (Private) Limited',
  url: SITE_URL,
  email: CONTACT_EMAIL,
  phone: WHATSAPP_DISPLAY,
  title: 'ilyana Digital — 360° E-commerce, Web, Marketing & AI Company',
  tagline: 'We build, grow, operate and automate your digital business.',
  description:
    'ilyana Digital is a 360° e-commerce and technology company. We build websites, Shopify stores, mobile apps and brands; grow them with SEO, ads and social media; run store and marketplace operations; and automate work with AI agents and chatbots.',
  keywords: [
    'e-commerce agency', 'Shopify store development', 'website development company', 'mobile app development',
    'digital marketing agency', 'e-commerce marketing', 'SEO services', 'Google Ads management', 'social media marketing',
    'Shopify store management', 'Daraz store management', 'Amazon marketplace management', 'product listing services',
    'AI chatbot development', 'WhatsApp chatbot', 'business automation', 'branding agency', 'UI UX design',
    'digital agency Karachi', 'web development company Pakistan', 'ilyana Digital',
  ],
  locale: 'en_US',
  themeColor: '#F4F3EE',
  accent: '#0E7C5A',
};
