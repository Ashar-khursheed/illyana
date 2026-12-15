'use client';

import { openCookieSettings } from '../consent/consent';

/** Footer links required by our Cookie Policy: reopen the cookie banner, or opt out of ad "sharing". */
export function LegalButtons() {
  return (
    <>
      <li><button type="button" className="sf-btn" onClick={() => openCookieSettings()}>Cookie settings</button></li>
      <li><button type="button" className="sf-btn" onClick={() => openCookieSettings({ optOutSharing: true })}>Do Not Sell or Share My Personal Information</button></li>
    </>
  );
}
