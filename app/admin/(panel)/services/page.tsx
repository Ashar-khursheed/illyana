import { PageHead } from '@/components/admin/ui';
import { groups } from '@/lib/catalog';
import { parseJson, query } from '@/lib/db';
import { pkDate } from '@/lib/time';

export const metadata = { title: 'Services' };

type Row = { slug: string; grp: string; sort: number; published: number; data: string; updated_at: Date };

export default async function ServicesAdmin() {
  const rows = await query<Row>('SELECT slug, grp, sort, published, data, updated_at FROM services ORDER BY sort, slug');
  return (
    <>
      <PageHead title="Services" lede="Every service page on the website. Click one to edit its content, strategy, packages, FAQs and SEO.">
        <a href="/admin/services/new" className="ad-btn">+ New service</a>
      </PageHead>
      {groups.map(g => {
        const list = rows.filter(r => r.grp === g.id);
        return (
          <section key={g.id} className="ad-card ad-section">
            <h2 className="ad-h2">{g.name} <span>{list.length}</span></h2>
            <table className="ad-table">
              <thead><tr><th>Service</th><th>URL</th><th>Status</th><th>Updated</th><th /></tr></thead>
              <tbody>
                {list.map(r => {
                  const d = parseJson<{ nav?: string; short?: string }>(r.data, {});
                  return (
                    <tr key={r.slug}>
                      <td><a className="ad-strong" href={`/admin/services/${r.slug}`}>{d.nav || r.slug}</a><small className="ad-muted">{d.short}</small></td>
                      <td className="ad-mono">/{r.slug}</td>
                      <td><span className={`ad-pill ${r.published ? 'is-ok' : 'is-off'}`}>{r.published ? 'Live' : 'Hidden'}</span></td>
                      <td className="ad-muted">{pkDate(r.updated_at)}</td>
                      <td className="ad-row-actions"><a href={`/admin/services/${r.slug}`}>Edit</a><a href={`/${r.slug}`} target="_blank" rel="noopener noreferrer">View ↗</a></td>
                    </tr>
                  );
                })}
                {list.length === 0 && <tr><td colSpan={5} className="ad-muted">No services in this group.</td></tr>}
              </tbody>
            </table>
          </section>
        );
      })}
    </>
  );
}
