'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { LogoMark } from '../Logo';

const I = {
  home: 'M3 11l9-8 9 8M5 10v10h14V10',
  grid: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  tag: 'M3 12V3h9l9 9-9 9zM7.5 7.5h.01',
  pen: 'M4 20h4L19 9l-4-4L4 16zM13 7l4 4',
  layout: 'M4 4h16v16H4zM4 9h16M9 9v11',
  scale: 'M12 3v18M5 7h14M7 7l-3 7a4 4 0 008 0zM17 7l-3 7a4 4 0 008 0z',
  search: 'M11 4a7 7 0 100 14 7 7 0 000-14zM21 21l-5-5',
  code: 'M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16',
  inbox: 'M3 13l3-8h12l3 8v6H3zM3 13h5l1 3h6l1-3h5',
  cog: 'M12 9a3 3 0 100 6 3 3 0 000-6zM19 12a7 7 0 00-.1-1.2l2-1.6-2-3.4-2.4 1a7 7 0 00-2-1.2L14 3h-4l-.5 2.6a7 7 0 00-2 1.2l-2.4-1-2 3.4 2 1.6a7 7 0 000 2.4l-2 1.6 2 3.4 2.4-1a7 7 0 002 1.2L10 21h4l.5-2.6a7 7 0 002-1.2l2.4 1 2-3.4-2-1.6c.1-.4.1-.8.1-1.2z',
};

const NAV: { href: string; label: string; icon: keyof typeof I; section?: string }[] = [
  { href: '/admin', label: 'Dashboard', icon: 'home' },
  { href: '/admin/services', label: 'Services', icon: 'grid', section: 'Content' },
  { href: '/admin/pricing', label: 'Pricing', icon: 'tag' },
  { href: '/admin/blog', label: 'Blog', icon: 'pen' },
  { href: '/admin/pages', label: 'Pages', icon: 'layout' },
  { href: '/admin/legal', label: 'Legal', icon: 'scale' },
  { href: '/admin/seo', label: 'SEO & Sitemap', icon: 'search', section: 'Growth' },
  { href: '/admin/scripts', label: 'Head scripts', icon: 'code' },
  { href: '/admin/leads', label: 'Leads', icon: 'inbox' },
  { href: '/admin/settings', label: 'Settings', icon: 'cog', section: 'System' },
];

export function Sidebar({ name, newLeads }: { name: string; newLeads: number }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  const active = (href: string) => (href === '/admin' ? path === '/admin' : path.startsWith(href));

  return (
    <>
      <button className="ad-burger" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(o => !o)}><span /><span /></button>
      <aside className={`ad-side${open ? ' is-open' : ''}`}>
        <a href="/admin" className="ad-brand"><LogoMark className="ad-brand__mark" /><span>ilyana<em>admin</em></span></a>
        <nav>
          {NAV.map((n, i) => (
            <div key={n.href} style={{ animationDelay: `${i * 35}ms` }} className="ad-nav__item">
              {n.section && <p className="ad-nav__section">{n.section}</p>}
              <a href={n.href} className={`ad-nav__link${active(n.href) ? ' is-on' : ''}`}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d={I[n.icon]} /></svg>
                <span>{n.label}</span>
                {n.href === '/admin/leads' && newLeads > 0 && <b className="ad-badge">{newLeads}</b>}
              </a>
            </div>
          ))}
        </nav>
        <div className="ad-side__foot">
          <a href="/" target="_blank" rel="noopener noreferrer" className="ad-side__site">View website ↗</a>
          <p>Signed in as <b>{name}</b></p>
        </div>
      </aside>
      {open && <div className="ad-scrim" onClick={() => setOpen(false)} />}
    </>
  );
}
