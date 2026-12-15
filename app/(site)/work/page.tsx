import type { Metadata } from 'next';
import { HeroVisual } from '@/components/landing/Showcases';
import { PageHero, PageShell } from '@/components/site/PageShell';
import { getHome, getWork } from '@/lib/data';
import type { Variant } from '@/lib/landing-types';
import { pageMetadata } from '@/lib/seo';

export const revalidate = 3600;

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata('/work', {
    title: 'Work — Websites, Stores, Apps, Marketing & AI Projects',
    description: 'The kind of work ilyana Digital delivers: websites, Shopify stores, mobile apps, brands, marketing, store operations and AI automation.',
  });
}

const CONCEPTS: { variant: Variant; title: string; href: string; body: string }[] = [
  { variant: 'website', title: 'Business websites', href: '/website-development-company', body: 'Fast, SEO-ready websites with WhatsApp, forms and tracking built in.' },
  { variant: 'store', title: 'Shopify stores', href: '/shopify-store-development', body: 'Stores with COD, couriers, payments and abandoned-cart flows.' },
  { variant: 'mobile', title: 'Mobile apps', href: '/mobile-app-development-company', body: 'iOS and Android apps from one codebase, launched in both stores.' },
  { variant: 'brand', title: 'Brand identities', href: '/branding-agency', body: 'Logos, colour systems and templates that make brands trusted.' },
  { variant: 'marketing', title: 'Growth marketing', href: '/digital-marketing-agency', body: 'SEO, Google and Meta campaigns reported against leads and sales.' },
  { variant: 'ai', title: 'AI agents & automation', href: '/ai-chatbot-development', body: 'WhatsApp agents and automations that save hours every week.' },
];

export default async function WorkPage() {
  const [work, home] = await Promise.all([getWork(), getHome()]);
  return (
    <PageShell path="/work" className="pg pg--work">
      <PageHero crumb="Work" eyebrow="Our work" title="Built, grown and run" accent="for real businesses." sub="Many client projects are under NDA, so we walk you through relevant case studies on a call — matched to your industry and goals." />

      {work.length > 0 && (
        <section className="section wk-list">
          <p className="label mono" data-reveal>Selected projects</p>
          <div className="wk-grid">
            {work.map(w => (
              <article key={w.title} className="wk-card" data-reveal>
                {w.image && <img src={w.image} alt={w.title} loading="lazy" />}
                <span className="mono">{w.category}{w.client ? ` · ${w.client}` : ''}</span>
                <h3>{w.title}</h3>
                <p>{w.summary}</p>
                {w.result && <p className="wk-card__result">{w.result}</p>}
                {w.url && <a href={w.url} target="_blank" rel="noopener noreferrer">Visit →</a>}
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="section wk-concepts">
        <div className="lp-head">
          <p className="label mono" data-reveal>What we build</p>
          <h2 className="h2" data-reveal>Six kinds of work. <em className="serif">One team.</em></h2>
          <p className="lp-lede" data-reveal>Animated concept previews of the work we deliver in each area. Concepts, not client results.</p>
        </div>
        <div className="wk-grid wk-grid--concepts">
          {CONCEPTS.map(c => (
            <a key={c.title} href={c.href} className={`wk-concept lp--${c.variant}`} data-reveal>
              <div className="wk-concept__stage"><HeroVisual variant={c.variant} /></div>
              <span className="mono">Concept preview</span>
              <h3>{c.title}</h3>
              <p>{c.body}</p>
            </a>
          ))}
        </div>
      </section>

      <section className="section wk-process">
        <div className="lp-head">
          <p className="label mono" data-reveal>How every project runs</p>
          <h2 className="h2" data-reveal>Same process. <em className="serif">Every time.</em></h2>
        </div>
        <ol className="wk-steps">
          {home.steps.map(s => <li key={s.title} data-reveal><span className="mono">{s.when}</span><b>{s.title}</b><p>{s.body}</p></li>)}
        </ol>
      </section>

      <section className="section pg-cta">
        <h2 className="h2" data-reveal>Want to see work <em className="serif">like yours?</em></h2>
        <p data-reveal>Book a free call — we will show relevant case studies and give you a plan for your business.</p>
        <a href="/free-audit" className="btn" data-reveal>Get a free audit <span className="arrow">→</span></a>
      </section>
    </PageShell>
  );
}
