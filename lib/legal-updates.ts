/**
 * Changes to content that the admin owns (legal pages, prices), applied to databases installed
 * before the change (Admin → Settings → Load latest content). Only these exact sentences and
 * prices are replaced, so any other edits made in the admin are kept.
 */
export const legalUpdates: { slug: string; from: string; to: string }[] = [
  // Dec 2026: monthly services have no minimum term.
  { slug: "terms-of-service", from: "billed monthly in advance; minimum term of 3 months unless the SOW says otherwise.", to: "billed monthly in advance; no minimum term unless the signed proposal (SOW) says otherwise." },
  { slug: "terms-of-service", from: "billed monthly in advance; month-to-month with no lock-in or minimum term, unless the SOW says otherwise.", to: "billed monthly in advance; no minimum term unless the signed proposal (SOW) says otherwise." },
  { slug: "terms-of-service", from: "Either party may end a monthly service with 30 days' written notice after the minimum term.", to: "Either party may end a monthly service at any time with 30 days' written notice." },
  { slug: "refund-and-cancellation-policy", from: "After the minimum term, either party can cancel with 30 days' written notice.", to: "Either party can cancel at any time with 30 days' written notice." },
];

export const priceUpdates: { id: string; from: string; usd: { label: string; min: number } }[] = [
  // Dec 2026: the mobile app costs more than the web app in USD. PKR prices are unchanged.
  { id: 'webapp', from: 'From $3,750', usd: { label: 'From $3,000', min: 3000 } },
  { id: 'mobile', from: 'From $3,000', usd: { label: 'From $3,750', min: 3750 } },
];
