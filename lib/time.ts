/**
 * Dates are stored in UTC and always shown in Pakistan time, whatever timezone the server
 * (Vercel, Hostinger) runs in.
 */
export const TZ = 'Asia/Karachi';

type D = Date | string | number | null | undefined;
const toDate = (d: D) => (d === null || d === undefined || d === '' ? null : new Date(d));

/** 17 Dec 2026, 5:11 pm */
export function pkDateTime(d: D) {
  const x = toDate(d);
  return x ? x.toLocaleString('en-GB', { timeZone: TZ, day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true }) : '';
}

/** 17 Dec 2026 (or 17 December 2026 with long) */
export function pkDate(d: D, month: 'short' | 'long' = 'short') {
  const x = toDate(d);
  return x ? x.toLocaleDateString('en-GB', { timeZone: TZ, day: 'numeric', month, year: 'numeric' }) : '';
}

/** 5:11 pm */
export function pkTime(d: D) {
  const x = toDate(d);
  return x ? x.toLocaleTimeString('en-GB', { timeZone: TZ, hour: 'numeric', minute: '2-digit', hour12: true }) : '';
}

/** Value for <input type="datetime-local"> in Pakistan time: 2026-12-17T17:11 */
export function pkInputValue(d: D) {
  const x = toDate(d);
  if (!x) return '';
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
    .formatToParts(x).map(o => [o.type, o.value]));
  return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}`;
}

/** Pakistan-time input "2026-12-17T17:11" → UTC for MySQL "2026-12-17 12:11:00". Pakistan has no daylight saving. */
export function pkInputToUtc(v: string) {
  if (!/^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}/.test(v)) return null;
  const d = new Date(`${v.slice(0, 10)}T${v.slice(11, 16)}:00+05:00`);
  return Number.isNaN(d.getTime()) ? null : d.toISOString().slice(0, 19).replace('T', ' ');
}
