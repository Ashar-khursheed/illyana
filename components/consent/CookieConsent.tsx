'use client';

import { useEffect, useState } from 'react';
import { gpcEnabled, onOpenCookieSettings, readConsent, saveConsent } from './consent';

const CATEGORIES = [
  { id: 'necessary', name: 'Strictly necessary', body: 'Security, page loading and remembering your cookie choice.', locked: true },
  { id: 'analytics', name: 'Analytics', body: 'Understand how visitors use the site (e.g. Google Analytics 4, Microsoft Clarity).' },
  { id: 'advertising', name: 'Advertising & remarketing', body: 'Measure our ads and show them to past visitors (e.g. Google Ads, Meta Pixel, TikTok, LinkedIn).' },
  { id: 'functional', name: 'Functional', body: 'Booking widgets, embedded videos and maps.' },
] as const;

type Choice = { analytics: boolean; advertising: boolean; functional: boolean };

export function CookieConsent() {
  const [banner, setBanner] = useState(false);
  const [panel, setPanel] = useState(false);
  const [choice, setChoice] = useState<Choice>({ analytics: false, advertising: false, functional: false });
  const [gpc, setGpc] = useState(false);

  useEffect(() => {
    setGpc(gpcEnabled());
    const existing = readConsent();
    if (existing) setChoice({ analytics: existing.analytics, advertising: existing.advertising, functional: existing.functional });
    else setBanner(true);
    return onOpenCookieSettings(({ optOutSharing }) => {
      const c = readConsent();
      const base = c ? { analytics: c.analytics, advertising: c.advertising, functional: c.functional } : { analytics: false, advertising: false, functional: false };
      setChoice(optOutSharing ? { ...base, advertising: false } : base);
      setPanel(true);
      setBanner(false);
    });
  }, []);

  const commit = (c: Choice) => {
    saveConsent(c);
    setChoice(c);
    setBanner(false);
    setPanel(false);
  };

  if (!banner && !panel) return null;

  return (
    <div className={`cc${panel ? ' cc--panel' : ''}`} role="dialog" aria-modal={panel} aria-label="Cookie settings">
      {panel && <div className="cc__backdrop" onClick={() => setPanel(false)} />}
      <div className="cc__box">
        {!panel ? (
          <>
            <p className="cc__title">We use cookies <span aria-hidden="true">🍪</span></p>
            <p className="cc__text">
              Necessary cookies keep the site working. With your OK we also use analytics and advertising cookies to improve the site and measure our ads.
              Read our <a href="/cookie-policy">Cookie Policy</a>.
            </p>
            <div className="cc__actions">
              <button type="button" className="cc__btn cc__btn--ghost" onClick={() => commit({ analytics: false, advertising: false, functional: false })}>Reject non-essential</button>
              <button type="button" className="cc__btn cc__btn--ghost" onClick={() => setPanel(true)}>Settings</button>
              <button type="button" className="cc__btn" onClick={() => commit({ analytics: true, advertising: !gpc, functional: true })}>Accept all</button>
            </div>
          </>
        ) : (
          <>
            <div className="cc__head">
              <p className="cc__title">Cookie settings</p>
              <button type="button" className="cc__close" aria-label="Close" onClick={() => setPanel(false)}>×</button>
            </div>
            {gpc && <p className="cc__gpc">Your browser sends a Global Privacy Control signal, so advertising cookies stay off (“Do Not Sell or Share”).</p>}
            <ul className="cc__list">
              {CATEGORIES.map(cat => {
                const id = cat.id as keyof Choice | 'necessary';
                const locked = 'locked' in cat || (id === 'advertising' && gpc);
                const on = id === 'necessary' ? true : choice[id];
                return (
                  <li key={cat.id}>
                    <div><b>{cat.name}</b><span>{cat.body}</span></div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={on}
                      aria-label={cat.name}
                      disabled={locked}
                      className={`cc__switch${on ? ' is-on' : ''}`}
                      onClick={() => id !== 'necessary' && setChoice(c => ({ ...c, [id]: !c[id] }))}
                    ><i /></button>
                  </li>
                );
              })}
            </ul>
            <p className="cc__note">Turning off advertising also opts you out of the “sale” or “sharing” of personal information for cross-context behavioural advertising.</p>
            <div className="cc__actions">
              <button type="button" className="cc__btn cc__btn--ghost" onClick={() => commit({ analytics: false, advertising: false, functional: false })}>Reject all</button>
              <button type="button" className="cc__btn" onClick={() => commit(choice)}>Save choices</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
