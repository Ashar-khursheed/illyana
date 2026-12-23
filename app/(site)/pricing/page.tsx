import type { Metadata } from 'next';
import { Price, RegionSwitch } from '@/components/Region';
import { PageHero, PageShell } from '@/components/site/PageShell';
import { groups, includesList } from '@/lib/catalog';
import { getCatalog, getServices } from '@/lib/data';
import { pageMetadata } from '@/lib/seo';
import { site } from '@/lib/site';

export const revalidate = 3600;

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata('/pricing', {
    title: 'Pricing — Websites, Shopify Stores, Marketing, Store Management & AI',
    description: 'Transparent starting prices in USD and PKR for websites, Shopify stores, apps, branding, SEO, ads, social media, store and marketplace management, and AI automation.',
  });
}

const NOTES = [
  'Prices are starting prices for guidance. Your exact fixed price is confirmed in a written proposal, valid for 30 days.',
  'Projects start with a 50% advance; the balance is paid by milestones and in full before go-live.',
  'Monthly services are billed in advance with a 3-month minimum, then 30 days notice.',
  'Prices exclude taxes, third-party costs (apps, themes, domains, hosting) and advertising spend unless stated.',
];

export default async function PricingPage() {
  const [catalog, services] = await Promise.all([getCatalog(), getServices()]);
  // Link each price to the service page that sells it first.
  const pageFor = (id: string) => services.find(s => s.packages.some(p => p.id === id))?.slug;
  const offers = catalog.flatMap(c => [
    { '@type': 'Offer', name: c.name, description: c.includes, price: c.usd.min, priceCurrency: 'USD' },
    { '@type': 'Offer', name: c.name, description: c.includes, price: c.pkr.min, priceCurrency: 'PKR', eligibleRegion: 'PK' },
  ]);
  const schema = { '@context': 'https://schema.org', '@type': 'OfferCatalog', name: `${site.name} pricing`, url: `${site.url}/pricing`, itemListElement: offers };

  return (
    <PageShell path="/pricing" className="pg pg--pricing">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <PageHero crumb="Pricing" eyebrow="Transparent pricing" title="Clear prices." accent="No surprises." sub="Every package shows what is included and how long it takes. Switch between Global (USD) and Pakistan (PKR) pricing.">
        <div className="pr-switch reveal-up"><span className="mono">Show prices for</span><RegionSwitch /></div>
      </PageHero>

      <nav className="pr-tabs" aria-label="Price groups">
        {groups.map(g => <a key={g.id} href={`#${g.id}`}>{g.name}<span>{g.billing}</span></a>)}
      </nav>

      {groups.map(g => (
        <section key={g.id} id={g.id} className="section pr-group">
          <div className="pr-group__head" data-reveal>
            <h2 className="h2">{g.name}</h2>
            <p>{g.tagline} · <span className="mono">{g.billing}</span></p>
          </div>
          <div className="pr-grid">
            {catalog.filter(c => c.group === g.id).map(c => {
              const page = pageFor(c.id);
              return (
                <article key={c.id} className="pr-card" data-reveal>
                  <h3>{c.name}</h3>
                  <b className="pr-card__price"><Price id={c.id} /></b>
                  <p className="pr-card__time mono">{c.timeline}</p>
                  <ul>{includesList(c.includes).map(x => <li key={x}>{x}</li>)}</ul>
                  <div className="pr-card__cta">
                    <a href="/free-store-audit" className="btn btn--small">Get a quote</a>
                    {page && <a href={`/${page}`} className="pr-card__more">Details →</a>}
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ))}

      <section className="section pr-notes">
        <h2 className="h2" data-reveal>Good to <em className="serif">know.</em></h2>
        <ul>{NOTES.map(n => <li key={n} data-reveal>{n}</li>)}</ul>
        <p data-reveal>Full details are in our <a href="/terms-of-service">Terms of Service</a> and <a href="/refund-and-cancellation-policy">Refund &amp; Cancellation Policy</a>.</p>
      </section>
    </PageShell>
  );
}
