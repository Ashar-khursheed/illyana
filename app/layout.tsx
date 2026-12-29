import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { site } from '@/lib/site';
import { getSettings } from '@/lib/data';
import { CONSENT_DEFAULTS_JS, GTM_ID, GTM_JS } from '@/lib/consent-defaults';

// Self-hosted so builds never depend on reaching Google Fonts.
const sans = localFont({ src: './fonts/inter-tight.woff2', weight: '100 900', variable: '--font-sans', display: 'swap' });
const serif = localFont({
  src: [
    { path: './fonts/instrument-serif-regular.woff2', weight: '400', style: 'normal' },
    { path: './fonts/instrument-serif-italic.woff2', weight: '400', style: 'italic' },
  ],
  variable: '--font-serif',
  display: 'swap',
});
const mono = localFont({ src: './fonts/jetbrains-mono.woff2', weight: '100 800', variable: '--font-mono', display: 'swap' });

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  return {
    metadataBase: new URL(site.url),
    title: { default: site.title, template: `%s | ${site.name}` },
    description: site.description,
    applicationName: site.name,
    authors: [{ name: site.legalName, url: site.url }],
    creator: site.legalName,
    publisher: site.legalName,
    category: 'technology',
    openGraph: { type: 'website', siteName: site.name, locale: site.locale, title: site.title, description: site.description },
    twitter: { card: 'summary_large_image', title: site.title, description: site.description },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
    },
    // Search Console / Bing Webmaster verification codes can be set in Admin → SEO; the Google default is our own property.
    verification: {
      google: settings.verification.google || 'XMHPSoiKOfochq2zABoo5aE6hNR0N_9yYg79v9dRj80',
      other: settings.verification.bing ? { 'msvalidate.01': settings.verification.bing } : undefined,
    },
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: '48x48' },
        { url: '/icon.svg', type: 'image/svg+xml' },
        { url: '/icon-192.png', type: 'image/png', sizes: '192x192' },
        { url: '/icon-512.png', type: 'image/png', sizes: '512x512' },
      ],
      apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
    },
    manifest: '/manifest.webmanifest',
    other: { 'msapplication-TileColor': site.themeColor },
  };
}

export const viewport: Viewport = { themeColor: site.themeColor, colorScheme: 'light' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`js ${sans.variable} ${serif.variable} ${mono.variable}`}>
      <head>
        {/* 1. Consent Mode defaults (denied until the visitor chooses), 2. Google Tag Manager. */}
        <script dangerouslySetInnerHTML={{ __html: CONSENT_DEFAULTS_JS }} />
        <script dangerouslySetInnerHTML={{ __html: GTM_JS }} />
      </head>
      <body>
        <noscript><iframe src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`} height="0" width="0" style={{ display: 'none', visibility: 'hidden' }} title="Google Tag Manager" /></noscript>
        {children}
      </body>
    </html>
  );
}
