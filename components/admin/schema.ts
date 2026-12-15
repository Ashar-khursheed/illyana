/** Field schema for the admin form editor (plain data, usable on server and client). */
export type Option = { value: string; label: string };
export type Field =
  | { key: string; label: string; type: 'text' | 'textarea' | 'number' | 'url'; hint?: string; max?: number; wide?: boolean }
  | { key: string; label: string; type: 'select'; options: Option[]; hint?: string }
  | { key: string; label: string; type: 'bool'; hint?: string }
  | { key: string; label: string; type: 'strings'; hint?: string; itemLabel?: string }
  | { key: string; label: string; type: 'object'; fields: Field[]; hint?: string; open?: boolean }
  | { key: string; label: string; type: 'list'; fields: Field[]; itemTitle?: string; itemLabel?: string; hint?: string };

const GROUPS: Option[] = [
  { value: 'build', label: 'Build' }, { value: 'grow', label: 'Grow' }, { value: 'operate', label: 'Operate' }, { value: 'automate', label: 'Automate' },
];
const VARIANTS: Option[] = ['website', 'mobile', 'brand', 'marketing', 'store', 'ai'].map(v => ({ value: v, label: v[0].toUpperCase() + v.slice(1) }));
const ICONS: Option[] = ['web', 'mobile', 'ai', 'brand', 'cloud', 'growth', 'store'].map(v => ({ value: v, label: v }));

export const serviceSchema = (priceOptions: Option[]): Field[] => [
  { key: 'nav', label: 'Service name (menus)', type: 'text', max: 40 },
  { key: 'slug', label: 'URL slug', type: 'text', hint: 'The page address, e.g. shopify-store-development' },
  { key: 'group', label: 'Menu group', type: 'select', options: GROUPS },
  { key: 'variant', label: 'Animation style', type: 'select', options: VARIANTS, hint: 'Which animated scene this page uses' },
  { key: 'short', label: 'One line in the mega menu', type: 'text', max: 45 },
  { key: 'keyword', label: 'Main SEO keyword', type: 'text' },
  { key: 'metaTitle', label: 'SEO title', type: 'text', max: 65, wide: true },
  { key: 'metaDescription', label: 'SEO description', type: 'textarea', max: 160 },
  { key: 'eyebrow', label: 'Hero eyebrow', type: 'text' },
  { key: 'h1', label: 'Hero headline', type: 'text', wide: true },
  { key: 'h1Accent', label: 'Hero headline (green italic part)', type: 'text', wide: true },
  { key: 'sub', label: 'Hero paragraph', type: 'textarea' },
  { key: 'proof', label: 'Proof chips under the hero', type: 'strings', itemLabel: 'chip' },
  { key: 'scene', label: 'Animated scene heading', type: 'object', fields: [
    { key: 'kicker', label: 'Small label', type: 'text' }, { key: 'title', label: 'Title', type: 'text' },
    { key: 'accent', label: 'Title (green italic part)', type: 'text' }, { key: 'sub', label: 'Paragraph (optional)', type: 'textarea' },
  ] },
  { key: 'pains', label: 'Problems section', type: 'list', itemTitle: 'title', itemLabel: 'problem', fields: [
    { key: 'title', label: 'Title', type: 'text' }, { key: 'body', label: 'Text', type: 'textarea' },
  ] },
  { key: 'framework', label: 'Strategy', type: 'object', fields: [
    { key: 'name', label: 'Strategy name', type: 'text' }, { key: 'intro', label: 'Intro', type: 'textarea' },
    { key: 'phases', label: 'Phases', type: 'list', itemTitle: 'title', itemLabel: 'phase', fields: [
      { key: 'when', label: 'When', type: 'text' }, { key: 'title', label: 'Title', type: 'text' },
      { key: 'actions', label: 'Actions', type: 'strings', itemLabel: 'action' }, { key: 'deliverable', label: 'You get', type: 'text' },
    ] },
  ] },
  { key: 'deliverables', label: "What's included", type: 'strings', itemLabel: 'item' },
  { key: 'kpis', label: 'What we measure', type: 'list', itemTitle: 'metric', itemLabel: 'metric', fields: [
    { key: 'metric', label: 'Metric', type: 'text' }, { key: 'why', label: 'Why it matters', type: 'text' },
  ] },
  { key: 'stay', label: 'How long we stay', type: 'object', fields: [
    { key: 'headline', label: 'Headline', type: 'text' }, { key: 'body', label: 'Text', type: 'textarea' },
    { key: 'timeline', label: 'Timeline', type: 'list', itemTitle: 'title', itemLabel: 'step', fields: [
      { key: 'when', label: 'When', type: 'text' }, { key: 'title', label: 'Title', type: 'text' }, { key: 'body', label: 'Text', type: 'textarea' },
    ] },
  ] },
  { key: 'compare', label: 'Typical agency vs ilyana', type: 'list', itemTitle: 'us', itemLabel: 'row', fields: [
    { key: 'them', label: 'Typical agency', type: 'text' }, { key: 'us', label: 'ilyana', type: 'text' },
  ] },
  { key: 'packages', label: 'Packages (prices come from Pricing)', type: 'list', itemTitle: 'id', itemLabel: 'package', fields: [
    { key: 'id', label: 'Price item', type: 'select', options: priceOptions }, { key: 'for', label: 'Who it is for', type: 'text' },
    { key: 'highlight', label: 'Highlight as most popular', type: 'bool' },
  ] },
  { key: 'priceNote', label: 'Note under packages', type: 'textarea' },
  { key: 'faqs', label: 'FAQs', type: 'list', itemTitle: 'q', itemLabel: 'question', fields: [
    { key: 'q', label: 'Question', type: 'text', wide: true }, { key: 'a', label: 'Answer', type: 'textarea' },
  ] },
  { key: 'cta', label: 'Contact section', type: 'object', fields: [
    { key: 'title', label: 'Title', type: 'text' }, { key: 'sub', label: 'Text', type: 'textarea' },
  ] },
];

