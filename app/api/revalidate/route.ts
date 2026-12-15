import { timingSafeEqual } from 'node:crypto';
import { revalidatePath } from 'next/cache';

/**
 * Called by the admin panel (when it runs on another host) after content changes,
 * so this deployment re-reads the database instead of waiting for the cache to expire.
 */
export async function POST(req: Request) {
  const secret = process.env.REVALIDATE_SECRET ?? '';
  const given = (req.headers.get('authorization') ?? '').replace(/^Bearer\s+/i, '');
  const ok = secret.length >= 16 && given.length === secret.length && timingSafeEqual(Buffer.from(given), Buffer.from(secret));
  if (!ok) return Response.json({ ok: false }, { status: 401 });
  revalidatePath('/', 'layout');
  return Response.json({ ok: true, at: new Date().toISOString() });
}
