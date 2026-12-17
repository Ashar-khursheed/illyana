'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { endSession, hashPassword, requireAdmin, startSession, verifyPassword } from '@/lib/auth';
import { query } from '@/lib/db';
import { installDatabase, isInstalled, loadBuiltInContent } from '@/lib/seed';
import { slugify } from '@/lib/markdown';
import { pkInputToUtc } from '@/lib/time';

/** Every admin write goes through here: check the session, write, then refresh the public site. */

const str = (f: FormData, k: string, max = 20000) => String(f.get(k) ?? '').trim().slice(0, max);
const bool = (f: FormData, k: string) => f.get(k) === 'on' || f.get(k) === 'true' || f.get(k) === '1';
/**
 * Refresh this deployment's pages, and — when the admin runs on a different host
 * (e.g. Hostinger) from the public site (e.g. Vercel) — ask that site to refresh too.
 */
const refreshSite = () => {
  revalidatePath('/', 'layout');
  const url = process.env.PUBLIC_SITE_REVALIDATE_URL;
  const secret = process.env.REVALIDATE_SECRET;
  if (url && secret) {
    fetch(url, { method: 'POST', headers: { authorization: `Bearer ${secret}` }, signal: AbortSignal.timeout(8000) })
      .catch(err => console.error('Remote revalidate failed:', err));
  }
};
const back = (path: string, msg = 'saved'): never => redirect(`${path}${path.includes('?') ? '&' : '?'}toast=${msg}`);

function parseData(f: FormData) {
  try { return JSON.parse(str(f, 'data', 2_000_000)); } catch { throw new Error('Invalid data'); }
}

// ---------- auth ----------
export async function loginAction(_: unknown, f: FormData) {
  const email = str(f, 'email', 190).toLowerCase();
  const password = str(f, 'password', 200);
  const rows = await query<{ id: number; password_hash: string }>('SELECT id, password_hash FROM admins WHERE email = ?', [email]).catch(() => []);
  const admin = rows[0];
  // Same message for unknown email and wrong password.
  if (!admin || !(await verifyPassword(password, admin.password_hash))) return { error: 'Email or password is incorrect.' };
  await query('UPDATE admins SET last_login = NOW() WHERE id = ?', [admin.id]);
  await startSession(admin.id);
  redirect('/admin');
}

export async function logoutAction() {
  await endSession();
  redirect('/admin/login');
}

export async function setupAction(_: unknown, f: FormData) {
  if (await isInstalled()) redirect('/admin/login');
  const name = str(f, 'name', 120);
  const email = str(f, 'email', 190);
  const password = str(f, 'password', 200);
  if (!name || !/^\S+@\S+\.\S+$/.test(email)) return { error: 'Enter your name and a valid email.' };
  if (password.length < 10) return { error: 'Use a password of at least 10 characters.' };
  try {
    await installDatabase({ name, email, password });
  } catch (err) {
    return { error: `Could not set up the database: ${(err as Error).message}` };
  }
  const rows = await query<{ id: number }>('SELECT id FROM admins WHERE email = ?', [email.toLowerCase()]);
  await startSession(rows[0].id);
  refreshSite();
  redirect('/admin?toast=installed');
}

// ---------- services ----------
export async function saveService(f: FormData) {
  await requireAdmin();
  const original = str(f, 'original', 160);
  const data = parseData(f);
  const slug = slugify(String(data.slug || data.nav || ''));
  if (!slug) throw new Error('Slug is required');
  data.slug = slug;
  const row = [slug, data.group, Number(str(f, 'sort')) || 0, bool(f, 'published') ? 1 : 0, JSON.stringify(data)];
  if (original && original !== slug) await query('DELETE FROM services WHERE slug = ?', [original]);
  await query(
    'INSERT INTO services (slug, grp, sort, published, data) VALUES (?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE grp = VALUES(grp), sort = VALUES(sort), published = VALUES(published), data = VALUES(data)',
    row,
  );
  refreshSite();
  back(`/admin/services/${slug}`);
}

export async function deleteService(f: FormData) {
  await requireAdmin();
  await query('DELETE FROM services WHERE slug = ?', [str(f, 'slug', 160)]);
  refreshSite();
  back('/admin/services', 'deleted');
}

