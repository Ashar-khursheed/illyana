import { notFound } from 'next/navigation';
import { ConfirmButton, PageHead } from '@/components/admin/ui';
import { parseJson, query } from '@/lib/db';
import { deleteLead, setLeadStatus } from '../../../actions';

export const metadata = { title: 'Lead' };

type Lead = { id: number; kind: string; name: string; email: string; phone: string; page: string; data: string; status: string; created_at: Date };
type ChatData = { reason?: string; messages?: { from: 'bot' | 'user'; text: string; at: number }[] };

const wa = (phone: string) => `https://wa.me/${phone.replace(/[^\d]/g, '')}`;

export default async function LeadPage({ params }: { params: Promise<{ id: string }> }) {
  const [l] = await query<Lead>('SELECT * FROM leads WHERE id = ?', [Number((await params).id)]);
  if (!l) notFound();
  const data = parseJson<Record<string, unknown>>(l.data, {});
  const chat = l.kind === 'chat' ? (data as ChatData) : null;
  const fields = chat ? [] : Object.entries(data).filter(([k, v]) => v && !['kind', 'hp'].includes(k));

  return (
    <>
      <PageHead title={l.name || 'Anonymous visitor'} lede={`${l.kind === 'chat' ? 'Chat' : l.kind === 'audit' ? 'Free audit request' : 'Contact form'} · ${new Date(l.created_at).toLocaleString('en-GB')}`}>
        <a href="/admin/leads" className="ad-btn ad-btn--ghost">← All leads</a>
        {l.email && <a href={`mailto:${l.email}`} className="ad-btn">Reply by email</a>}
        {l.phone && <a href={wa(l.phone)} target="_blank" rel="noopener noreferrer" className="ad-btn">WhatsApp</a>}
      </PageHead>

      <div className="ad-split ad-split--lead">
        <div className="ad-card">
          {chat ? (
            <div className="ad-chat">
              {(chat.messages ?? []).map((m, i) => (
                <div key={i} className={`ad-chat__msg ad-chat__msg--${m.from}`}>
                  <p>{m.text.replace(/\*\*/g, '')}</p>
                  <time>{new Date(m.at).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}</time>
                </div>
              ))}
              {chat.reason && <p className="ad-muted">Ended: {chat.reason}</p>}
            </div>
          ) : (
            <dl className="ad-dl">
              {fields.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{String(v)}</dd></div>)}
            </dl>
          )}
        </div>
        <aside className="ad-card ad-lead-side">
          <dl className="ad-dl">
            <div><dt>Email</dt><dd>{l.email || '—'}</dd></div>
            <div><dt>Phone</dt><dd>{l.phone || '—'}</dd></div>
            <div><dt>Page</dt><dd className="ad-mono ad-break">{l.page || '—'}</dd></div>
          </dl>
          <form action={setLeadStatus} className="ad-form">
            <input type="hidden" name="id" value={l.id} />
            <label className="ad-field"><span>Status</span>
              <select name="status" defaultValue={l.status}>{['new', 'contacted', 'won', 'lost', 'spam'].map(s => <option key={s} value={s}>{s}</option>)}</select>
            </label>
            <button className="ad-btn ad-btn--wide">Update status</button>
          </form>
          <form action={deleteLead}>
            <input type="hidden" name="id" value={l.id} />
            <ConfirmButton className="ad-btn ad-btn--ghost ad-btn--wide">Delete lead</ConfirmButton>
          </form>
        </aside>
      </div>
    </>
  );
}
