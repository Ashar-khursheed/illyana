import { CatalogItem, money, Region } from './catalog';
import { cleanPrice, Currency } from './currency';

export const BOT_NAME = 'Ila';

/** Project types offered in the chat estimator: one-time builds from the price list. */
export const ESTIMATOR_IDS = ['landing', 'business', 'shopify-starter', 'shopify-growth', 'webapp', 'mobile', 'brand-starter', 'brand-full', 'chatbot', 'automation', 'custom-ai'];

/** Estimator add-ons; each adds a percentage on top of the starting price. */
export const estimatorAddons = [
  { id: 'ai', label: 'AI features', pct: 25 },
  { id: 'payments', label: 'Payments', pct: 12 },
  { id: 'multilang', label: 'Multi-language', pct: 10 },
  { id: 'cms', label: 'Admin panel', pct: 10 },
  { id: 'integrations', label: 'Integrations', pct: 15 },
  { id: 'rush', label: 'Rush delivery', pct: 20 },
];

/** Formats an amount that is already in the visitor's currency. */
export function formatMoney(n: number, region: Region, currency: Currency) {
  if (region !== 'pk' && currency.code !== 'USD') return `${currency.sign}${cleanPrice(n).toLocaleString('en-US')}`;
  const rounded = region === 'pk' ? Math.round(n / 1000) * 1000 : Math.round(n / 50) * 50;
  return region === 'pk' ? `PKR ${rounded.toLocaleString('en-US')}` : `$${rounded.toLocaleString('en-US')}`;
}

/** A ballpark range: the starting price plus add-ons, up to 1.6× for larger scopes. */
export function estimate(item: CatalogItem, addonIds: string[], region: Region, currency: Currency) {
  const pct = addonIds.reduce((sum, id) => sum + (estimatorAddons.find(a => a.id === id)?.pct ?? 0), 0);
  const base = money(item, region).min * (1 + pct / 100);
  return { from: formatMoney(base, region, currency), to: formatMoney(base * 1.6, region, currency), pct };
}
