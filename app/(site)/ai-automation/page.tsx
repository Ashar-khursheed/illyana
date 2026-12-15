import type { Metadata } from 'next';
import { HeroVisual, Showcase } from '@/components/landing/Showcases';
import { PageShell } from '@/components/site/PageShell';
import { pageMetadata } from '@/lib/seo';
import { site } from '@/lib/site';

export const revalidate = 3600;

const TITLE = 'AI & Automation Services for E-commerce and Business';
const DESCRIPTION = 'AI automation services that save hours every week: AI chatbots, AI product content, business process automation and custom AI tools, built around how your business works.';

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata('/ai-automation', { title: TITLE, description: DESCRIPTION });
}

const CARDS = [
  { href: '/ai-agents-chatbots', icon: '💬', title: 'AI Agents & Chatbots', body: 'Answer customers 24/7 on WhatsApp and your website, capture leads and track orders.' },
  { href: '/ai-product-content', icon: '✍️', title: 'AI Product Content at Scale', body: 'SEO-ready titles, descriptions and attributes for thousands of SKUs, checked by people.' },
  { href: '/business-automation', icon: '⚙️', title: 'Business Automation', body: 'Orders, reports, invoices and lead follow-ups that run on their own.' },
  { href: '/custom-ai-tools-saas', icon: '🧩', title: 'Custom AI Tools & SaaS', body: 'Have a problem? We build the tool that solves it.' },
];

const STEPS = [
  { title: 'Free automation review', body: 'We find the tasks that take the most time.' },
  { title: 'Hours saved + fixed quote', body: 'We estimate the hours saved and give a fixed quote.' },
  { title: 'Build, test and train', body: 'We build it, test it with real data and train your team.' },
  { title: 'Monitor and improve', body: 'We watch the results and improve every month.' },
];

const FAQS = [
  { q: 'Is AI safe for my customer data?', a: 'We use business-grade AI services and share only the data each task needs.' },
  { q: 'Will AI replace my team?', a: 'No. It removes repetitive work so your team can focus on customers and growth.' },
  { q: 'Do I need technical knowledge?', a: 'No. We set everything up and train your team.' },
];

const pad = (n: number) => String(n).padStart(2, '0');

export default function AiAutomationPage() {
  const url = `${site.url}/ai-automation`;
  const json = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Service', '@id': `${url}#service`, name: 'AI & Automation', serviceType: 'AI automation services', description: DESCRIPTION, url, provider: { '@id': `${site.url}/#organization` }, areaServed: 'Worldwide',
        hasOfferCatalog: { '@type': 'OfferCatalog', name: 'AI & Automation services', itemListElement: CARDS.map(c => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: c.title, url: `${site.url}${c.href}` } })) } },
      { '@type': 'FAQPage', mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: site.url },
        { '@type': 'ListItem', position: 2, name: 'AI & Automation', item: url },
      ] },
    ],
  }).replace(/</g, '\\u003c');

  return (
    <PageShell path="/ai-automation" className="lp lp--ai">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
      <section className="lp-hero">
        <div className="lp-hero__copy">
          <nav className="lp-crumbs mono reveal-up" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/services">Services</a> / <span>AI &amp; Automation</span></nav>
          <p className="eyebrow mono reveal-up"><span className="tick" />AI &amp; Automation</p>
          <h1 className="lp-h1 reveal-up">AI that saves hours, <em className="serif">not just headlines.</em></h1>
          <p className="lp-sub reveal-up">Our AI automation services take the repetitive work out of your business, from answering customers to writing product content and moving data between tools, so your team works faster and makes fewer mistakes.</p>
          <div className="hero__ctas reveal-up">
            <a href="/business-automation#contact" className="btn" data-magnetic>Book a free automation review <span className="arrow">→</span></a>
            <a href="#services" className="btn btn--ghost" data-magnetic>See what we automate</a>
          </div>
          <p className="ai-proof mono reveal-up">We built an AI content pipeline that writes and checks product content for large product catalogs.</p>
        </div>
        <HeroVisual variant="ai" />
      </section>

      <section className="section ai-hub" id="services">
        <p className="label mono" data-reveal>Four ways we automate</p>
        <div className="ai-hub__grid">
          {CARDS.map((c, i) => (
            <a key={c.href} href={c.href} className="ai-hub__card" data-reveal>
              <span className="mono">{pad(i + 1)}</span>
              <i aria-hidden="true">{c.icon}</i>
              <h2>{c.title}</h2>
              <p>{c.body}</p>
              <b>Explore <span aria-hidden="true">→</span></b>
            </a>
          ))}
        </div>
      </section>

      <Showcase variant="ai" copy={{ kicker: 'How it connects', title: 'Messages and orders in.', accent: 'Work done out.', sub: 'One assistant connected to your store, WhatsApp, sheets and CRM.' }} />

      <section className="section lp-strategy" id="strategy">
        <div className="lp-head">
          <p className="label mono" data-reveal>How we work</p>
          <h2 className="h2" data-reveal>From time-wasting task <em className="serif">to automation.</em></h2>
        </div>
        <div className="lp-phases">
          <div className="lp-rail" aria-hidden="true"><i /></div>
          {STEPS.map((s, i) => (
            <article key={s.title} className="lp-phase" data-reveal>
              <div className="lp-phase__top"><span className="lp-phase__n">{pad(i + 1)}</span><em className="mono">Step {i + 1}</em></div>
              <h3>{s.title}</h3>
              <p className="lp-phase__body">{s.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section faq" id="faq">
        <div className="faq__head">
          <p className="label mono" data-reveal>FAQ</p>
          <h2 className="h2" data-reveal>Straight <em className="serif">answers.</em></h2>
        </div>
        <div className="faq__list">
          {FAQS.map(f => (
            <details key={f.q} data-reveal>
              <summary>{f.q}<i /></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="section ai-cta">
        <div className="ai-cta__card" data-reveal>
          <h2 className="h2">Find the hours <em className="serif">hiding in your week.</em></h2>
          <p>We review your daily tasks and show what can run on its own, with the hours saved and a fixed quote.</p>
          <a href="/business-automation#contact" className="btn">Book a free automation review <span className="arrow">→</span></a>
        </div>
      </section>
    </PageShell>
  );
}
