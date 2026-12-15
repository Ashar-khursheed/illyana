import type { Metadata } from 'next';
import { Icon } from '@/components/Icon';
import { PageHero, PageShell } from '@/components/site/PageShell';
import { getHome, getServices, getSettings } from '@/lib/data';
import { serviceMenu } from '@/lib/landings';
import { pageMetadata } from '@/lib/seo';

export const revalidate = 3600;

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata('/about', {
    title: 'About ilyana Digital — A 360° E-commerce & Technology Company',
    description: 'ilyana Digital (Private) Limited is a Karachi-based 360° e-commerce and technology company working with businesses worldwide.',
  });
}

export default async function AboutPage() {
  const [home, services, settings] = await Promise.all([getHome(), getServices(), getSettings()]);
  const menu = serviceMenu(services);
  return (
    <PageShell path="/about" className="pg pg--about">
      <PageHero crumb="About" eyebrow="About us" title="One team for the whole" accent="digital side of your business." sub="ilyana Digital (Private) Limited is a 360° e-commerce and technology company. We build websites, online stores, mobile apps and custom software; create AI tools and automations that make work faster and simpler; and run e-commerce operations, SEO and digital marketing for businesses." />

      <section className="section ab-story">
        <div className="ab-story__grid">
          <div data-reveal>
            <p className="label mono">Why we exist</p>
            <h2 className="h2">Most businesses juggle <em className="serif">five vendors.</em></h2>
          </div>
          <div className="ab-story__text" data-reveal>
            <p>A developer builds the store. A freelancer runs the ads. Someone else uploads products. Nobody owns the result, and every handover loses time and money.</p>
            <p>We put build, growth, operations and automation under one roof, so one accountable team is responsible for how your business performs online — from the first line of code to the thousandth order.</p>
            <p>We are based in Karachi, Pakistan, and our team works remotely with clients around the world.</p>
          </div>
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

      <section className="section ab-values">
        <div className="lp-head">
          <p className="label mono" data-reveal>How we work</p>
          <h2 className="h2" data-reveal>Principles we <em className="serif">put in writing.</em></h2>
        </div>
        <div className="pillars">
          {home.pillars.map((p, i) => (
            <article key={p.title} className="pillar" data-reveal>
              <span className="pillar__i mono">{String.fromCharCode(65 + i)}</span>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section ab-office">
        <div className="ab-office__card" data-reveal>
          <p className="label mono">Visit or write to us</p>
          <h2 className="h2">Karachi, <em className="serif">and everywhere.</em></h2>
          <dl>
            <div><dt className="mono">Company</dt><dd><span className="nocase">ilyana</span> Digital (Private) Limited</dd></div>
            <div><dt className="mono">Office</dt><dd>{settings.address}</dd></div>
            <div><dt className="mono">Email</dt><dd><a href={`mailto:${settings.email}`}>{settings.email}</a></dd></div>
            <div><dt className="mono">WhatsApp</dt><dd><a href={settings.whatsappLink} target="_blank" rel="noopener noreferrer">{settings.whatsappDisplay}</a>{settings.whatsapp2Display && <><br /><a href={settings.whatsapp2Link || '#'} target="_blank" rel="noopener noreferrer">{settings.whatsapp2Display}</a></>}</dd></div>
          </dl>
          <a href="/free-audit" className="btn">Get a free audit <span className="arrow">→</span></a>
        </div>
      </section>
    </PageShell>
  );
}
