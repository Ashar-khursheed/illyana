'use client';

import { useEffect, useRef } from 'react';
import type { SiteScript } from '@/lib/data';
import { CHANGE_EVENT, Consent, readConsent } from './consent';

/**
 * Injects the head/body scripts managed in the admin panel. "Necessary" scripts load at once;
 * analytics, advertising and functional scripts load only after the visitor consents to that category.
 */
export function ScriptManager({ scripts }: { scripts: SiteScript[] }) {
  const loaded = useRef(new Set<number>());

  useEffect(() => {
    const inject = (s: SiteScript) => {
      if (loaded.current.has(s.id)) return;
      loaded.current.add(s.id);
      const tpl = document.createElement('template');
      tpl.innerHTML = s.code.trim();
      const target = s.placement === 'head' ? document.head : document.body;
      const nodes = Array.from(tpl.content.childNodes).map(node => {
        if (node.nodeName !== 'SCRIPT') return node.cloneNode(true);
        // Scripts parsed from HTML never run; recreate them so the browser executes them.
        const old = node as HTMLScriptElement;
        const el = document.createElement('script');
        for (const a of Array.from(old.attributes)) el.setAttribute(a.name, a.value);
        el.text = old.text;
        el.dataset.ilyanaScript = String(s.id);
        return el;
      });
      if (s.placement === 'body_start') nodes.reverse().forEach(n => target.insertBefore(n, target.firstChild));
      else nodes.forEach(n => target.appendChild(n));
    };

    const run = (c: Consent | null) => {
      for (const s of scripts) {
        if (s.category === 'necessary' || (c && c[s.category])) inject(s);
      }
    };

    run(readConsent());
    const onChange = (e: Event) => run((e as CustomEvent<Consent>).detail);
    window.addEventListener(CHANGE_EVENT, onChange);
    return () => window.removeEventListener(CHANGE_EVENT, onChange);
  }, [scripts]);

  return null;
}
