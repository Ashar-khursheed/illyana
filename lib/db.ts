import mysql, { Pool, RowDataPacket } from 'mysql2/promise';

/**
 * MySQL connection. DATABASE_URL looks like mysql://user:password@host:3306/ilyana_digital
 * When it is not set (or the server is down) the site falls back to its built-in content.
 */
let pool: Pool | null = null;
let warned = false;

export const dbConfigured = () => Boolean(process.env.DATABASE_URL);

export function getPool() {
  if (!dbConfigured()) return null;
  if (!pool) {
    pool = mysql.createPool({
      uri: process.env.DATABASE_URL,
      connectionLimit: 5,
      charset: 'utf8mb4',
      ssl: process.env.DATABASE_SSL === 'true' ? { rejectUnauthorized: true } : undefined,
      // Store and read times as UTC; the admin shows them in Pakistan time (lib/time.ts).
      timezone: 'Z',
    });
    // CURRENT_TIMESTAMP defaults follow the session time zone, so pin it to UTC too.
    pool.on('connection', conn => { conn.query("SET time_zone = '+00:00'"); });
  }
  return pool;
}

export async function query<T = RowDataPacket>(sql: string, params: unknown[] = []): Promise<T[]> {
  const p = getPool();
  if (!p) throw new Error('DATABASE_URL is not set');
  const [rows] = await p.query(sql, params);
  return rows as T[];
}

/** Runs a read for the public site; on any database error returns `fallback` so pages never break. */
export async function safeRead<T>(read: () => Promise<T>, fallback: T): Promise<T> {
  if (!dbConfigured()) return fallback;
  let error: unknown;
  // Shared hosting refuses connections in short bursts (e.g. while a deploy builds many pages at once), so try again before giving up.
  for (const delay of [0, 500, 1500, 3000]) {
    if (delay) await new Promise(r => setTimeout(r, delay));
    try { return await read(); } catch (err) { error = err; }
  }
  if (!warned) {
    warned = true;
    console.warn('[db] falling back to built-in content:', (error as Error).message);
  }
  return fallback;
}

export const parseJson = <T>(value: unknown, fallback: T): T => {
  if (value == null) return fallback;
  if (typeof value !== 'string') return value as T;
  try { return JSON.parse(value) as T; } catch { return fallback; }
};
