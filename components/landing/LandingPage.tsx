import { getCatalog, getPublishedPosts, getServices, getSettings } from '@/lib/data';
import { CatalogItem } from '@/lib/catalog';
import { stats } from '@/lib/content';
import { offersFor } from '@/lib/focus-pages';
import type { Landing } from '@/lib/landing-types';
import { site } from '@/lib/site';
import { caseStudies } from '@/lib/work-seed';
import { ContactForm } from '../ContactForm';
import { Includes, Price } from '../Region';
import { PageShell } from '../site/PageShell';
import { HeroVisual, Showcase } from './Showcases';

const pad = (n: number) => String(n).padStart(2, '0');

// Monthly services promise different things from build projects (no code warranty; notice period instead).
const MONTHLY_STATS = [
  { value: 100, unit: '%', label: 'Ad accounts, pages and data stay in your name' },
  { value: 7, unit: 'd', label: 'A report every week, straight from the platforms' },
  { value: 30, unit: 'd', label: 'Written notice to cancel. Month-to-month, no lock-in' },
  { value: 4, unit: 'h', label: 'Target first response on business days' },
];

/** Blog guides that belong to a service. */
const GUIDES: Record<string, string> = {
  'shopify-store-development': 'shopify-store-launch-checklist',
  'free-store-audit': 'shopify-store-launch-checklist',
  'ai-agents-chatbots': 'whatsapp-ai-chatbot-for-ecommerce',
};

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
      step: l.framework.phases.map((p, i) => ({ '@type': 'HowToStep', position: i + 1, name: `${p.when}: ${p.title}`, text: p.actions.length ? p.actions.join('. ') : p.title })),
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
  const [catalog, settings, services, posts] = await Promise.all([getCatalog(), getSettings(), getServices(), getPublishedPosts()]);
  // Real projects that used this service, then its guide.
  const guide = posts.find(p => p.slug === GUIDES[l.slug]);
  const proof = [
    ...caseStudies.filter(c => c.services.some(s => s.href === `/${l.slug}`)).slice(0, 3).map(c => ({ href: `/case-studies#${c.id}`, title: c.client, text: c.heading })),
    ...(guide ? [{ href: `/blog/${guide.slug}`, title: 'Free guide', text: guide.title }] : []),
  ];
  const related = (l.related ?? []).map(s => services.find(x => x.slug === s) ?? (s === 'ai-automation' ? { slug: s, nav: 'AI & Automation', short: 'All our AI services in one place' } : null)).filter(Boolean) as { slug: string; nav: string; short: string }[];
  const ctaLabel = l.cta.button ?? 'Get my free plan';
  const packs = l.packages.map(p => ({ ...p, item: catalog.find(c => c.id === p.id) })).filter(p => p.item) as (Landing['packages'][number] & { item: CatalogItem })[];

  return (
    <PageShell path={`/${l.slug}`} className={`lp lp--${l.variant}`}>
      <LandingSchema l={l} items={packs.map(p => p.item)} />

      {/* HERO */}
      <section className="lp-hero">
        <div className="lp-hero__copy">
          <nav className="lp-crumbs mono reveal-up" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/services">Services</a> / <span>{l.nav}</span></nav>
          {/* The service name is part of the H1, so the main heading says what the page sells. */}
          <h1 className="lp-title">
            <span className="eyebrow mono reveal-up"><span className="tick" />{l.eyebrow}</span>{' '}
            <span className="lp-h1 reveal-up">{l.h1} <em className="serif">{l.h1Accent}</em></span>
          </h1>
          <p className="lp-sub reveal-up">{l.sub}</p>
          <div className="hero__ctas reveal-up">
            <a href="#contact" className="btn" data-magnetic>{ctaLabel} <span className="arrow">→</span></a>
            <a href={settings.whatsappLink} className="btn btn--ghost" target="_blank" rel="noopener noreferrer" data-magnetic>Chat on WhatsApp</a>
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
              {p.actions.length > 0 && <ul>{p.actions.map(a => <li key={a}>{a}</li>)}</ul>}
              {p.deliverable && <p className="lp-phase__out"><span className="mono">You get</span>{p.deliverable}</p>}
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

      {/* LISTS · WHO · WHY · NOTES */}
      {(l.lists?.length || l.who || l.why?.length || l.notes?.length) ? (
        <section className="section lp-more">
          {l.lists?.map(list => (
            <div key={list.title} className="lp-chips" data-reveal>
              <p className="label mono">{list.title}</p>
              <ul>{list.items.map(x => <li key={x}>{x}</li>)}</ul>
            </div>
          ))}
          {(l.why?.length || l.who) && (
            <div className="lp-why">
              {l.why?.length ? (
                <div data-reveal>
                  <p className="label mono">Why <span className="nocase">ilyana</span></p>
                  <ul className="lp-checks">{l.why.map(w => <li key={w}>{w}</li>)}</ul>
                </div>
              ) : null}
              {l.who && (
                <div className="lp-who" data-reveal>
                  <p className="label mono">Who it&apos;s for</p>
                  <p>{l.who}</p>
                </div>
              )}
            </div>
          )}
          {l.notes?.length ? (
            <div className="lp-notes">
              {l.notes.map(n => (
                <article key={n.title} className="lp-note" data-reveal>
                  <h3>{n.title}</h3>
                  <p>{n.body}</p>
                  {n.href && <a href={n.href} className="lp-note__link">{n.link ?? 'Learn more'} <span aria-hidden="true">→</span></a>}
                </article>
              ))}
            </div>
          ) : null}
        </section>
      ) : null}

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
          {(l.group === 'grow' || l.group === 'operate' ? MONTHLY_STATS : stats).map(s => <div key={s.label} data-reveal><b>{s.value}{s.unit}</b><span>{s.label}</span></div>)}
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
              <Includes id={p.id} />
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

      {/* PROOF */}
      {proof.length > 0 && (
        <section className="section lp-related">
          <p className="label mono" data-reveal>Real work</p>
          <h2 className="h2 lp-h2s" data-reveal>See it <em className="serif">in practice.</em></h2>
          <div className="lp-related__grid">
            {proof.map(p => (
              <a key={p.href} href={p.href} className="lp-related__card" data-reveal>
                <b>{p.title}</b><span>{p.text}</span><i aria-hidden="true">→</i>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* RELATED */}
      {related.length > 0 && (
        <section className="section lp-related">
          <p className="label mono" data-reveal>One partner, the full 360°</p>
          <h2 className="h2 lp-h2s" data-reveal>Related <em className="serif">services.</em></h2>
          <div className="lp-related__grid">
            {[...related, ...offersFor(l.slug, l.group).map(o => ({ slug: o.slug, nav: o.nav, short: o.short }))].map(r => (
              <a key={r.slug} href={`/${r.slug}`} className="lp-related__card" data-reveal>
                <b>{r.nav}</b><span>{r.short}</span><i aria-hidden="true">→</i>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* CONTACT */}
      <section className="section contact lp-contact" id="contact">
        <div className="lp-head">
          <p className="label mono" data-reveal>{l.form === 'audit' ? 'Free · no obligation' : 'Free plan · no obligation'}</p>
          <h2 className="h2" data-reveal>{l.cta.title}</h2>
          <p className="lp-lede" data-reveal>{l.cta.sub}</p>
        </div>
        <div className="contact__grid">
          <ContactForm source={`${l.nav} page`} kind={l.form ?? 'contact'} preselect={l.group} />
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
      <div><span className="mono">Reply time</span><p>A senior lead replies within 4 business hours.</p></div>
      <div><span className="mono">Next step</span><p>A short call → a written proposal with scope, timeline and a fixed price.</p></div>
    </aside>
  );
}
