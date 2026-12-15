import { getLegalPages, getServices, getSettings } from '@/lib/data';
import { serviceMenu } from '@/lib/landings';
import { LegalButtons } from './LegalButtons';
import { MegaNav, MenuGroup } from './MegaNav';

/** Header + footer shared by every public page. Both read the live services and settings. */

export async function SiteHeader({ path = '' }: { path?: string }) {
  const services = await getServices();
  const menu: MenuGroup[] = serviceMenu(services).map(g => ({
    id: g.id, name: g.name, tagline: g.tagline,
    items: g.items.map(s => ({ slug: s.slug, nav: s.nav, short: s.short, fromId: s.packages[0]?.id })),
  }));
  return <MegaNav menu={menu} path={path} />;
}

const COMPANY = [
  { href: '/work', label: 'Work' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
  { href: '/resources', label: 'Resources' },
  { href: '/free-audit', label: 'Free audit' },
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
          <p className="sf-about">A 360° e-commerce and technology company — one accountable team for the whole digital side of your business.</p>
          <ul className="sf-contact">
            <li><span className="mono">Email</span><a href={`mailto:${settings.email}`}>{settings.email}</a></li>
            <li><span className="mono">WhatsApp</span><a href={settings.whatsappLink} target="_blank" rel="noopener noreferrer">{settings.whatsappDisplay}</a>
              {settings.whatsapp2Display && <><br /><a href={settings.whatsapp2Link || '#'} target="_blank" rel="noopener noreferrer">{settings.whatsapp2Display}</a></>}</li>
            <li><span className="mono">Office</span><address>{settings.address}</address></li>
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
            <ul>{g.items.map(s => <li key={s.slug}><a href={`/${s.slug}`}>{s.nav}</a></li>)}</ul>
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
