'use client';

import { useEffect, useRef, useState } from 'react';
import { LogoMark } from '../Logo';
import { Price, RegionSwitch } from '../Region';

export type MenuGroup = { id: string; name: string; tagline: string; items: { slug: string; nav: string; short: string; fromId?: string }[] };

const LINKS = [
  { href: '/work', label: 'Work' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/about', label: 'About' },
  { href: '/resources', label: 'Resources' },
];

export function MegaNav({ menu, path = '' }: { menu: MenuGroup[]; path?: string }) {
  const [mega, setMega] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>('build');
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const openedAt = useRef(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setMega(false); setMobile(false); } };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('keydown', onKey); };
  }, []);

  useEffect(() => { document.documentElement.classList.toggle('menu-open', mobile); }, [mobile]);

  const open = () => {
    clearTimeout(closeTimer.current);
    setMega(m => { if (!m) openedAt.current = Date.now(); return true; });
  };
  // Hovering opens the menu just before a click lands; don't let that click close it again.
  const toggle = () => { if (Date.now() - openedAt.current > 400) setMega(m => !m); };
  const close = () => { closeTimer.current = setTimeout(() => setMega(false), 160); };

  return (
    <>
      <header className={`nav site-nav${scrolled || mega ? ' is-scrolled' : ''}${mega ? ' is-mega' : ''}`}>
        <a href="/" className="brand" aria-label="ilyana Digital home">
          <LogoMark className="brand__mark" />
          <span className="brand__word">ilyana<em>digital</em></span>
        </a>

        <nav className="sn-links" aria-label="Primary">
          <button
            type="button"
            className={`sn-link sn-trigger${mega ? ' is-open' : ''}`}
            aria-expanded={mega}
            aria-controls="mega-panel"
            onMouseEnter={open}
            onMouseLeave={close}
            onClick={toggle}
          >
            Services <i aria-hidden="true" />
          </button>
          {LINKS.map(l => (
            <a key={l.href} href={l.href} className={`sn-link${path.startsWith(l.href) ? ' is-active' : ''}`}>{l.label}</a>
          ))}
        </nav>

        <div className="sn-right">
          <RegionSwitch className="sn-region" />
          <a href="/free-audit" className="btn btn--small sn-cta" data-magnetic>Get a free audit</a>
          <button className="burger" aria-label={mobile ? 'Close menu' : 'Open menu'} aria-expanded={mobile} onClick={() => setMobile(m => !m)}>
            <span /><span />
          </button>
        </div>

        <div id="mega-panel" className={`mega${mega ? ' is-open' : ''}`} onMouseEnter={open} onMouseLeave={close} aria-hidden={!mega}>
          <div className="mega__cols">
            {menu.map((g, gi) => (
              <div key={g.id} className="mega__col" style={{ transitionDelay: mega ? `${gi * 50}ms` : '0ms' }}>
                <p className="mega__group"><b>{g.name}</b><span>{g.tagline}</span></p>
                <ul>
                  {g.items.map(s => (
                    <li key={s.slug}>
                      <a href={`/${s.slug}`} tabIndex={mega ? 0 : -1} onClick={() => setMega(false)}>
                        <span className="mega__name">{s.nav}</span>
                        <span className="mega__short">{s.short}</span>
                        {s.fromId && <span className="mega__from">from <Price id={s.fromId} showSuffix={false} /></span>}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mega__foot">
            <span>Not sure where to start?</span>
            <a href="/free-audit" tabIndex={mega ? 0 : -1}>Get a free audit →</a>
            <a href="/pricing" tabIndex={mega ? 0 : -1}>See all prices →</a>
            <a href="/services" tabIndex={mega ? 0 : -1}>All services →</a>
          </div>
        </div>
      </header>

      <div className={`mmenu${mobile ? ' is-open' : ''}`} aria-hidden={!mobile} data-lenis-prevent>
        <div className="mmenu__inner">
          <p className="mono mmenu__label">Services</p>
          {menu.map(g => (
            <div key={g.id} className={`mmenu__group${openGroup === g.id ? ' is-open' : ''}`}>
              <button type="button" onClick={() => setOpenGroup(o => (o === g.id ? null : g.id))} aria-expanded={openGroup === g.id}>
                {g.name}<span>{g.tagline}</span><i aria-hidden="true" />
              </button>
              <ul>
                {g.items.map(s => <li key={s.slug}><a href={`/${s.slug}`} onClick={() => setMobile(false)}>{s.nav}</a></li>)}
              </ul>
            </div>
          ))}
          <nav className="mmenu__links">
            {LINKS.map(l => <a key={l.href} href={l.href} onClick={() => setMobile(false)}>{l.label}</a>)}
            <a href="/blog" onClick={() => setMobile(false)}>Blog</a>
          </nav>
          <div className="mmenu__foot">
            <RegionSwitch />
            <a href="/free-audit" className="btn btn--wide" onClick={() => setMobile(false)}>Get a free audit →</a>
          </div>
        </div>
      </div>
    </>
  );
}
