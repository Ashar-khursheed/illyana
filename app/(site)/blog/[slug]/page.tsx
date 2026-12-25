import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageShell } from '@/components/site/PageShell';
import { getPost, getPublishedPosts } from '@/lib/data';
import { headings, readingMinutes, renderMarkdown, withHeadingIds } from '@/lib/markdown';
import { NOT_FOUND_META, pageMetadata } from '@/lib/seo';
import { site } from '@/lib/site';
import { pkDate } from '@/lib/time';
import { metaFor } from '@/lib/meta';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = true;
export const revalidate = 600;

export async function generateStaticParams() {
  return (await getPublishedPosts()).map(p => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getPost((await params).slug);
  if (!p) return NOT_FOUND_META;
  const built = metaFor(`/blog/${p.slug}`);
  const meta = await pageMetadata(`/blog/${p.slug}`, { title: p.seoTitle || built?.title || p.title, description: p.seoDescription || built?.description || p.excerpt, image: p.coverUrl || undefined, type: 'article' });
  return { ...meta, openGraph: { ...meta.openGraph, type: 'article', publishedTime: p.publishedAt ?? undefined, modifiedTime: p.updatedAt, tags: p.tags } };
}

const fmt = (d: string | null) => pkDate(d, 'long');

export default async function PostPage({ params }: Props) {
  const p = await getPost((await params).slug);
  if (!p) notFound();
  const all = await getPublishedPosts();
  const related = all.filter(x => x.slug !== p.slug && x.tags.some(t => p.tags.includes(t))).slice(0, 3);
  const toc = headings(p.body);
  const url = `${site.url}/blog/${p.slug}`;
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting', '@id': `${url}#article`, headline: p.title, description: p.excerpt, url,
        datePublished: p.publishedAt, dateModified: p.updatedAt, keywords: p.tags.join(', '),
        ...(p.coverUrl ? { image: p.coverUrl } : {}),
        author: { '@type': 'Organization', name: p.author || site.name, url: site.url },
        publisher: { '@id': `${site.url}/#organization` },
        mainEntityOfPage: url,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: site.url },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${site.url}/blog` },
          { '@type': 'ListItem', position: 3, name: p.title, item: url },
        ],
      },
    ],
  };

  return (
    <PageShell path={`/blog/${p.slug}`} className="pg pg--post">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <article className="post">
        <header className="post__head">
          <nav className="lp-crumbs mono reveal-up" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/blog">Blog</a> / <span>Article</span></nav>
          <p className="eyebrow mono reveal-up"><span className="tick" />{p.tags.slice(0, 3).join(' · ')}</p>
          <h1 className="pg-h1 post__title reveal-up">{p.title}</h1>
          <p className="pg-sub reveal-up">{p.excerpt}</p>
          <p className="post__meta mono reveal-up">{p.author} · {fmt(p.publishedAt)} · {readingMinutes(p.body)} min read</p>
          {p.coverUrl && <img className="post__cover reveal-up" src={p.coverUrl} alt="" />}
        </header>
        <div className="post__layout">
          {toc.length > 2 && (
            <aside className="post__toc" aria-label="On this page">
              <p className="mono">On this page</p>
              <ul>{toc.map(h => <li key={h.id}><a href={`#${h.id}`}>{h.text}</a></li>)}</ul>
            </aside>
          )}
          <div className="prose" dangerouslySetInnerHTML={{ __html: withHeadingIds(renderMarkdown(p.body)) }} />
        </div>
        <div className="post__cta" data-reveal>
          <h2>Want us to do this for you?</h2>
          <p>Get a free audit and a written plan with fixed pricing.</p>
          <a href="/free-store-audit" className="btn">Get a free audit <span className="arrow">→</span></a>
        </div>
      </article>

      {related.length > 0 && (
        <section className="section bl-list">
          <p className="label mono">Related guides</p>
          <div className="bl-grid">
            {related.map(r => (
              <a key={r.slug} href={`/blog/${r.slug}`} className="bl-card" data-reveal>
                <span className="mono">{readingMinutes(r.body)} min read</span>
                <h3>{r.title}</h3>
                <p>{r.excerpt}</p>
              </a>
            ))}
          </div>
        </section>
      )}
    </PageShell>
  );
}
