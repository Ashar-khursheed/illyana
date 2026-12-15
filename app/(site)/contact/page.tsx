import type { Metadata } from 'next';
import { ContactForm } from '@/components/ContactForm';
import { PageHero, PageShell } from '@/components/site/PageShell';
import { getSettings } from '@/lib/data';
import { pageMetadata } from '@/lib/seo';
import { site } from '@/lib/site';

export const revalidate = 3600;

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata('/contact', {
    title: 'Contact ilyana Digital — Tell Us About Your Project',
    description: 'Talk to ilyana Digital on WhatsApp or email, or send your project details. A senior lead replies within 4 business hours.',
  });
}

export default async function ContactPage() {
  const s = await getSettings();
  const boxes = [
    { tag: 'WhatsApp', value: s.whatsappDisplay, href: s.whatsappLink, external: true },
    { tag: 'Email', value: s.email, href: `mailto:${s.email}` },
    s.bookingUrl
      ? { tag: 'Book a call', value: 'Book a 30-min call', href: s.bookingUrl, external: true }
      : s.whatsapp2Display ? { tag: 'WhatsApp', value: s.whatsapp2Display, href: s.whatsapp2Link, external: true } : null,
  ].filter(Boolean) as { tag: string; value: string; href: string; external?: boolean }[];

  const json = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    url: `${site.url}/contact`,
    mainEntity: { '@id': `${site.url}/#organization` },
  }).replace(/</g, '\\u003c');

  return (
    <PageShell path="/contact" className="pg pg--contact">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
      <PageHero crumb="Contact" eyebrow="Contact" title="Tell us about" accent="your project." sub="Message us directly, or send the form and a senior lead will reply within 4 business hours." />

      <section className="section ct-boxes">
        <div className="ct-grid">
          {boxes.map(b => (
            <a key={b.tag + b.value} href={b.href} className="ct-box" data-reveal {...(b.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
              <span className="mono">{b.tag}</span>
              <b>{b.value}</b>
              <i aria-hidden="true">→</i>
            </a>
          ))}
        </div>
        <p className="ct-address mono" data-reveal>Office: {s.address}</p>
      </section>

      <section className="section contact lp-contact" id="contact">
        <div className="ct-form">
          <ContactForm source="Contact page" />
        </div>
      </section>
    </PageShell>
  );
}
