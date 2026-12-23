import type { Metadata } from 'next';
import { PriceFrom } from '@/components/Region';
import { PageHero, PageShell } from '@/components/site/PageShell';
import { getServices } from '@/lib/data';
import { serviceMenu } from '@/lib/landings';
import { pageMetadata } from '@/lib/seo';

export const revalidate = 3600;

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata('/services', {
    title: 'Services — Build, Grow, Operate & Automate Your Digital Business',
    description: 'Websites, Shopify stores, apps and branding; SEO, ads and social media; store and marketplace management; AI chatbots and automation — all from one team.',
  });
}

export default async function ServicesPage() {
  const menu = serviceMenu(await getServices());
  return (
    <PageShell path="/services" className="pg pg--services">
      <PageHero crumb="Services" eyebrow="20+ services · one team" title="Everything your digital business needs," accent="under one roof." sub="Pick a single service or let us run the whole thing. Every service has a clear strategy, a fixed starting price and accounts that stay in your name." />
      {menu.map((g, gi) => (
        <section key={g.id} className="section svc-group" id={g.id}>
          <div className="svc-group__head" data-reveal>
            <span className="mono">{String(gi + 1).padStart(2, '0')} · {g.billing}</span>
            <h2 className="h2">{g.name}</h2>
            <p>{g.tagline}</p>
          </div>
          <div className="svc-grid">
            {g.items.map(s => (
              <a key={s.slug} href={`/${s.slug}`} className={`svc-card svc-card--${s.variant}`} data-reveal>
                <span className="svc-card__eyebrow mono">{s.eyebrow}</span>
                <h3>{s.nav}</h3>
                <p>{s.short}</p>
                {s.packages[0] && <span className="svc-card__from"><PriceFrom id={s.packages[0].id} /></span>}
                <i className="svc-card__arrow" aria-hidden="true">→</i>
              </a>
            ))}
          </div>
        </section>
      ))}
    </PageShell>
  );
}
