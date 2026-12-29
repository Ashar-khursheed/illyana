import { getLegalPages, getServices, getSettings } from '@/lib/data';
import { markets, offers } from '@/lib/focus-pages';
import { serviceMenu } from '@/lib/landings';
import { LOCATION_LINE, POSITIONING } from '@/lib/site';
import { LegalButtons } from './LegalButtons';
import { MegaNav, MenuGroup } from './MegaNav';

/** Header + footer shared by every public page. Both read the live services and settings. */

export async function SiteHeader({ path = '' }: { path?: string }) {
  const [services, settings] = await Promise.all([getServices(), getSettings()]);
  const menu: MenuGroup[] = serviceMenu(services).map(g => ({
    id: g.id, name: g.name, tagline: g.tagline, href: g.id === 'automate' ? '/ai-automation' : undefined,
    items: g.items.map(s => ({ slug: s.slug, nav: s.nav, short: s.short, fromId: s.packages[0]?.id })),
  }));
  return <MegaNav menu={menu} path={path} whatsapp={{ link: settings.whatsappLink, display: settings.whatsappDisplay }} />;
}

const COMPANY = [
  { href: '/work', label: 'Work' },
  { href: '/case-studies', label: 'Case studies' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
  { href: '/resources', label: 'Resources' },
  { href: '/free-store-audit', label: 'Free audit' },
  { href: '/contact', label: 'Contact' },
];

export async function SiteFooter() {
  const [services, settings, legal] = await Promise.all([getServices(), getSettings(), getLegalPages()]);
  const year = new Date().getFullYear();
  const social = Object.entries(settings.social).filter(([, url]) => url);
  return (
    <footer className="footer site-footer">
      <div className="sf-top">
        <div className="sf-brand">
          <p className="sf-lead">Build. Grow. Operate. <em className="serif">Automate.</em></p>
          <p className="sf-about">{POSITIONING}</p>
          <ul className="sf-contact">
            <li><span className="mono">Email</span><a href={`mailto:${settings.email}`}>{settings.email}</a></li>
            <li><span className="mono">WhatsApp</span><a href={settings.whatsappLink} target="_blank" rel="noopener noreferrer">{settings.whatsappDisplay}</a>
              {settings.whatsapp2Display && <><br /><a href={settings.whatsapp2Link || '#'} target="_blank" rel="noopener noreferrer">{settings.whatsapp2Display}</a></>}</li>
            <li><span className="mono">Where</span><span>{LOCATION_LINE}</span></li>
          </ul>
          {social.length > 0 && (
            <ul className="sf-social">
              {social.map(([name, url]) => <li key={name}><a href={url} target="_blank" rel="noopener noreferrer">{name}</a></li>)}
            </ul>
          )}
        </div>
        {serviceMenu(services).map(g => (
          <nav key={g.id} className="sf-col" aria-label={g.name}>
            <p className="mono">{g.name}</p>
            <ul>
              {g.id === 'automate' && <li><a href="/ai-automation">AI &amp; Automation</a></li>}
              {g.items.map(s => <li key={s.slug}><a href={`/${s.slug}`}>{s.nav}</a></li>)}
            </ul>
            {g.id === 'operate' && <><p className="mono sf-sub">Offers</p><ul>{offers.map(o => <li key={o.slug}><a href={`/${o.slug}`}>{o.nav}</a></li>)}</ul></>}
            {g.id === 'automate' && <><p className="mono sf-sub">Where we work</p><ul>{markets.map(m => <li key={m.slug}><a href={`/${m.slug}`}>{m.nav}</a></li>)}</ul></>}
          </nav>
        ))}
        <nav className="sf-col" aria-label="Company">
          <p className="mono">Company</p>
          <ul>{COMPANY.map(l => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}</ul>
          <p className="mono sf-sub">Legal</p>
          <ul>
            {legal.map(l => <li key={l.slug}><a href={`/${l.slug}`}>{l.title}</a></li>)}
            <LegalButtons />
          </ul>
        </nav>
      </div>
      <div className="footer__big" aria-hidden="true">ilyana</div>
      <div className="footer__row">
        <span className="mono">© {year} <span className="nocase">ilyana</span> Digital (Private) Limited</span>
        <a href="#top" className="mono totop">Back to top ↑</a>
      </div>
    </footer>
  );
}
