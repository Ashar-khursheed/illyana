import { catalog } from './catalog';
import { query } from './db';
import { defaultHome, defaultSettings } from './home';
import { landings } from './landings';
import { legalSeed } from './legal-seed';
import { legalUpdates, priceUpdates } from './legal-updates';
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

/** Service URLs that were renamed; their old rows are replaced by the new built-in pages. */
const RENAMED_SLUGS = ['ui-ux-design-agency', 'content-creative-agency', 'ai-chatbot-development', 'custom-ai-tools', 'shopify-store-audit'];

/**
 * Overwrites the service pages and home page with the latest built-in copy (e.g. after a content
 * update ships in code), and applies known wording and price updates (legal-updates.ts). Services
 * the admin created themselves, other prices, blog posts and settings are left alone.
 */
export async function loadBuiltInContent() {
  await query(`DELETE FROM services WHERE slug IN (${RENAMED_SLUGS.map(() => '?').join(', ')})`, RENAMED_SLUGS);
  for (const [i, l] of landings.entries()) {
    await query(
      'INSERT INTO services (slug, grp, sort, published, data) VALUES (?, ?, ?, 1, ?) ON DUPLICATE KEY UPDATE grp = VALUES(grp), sort = VALUES(sort), data = VALUES(data)',
      [l.slug, l.group, i, JSON.stringify(l)],
    );
  }
  await query('INSERT INTO settings (k, v) VALUES (?, ?) ON DUPLICATE KEY UPDATE v = VALUES(v)', ['home', JSON.stringify(defaultHome)]);
  await query("DELETE FROM settings WHERE k = 'work'");
  // Targeted wording updates to legal pages; other admin edits to those pages are kept.
  for (const u of legalUpdates) {
    await query('UPDATE legal_pages SET body = REPLACE(body, ?, ?) WHERE slug = ? AND INSTR(body, ?) > 0', [u.from, u.to, u.slug, u.from]);
  }
  for (const u of priceUpdates) {
    await query('UPDATE price_items SET usd = ? WHERE id = ? AND INSTR(usd, ?) > 0', [JSON.stringify(u.usd), u.id, JSON.stringify(u.from)]);
  }
  // Built-in posts were saved with "starts at From $750 (From PKR ...)": drop the extra "From".
  for (const [from, to] of [['starts at From ', 'starts at '], ['(From PKR ', '(PKR ']]) {
    await query('UPDATE posts SET body = REPLACE(body, ?, ?) WHERE INSTR(body, ?) > 0', [from, to, from]);
  }
}
