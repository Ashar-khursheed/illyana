import { getCatalog, getSettings } from '@/lib/data';
import { CatalogItem } from '@/lib/catalog';
import { stats } from '@/lib/content';
import type { Landing } from '@/lib/landing-types';
import { site } from '@/lib/site';
import { ContactForm } from '../ContactForm';
import { Price } from '../Region';
import { PageShell } from '../site/PageShell';
import { HeroVisual, Showcase } from './Showcases';

const pad = (n: number) => String(n).padStart(2, '0');

function LandingSchema({ l, items }: { l: Landing; items: CatalogItem[] }) {
  const url = `${site.url}/${l.slug}`;
  const offers = items.flatMap(c => [
    { '@type': 'Offer', name: c.name, description: c.includes, price: c.usd.min, priceCurrency: 'USD', eligibleRegion: 'Worldwide' },
    { '@type': 'Offer', name: c.name, description: c.includes, price: c.pkr.min, priceCurrency: 'PKR', eligibleRegion: 'PK' },
  ]);
  const graph = [
    {
      '@type': 'Service',
      '@id': `${url}#service`,
      name: l.nav,
      serviceType: l.keyword,
      description: l.metaDescription,
      url,
      provider: { '@id': `${site.url}/#organization` },
      areaServed: ['Worldwide', 'PK'],
      hasOfferCatalog: { '@type': 'OfferCatalog', name: `${l.nav} packages`, itemListElement: offers },
    },
    {
      '@type': 'HowTo',
      '@id': `${url}#plan`,
      name: l.framework.name,
      description: l.framework.intro,
      step: l.framework.phases.map((p, i) => ({ '@type': 'HowToStep', position: i + 1, name: `${p.when}: ${p.title}`, text: p.actions.join('. ') })),
    },
    {
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: l.faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: site.url },
        { '@type': 'ListItem', position: 2, name: 'Services', item: `${site.url}/services` },
        { '@type': 'ListItem', position: 3, name: l.nav, item: url },
      ],
    },
  ];
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

