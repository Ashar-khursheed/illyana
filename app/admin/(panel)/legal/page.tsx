import { PageHead } from '@/components/admin/ui';
import { query } from '@/lib/db';
import { pkDate } from '@/lib/time';

export const metadata = { title: 'Legal pages' };

export default async function LegalAdmin() {
  const rows = await query<{ slug: string; title: string; published: number; updated_at: Date }>('SELECT slug, title, published, updated_at FROM legal_pages ORDER BY title');
  return (
    <>
      <PageHead title="Legal pages" lede="Privacy, terms, refunds, disclaimer and cookies. The “last updated” date on each page changes when you save.">
        <a href="/admin/legal/new" className="ad-btn">+ New page</a>
      </PageHead>
      <div className="ad-card">
        <table className="ad-table">
          <thead><tr><th>Page</th><th>URL</th><th>Status</th><th>Last updated</th><th /></tr></thead>
          <tbody>
            {rows.map(r => (
              <tr key={r.slug}>
                <td><a className="ad-strong" href={`/admin/legal/${r.slug}`}>{r.title}</a></td>
                <td className="ad-mono">/{r.slug}</td>
                <td><span className={`ad-pill ${r.published ? 'is-ok' : 'is-off'}`}>{r.published ? 'Live' : 'Hidden'}</span></td>
                <td className="ad-muted">{pkDate(r.updated_at)}</td>
                <td className="ad-row-actions"><a href={`/admin/legal/${r.slug}`}>Edit</a><a href={`/${r.slug}`} target="_blank" rel="noopener noreferrer">View ↗</a></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
