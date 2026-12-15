'use client';

import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { CatalogItem, money, priceText, Region } from '@/lib/catalog';

const STORE_KEY = 'ilyana-region';
type Ctx = { region: Region; setRegion: (r: Region) => void; catalog: CatalogItem[] };
const RegionContext = createContext<Ctx>({ region: 'global', setRegion: () => {}, catalog: [] });

/** Picks Global or Pakistan pricing (saved choice first, then time zone) and shares the live price list. */
export function RegionProvider({ children, catalog }: { children: ReactNode; catalog: CatalogItem[] }) {
  const [region, setRegionState] = useState<Region>('global');

  useEffect(() => {
    let saved: string | null = null;
    try { saved = localStorage.getItem(STORE_KEY); } catch { /* storage blocked */ }
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    setRegionState(saved === 'pk' || saved === 'global' ? saved : tz === 'Asia/Karachi' ? 'pk' : 'global');
  }, []);

  useEffect(() => { document.documentElement.dataset.region = region; }, [region]);

  const setRegion = useCallback((r: Region) => {
    setRegionState(r);
    try { localStorage.setItem(STORE_KEY, r); } catch { /* storage blocked */ }
  }, []);

  const value = useMemo(() => ({ region, setRegion, catalog }), [region, setRegion, catalog]);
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

export function RegionSwitch({ className = '' }: { className?: string }) {
  const { region, setRegion } = useRegion();
  return (
    <div className={`region ${className}`} role="group" aria-label="Pricing region">
      {(['global', 'pk'] as const).map(r => (
        <button key={r} type="button" className={region === r ? 'is-on' : ''} aria-pressed={region === r} onClick={() => setRegion(r)}>
          {r === 'global' ? 'Global' : 'PK'}
        </button>
      ))}
    </div>
  );
}

/** A catalog price in the visitor's region, e.g. "PKR 95,000" + small "/month". */
export function Price({ id, showSuffix = true, className = '' }: { id: string; showSuffix?: boolean; className?: string }) {
  const { region } = useRegion();
  const c = useItem(id);
  if (!c) return null;
  const m = money(c, region);
  return (
    <span className={`price ${className}`}>
      {m.label}{showSuffix && m.suffix && <small>{m.suffix.startsWith('/') ? m.suffix : ` ${m.suffix}`}</small>}
    </span>
  );
}
