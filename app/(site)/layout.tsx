import '../chat.css';
import '../landing.css';
import '../showcase.css';
import '../site.css';
import { RegionProvider } from '@/components/Region';
import { CookieConsent } from '@/components/consent/CookieConsent';
import { ScriptManager } from '@/components/consent/ScriptManager';
import { getCatalog, getScripts, getSettings } from '@/lib/data';
import { CONSENT_DEFAULTS_JS } from '@/lib/consent-defaults';

/** Public website shell: live price list, cookie consent and admin-managed scripts. */
export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [catalog, scripts, settings] = await Promise.all([getCatalog(), getScripts(), getSettings()]);
  return (
    <RegionProvider catalog={catalog}>
      {/* Consent Mode defaults must run before any analytics or ad tag. */}
      <script dangerouslySetInnerHTML={{ __html: CONSENT_DEFAULTS_JS }} />
      {children}
      <a href={settings.whatsappLink} className="wa-float" target="_blank" rel="noopener noreferrer" aria-label={`Chat on WhatsApp ${settings.whatsappDisplay}`}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-.7-.3-1.5-.7-2.3-1.5-.6-.5-1-1.2-1.2-1.6-.1-.2 0-.4.1-.5l.4-.5.3-.4v-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 2s.8 2.3 1 2.5c.1.2 1.7 2.6 4.1 3.6 1.5.6 2.1.7 2.8.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.4-.2Z"/></svg>
      </a>
      <CookieConsent />
      <ScriptManager scripts={scripts} />
    </RegionProvider>
  );
}
