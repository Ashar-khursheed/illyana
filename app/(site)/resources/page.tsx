import type { Metadata } from 'next';
import { PageHero, PageShell } from '@/components/site/PageShell';
import { getHome, getLegalPages, getPublishedPosts, getSettings } from '@/lib/data';
import { pageMetadata } from '@/lib/seo';

export const revalidate = 3600;

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata('/resources', {
    title: 'Resources — Free Audit, Guides, Pricing, FAQs & Policies',
    description: 'Free Shopify store audit, e-commerce guides, transparent pricing, answers to common questions and our policies — everything in one place.',
  });
}

export default async function ResourcesPage() {
  const [home, posts, legal, settings] = await Promise.all([getHome(), getPublishedPosts(), getLegalPages(), getSettings()]);
  const tools = [
    { href: '/free-store-audit', tag: 'Free', title: 'Shopify store audit', body: 'A 40-point review of speed, SEO, conversion and tracking — with a walkthrough call.' },
    { href: '/pricing', tag: 'Guide', title: 'Pricing guide', body: 'Starting prices for every service in USD and PKR, with what is included.' },
    { href: '/blog', tag: 'Blog', title: 'Guides & articles', body: 'Practical guides on stores, marketing, SEO and AI for growing businesses.' },
    { href: settings.whatsappLink, tag: 'Chat', title: 'Ask us on WhatsApp', body: `Questions? Message ${settings.whatsappDisplay} — a person replies.` },
  ];
  return (
    <PageShell path="/resources" className="pg pg--resources">
      <PageHero crumb="Resources" eyebrow="Resources" title="Useful things," accent="free to use." sub="Tools, guides and straight answers to help you make better decisions — whether you work with us or not." />

      <section className="section rs-tools">
        <div className="rs-grid">
          {tools.map(t => (
            <a key={t.title} href={t.href} className="rs-card" data-reveal {...(t.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
              <span className="mono">{t.tag}</span>
              <h3>{t.title}</h3>
              <p>{t.body}</p>
              <i aria-hidden="true">→</i>
            </a>
          ))}
        </div>
      </section>

      {posts.length > 0 && (
        <section className="section rs-posts">
          <div className="lp-head">
            <p className="label mono" data-reveal>Latest guides</p>
            <h2 className="h2" data-reveal>From the <em className="serif">blog.</em></h2>
          </div>
          <div className="bl-grid">
            {posts.slice(0, 3).map(p => (
              <a key={p.slug} href={`/blog/${p.slug}`} className="bl-card" data-reveal>
                <span className="mono">{p.tags.slice(0, 2).join(' · ')}</span>
                <h3>{p.title}</h3>
                <p>{p.excerpt}</p>
              </a>
            ))}
          </div>
        </section>
      )}

      <section className="section faq" id="faq">
        <div className="faq__head">
          <p className="label mono" data-reveal>FAQ</p>
          <h2 className="h2" data-reveal>Common <em className="serif">questions.</em></h2>
        </div>
        <div className="faq__list">
          {home.faqs.map(f => (
            <details key={f.q} data-reveal>
              <summary>{f.q}<i /></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="section rs-legal">
        <p className="label mono" data-reveal>Policies</p>
        <ul className="rs-legal__list">
          {legal.map(l => <li key={l.slug} data-reveal><a href={`/${l.slug}`}>{l.title}<span aria-hidden="true">→</span></a></li>)}
        </ul>
      </section>
    </PageShell>
  );
}
