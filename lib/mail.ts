import nodemailer from 'nodemailer';
import { query, dbConfigured } from './db';

/** Sends a notification to the team over SMTP. Returns false (and logs) when SMTP is not configured. */
export async function notifyTeam(subject: string, text: string, html: string, replyTo?: string) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, TRANSCRIPT_TO, SMTP_FROM } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !TRANSCRIPT_TO) {
    console.warn(`[mail] SMTP not configured — not emailed: ${subject}`);
    return false;
  }
  const port = Number(SMTP_PORT) || 465;
  const transport = nodemailer.createTransport({ host: SMTP_HOST, port, secure: port === 465, auth: { user: SMTP_USER, pass: SMTP_PASS } });
  await transport.sendMail({ from: SMTP_FROM || `ilyana Website <${SMTP_USER}>`, to: TRANSCRIPT_TO, replyTo: replyTo || undefined, subject, text, html });
  return true;
}

/** Stores a form submission or chat in Admin → Leads. Never throws. */
export async function saveLead(lead: { kind: string; name?: string; email?: string; phone?: string; page?: string; data: unknown; sessionId?: string }) {
  if (!dbConfigured()) return false;
  try {
    if (lead.sessionId) {
      // Chats are sent again as they grow; keep them in one lead (found by the session id stored in data).
      const [row] = await query<{ id: number }>(
        "SELECT id FROM leads WHERE kind = ? AND data LIKE ? AND created_at > (UTC_TIMESTAMP() - INTERVAL 1 DAY) ORDER BY id DESC LIMIT 1",
        [lead.kind, `%"sessionId":${JSON.stringify(lead.sessionId)}%`],
      );
      if (row) {
        await query(
          "UPDATE leads SET name = IF(? = '', name, ?), email = IF(? = '', email, ?), phone = IF(? = '', phone, ?), data = ? WHERE id = ?",
          [lead.name ?? '', lead.name ?? '', lead.email ?? '', lead.email ?? '', lead.phone ?? '', lead.phone ?? '', JSON.stringify(lead.data), row.id],
        );
        return true;
      }
    }
    await query('INSERT INTO leads (kind, name, email, phone, page, data) VALUES (?, ?, ?, ?, ?, ?)', [
      lead.kind, lead.name ?? '', lead.email ?? '', lead.phone ?? '', (lead.page ?? '').slice(0, 500), JSON.stringify(lead.data),
    ]);
    return true;
  } catch (err) {
    console.warn('[leads] could not save lead:', (err as Error).message);
    return false;
  }
}

export const escapeHtml = (s: string) => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

const hits = new Map<string, number[]>();
/** Simple per-IP rate limit for public form endpoints. */
export function rateLimited(ip: string, max = 12, windowMs = 10 * 60_000) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter(t => now - t < windowMs);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > max;
}
