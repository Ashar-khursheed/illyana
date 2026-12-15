import { ReactNode } from 'react';
import { ChatWidget } from '../chat/ChatWidget';
import { LandingFx } from '../landing/LandingFx';
import { SiteFooter, SiteHeader } from './Chrome';

/** Layout for every inner page: shared header, footer, chat assistant and scroll motion. */
export function PageShell({ path, className = '', children }: { path: string; className?: string; children: ReactNode }) {
  return (
    <>
      <div className="grain" aria-hidden="true" />
      <SiteHeader path={path} />
      <main id="top" className={className}>{children}</main>
      <SiteFooter />
      <ChatWidget />
      <LandingFx />
    </>
  );
}

/** Standard page hero used by Pricing, About, Work, Resources, Blog and legal pages. */
export function PageHero({ crumb, eyebrow, title, accent, sub, children }: { crumb: string; eyebrow: string; title: string; accent?: string; sub?: string; children?: ReactNode }) {
  return (
    <section className="pg-hero">
      <nav className="lp-crumbs mono reveal-up" aria-label="Breadcrumb"><a href="/">Home</a> / <span>{crumb}</span></nav>
      <p className="eyebrow mono reveal-up"><span className="tick" />{eyebrow}</p>
      <h1 className="pg-h1 reveal-up">{title}{accent && <> <em className="serif">{accent}</em></>}</h1>
      {sub && <p className="pg-sub reveal-up">{sub}</p>}
      {children}
    </section>
  );
}
