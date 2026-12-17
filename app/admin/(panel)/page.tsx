import { query } from '@/lib/db';
import { pkDateTime } from '@/lib/time';

export const metadata = { title: 'Dashboard' };

export default async function Dashboard() {
  const count = async (sql: string) => Number((await query<{ n: number }>(sql))[0]?.n ?? 0);
  const [services, posts, drafts, newLeads, leads7] = await Promise.all([
    count('SELECT COUNT(*) AS n FROM services WHERE published = 1'),
    count("SELECT COUNT(*) AS n FROM posts WHERE status = 'published'"),
    count("SELECT COUNT(*) AS n FROM posts WHERE status = 'draft'"),
    count("SELECT COUNT(*) AS n FROM leads WHERE status = 'new'"),
    count('SELECT COUNT(*) AS n FROM leads WHERE created_at > NOW() - INTERVAL 7 DAY'),
  ]);
  const recent = await query<{ id: number; kind: string; name: string; email: string; created_at: Date }>('SELECT id, kind, name, email, created_at FROM leads ORDER BY id DESC LIMIT 8');
  const smtp = Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.TRANSCRIPT_TO);
  const stats = [
    { n: newLeads, label: 'New leads to answer' }, { n: leads7, label: 'Leads in the last 7 days' },
    { n: services, label: 'Live service pages' }, { n: posts, label: `Published posts · ${drafts} drafts` },
  ];
  return (
    <>
      <h1 className="ad-h1">Dashboard</h1>
      <p className="ad-lede">Everything on the website is managed from here. Changes go live as soon as you save.</p>
      <div className="ad-grid">
        {stats.map(s => <div key={s.label} className="ad-card ad-stat"><b>{s.n}</b><span>{s.label}</span></div>)}
      </div>
      <div className="ad-card" style={{ marginTop: 16 }}>
        <h2 style={{ fontSize: 18, marginBottom: 10 }}>Recent leads</h2>
        {recent.length === 0 ? <p className="ad-lede">No leads yet. Form submissions and chats appear here.</p> : (
          <table className="ad-table">
            <thead><tr><th>Type</th><th>Name</th><th>Email</th><th>Date</th></tr></thead>
            <tbody>{recent.map(l => (
              <tr key={l.id}><td>{l.kind}</td><td><a href={`/admin/leads/${l.id}`}>{l.name || '—'}</a></td><td>{l.email || '—'}</td><td>{pkDateTime(l.created_at)}</td></tr>
            ))}</tbody>
          </table>
        )}
      </div>
      {!smtp && <p className="ad-lede" style={{ marginTop: 16 }}>Email notifications are off — add SMTP settings to your environment to receive leads by email. They are still saved here.</p>}
    </>
  );
}
