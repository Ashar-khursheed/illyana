import { notFound } from 'next/navigation';
import { MarkdownField, PageHead, SwitchField } from '@/components/admin/ui';
import { query } from '@/lib/db';
import { saveLegal } from '../../../actions';

export const metadata = { title: 'Edit legal page' };

export default async function EditLegal({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const isNew = slug === 'new';
  const [row] = isNew ? [] : await query<{ slug: string; title: string; body: string; published: number }>('SELECT slug, title, body, published FROM legal_pages WHERE slug = ?', [slug]);
  if (!isNew && !row) notFound();
  return (
    <>
      <PageHead title={isNew ? 'New legal page' : row.title} lede={isNew ? 'New pages are linked from the footer and the Resources page.' : `/${slug}`}>
        <a href="/admin/legal" className="ad-btn ad-btn--ghost">← All legal pages</a>
        {!isNew && <a href={`/${slug}`} target="_blank" rel="noopener noreferrer" className="ad-btn ad-btn--ghost">View page ↗</a>}
      </PageHead>
      <form action={saveLegal} className="ad-form">
        <div className="ad-card ad-grid2">
          <label className="ad-field"><span>Title</span><input name="title" defaultValue={row?.title ?? ''} required /></label>
          <label className="ad-field"><span>URL slug</span><input name="slug" defaultValue={row?.slug ?? ''} required readOnly={!isNew} /></label>
          <SwitchField name="published" label="Live on the website" initial={isNew ? true : !!row.published} />
        </div>
        <MarkdownField name="body" initial={row?.body ?? ''} />
        <div className="ad-savebar"><button className="ad-btn">Save page</button></div>
      </form>
    </>
  );
}
