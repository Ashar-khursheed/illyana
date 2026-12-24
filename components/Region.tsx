'use client';

import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from 'react';
import { bareFrom, CatalogItem, includesList, money, priceText, Region } from '@/lib/catalog';
import { Currency, currencyFor, localCatalog, USD } from '@/lib/currency';

const PREVIEW_KEY = 'ilyana-preview-country';
type Ctx = { region: Region; currency: Currency; catalog: CatalogItem[] };
const RegionContext = createContext<Ctx>({ region: 'global', currency: USD, catalog: [] });

/**
 * Country from the IP address, asked again on every page load so a VPN or a move shows at once.
 * Pakistan's time zone is the only guess when the host cannot tell.
 */
async function detectCountry(): Promise<string> {
  // ?country=GB previews another country's prices until the tab is closed. Only previews are remembered.
  const asked = new URLSearchParams(location.search).get('country')?.toUpperCase();
  try {
    if (asked && /^[A-Z]{2}$/.test(asked)) sessionStorage.setItem(PREVIEW_KEY, asked);
    const preview = sessionStorage.getItem(PREVIEW_KEY);
    if (preview) return preview;
  } catch { if (asked) return asked; /* storage blocked */ }
  try {
    const res = await fetch('/api/geo', { cache: 'no-store', signal: AbortSignal.timeout(8000) });
    const { country } = (await res.json()) as { country: string };
    if (country) return country;
  } catch { /* fall through to the time zone */ }
  return Intl.DateTimeFormat().resolvedOptions().timeZone === 'Asia/Karachi' ? 'PK' : 'US';
}

/** Shows prices in the currency of the visitor's country and shares the live price list. */
export function RegionProvider({ children, catalog, rates }: { children: ReactNode; catalog: CatalogItem[]; rates: Record<string, number> }) {
  const [country, setCountry] = useState<string>();

  useEffect(() => {
    let on = true;
    detectCountry().then(c => { if (on) setCountry(c); });
    return () => { on = false; };
  }, []);

  const value = useMemo<Ctx>(() => {
    const base = currencyFor(country ?? 'US');
    const currency = { ...base, rate: rates[base.code] ?? base.rate };
    return { region: currency.code === 'PKR' ? 'pk' : 'global', currency, catalog: localCatalog(catalog, currency) };
  }, [country, catalog, rates]);

  // Prices stay invisible (their space is kept) until the country is known, so USD never flashes first.
  useEffect(() => { if (country) document.documentElement.dataset.currency = value.currency.code; }, [country, value]);

  return <RegionContext.Provider value={value}>{children}</RegionContext.Provider>;
}

export const useRegion = () => useContext(RegionContext);

/** Looks up a catalog item from the live price list. */
export function useItem(id: string) {
  const { catalog } = useRegion();
  return catalog.find(c => c.id === id);
}

export function usePriceText() {
  const { region, catalog } = useRegion();
  return (id: string) => {
    const c = catalog.find(x => x.id === id);
    return c ? priceText(c, region) : '';
  };
}

/** What a package includes, as bullets, with any amounts in the visitor's currency. */
export function Includes({ id }: { id: string }) {
  const c = useItem(id);
  return <ul>{includesList(c?.includes ?? '').map(x => <li key={x}>{x}</li>)}</ul>;
}

/** Tells the visitor which currency they see and, for converted prices, that they are approximate. */
export function CurrencyNote() {
  const { currency } = useRegion();
  const converted = currency.code !== 'USD' && currency.code !== 'PKR';
  return (
    <p className="pr-currency price reveal-up">
      <span className="mono">Prices in {currency.code}</span>
      {converted && <span>Converted from USD and rounded. Your exact price is confirmed in the written proposal.</span>}
    </p>
  );
}

/** "from PKR 45,000": says "from" exactly once, and just "Free" for free items. */
export function PriceFrom({ id, word = 'From', showSuffix = true, strong = false }: { id: string; word?: string; showSuffix?: boolean; strong?: boolean }) {
  const { region } = useRegion();
  const c = useItem(id);
  if (!c) return null;
  const price = <Price id={id} showSuffix={showSuffix} bare />;
  return <>{/^free\b/i.test(money(c, region).label) ? '' : `${word} `}{strong ? <b>{price}</b> : price}</>;
}

/** A catalog price in the visitor's region, e.g. "PKR 95,000" + small "/month". */
export function Price({ id, showSuffix = true, bare = false, className = '' }: { id: string; showSuffix?: boolean; bare?: boolean; className?: string }) {
  const { region } = useRegion();
  const c = useItem(id);
  if (!c) return null;
  const m = money(c, region);
  return (
    <span className={`price ${className}`}>
      {bare ? bareFrom(m.label) : m.label}{showSuffix && m.suffix && <small>{m.suffix.startsWith('/') ? m.suffix : ` ${m.suffix}`}</small>}
    </span>
  );
}
