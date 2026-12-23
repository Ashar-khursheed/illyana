import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getLegalPage, getLegalPages } from '@/lib/data';
import { headings, renderMarkdown, withHeadingIds } from '@/lib/markdown';
import { pageMetadata } from '@/lib/seo';
import { PageHero, PageShell } from './PageShell';
import { pkDate } from '@/lib/time';
import { metaFor } from '@/lib/meta';

export async function legalMetadata(slug: string): Promise<Metadata> {
  const page = await getLegalPage(slug);
  return pageMetadata(`/${slug}`, { title: page?.title ?? 'Policy', description: metaFor(`/${slug}`)?.description ?? page?.title ?? '' });
}

export async function LegalDoc({ slug }: { slug: string }) {
  const [page, all] = await Promise.all([getLegalPage(slug), getLegalPages()]);
  if (!page) notFound();
  const toc = headings(page.body);
  const updated = pkDate(page.updatedAt, 'long');
  return (
    <PageShell path={`/${slug}`} className="pg pg--legal">
      <PageHero crumb={page.title} eyebrow="Legal" title={page.title} sub={`Last updated ${updated} · ilyana Digital (Private) Limited`} />
      <div className="legal">
        <aside className="legal__nav">
          {toc.length > 2 && (
            <>
              <p className="mono">On this page</p>
              <ul>{toc.map(h => <li key={h.id}><a href={`#${h.id}`}>{h.text}</a></li>)}</ul>
            </>
          )}
          <p className="mono">Policies</p>
          <ul>{all.map(l => <li key={l.slug}><a href={`/${l.slug}`} className={l.slug === slug ? 'is-on' : ''}>{l.title}</a></li>)}</ul>
        </aside>
        <div className="prose legal__body" dangerouslySetInnerHTML={{ __html: withHeadingIds(renderMarkdown(page.body)) }} />
      </div>
    </PageShell>
  );
}
