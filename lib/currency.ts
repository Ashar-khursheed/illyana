import type { CatalogItem, Money } from './catalog';

/**
 * Prices by visitor country. Pakistan sees the PKR price list as written. Every other country sees
 * the USD price list converted to its own currency and rounded to a clean number; countries that
 * are not listed here see USD.
 *
 * `rate` = local units per 1 USD (23 Dec 2026). It is used when the daily rate (lib/rates.ts) is
 * unavailable or looks wrong. To add a country, add its two-letter code or a new currency line.
 */
export type Currency = { code: string; sign: string; rate: number; countries: string };

export const CURRENCIES: Currency[] = [
  { code: 'USD', sign: '$', rate: 1, countries: 'US' },
  { code: 'GBP', sign: '£', rate: 0.7834, countries: 'GB IM JE GG' },
  { code: 'EUR', sign: '€', rate: 0.9361, countries: 'DE FR IT ES NL BE AT IE PT FI GR LU MT CY EE LV LT SK SI HR BG MC AD SM VA ME XK' },
  { code: 'AED', sign: 'AED ', rate: 3.6725, countries: 'AE' },
  { code: 'SAR', sign: 'SAR ', rate: 3.75, countries: 'SA' },
  { code: 'QAR', sign: 'QAR ', rate: 3.64, countries: 'QA' },
  { code: 'KWD', sign: 'KWD ', rate: 0.3109, countries: 'KW' },
  { code: 'BHD', sign: 'BHD ', rate: 0.376, countries: 'BH' },
  { code: 'OMR', sign: 'OMR ', rate: 0.3849, countries: 'OM' },
  { code: 'JOD', sign: 'JOD ', rate: 0.709, countries: 'JO' },
  { code: 'CAD', sign: 'CA$', rate: 1.4362, countries: 'CA' },
  { code: 'AUD', sign: 'A$', rate: 1.541, countries: 'AU' },
  { code: 'NZD', sign: 'NZ$', rate: 1.8641, countries: 'NZ' },
  { code: 'SGD', sign: 'S$', rate: 1.3019, countries: 'SG' },
  { code: 'HKD', sign: 'HK$', rate: 7.837, countries: 'HK' },
  { code: 'MYR', sign: 'RM ', rate: 4.1768, countries: 'MY' },
  { code: 'INR', sign: '₹', rate: 92.86, countries: 'IN' },
  { code: 'BDT', sign: 'BDT ', rate: 125.14, countries: 'BD' },
  { code: 'LKR', sign: 'LKR ', rate: 333.56, countries: 'LK' },
  { code: 'IDR', sign: 'Rp ', rate: 18433, countries: 'ID' },
  { code: 'PHP', sign: '₱', rate: 64.26, countries: 'PH' },
  { code: 'THB', sign: 'THB ', rate: 34.15, countries: 'TH' },
  { code: 'JPY', sign: 'JP¥', rate: 161.68, countries: 'JP' },
  { code: 'KRW', sign: '₩', rate: 1338.93, countries: 'KR' },
  { code: 'ZAR', sign: 'R ', rate: 17.87, countries: 'ZA' },
  { code: 'NGN', sign: '₦', rate: 1396.46, countries: 'NG' },
  { code: 'KES', sign: 'KES ', rate: 130.27, countries: 'KE' },
  { code: 'EGP', sign: 'EGP ', rate: 53.8, countries: 'EG' },
  { code: 'MAD', sign: 'MAD ', rate: 10.32, countries: 'MA' },
  { code: 'TRY', sign: 'TRY ', rate: 51.49, countries: 'TR' },
  { code: 'CHF', sign: 'CHF ', rate: 0.8658, countries: 'CH LI' },
  { code: 'SEK', sign: 'SEK ', rate: 10.54, countries: 'SE' },
  { code: 'NOK', sign: 'NOK ', rate: 9.96, countries: 'NO' },
  { code: 'DKK', sign: 'DKK ', rate: 7, countries: 'DK' },
  { code: 'PLN', sign: 'PLN ', rate: 4.16, countries: 'PL' },
  { code: 'BRL', sign: 'R$', rate: 5.66, countries: 'BR' },
  { code: 'MXN', sign: 'MX$', rate: 19.98, countries: 'MX' },
];

export const USD = CURRENCIES[0];
/** Pakistan uses its own price list, so its rate is never applied. */
export const PKR: Currency = { code: 'PKR', sign: 'PKR ', rate: 1, countries: 'PK' };

export const currencyFor = (country: string): Currency =>
  country === 'PK' ? PKR : CURRENCIES.find(c => c.countries.split(' ').includes(country)) ?? USD;

/** Rounds a converted amount to a clean price: 293.8 → 295, 1377 → 1,400, 55716 → 55,500. */
export function cleanPrice(n: number) {
  const step = n < 1 ? 0.05 : n < 10 ? 0.1 : n < 100 ? 1 : 5 * 10 ** Math.floor(Math.log10(n) - 2);
  return Math.round(Math.round(n / step) * step * 100) / 100;
}

const num = (n: number) => n.toLocaleString('en-US', Number.isInteger(n) ? {} : { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const toNumber = (s: string) => Number(s.replace(/,/g, ''));

/** Formats a USD amount in the visitor's currency; USD itself is never rounded. */
export const fromUsd = (usd: number, c: Currency) => `${c.sign}${num(c.code === 'USD' ? usd : cleanPrice(usd * c.rate))}`;

/** Converts every "$1,000" or "$2–5" in a text. */
export const convertText = (text: string, c: Currency) =>
  c.code === 'USD' ? text : text.replace(/\$(\d[\d,]*(?:\.\d+)?)(?:–(\d[\d,]*(?:\.\d+)?))?/g, (_, a: string, b?: string) =>
    fromUsd(toNumber(a), c) + (b ? `–${num(cleanPrice(toNumber(b) * c.rate))}` : ''));

const convertMoney = (m: Money, c: Currency): Money => ({
  label: convertText(m.label, c),
  suffix: m.suffix && convertText(m.suffix, c),
  min: m.min ? cleanPrice(m.min * c.rate) : 0,
});

/** "up to PKR 200k / $1,000" → only the amount this visitor needs. */
const convertIncludes = (text: string, c: Currency) =>
  text.replace(/(PKR [\d,.]+k?)\s*\/\s*(\$[\d,.]+\d)/g, (_, pkr: string, usd: string) => (c.code === 'PKR' ? pkr : convertText(usd, c)));

/** The price list as one visitor sees it: `usd` holds the visitor's currency outside Pakistan. */
export const localCatalog = (items: CatalogItem[], c: Currency): CatalogItem[] =>
  items.map(i => ({ ...i, includes: convertIncludes(i.includes, c), usd: c.code === 'USD' || c.code === 'PKR' ? i.usd : convertMoney(i.usd, c) }));
