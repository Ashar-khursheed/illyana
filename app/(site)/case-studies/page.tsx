import type { Metadata } from 'next';
import { PageHero, PageShell } from '@/components/site/PageShell';
import { pageMetadata } from '@/lib/seo';
import { site } from '@/lib/site';
import { caseStudies } from '@/lib/work-seed';

export const revalidate = 3600;

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata('/case-studies', {
    title: 'Case Studies — E-commerce Stores We Build, Grow and Run',
    description: 'Real e-commerce case studies: Shopify rebuilds, SEO, ads, creatives, catalog management and marketplace growth for retailers in the UK, US, UAE and Pakistan.',
  });
}

const pad = (n: number) => String(n).padStart(2, '0');

export default function CaseStudiesPage() {
  const json = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    url: `${site.url}/case-studies`,
    name: 'How we build, grow and run online stores',
    hasPart: caseStudies.map(c => ({ '@type': 'Article', headline: c.heading, about: c.client, url: `${site.url}/case-studies#${c.id}`, author: { '@id': `${site.url}/#organization` } })),
  }).replace(/</g, '\\u003c');

  return (
    <PageShell path="/case-studies" className="pg pg--cases">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
      <PageHero crumb="Case studies" eyebrow="Case studies" title="How we build, grow" accent="and run online stores." sub="Five clients, four countries, one approach: a single team that takes care of the store, the catalog and the marketing." />

      <nav className="cs-jump" aria-label="Jump to a case study">
        {caseStudies.map((c, i) => <a key={c.id} href={`#${c.id}`}><span className="mono">{pad(i + 1)}</span>{c.client}</a>)}
      </nav>

      {caseStudies.map((c, i) => (
        <section key={c.id} id={c.id} className="section cs">
          <div className="cs-head">
            <p className="label mono" data-reveal>Case study {pad(i + 1)} · {c.client}</p>
            <h2 className="h2" data-reveal>{c.heading}</h2>
          </div>

          <div className="cs-grid">
            <aside className="cs-snap" data-reveal>
              <p className="mono">Client snapshot</p>
              <ul>{c.snapshot.map(s => <li key={s}>{s}</li>)}</ul>
            </aside>
            <div className="cs-body">
              <div data-reveal>
                <h3>The challenge</h3>
                <p>{c.challenge}</p>
              </div>
              <div data-reveal>
                <h3>What we did</h3>
                {c.didIntro && <p>{c.didIntro}</p>}
                <ul className="lp-checks">{c.did.map(d => <li key={d}>{d}</li>)}</ul>
              </div>
            </div>
          </div>

          {c.results.length > 0 && (
            <div className="cs-results">
              {c.results.map(r => <div key={r.label} data-reveal><b>{r.value}</b><span>{r.label}</span></div>)}
            </div>
          )}

          <div className="cs-foot">
            <div data-reveal>
              <p className="mono">Services used</p>
              <ul className="cs-services">{c.services.map(s => <li key={s.label}>{s.href ? <a href={s.href}>{s.label}</a> : <span>{s.label}</span>}</li>)}</ul>
            </div>
            {c.quote && (
              <blockquote className="cs-quote" data-reveal>
                <p>“{c.quote.text}”</p>
                <cite>{c.quote.by}</cite>
              </blockquote>
            )}
            <a href={c.cta.href} className="btn" data-reveal>{c.cta.text} <span className="arrow">→</span></a>
          </div>
        </section>
      ))}
    </PageShell>
  );
}
