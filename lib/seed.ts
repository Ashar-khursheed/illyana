import { catalog } from './catalog';
import { query } from './db';
import { defaultHome, defaultSettings } from './home';
import { landings } from './landings';
import { legalSeed } from './legal-seed';
import { blogSeed } from './blog-seed';
import { SCHEMA } from './schema';
import { hashPassword } from './auth';

/** Creates all tables and loads today's site content. Existing rows are never overwritten. */
export async function installDatabase(admin: { name: string; email: string; password: string }) {
  for (const sql of SCHEMA) await query(sql);

  await query('INSERT IGNORE INTO settings (k, v) VALUES (?, ?), (?, ?)', [
    'site', JSON.stringify(defaultSettings),
    'home', JSON.stringify(defaultHome),
  ]);

  for (const [i, l] of landings.entries()) {
    await query('INSERT IGNORE INTO services (slug, grp, sort, published, data) VALUES (?, ?, ?, 1, ?)', [l.slug, l.group, i, JSON.stringify(l)]);
  }
  for (const [i, c] of catalog.entries()) {
    await query(
      'INSERT IGNORE INTO price_items (id, grp, name, includes, timeline, usd, pkr, sort, active) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1)',
      [c.id, c.group, c.name, c.includes, c.timeline, JSON.stringify(c.usd), JSON.stringify(c.pkr), i],
    );
  }
  for (const l of legalSeed) {
    await query('INSERT IGNORE INTO legal_pages (slug, title, body, published) VALUES (?, ?, ?, 1)', [l.slug, l.title, l.body]);
  }
  for (const p of blogSeed) {
    await query(
      "INSERT IGNORE INTO posts (slug, title, excerpt, body, tags, status, published_at) VALUES (?, ?, ?, ?, ?, 'published', NOW())",
      [p.slug, p.title, p.excerpt, p.body, p.tags],
    );
  }

  await query('INSERT INTO admins (email, name, password_hash) VALUES (?, ?, ?)', [
    admin.email.toLowerCase().trim(), admin.name.trim(), await hashPassword(admin.password),
  ]);
}

/** True once the admins table exists and has at least one account. */
export async function isInstalled() {
  try {
    const rows = await query<{ n: number }>('SELECT COUNT(*) AS n FROM admins');
    return Number(rows[0]?.n) > 0;
  } catch {
    return false;
  }
}
