/**
 * Wording changes to the built-in legal pages, applied to databases installed before the change
 * (Admin → Settings → Load latest content). Only these exact sentences are replaced, so any other
 * edits made in the admin are kept.
 * These restore the three-month minimum term where the short-lived month-to-month text was loaded.
 */
export const legalUpdates: { slug: string; from: string; to: string }[] = [
  { slug: "terms-of-service", from: "- Monthly services (retainers): billed monthly in advance; month-to-month with no lock-in or minimum term, unless the SOW says otherwise.", to: "- Monthly services (retainers): billed monthly in advance; minimum term of 3 months unless the SOW says otherwise." },
  { slug: "terms-of-service", from: "Either party may end a monthly service at any time with 30 days' written notice.", to: "Either party may end a monthly service with 30 days' written notice after the minimum term." },
  { slug: "refund-and-cancellation-policy", from: "- Monthly services: month-to-month, no lock-in. Paid months are non-refundable. Either party can cancel at any time with 30 days' written notice.", to: "- Monthly services: paid months are non-refundable. After the minimum term, either party can cancel with 30 days' written notice." },
];
