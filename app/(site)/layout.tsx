import '../chat.css';
import '../landing.css';
import '../showcase.css';
import '../site.css';
import { RegionProvider } from '@/components/Region';
import { CookieConsent } from '@/components/consent/CookieConsent';
import { ScriptManager } from '@/components/consent/ScriptManager';
import { getCatalog, getScripts } from '@/lib/data';
import { CONSENT_DEFAULTS_JS } from '@/lib/consent-defaults';

/** Public website shell: live price list, cookie consent and admin-managed scripts. */
export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [catalog, scripts] = await Promise.all([getCatalog(), getScripts()]);
  return (
    <RegionProvider catalog={catalog}>
      {/* Consent Mode defaults must run before any analytics or ad tag. */}
      <script dangerouslySetInnerHTML={{ __html: CONSENT_DEFAULTS_JS }} />
      {children}
      <CookieConsent />
      <ScriptManager scripts={scripts} />
    </RegionProvider>
  );
}
