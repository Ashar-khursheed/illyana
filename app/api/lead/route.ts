import { escapeHtml, notifyTeam, rateLimited, saveLead } from '@/lib/mail';

export const runtime = 'nodejs';

const FIELDS = ['name', 'email', 'phone', 'company', 'website', 'country', 'platform', 'sales', 'budget', 'goal', 'needs', 'message', 'consent', 'source', 'came from', 'campaign'] as const;
const clean = (v: unknown, max = 2000) => String(v ?? '').trim().slice(0, max);

/** Contact and free-audit forms: saved to Admin → Leads and emailed to the team. */
export async function POST(req: Request) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'local';
  if (rateLimited(ip, 8)) return Response.json({ ok: false, error: 'rate_limited' }, { status: 429 });

  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return Response.json({ ok: false, error: 'invalid' }, { status: 400 }); }
  if (clean(body.hp)) return Response.json({ ok: true }); // honeypot filled → silently ignore bots

  const data = Object.fromEntries(FIELDS.map(f => [f, clean(body[f])])) as Record<(typeof FIELDS)[number], string>;
  const kind = clean(body.kind, 30) === 'audit' ? 'audit' : 'contact';
  if (!data.name || !/^\S+@\S+\.\S+$/.test(data.email)) return Response.json({ ok: false, error: 'invalid' }, { status: 400 });

  const page = clean(req.headers.get('referer'), 500);
  const saved = await saveLead({ kind, name: data.name, email: data.email, phone: data.phone, page, data });

  const rows = FIELDS.filter(f => data[f]).map(f => [f[0].toUpperCase() + f.slice(1), data[f]]);
  const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n') + `\nPage: ${page}`;
  const html = `<h2 style="font-family:Arial">${kind === 'audit' ? 'Free audit request' : 'New enquiry'}</h2><table style="font:14px Arial">${rows
    .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#6B6B68;vertical-align:top">${k}</td><td style="padding:4px 0;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`).join('')}</table>`;
  let emailed = false;
  try {
    emailed = await notifyTeam(`${kind === 'audit' ? 'Free audit' : 'Website enquiry'} — ${data.name}`, text, html, data.email);
  } catch (err) {
    console.error('[lead] email failed', err);
  }

  if (!saved && !emailed) return Response.json({ ok: false, error: 'not_configured' }, { status: 503 });
  return Response.json({ ok: true });
}
