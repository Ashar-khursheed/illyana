import { PageHead } from '@/components/admin/ui';
import { query } from '@/lib/db';
import { pkDate } from '@/lib/time';

export const metadata = { title: 'Blog' };

type Props = { searchParams: Promise<{ status?: string }> };

export default async function BlogAdmin({ searchParams }: Props) {
  const status = (await searchParams).status;
  const where = status === 'draft' || status === 'published' ? 'WHERE status = ?' : '';
  const rows = await query<{ id: number; slug: string; title: string; status: string; tags: string; published_at: Date | null; updated_at: Date }>(
    `SELECT id, slug, title, status, tags, published_at, updated_at FROM posts ${where} ORDER BY COALESCE(published_at, updated_at) DESC`, where ? [status] : []);
  return (
    <>
      <PageHead title="Blog" lede="Articles for SEO and AI answer engines. Published posts appear on /blog, in the sitemap and in llms.txt.">
        <a href="/admin/blog/new" className="ad-btn">+ New post</a>
      </PageHead>
      <nav className="ad-tabs">
        <a href="/admin/blog" className={!status ? 'is-on' : ''}>All</a>
        <a href="/admin/blog?status=published" className={status === 'published' ? 'is-on' : ''}>Published</a>
        <a href="/admin/blog?status=draft" className={status === 'draft' ? 'is-on' : ''}>Drafts</a>
      </nav>
      <div className="ad-card">
        <table className="ad-table">
          <thead><tr><th>Title</th><th>Status</th><th>Tags</th><th>Date</th><th /></tr></thead>
          <tbody>
            {rows.map(r => (
              <tr key={r.id}>
                <td><a className="ad-strong" href={`/admin/blog/${r.id}`}>{r.title}</a><small className="ad-muted ad-mono">/blog/{r.slug}</small></td>
                <td><span className={`ad-pill ${r.status === 'published' ? 'is-ok' : 'is-off'}`}>{r.status === 'published' ? 'Published' : 'Draft'}</span></td>
                <td className="ad-muted">{r.tags}</td>
                <td className="ad-muted">{pkDate(r.published_at ?? r.updated_at)}</td>
                <td className="ad-row-actions"><a href={`/admin/blog/${r.id}`}>Edit</a>{r.status === 'published' && <a href={`/blog/${r.slug}`} target="_blank" rel="noopener noreferrer">View ↗</a>}</td>
              </tr>
            ))}
            {rows.length === 0 && <tr><td colSpan={5} className="ad-muted">No posts yet. Write your first article.</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}
