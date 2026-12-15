import { steps } from '@/lib/content';
import type { SiteSettings } from '@/lib/home';
import { ADDRESS, site } from '@/lib/site';

/**
 * Schema.org JSON-LD for search and answer engines: who we are, where we are, FAQs and how we work.
 * Only facts that are also on the page and in our policies — no invented ratings.
 */
export function StructuredData({ faqs, settings }: { faqs: { q: string; a: string }[]; settings: SiteSettings }) {
  const org = `${site.url}/#organization`;
  const sameAs = Object.values(settings.social).filter(Boolean);
  const graph = [
    {
      '@type': ['Organization', 'ProfessionalService'],
      '@id': org,
      name: site.name,
      legalName: site.legalName,
      url: site.url,
      logo: { '@type': 'ImageObject', url: `${site.url}/icon-512.png`, width: 512, height: 512 },
      image: `${site.url}/opengraph-image`,
      email: settings.email,
      telephone: settings.whatsappDisplay.replace(/\s/g, ''),
      description: site.description,
      slogan: site.tagline,
      address: { '@type': 'PostalAddress', streetAddress: ADDRESS.street, addressLocality: ADDRESS.city, addressCountry: ADDRESS.countryCode },
      areaServed: ['Worldwide', 'PK'],
      knowsAbout: ['Shopify', 'E-commerce', 'Website development', 'Mobile apps', 'SEO', 'Google Ads', 'Meta Ads', 'Social media marketing', 'Daraz', 'Amazon', 'AI chatbots', 'Business automation'],
      contactPoint: [settings.whatsappDisplay, settings.whatsapp2Display].filter(Boolean).map(t => ({ '@type': 'ContactPoint', contactType: 'sales', email: settings.email, telephone: t.replace(/\s/g, ''), availableLanguage: ['English', 'Urdu'], areaServed: ['Worldwide', 'PK'] })),
      ...(sameAs.length ? { sameAs } : {}),
    },
    {
      '@type': 'WebSite',
      '@id': `${site.url}/#website`,
      url: site.url,
      name: site.name,
      description: site.description,
      publisher: { '@id': org },
      inLanguage: 'en',
    },
    {
      '@type': 'WebPage',
      '@id': `${site.url}/#webpage`,
      url: site.url,
      name: site.title,
      description: site.description,
      isPartOf: { '@id': `${site.url}/#website` },
      about: { '@id': org },
      inLanguage: 'en',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.hero__title', '.manifesto__text', '.pt-head'] },
    },
    {
      '@type': 'FAQPage',
      '@id': `${site.url}/#faq`,
      mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
    {
      '@type': 'HowTo',
      '@id': `${site.url}/#method`,
      name: 'How ilyana Digital delivers a project',
      step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: s.body })),
    },
  ];

  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