// ---------- pricing ----------
export async function savePriceItems(f: FormData) {
  await requireAdmin();
  const raw = parseData(f);
  const items = (Array.isArray(raw) ? raw : raw?.items ?? []) as { id: string; group: string; name: string; includes: string; timeline: string; usd: unknown; pkr: unknown; active?: boolean }[];
  const ids = items.map(i => slugify(i.id)).filter(Boolean);
  for (const [i, it] of items.entries()) {
    const id = slugify(it.id);
    if (!id) continue;
    await query(
      `INSERT INTO price_items (id, grp, name, includes, timeline, usd, pkr, sort, active) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE grp = VALUES(grp), name = VALUES(name), includes = VALUES(includes), timeline = VALUES(timeline), usd = VALUES(usd), pkr = VALUES(pkr), sort = VALUES(sort), active = VALUES(active)`,
      [id, it.group, it.name, it.includes, it.timeline, JSON.stringify(it.usd), JSON.stringify(it.pkr), i, it.active === false ? 0 : 1],
    );
  }
  if (ids.length) await query(`DELETE FROM price_items WHERE id NOT IN (${ids.map(() => '?').join(',')})`, ids);
  refreshSite();
  back('/admin/pricing');
}

// ---------- settings blobs: home content, site settings, work ----------
export async function saveSettingBlob(f: FormData) {
  await requireAdmin();
  const key = str(f, 'key', 40);
  if (!['home', 'site', 'work'].includes(key)) throw new Error('Unknown setting');
  const data = parseData(f);
  // The work editor wraps the list as { items: [...] }; the site reads a plain array.
  const value = key === 'work' ? (Array.isArray(data?.items) ? data.items : []) : data;
  await query('INSERT INTO settings (k, v) VALUES (?, ?) ON DUPLICATE KEY UPDATE v = VALUES(v)', [key, JSON.stringify(value)]);
  refreshSite();
  back(str(f, 'return', 200) || '/admin');
}

// ---------- blog ----------
export async function savePost(f: FormData) {
  await requireAdmin();
  const id = Number(str(f, 'id')) || 0;
  const title = str(f, 'title', 255);
  const slug = slugify(str(f, 'slug', 190) || title);
  if (!title || !slug) throw new Error('Title is required');
  const status = str(f, 'status', 20) === 'published' ? 'published' : 'draft';
  // <input type=datetime-local> sends Pakistan time (2026-12-15T10:30); the database stores UTC.
  const publishedAt = pkInputToUtc(str(f, 'published_at', 30));
  const values = [slug, title, str(f, 'excerpt', 1000), str(f, 'body', 1_000_000), str(f, 'cover_url', 500), str(f, 'author', 120) || 'ilyana Digital',
    str(f, 'tags', 255), status, status === 'published' ? publishedAt ?? new Date().toISOString().slice(0, 19).replace('T', ' ') : publishedAt,
    str(f, 'seo_title', 255), str(f, 'seo_description', 1000)];
  let postId = id;
  if (id) {
    await query('UPDATE posts SET slug=?, title=?, excerpt=?, body=?, cover_url=?, author=?, tags=?, status=?, published_at=?, seo_title=?, seo_description=? WHERE id=?', [...values, id]);
  } else {
    const res = (await query('INSERT INTO posts (slug, title, excerpt, body, cover_url, author, tags, status, published_at, seo_title, seo_description) VALUES (?,?,?,?,?,?,?,?,?,?,?)', values)) as unknown as { insertId: number };
    postId = res.insertId;
  }
  refreshSite();
  back(`/admin/blog/${postId}`);
}

export async function deletePost(f: FormData) {
  await requireAdmin();
  await query('DELETE FROM posts WHERE id = ?', [Number(str(f, 'id'))]);
  refreshSite();
  back('/admin/blog', 'deleted');
}

// ---------- legal ----------
export async function saveLegal(f: FormData) {
  await requireAdmin();
  const slug = slugify(str(f, 'slug', 120));
  await query(
    'INSERT INTO legal_pages (slug, title, body, published) VALUES (?, ?, ?, ?) ON DUPLICATE KEY UPDATE title = VALUES(title), body = VALUES(body), published = VALUES(published)',
    [slug, str(f, 'title', 160), str(f, 'body', 1_000_000), bool(f, 'published') ? 1 : 0],
  );
  refreshSite();
  back(`/admin/legal/${slug}`);
}

