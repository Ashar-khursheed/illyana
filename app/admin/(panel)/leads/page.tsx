import { PageHead } from '@/components/admin/ui';
import { query } from '@/lib/db';

export const metadata = { title: 'Leads' };

const KINDS = [['', 'All'], ['contact', 'Contact form'], ['audit', 'Free audit'], ['chat', 'Chat']] as const;
const STATUSES = ['new', 'contacted', 'won', 'lost', 'spam'];

type Props = { searchParams: Promise<{ kind?: string; status?: string }> };

export default async function LeadsAdmin({ searchParams }: Props) {
  const { kind = '', status = '' } = await searchParams;
  const where: string[] = [];
  const args: string[] = [];
  if (KINDS.some(([k]) => k && k === kind)) { where.push('kind = ?'); args.push(kind); }
  if (STATUSES.includes(status)) { where.push('status = ?'); args.push(status); }
  const rows = await query<{ id: number; kind: string; name: string; email: string; phone: string; page: string; status: string; created_at: Date }>(
    `SELECT id, kind, name, email, phone, page, status, created_at FROM leads ${where.length ? `WHERE ${where.join(' AND ')}` : ''} ORDER BY id DESC LIMIT 300`, args);
  const link = (k: string, s: string) => `/admin/leads?${new URLSearchParams({ ...(k ? { kind: k } : {}), ...(s ? { status: s } : {}) })}`;

  return (
    <>
      <PageHead title="Leads" lede="Every contact form, free audit request and chat conversation from the website." />
      <nav className="ad-tabs">
        {KINDS.map(([k, label]) => <a key={k} href={link(k, status)} className={kind === k ? 'is-on' : ''}>{label}</a>)}
        <span className="ad-tabs__sep" />
        <a href={link(kind, '')} className={!status ? 'is-on' : ''}>Any status</a>
        {STATUSES.map(s => <a key={s} href={link(kind, s)} className={status === s ? 'is-on' : ''}>{s}</a>)}
      </nav>
      <div className="ad-card">
        <table className="ad-table">
          <thead><tr><th>Who</th><th>Type</th><th>Status</th><th>Page</th><th>Received</th></tr></thead>
          <tbody>
            {rows.map(r => (
              <tr key={r.id} className={r.status === 'new' ? 'is-new' : ''}>
                <td><a className="ad-strong" href={`/admin/leads/${r.id}`}>{r.name || 'Anonymous visitor'}</a><small className="ad-muted">{[r.email, r.phone].filter(Boolean).join(' · ')}</small></td>
                <td>{r.kind}</td>
                <td><span className={`ad-pill ad-pill--${r.status}`}>{r.status}</span></td>
                <td className="ad-muted ad-mono ad-truncate">{r.page.replace(/^https?:\/\/[^/]+/, '')}</td>
                <td className="ad-muted">{new Date(r.created_at).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' })}</td>
              </tr>
            ))}
            {rows.length === 0 && <tr><td colSpan={5} className="ad-muted">No leads match these filters.</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}