export const homeSchema: Field[] = [
  { key: 'hero', label: 'Hero', type: 'object', open: true, fields: [
    { key: 'eyebrow', label: 'Eyebrow', type: 'text' },
    { key: 'lines', label: 'Headline lines (3)', type: 'strings', itemLabel: 'line' },
    { key: 'accent', label: 'Last word (green italic)', type: 'text' },
    { key: 'lede', label: 'Paragraph', type: 'textarea' },
    { key: 'trust', label: 'Trust line under the buttons', type: 'text' },
  ] },
  { key: 'clients', label: 'Client names strip', type: 'strings', itemLabel: 'client', hint: 'Shown above the platforms strip. Leave empty to hide.' },
  { key: 'marquee', label: 'Scrolling words', type: 'strings', itemLabel: 'word' },
  { key: 'manifesto', label: 'Manifesto', type: 'textarea' },
  { key: 'pillarCards', label: 'Four pillar cards', type: 'list', itemTitle: 'title', itemLabel: 'card', fields: [
    { key: 'group', label: 'Group', type: 'select', options: GROUPS }, { key: 'icon', label: 'Icon', type: 'select', options: ICONS },
    { key: 'title', label: 'Title', type: 'text' }, { key: 'body', label: 'Text', type: 'textarea' }, { key: 'accent', label: 'Green card', type: 'bool' },
  ] },
  { key: 'steps', label: 'How we work', type: 'list', itemTitle: 'title', itemLabel: 'step', fields: [
    { key: 'when', label: 'When', type: 'text' }, { key: 'title', label: 'Title', type: 'text' }, { key: 'body', label: 'Text', type: 'textarea' },
  ] },
  { key: 'stats', label: 'Trust numbers', type: 'list', itemTitle: 'label', itemLabel: 'number', fields: [
    { key: 'value', label: 'Number', type: 'number' }, { key: 'unit', label: 'Unit', type: 'text' }, { key: 'label', label: 'Label', type: 'text' },
  ] },
  { key: 'pillars', label: 'Principles', type: 'list', itemTitle: 'title', itemLabel: 'principle', fields: [
    { key: 'title', label: 'Title', type: 'text' }, { key: 'body', label: 'Text', type: 'textarea' },
  ] },
  { key: 'partnership', label: 'Partnership section', type: 'object', fields: [
    { key: 'title', label: 'Title', type: 'text' }, { key: 'accent', label: 'Title (green italic)', type: 'text' }, { key: 'lede', label: 'Paragraph', type: 'textarea' },
    { key: 'equation', label: 'Equation rows', type: 'list', itemTitle: 'you', itemLabel: 'row', fields: [{ key: 'you', label: 'You bring', type: 'text' }, { key: 'us', label: 'We bring', type: 'text' }] },
    { key: 'result', label: 'Result', type: 'text' },
    { key: 'models', label: 'Models', type: 'list', itemTitle: 'tag', itemLabel: 'model', fields: [{ key: 'tag', label: 'Tag', type: 'text' }, { key: 'title', label: 'Title', type: 'text' }, { key: 'body', label: 'Text', type: 'textarea' }] },
    { key: 'runs', label: 'What we run', type: 'strings', itemLabel: 'item' }, { key: 'note', label: 'Note', type: 'text' },
  ] },
  { key: 'future', label: '“Built for 2030” points', type: 'list', itemTitle: 'tag', itemLabel: 'point', fields: [{ key: 'tag', label: 'Tag', type: 'text' }, { key: 'body', label: 'Text', type: 'textarea' }] },
  { key: 'sectors', label: 'Who we work with', type: 'list', itemTitle: 'title', itemLabel: 'sector', fields: [{ key: 'title', label: 'Title', type: 'text' }, { key: 'body', label: 'Text', type: 'text' }] },
  { key: 'stack', label: 'Platforms & tools strip', type: 'strings', itemLabel: 'tool' },
  { key: 'faqs', label: 'Home FAQs', type: 'list', itemTitle: 'q', itemLabel: 'question', fields: [{ key: 'q', label: 'Question', type: 'text', wide: true }, { key: 'a', label: 'Answer', type: 'textarea' }] },
];

