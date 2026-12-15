import type { Metadata } from 'next';
import { Flags } from '@/components/Flag';
import { PageHero, PageShell } from '@/components/site/PageShell';
import { getWork } from '@/lib/data';
import { pageMetadata } from '@/lib/seo';
import { site } from '@/lib/site';
import { platforms } from '@/lib/work-seed';

export const revalidate = 3600;

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata('/work', {
    title: 'Our Work - E-commerce Stores We Build, Grow and Run',
    description: 'See the online stores we build, grow and run in the UK, US, UAE and Pakistan: Shopify rebuilds, SEO, ads, catalog management, creatives and marketplace growth.',
  });
}

const pad = (n: number) => String(n).padStart(2, '0');

export default async function WorkPage() {
  const work = await getWork();
  const json = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    url: `${site.url}/work`,
    name: 'Stores we’ve built, grown and run',
    mainEntity: { '@type': 'ItemList', itemListElement: work.map((w, i) => ({ '@type': 'ListItem', position: i + 1, name: w.client || w.title, description: w.title })) },
  }).replace(/</g, '\\u003c');

  return (
    <PageShell path="/work" className="pg pg--work">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
      <PageHero crumb="Work" eyebrow="Our work" title="Stores we’ve built," accent="grown and run." sub="From full store rebuilds to daily catalog work and marketing, here is the work led by our team for retailers in four countries.">
        <p className="wk-note mono reveal-up">Work led by our team.</p>
      </PageHero>

      <section className="section wk-list">
        <div className="wk-cards">
          {work.map((w, i) => (
            <article key={w.client + w.title} className="wk-item" data-reveal>
              <div className="wk-item__shot">
                {w.image
                  ? <img src={w.image} alt={`${w.client} online store on desktop and mobile`} loading="lazy" />
                  : <div className="wk-item__ph" aria-hidden="true"><Flags codes={w.flags} className="wk-item__phflags" /><b>{w.client}</b></div>}
              </div>
              <div className="wk-item__body">
                <p className="wk-item__meta mono"><span>{pad(i + 1)}</span><Flags codes={w.flags} /><span>{w.client}</span></p>
                <h2>{w.title}</h2>
                {(w.market || w.engagement) && <p className="wk-item__eng mono">{[w.market, w.engagement].filter(Boolean).join(' · ')}</p>}
                {w.tags && w.tags.length > 0 && <ul className="wk-tags">{w.tags.map(t => <li key={t}>{t}</li>)}</ul>}
                <p className="wk-item__desc">{w.summary}</p>
                {w.result && <p className="wk-item__result">{w.result}</p>}
                <div className="wk-item__links">
                  {w.caseStudy && <a href={`/case-studies#${w.caseStudy}`} className="btn btn--small">Read the case study <span className="arrow">→</span></a>}
                  {w.url && <a href={w.url} target="_blank" rel="noopener noreferrer" className="wk-visit">Visit store →</a>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className="stack wk-platforms" aria-label="Platforms we work on">
        <div className="stack__row">{[...platforms, ...platforms, ...platforms].map((p, i) => <span key={i}>{p}</span>)}</div>
      </div>

      <section className="section pg-cta">
        <h2 className="h2" data-reveal>Want results <em className="serif">like these?</em></h2>
        <p data-reveal>Get a free store audit and a clear plan for what to fix first.</p>
        <a href="/free-store-audit" className="btn" data-reveal>Get a free store audit <span className="arrow">→</span></a>
      </section>
    </PageShell>
  );
}
