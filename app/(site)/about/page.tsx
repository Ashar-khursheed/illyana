import type { Metadata } from 'next';
import { Icon } from '@/components/Icon';
import { PageHero, PageShell } from '@/components/site/PageShell';
import { getHome, getServices } from '@/lib/data';
import { serviceMenu } from '@/lib/landings';
import { pageMetadata } from '@/lib/seo';
import { POSITIONING, site } from '@/lib/site';

export const revalidate = 3600;

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata('/about', {
    title: 'About ilyana Digital — Built by an E-commerce Operator',
    description: 'ilyana Digital is a 360° e-commerce and technology company founded by an e-commerce leader with 9+ years of building and running online stores in the UK, US, UAE and other markets.',
  });
}

const BELIEFS = [
  { title: 'Clear prices before work starts', body: 'Every project starts with a written scope and a fixed price. No hourly meter in the background.' },
  { title: 'Daily and weekly updates', body: 'You see progress as it happens, not a monthly surprise.' },
  { title: 'You own your custom work', body: 'Stores, accounts and data stay in your name. Your custom designs, code and content belong to you once fully paid.' },
  { title: 'Numbers over opinions', body: 'We decide with data from your store, Google and Meta, and report it straight.' },
];

function AboutSchema() {
  const json = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    url: `${site.url}/about`,
    mainEntity: {
      '@id': `${site.url}/#organization`,
      founder: { '@type': 'Person', name: 'Muhammad Osama Alvi', jobTitle: 'Founder', knowsAbout: ['E-commerce', 'Catalog management', 'SEO', 'Digital marketing', 'Marketplaces', 'Automation'] },
    },
  }).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

export default async function AboutPage() {
  const [home, services] = await Promise.all([getHome(), getServices()]);
  const menu = serviceMenu(services);
  return (
    <PageShell path="/about" className="pg pg--about">
      <AboutSchema />
      <PageHero crumb="About" eyebrow="About us" title="Built by an e-commerce operator," accent="not just an agency." sub={POSITIONING} />

      <section className="section ab-story">
        <div className="ab-story__grid">
          <div data-reveal>
            <p className="label mono">Our story</p>
            <h2 className="h2">Nine years of running <em className="serif">online stores.</em></h2>
          </div>
          <div className="ab-story__text" data-reveal>
            <p><span className="nocase">ilyana</span> Digital was founded by <b>Muhammad Osama Alvi</b>, an e-commerce leader with 9+ years of building and running online stores for retailers in the UK, US, UAE and other markets. He has led catalog, content, SEO, marketing and automation teams for commercial kitchen equipment, department stores, baby care and fashion brands, and managed sales across a dozen online marketplaces.</p>
            <p>We started <span className="nocase">ilyana</span> because most store owners juggle five vendors: a developer, a marketer, a freelancer for listings, someone for ads and nobody for reporting. We put all of it under one roof, with one point of contact and one monthly report.</p>
          </div>
        </div>
      </section>

      <section className="section ab-values">
        <div className="lp-head">
          <p className="label mono" data-reveal>What we believe</p>
          <h2 className="h2" data-reveal>Four promises, <em className="serif">kept every week.</em></h2>
        </div>
        <div className="pillars ab-beliefs">
          {BELIEFS.map((b, i) => (
            <article key={b.title} className="pillar" data-reveal>
              <span className="pillar__i mono">{String.fromCharCode(65 + i)}</span>
              <h3>{b.title}</h3>
              <p>{b.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section ab-pillars">
        <p className="label mono" data-reveal>What we do</p>
        <div className="ab-pillar-grid">
          {home.pillarCards.map(c => (
            <article key={c.group} className="ab-pillar" data-reveal>
              <Icon name={c.icon} />
              <h3>{c.title}</h3>
              <p>{c.body}</p>
              <ul>{(menu.find(g => g.id === c.group)?.items ?? []).map(s => <li key={s.slug}><a href={`/${s.slug}`}>{s.nav}</a></li>)}</ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section ab-office">
        <div className="ab-office__card" data-reveal>
          <p className="label mono">Where we work</p>
          <h2 className="h2">Remote-first. <em className="serif">Serving clients worldwide.</em></h2>
          <p className="ab-office__text">Our team works across time zones, with at least 4 hours of overlap with UK, US East Coast and Gulf business days.</p>
          <div className="ab-office__ctas">
            <a href="/free-store-audit" className="btn">Get a free store audit <span className="arrow">→</span></a>
            <a href="/contact" className="btn btn--ghost">Contact us</a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
