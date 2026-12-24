import { CURRENCIES } from './currency';

// Free daily exchange rates (public domain, no key). The second address is the project's own mirror.
const SOURCES = [
  'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.min.json',
  'https://latest.currency-api.pages.dev/v1/currencies/usd.min.json',
];

export type Rates = Record<string, number>;

/** Units per 1 USD, refreshed once a day. Missing or odd values (over 30% off) use the built-in rate. */
export async function getRates(): Promise<Rates> {
  let live: Rates = {};
  for (const url of SOURCES) {
    try {
      const res = await fetch(url, { next: { revalidate: 86400 }, signal: AbortSignal.timeout(4000) });
      if (!res.ok) continue;
      live = ((await res.json()) as { usd: Rates }).usd ?? {};
      break;
    } catch { /* try the mirror, then the built-in rates */ }
  }
  return Object.fromEntries(CURRENCIES.map(c => {
    const r = Number(live[c.code.toLowerCase()]);
    return [c.code, r > c.rate * 0.7 && r < c.rate * 1.3 ? r : c.rate];
  }));
}
