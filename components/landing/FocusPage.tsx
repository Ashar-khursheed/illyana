import { getServices, getSettings } from '@/lib/data';
import { FocusPage as Focus, markets, offers } from '@/lib/focus-pages';
import { site } from '@/lib/site';
import { caseStudies } from '@/lib/work-seed';
import { ContactForm } from '../ContactForm';
import { PageShell } from '../site/PageShell';
import { ContactAside } from './LandingPage';
import { HeroVisual } from './Showcases';

type LinkCard = { href: string; title: string; text: string };

function Cards({ label, title, accent, cards }: { label: string; title: string; accent: string; cards: LinkCard[] }) {
  if (!cards.length) return null;
  return (
    <section className="section lp-related">
      <p className="label mono" data-reveal>{label}</p>
      <h2 className="h2 lp-h2s" data-reveal>{title} <em className="serif">{accent}</em></h2>
      <div className="lp-related__grid">
        {cards.map(c => (
          <a key={c.href} href={c.href} className="lp-related__card" data-reveal>
            <b>{c.title}</b><span>{c.text}</span><i aria-hidden="true">→</i>
          </a>
        ))}
      </div>
    </section>
  );
}

/** Offer and country pages (lib/focus-pages.ts), in the same design as the service pages. */
export async function FocusPage({ p }: { p: Focus }) {
  const [services, settings] = await Promise.all([getServices(), getSettings()]);
  const url = `${site.url}/${p.slug}`;
  const json = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Service', '@id': `${url}#service`, name: p.eyebrow, serviceType: p.keyword, description: p.description, url, provider: { '@id': `${site.url}/#organization` }, areaServed: p.areaServed.map(name => ({ '@type': 'Country', name })) },
      { '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: p.faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: site.url },
        { '@type': 'ListItem', position: 2, name: p.nav, item: url },
      ] },
    ],
  }).replace(/</g, '\\u003c');

  const offerCards = offers.filter(o => o.slug !== p.slug).map(o => ({ href: `/${o.slug}`, title: `${o.h1} ${o.h1Accent}`, text: o.sub }));
  const work = p.cases.flatMap(id => caseStudies.filter(c => c.id === id)).map(c => ({ href: `/case-studies#${c.id}`, title: c.client, text: c.heading }));
  const related = p.services.flatMap(slug => services.filter(s => s.slug === slug)).map(s => ({ href: `/${s.slug}`, title: s.nav, text: s.short }));
  const places = markets.filter(m => m.slug !== p.slug).map(m => ({ href: `/${m.slug}`, title: m.nav, text: m.short }));

  return (
    <PageShell path={`/${p.slug}`} className={`lp lp--${p.variant}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
      <section className="lp-hero">
        <div className="lp-hero__copy">
          <nav className="lp-crumbs mono reveal-up" aria-label="Breadcrumb"><a href="/">Home</a> / <span>{p.nav}</span></nav>
          <h1 className="lp-title">
            <span className="eyebrow mono reveal-up"><span className="tick" />{p.eyebrow}</span>{' '}
            <span className="lp-h1 reveal-up">{p.h1} <em className="serif">{p.h1Accent}</em></span>
          </h1>
          <p className="lp-sub reveal-up">{p.sub}</p>
          <div className="hero__ctas reveal-up">
            <a href="#contact" className="btn" data-magnetic>{p.cta.button} <span className="arrow">→</span></a>
            <a href={settings.whatsappLink} className="btn btn--ghost" target="_blank" rel="noopener noreferrer" data-magnetic>Chat on WhatsApp</a>
          </div>
          <ul className="lp-proof reveal-up">{p.proof.map(t => <li key={t}>{t}</li>)}</ul>
        </div>
        <HeroVisual variant={p.variant} />
      </section>

      {p.kind === 'market' && <Cards label="Two offers to start with" title="More done," accent="less to pay for." cards={offerCards} />}

      <section className="section lp-pains">
        <p className="label mono" data-reveal>{p.main.label}</p>
        <h2 className="h2 lp-h2s" data-reveal>{p.main.title} <em className="serif">{p.main.accent}</em></h2>
        <div className="lp-grid3 fp-cards">
          {p.main.cards.map(c => <article key={c.title} className="lp-pain" data-reveal><h3>{c.title}</h3><p>{c.body}</p></article>)}
        </div>
      </section>

      <section className="section">
        <p className="label mono" data-reveal>{p.included.label}</p>
        <h2 className="h2 lp-h2s" data-reveal>{p.included.title} <em className="serif">{p.included.accent}</em></h2>
        {p.included.sub && <p className="lp-lede" data-reveal>{p.included.sub}</p>}
        <ul className="lp-checks fp-cards">{p.included.items.map(t => <li key={t} data-reveal>{t}</li>)}</ul>
      </section>

      <Cards label="Real work" title="See it" accent="in practice." cards={work} />

      <section className="section faq" id="faq">
        <div className="faq__head">
          <p className="label mono" data-reveal>FAQ</p>
          <h2 className="h2" data-reveal>Straight <em className="serif">answers.</em></h2>
        </div>
        <div className="faq__list">
          {p.faqs.map(f => <details key={f.q} data-reveal><summary>{f.q}<i /></summary><p>{f.a}</p></details>)}
        </div>
      </section>

      <Cards label="Services" title="Where to" accent="start." cards={related} />
      <Cards label="Where we work" title={p.kind === 'market' ? 'Also' : 'Available'} accent={p.kind === 'market' ? 'serving.' : 'in.'} cards={places} />

      <section className="section contact lp-contact" id="contact">
        <div className="lp-head">
          <p className="label mono" data-reveal>Free plan · no obligation</p>
          <h2 className="h2" data-reveal>{p.cta.title}</h2>
          <p className="lp-lede" data-reveal>{p.cta.sub}</p>
        </div>
        <div className="contact__grid">
          <ContactForm source={`${p.nav} page`} preselect={p.variant === 'ai' ? 'automate' : 'operate'} />
          <ContactAside settings={settings} />
        </div>
      </section>
    </PageShell>
  );
}
