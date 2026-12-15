import { notFound } from 'next/navigation';
import { ConfirmButton, MarkdownField, PageHead, SnippetFields } from '@/components/admin/ui';
import { query } from '@/lib/db';
import { deletePost, savePost } from '../../../actions';

export const metadata = { title: 'Edit post' };

type Post = { id: number; slug: string; title: string; excerpt: string; body: string; cover_url: string; author: string; tags: string; status: string; published_at: Date | null; seo_title: string; seo_description: string | null };

const toLocal = (d: Date | null) => (d ? new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16) : '');

export default async function EditPost({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const isNew = id === 'new';
  const [p] = isNew ? [] : await query<Post>('SELECT * FROM posts WHERE id = ?', [Number(id)]);
  if (!isNew && !p) notFound();
  return (
    <>
      <PageHead title={isNew ? 'New post' : p.title} lede={isNew ? 'Write in Markdown. Save as a draft until it is ready.' : `/blog/${p.slug}`}>
        <a href="/admin/blog" className="ad-btn ad-btn--ghost">← All posts</a>
        {!isNew && p.status === 'published' && <a href={`/blog/${p.slug}`} target="_blank" rel="noopener noreferrer" className="ad-btn ad-btn--ghost">View post ↗</a>}
      </PageHead>
      <form action={savePost} className="ad-form ad-post">
        <input type="hidden" name="id" value={isNew ? '' : p.id} />
        <div className="ad-post__main">
          <div className="ad-card ad-grid2">
            <label className="ad-field ad-field--wide"><span>Title</span><input name="title" defaultValue={p?.title ?? ''} required /></label>
            <label className="ad-field"><span>URL slug</span><input name="slug" defaultValue={p?.slug ?? ''} placeholder="made from the title if empty" /></label>
            <label className="ad-field"><span>Tags (comma separated)</span><input name="tags" defaultValue={p?.tags ?? ''} placeholder="shopify, seo" /></label>
            <label className="ad-field ad-field--wide"><span>Excerpt (shown on the blog list)</span><textarea name="excerpt" rows={2} defaultValue={p?.excerpt ?? ''} /></label>
          </div>
          <MarkdownField name="body" initial={p?.body ?? ''} label="Article" />
        </div>
        <aside className="ad-post__side">
          <div className="ad-card">
            <label className="ad-field"><span>Status</span>
              <select name="status" defaultValue={p?.status ?? 'draft'}><option value="draft">Draft</option><option value="published">Published</option></select>
            </label>
            <label className="ad-field"><span>Publish date</span><input type="datetime-local" name="published_at" defaultValue={toLocal(p?.published_at ?? null)} /><small>Future date = scheduled.</small></label>
            <label className="ad-field"><span>Author</span><input name="author" defaultValue={p?.author ?? 'ilyana Digital'} /></label>
            <label className="ad-field"><span>Cover image URL</span><input name="cover_url" type="url" defaultValue={p?.cover_url ?? ''} /></label>
            <button className="ad-btn ad-btn--wide">Save post</button>
          </div>
          <div className="ad-card">
            <p className="ad-h3">Search preview</p>
            <SnippetFields path={`/blog/${p?.slug ?? 'your-post'}`} title={p?.seo_title ?? ''} description={p?.seo_description ?? ''} fallbackTitle={p?.title ?? ''} fallbackDesc={p?.excerpt ?? ''} />
          </div>
        </aside>
      </form>
      {!isNew && (
        <form action={deletePost} className="ad-danger">
          <input type="hidden" name="id" value={p.id} />
          <p>Delete this post permanently.</p>
          <ConfirmButton>Delete post</ConfirmButton>
        </form>
      )}
    </>
  );
}