export async function LandingPage({ l }: { l: Landing }) {
  const [catalog, settings] = await Promise.all([getCatalog(), getSettings()]);
  const packs = l.packages.map(p => ({ ...p, item: catalog.find(c => c.id === p.id) })).filter(p => p.item) as (Landing['packages'][number] & { item: CatalogItem })[];

  return (
    <PageShell path={`/${l.slug}`} className={`lp lp--${l.variant}`}>
      <LandingSchema l={l} items={packs.map(p => p.item)} />

      {/* HERO */}
      <section className="lp-hero">
        <div className="lp-hero__copy">
          <nav className="lp-crumbs mono reveal-up" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/services">Services</a> / <span>{l.nav}</span></nav>
          <p className="eyebrow mono reveal-up"><span className="tick" />{l.eyebrow}</p>
          <h1 className="lp-h1 reveal-up">{l.h1} <em className="serif">{l.h1Accent}</em></h1>
          <p className="lp-sub reveal-up">{l.sub}</p>
          <div className="hero__ctas reveal-up">
            <a href="#contact" className="btn" data-magnetic>Get my free plan <span className="arrow">→</span></a>
            <a href="#strategy" className="btn btn--ghost" data-magnetic>See the strategy</a>
          </div>
          <ul className="lp-proof reveal-up">{l.proof.map(p => <li key={p}>{p}</li>)}</ul>
        </div>
        <HeroVisual variant={l.variant} fromId={packs[0]?.id} />
      </section>

      <Showcase variant={l.variant} copy={l.scene} />

      {/* PAINS */}
      <section className="section lp-pains">
        <p className="label mono" data-reveal>What usually goes wrong</p>
        <div className="lp-grid3">
          {l.pains.map((p, i) => (
            <article key={p.title} className="lp-pain" data-reveal>
              <span className="mono">{pad(i + 1)}</span>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* STRATEGY */}
      <section className="section lp-strategy" id="strategy">
        <div className="lp-head">
          <p className="label mono" data-reveal>Our strategy</p>
          <h2 className="h2" data-reveal>{l.framework.name}</h2>
          <p className="lp-lede" data-reveal>{l.framework.intro}</p>
        </div>
        <div className="lp-phases">
          <div className="lp-rail" aria-hidden="true"><i /></div>
          {l.framework.phases.map((p, i) => (
            <article key={p.title} className="lp-phase" data-reveal>
              <div className="lp-phase__top"><span className="lp-phase__n">{pad(i + 1)}</span><em className="mono">{p.when}</em></div>
              <h3>{p.title}</h3>
              <ul>{p.actions.map(a => <li key={a}>{a}</li>)}</ul>
              <p className="lp-phase__out"><span className="mono">You get</span>{p.deliverable}</p>
            </article>
          ))}
        </div>
      </section>

      {/* DELIVERABLES + KPIs */}
      <section className="section lp-split">
        <div>
          <p className="label mono" data-reveal>What&apos;s included</p>
          <h2 className="h2 lp-h2s" data-reveal>Everything you need. <em className="serif">Nothing you don&apos;t.</em></h2>
          <ul className="lp-checks">{l.deliverables.map(d => <li key={d} data-reveal>{d}</li>)}</ul>
        </div>
        <div>
          <p className="label mono" data-reveal>What we measure</p>
          <h2 className="h2 lp-h2s" data-reveal>Results you can <em className="serif">actually see.</em></h2>
          <dl className="lp-kpis">
            {l.kpis.map(k => <div key={k.metric} data-reveal><dt>{k.metric}</dt><dd>{k.why}</dd></div>)}
          </dl>
        </div>
      </section>

      {/* COMMITMENT */}
      <section className="section lp-stay" id="commitment">
        <div className="lp-head">
          <p className="label mono" data-reveal>How long we stay with you</p>
          <h2 className="h2" data-reveal>{l.stay.headline}</h2>
          <p className="lp-lede" data-reveal>{l.stay.body}</p>
        </div>
        <ol className="lp-timeline">
          {l.stay.timeline.map((t, i) => (
            <li key={t.title + i} data-reveal>
              <i>{pad(i + 1)}</i>
              <em className="mono">{t.when}</em>
              <b>{t.title}</b>
              <p>{t.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* COMPARE */}
      <section className="section lp-compare">
        <p className="label mono" data-reveal>Why <span className="nocase">ilyana</span></p>
        <h2 className="h2" data-reveal>Typical agency vs. <em className="serif">ilyana.</em></h2>
        <div className="lp-table" role="table" aria-label="Typical agency compared with ilyana">
          <div className="lp-table__row lp-table__row--head" role="row"><span role="columnheader">Typical agency</span><span role="columnheader"><span className="nocase">ilyana</span> Digital</span></div>
          {l.compare.map(c => (
            <div key={c.us} className="lp-table__row" role="row" data-reveal>
              <span role="cell" className="lp-no">{c.them}</span>
              <span role="cell" className="lp-yes">{c.us}</span>
            </div>
          ))}
        </div>
        <div className="lp-stats">
          {stats.map(s => <div key={s.label} data-reveal><b>{s.value}{s.unit}</b><span>{s.label}</span></div>)}
        </div>
      </section>

      {/* PRICING */}
      <section className="section lp-pricing" id="pricing">
        <div className="lp-head">
          <p className="label mono" data-reveal>Packages</p>
          <h2 className="h2" data-reveal>Clear prices. <em className="serif">No surprises.</em></h2>
          <p className="lp-lede" data-reveal>{l.priceNote} <a href="/pricing">See all prices →</a></p>
        </div>
        <div className="lp-grid3">
          {packs.map(p => (
            <article key={p.id} className={`lp-pack${p.highlight ? ' is-hot' : ''}`} data-reveal>
              {p.highlight && <span className="lp-pack__tag mono">Most popular</span>}
              <h3>{p.item.name}</h3>
              <p className="lp-pack__for">{p.for}</p>
              <b className="lp-pack__price"><Price id={p.id} /></b>
              <p className="lp-pack__time mono">{p.item.timeline}</p>
              <ul>{p.item.includes.split(/,\s*/).map(x => <li key={x}>{x}</li>)}</ul>
              <a href="#contact" className={`btn btn--wide${p.highlight ? '' : ' btn--ghost'}`}>Choose this package</a>
            </article>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="section faq" id="faq">
        <div className="faq__head">
          <p className="label mono" data-reveal>FAQ</p>
          <h2 className="h2" data-reveal>Straight <em className="serif">answers.</em></h2>
        </div>
        <div className="faq__list">
          {l.faqs.map(f => (
            <details key={f.q} data-reveal>
              <summary>{f.q}<i /></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="section contact lp-contact" id="contact">
        <div className="lp-head">
          <p className="label mono" data-reveal>Free plan · no obligation</p>
          <h2 className="h2" data-reveal>{l.cta.title}</h2>
          <p className="lp-lede" data-reveal>{l.cta.sub}</p>
        </div>
        <div className="contact__grid">
          <ContactForm source={`${l.nav} page`} />
          <ContactAside settings={settings} />
        </div>
      </section>
    </PageShell>
  );
}

type ContactSettings = { email: string; whatsappLink: string; whatsappDisplay: string; whatsapp2Link?: string; whatsapp2Display?: string; address: string };

export function ContactAside({ settings }: { settings: ContactSettings }) {
  return (
    <aside className="contact__aside">
      <div><span className="mono">Email</span><a href={`mailto:${settings.email}`} className="biglink">{settings.email}</a></div>
      <div className="contact__phones"><span className="mono">WhatsApp</span>
        <a href={settings.whatsappLink} className="biglink" target="_blank" rel="noopener noreferrer">{settings.whatsappDisplay}</a>
        {settings.whatsapp2Display && <a href={settings.whatsapp2Link || '#'} className="biglink" target="_blank" rel="noopener noreferrer">{settings.whatsapp2Display}</a>}
      </div>
      <div><span className="mono">Office</span><p>{settings.address}</p></div>
      <div><span className="mono">Next step</span><p>A short call → a written proposal with scope, timeline and a fixed price.</p></div>
    </aside>
  );
}
