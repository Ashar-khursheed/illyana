'use client';

/** Cookie consent state, stored in a first-party cookie as our Cookie Policy describes. */
export type Category = 'necessary' | 'analytics' | 'advertising' | 'functional';
export type Consent = { necessary: true; analytics: boolean; advertising: boolean; functional: boolean; ts: number };

const COOKIE = 'ilyana_consent';
const OPEN_EVENT = 'ilyana:open-cookie-settings';
export const CHANGE_EVENT = 'ilyana:consent';

declare global {
  interface Window { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void }
  interface Navigator { globalPrivacyControl?: boolean }
}

export const gpcEnabled = () => typeof navigator !== 'undefined' && navigator.globalPrivacyControl === true;

export function readConsent(): Consent | null {
  if (typeof document === 'undefined') return null;
  const raw = document.cookie.split('; ').find(c => c.startsWith(`${COOKIE}=`))?.slice(COOKIE.length + 1);
  if (!raw) return null;
  try {
    const c = JSON.parse(decodeURIComponent(raw)) as Consent;
    // A browser Global Privacy Control signal always wins over a stored "yes" to advertising.
    return gpcEnabled() ? { ...c, advertising: false } : c;
  } catch {
    return null;
  }
}

export function saveConsent(choice: Omit<Consent, 'necessary' | 'ts'>) {
  const c: Consent = { necessary: true, ...choice, advertising: choice.advertising && !gpcEnabled(), ts: Date.now() };
  const secure = location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${COOKIE}=${encodeURIComponent(JSON.stringify(c))}; Max-Age=${60 * 60 * 24 * 365}; Path=/; SameSite=Lax${secure}`;
  updateGoogleConsent(c);
  window.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: c }));
  return c;
}

/** Google Consent Mode v2: tags adjust what they store based on these flags. */
export function updateGoogleConsent(c: Consent) {
  const g = (v: boolean) => (v ? 'granted' : 'denied');
  window.gtag?.('consent', 'update', {
    analytics_storage: g(c.analytics),
    ad_storage: g(c.advertising),
    ad_user_data: g(c.advertising),
    ad_personalization: g(c.advertising),
    functionality_storage: g(c.functional),
    personalization_storage: g(c.functional),
  });
}

export function openCookieSettings(opts: { optOutSharing?: boolean } = {}) {
  window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: opts }));
}

export function onOpenCookieSettings(fn: (opts: { optOutSharing?: boolean }) => void) {
  const h = (e: Event) => fn((e as CustomEvent).detail ?? {});
  window.addEventListener(OPEN_EVENT, h);
  return () => window.removeEventListener(OPEN_EVENT, h);
}