// ---------- SEO ----------
export async function saveSeo(f: FormData) {
  await requireAdmin();
  const path = str(f, 'path', 190);
  if (!path.startsWith('/')) throw new Error('Path must start with /');
  await query(
    `INSERT INTO seo_meta (path, title, description, og_image, canonical, noindex, in_sitemap, priority, changefreq) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE title=VALUES(title), description=VALUES(description), og_image=VALUES(og_image), canonical=VALUES(canonical), noindex=VALUES(noindex), in_sitemap=VALUES(in_sitemap), priority=VALUES(priority), changefreq=VALUES(changefreq)`,
    [path, str(f, 'title', 255), str(f, 'description', 1000), str(f, 'og_image', 500), str(f, 'canonical', 500), bool(f, 'noindex') ? 1 : 0, bool(f, 'in_sitemap') ? 1 : 0,
      Math.min(1, Math.max(0, Number(str(f, 'priority')) || 0.7)), str(f, 'changefreq', 10) || 'monthly'],
  );
  refreshSite();
  back(`/admin/seo?path=${encodeURIComponent(path)}`);
}

export async function resetSeo(f: FormData) {
  await requireAdmin();
  await query('DELETE FROM seo_meta WHERE path = ?', [str(f, 'path', 190)]);
  refreshSite();
  back('/admin/seo', 'reset');
}

// ---------- scripts ----------
export async function saveScript(f: FormData) {
  await requireAdmin();
  const id = Number(str(f, 'id')) || 0;
  const placement = ['head', 'body_start', 'body_end'].includes(str(f, 'placement')) ? str(f, 'placement') : 'head';
  const category = ['necessary', 'analytics', 'advertising', 'functional'].includes(str(f, 'category')) ? str(f, 'category') : 'analytics';
  const values = [str(f, 'name', 120) || 'Untitled script', placement, category, str(f, 'code', 200_000), bool(f, 'active') ? 1 : 0, Number(str(f, 'sort')) || 0];
  if (id) await query('UPDATE scripts SET name=?, placement=?, category=?, code=?, active=?, sort=? WHERE id=?', [...values, id]);
  else await query('INSERT INTO scripts (name, placement, category, code, active, sort) VALUES (?, ?, ?, ?, ?, ?)', values);
  refreshSite();
  back('/admin/scripts');
}

export async function deleteScript(f: FormData) {
  await requireAdmin();
  await query('DELETE FROM scripts WHERE id = ?', [Number(str(f, 'id'))]);
  refreshSite();
  back('/admin/scripts', 'deleted');
}

// ---------- leads ----------
export async function setLeadStatus(f: FormData) {
  await requireAdmin();
  const status = ['new', 'contacted', 'won', 'lost', 'spam'].includes(str(f, 'status')) ? str(f, 'status') : 'new';
  await query('UPDATE leads SET status = ? WHERE id = ?', [status, Number(str(f, 'id'))]);
  back(`/admin/leads/${Number(str(f, 'id'))}`);
}

export async function deleteLead(f: FormData) {
  await requireAdmin();
  await query('DELETE FROM leads WHERE id = ?', [Number(str(f, 'id'))]);
  back('/admin/leads', 'deleted');
}

// ---------- admins ----------
export async function addAdmin(f: FormData) {
  await requireAdmin();
  const email = str(f, 'email', 190).toLowerCase();
  const password = str(f, 'password', 200);
  if (!/^\S+@\S+\.\S+$/.test(email) || password.length < 10) back('/admin/settings', 'invalid');
  await query('INSERT INTO admins (email, name, password_hash) VALUES (?, ?, ?)', [email, str(f, 'name', 120) || email, await hashPassword(password)]);
  back('/admin/settings', 'admin-added');
}

export async function changePassword(f: FormData) {
  const me = await requireAdmin();
  const rows = await query<{ password_hash: string }>('SELECT password_hash FROM admins WHERE id = ?', [me.id]);
  if (!rows[0] || !(await verifyPassword(str(f, 'current', 200), rows[0].password_hash))) back('/admin/settings', 'wrong-password');
  const next = str(f, 'next', 200);
  if (next.length < 10) back('/admin/settings', 'invalid');
  await query('UPDATE admins SET password_hash = ? WHERE id = ?', [await hashPassword(next), me.id]);
  back('/admin/settings', 'password-changed');
}

export async function removeAdmin(f: FormData) {
  const me = await requireAdmin();
  const id = Number(str(f, 'id'));
  if (id === me.id) back('/admin/settings', 'cannot-remove-self');
  await query('DELETE FROM admins WHERE id = ?', [id]);
  back('/admin/settings', 'deleted');
}

// ---------- built-in content ----------
/** Replace service pages, home page and portfolio with the copy that ships in the code. */
export async function loadBuiltInAction() {
  await requireAdmin();
  await loadBuiltInContent();
  refreshSite();
  redirect('/admin/settings?toast=' + encodeURIComponent('Latest built-in content loaded'));
}
