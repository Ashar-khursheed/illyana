import type { Metadata } from 'next';
import { ContactForm } from '@/components/ContactForm';
import { Price } from '@/components/Region';
import { ContactAside } from '@/components/landing/LandingPage';
import { HeroVisual } from '@/components/landing/Showcases';
import { PageHero, PageShell } from '@/components/site/PageShell';
import { getSettings } from '@/lib/data';
import { pageMetadata } from '@/lib/seo';

export const revalidate = 3600;

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata('/free-audit', {
    title: 'Get a Free Audit — Shopify Store, Website & Marketing Review',
    description: 'A free 40-point audit of your Shopify store or website — speed, SEO, conversion, trust and tracking — with a call to walk you through the fixes.',
  });
}

const AREAS = [
  { n: '10', title: 'Speed & tech', body: 'Mobile speed, app bloat, image weight and Core Web Vitals.' },
  { n: '10', title: 'SEO', body: 'Titles, collections, structure, schema and indexing.' },
  { n: '10', title: 'Conversion & trust', body: 'Product pages, reviews, policies, cart and checkout.' },
  { n: '10', title: 'Tracking', body: 'GA4 e-commerce, Meta Pixel and Conversions API, duplicate events.' },
];

export default async function FreeAuditPage() {
  const settings = await getSettings();
  return (
    <PageShell path="/free-audit" className="pg pg--audit lp--marketing-light">
      <div className="au-top">
        <PageHero crumb="Free audit" eyebrow="Free · no obligation" title="Find out what is" accent="holding you back." sub="Send us your store or website. We review it against 40 points, send you a prioritised fix list and walk you through it on a call. Keep the report — no strings attached." />
        <div className="au-visual"><HeroVisual variant="marketing" /></div>
      </div>

      <section className="section au-areas">
        <p className="label mono" data-reveal>What we check</p>
        <div className="au-grid">
          {AREAS.map(a => (
            <article key={a.title} className="au-card" data-reveal>
              <b>{a.n}</b><span className="mono">checks</span>
              <h3>{a.title}</h3>
              <p>{a.body}</p>
            </article>
          ))}
        </div>
        <p className="au-paid" data-reveal>Want deeper analysis? A detailed audit is available for <Price id="audit" />.</p>
      </section>

      <section className="section contact lp-contact" id="contact">
        <div className="lp-head">
          <p className="label mono" data-reveal>Request your audit</p>
          <h2 className="h2" data-reveal>Send your link. <em className="serif">We do the rest.</em></h2>
        </div>
        <div className="contact__grid">
          <ContactForm kind="audit" source="Free audit page" />
          <ContactAside settings={settings} />
        </div>
      </section>
    </PageShell>
  );
}
