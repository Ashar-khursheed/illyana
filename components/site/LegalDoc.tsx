import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getLegalPage, getLegalPages } from '@/lib/data';
import { headings, renderMarkdown, withHeadingIds } from '@/lib/markdown';
import { pageMetadata } from '@/lib/seo';
import { PageHero, PageShell } from './PageShell';

const DESCRIPTIONS: Record<string, string> = {
  'privacy-policy': 'How ilyana Digital collects, uses, shares and protects personal data, and the rights you have over it.',
  'terms-of-service': 'The terms that govern use of our website and the services ilyana Digital provides.',
  'refund-and-cancellation-policy': 'How refunds and cancellations work for projects and monthly services at ilyana Digital.',
  disclaimer: 'Important information about pricing, estimates, illustrative examples and third-party content on our website.',
  'cookie-policy': 'The cookies and similar tools we use, why we use them, and how to change your choices.',
};

export async function legalMetadata(slug: string): Promise<Metadata> {
  const page = await getLegalPage(slug);
  return pageMetadata(`/${slug}`, { title: page?.title ?? 'Policy', description: DESCRIPTIONS[slug] ?? page?.title ?? '' });
}

export async function LegalDoc({ slug }: { slug: string }) {
  const [page, all] = await Promise.all([getLegalPage(slug), getLegalPages()]);
  if (!page) notFound();
  const toc = headings(page.body);
  const updated = new Date(page.updatedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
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
