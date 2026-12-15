import type { Metadata } from 'next';
import { PageHero, PageShell } from '@/components/site/PageShell';
import { getPublishedPosts } from '@/lib/data';
import { readingMinutes } from '@/lib/markdown';
import { pageMetadata } from '@/lib/seo';
import { site } from '@/lib/site';

export const revalidate = 600;

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata('/blog', {
    title: 'Blog — E-commerce, Shopify, Marketing & AI Guides',
    description: 'Practical guides on Shopify stores, e-commerce marketing, SEO, marketplaces and AI automation from the ilyana Digital team.',
  });
}

const fmt = (d: string | null) => (d ? new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '');

export default async function BlogPage() {
  const posts = await getPublishedPosts();
  const [lead, ...rest] = posts;
  const schema = {
    '@context': 'https://schema.org', '@type': 'Blog', name: `${site.name} blog`, url: `${site.url}/blog`,
    blogPost: posts.map(p => ({ '@type': 'BlogPosting', headline: p.title, url: `${site.url}/blog/${p.slug}`, datePublished: p.publishedAt, author: { '@type': 'Organization', name: site.name } })),
  };
  return (
    <PageShell path="/blog" className="pg pg--blog">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <PageHero crumb="Blog" eyebrow="Guides & articles" title="Learn what actually" accent="moves the numbers." sub="Practical, no-fluff guides on stores, marketing, marketplaces and AI — written by the people who do the work." />

      {posts.length === 0 && <section className="section"><p className="pg-sub">New articles are on the way.</p></section>}

      {lead && (
        <section className="section bl-lead">
          <a href={`/blog/${lead.slug}`} className="bl-feature" data-reveal>
            {lead.coverUrl ? <img src={lead.coverUrl} alt="" loading="lazy" /> : <div className="bl-feature__art" aria-hidden="true"><span>{lead.title.slice(0, 1)}</span></div>}
            <div>
              <span className="mono">Latest · {fmt(lead.publishedAt)} · {readingMinutes(lead.body)} min read</span>
              <h2>{lead.title}</h2>
              <p>{lead.excerpt}</p>
              <b>Read article →</b>
            </div>
          </a>
        </section>
      )}

      {rest.length > 0 && (
        <section className="section bl-list">
          <div className="bl-grid">
            {rest.map(p => (
              <a key={p.slug} href={`/blog/${p.slug}`} className="bl-card" data-reveal>
                {p.coverUrl && <img src={p.coverUrl} alt="" loading="lazy" />}
                <span className="mono">{fmt(p.publishedAt)} · {readingMinutes(p.body)} min</span>
                <h3>{p.title}</h3>
                <p>{p.excerpt}</p>
              </a>
            ))}
          </div>
        </section>
      )}
    </PageShell>
  );
}