export const workSchema: Field[] = [
  { key: 'items', label: 'Portfolio projects', type: 'list', itemTitle: 'client', itemLabel: 'project', hint: 'Shown on /work in this order.', fields: [
    { key: 'client', label: 'Client', type: 'text' }, { key: 'title', label: 'Card headline', type: 'text' },
    { key: 'market', label: 'Market', type: 'text', hint: 'e.g. United Kingdom' }, { key: 'flags', label: 'Country flags', type: 'text', hint: 'Country codes: GB, US, PK, AE (e.g. US AE)' },
    { key: 'engagement', label: 'Engagement', type: 'text' }, { key: 'category', label: 'Industry', type: 'text' },
    { key: 'tags', label: 'Service tags', type: 'strings', itemLabel: 'tag' },
    { key: 'summary', label: 'Description (2–3 lines)', type: 'textarea' },
    { key: 'result', label: 'Result line (only real, verifiable numbers)', type: 'text' },
    { key: 'url', label: 'Store URL (Visit store →)', type: 'url' }, { key: 'image', label: 'Screenshot URL (desktop + mobile)', type: 'url' },
    { key: 'caseStudy', label: 'Case study anchor', type: 'text', hint: 'e.g. chase-uk links to /case-studies#chase-uk' },
  ] },
];

export const siteSchema: Field[] = [
  { key: 'email', label: 'Contact email', type: 'text' },
  { key: 'whatsappDisplay', label: 'WhatsApp (shown)', type: 'text' },
  { key: 'whatsappLink', label: 'WhatsApp link', type: 'url', hint: 'e.g. https://wa.me/923201241896' },
  { key: 'whatsapp2Display', label: 'Second WhatsApp (shown)', type: 'text', hint: 'Leave empty to hide' },
  { key: 'whatsapp2Link', label: 'Second WhatsApp link', type: 'url', hint: 'e.g. https://wa.me/923127279764' },
  { key: 'bookingUrl', label: 'Book-a-call link (Calendly etc.)', type: 'url', hint: 'Shows a “Book a 30-min call” box on the Contact page. Leave empty to hide.' },
  { key: 'address', label: 'Office address', type: 'textarea' },
  { key: 'status', label: 'Availability status', type: 'text' },
  { key: 'social', label: 'Social profiles', type: 'object', open: true, fields: [
    { key: 'instagram', label: 'Instagram URL', type: 'url' }, { key: 'facebook', label: 'Facebook URL', type: 'url' },
    { key: 'linkedin', label: 'LinkedIn URL', type: 'url' }, { key: 'tiktok', label: 'TikTok URL', type: 'url' }, { key: 'youtube', label: 'YouTube URL', type: 'url' },
  ] },
];

const MONEY = (label: string): Field => ({ key: label === 'USD (Global)' ? 'usd' : 'pkr', label, type: 'object', open: true, fields: [
  { key: 'label', label: 'Price text', type: 'text', hint: label === 'USD (Global)' ? 'e.g. $1,000 or From $3,000' : 'e.g. PKR 95,000 or From PKR 350,000' },
  { key: 'suffix', label: 'After the price (optional)', type: 'text', hint: 'e.g. /month, per SKU, or 15% of spend' },
  { key: 'min', label: 'Lowest number (for estimates & Google)', type: 'number' },
] });

export const priceSchema: Field[] = [
  { key: 'items', label: 'Price list', type: 'list', itemTitle: 'name', itemLabel: 'package', hint: 'Order here is the order on the Pricing page.', fields: [
    { key: 'name', label: 'Package name', type: 'text' },
    { key: 'id', label: 'ID (used by service pages)', type: 'text', hint: 'Lowercase, no spaces. Changing it unlinks service pages that use it.' },
    { key: 'group', label: 'Group', type: 'select', options: GROUPS },
    { key: 'timeline', label: 'Timeline', type: 'text' },
    { key: 'includes', label: 'What is included (comma separated)', type: 'textarea' },
    MONEY('USD (Global)'),
    MONEY('PKR (Pakistan)'),
    { key: 'active', label: 'Show on the website', type: 'bool' },
  ] },
];

export const seoSettingsSchema: Field[] = [
  { key: 'verification', label: 'Search engine verification', type: 'object', open: true, fields: [
    { key: 'google', label: 'Google Search Console code', type: 'text', hint: 'Only the content="…" value of the meta tag' },
    { key: 'bing', label: 'Bing Webmaster code (msvalidate.01)', type: 'text' },
  ] },
  { key: 'robotsExtra', label: 'Extra robots.txt rules', type: 'textarea', hint: 'One per line, e.g. Disallow: /drafts/' },
  { key: 'sitemapExtra', label: 'Extra sitemap URLs', type: 'strings', itemLabel: 'URL', hint: 'Paths like /landing/eid-sale or full URLs' },
];
