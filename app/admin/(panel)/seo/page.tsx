import { JsonEditor } from '@/components/admin/JsonEditor';
import { seoSettingsSchema } from '@/components/admin/schema';
import { PageHead, SnippetFields, SwitchField } from '@/components/admin/ui';
import { query } from '@/lib/db';
import { getSettings, rowToSeo, SeoMeta } from '@/lib/data';
import { parseJson } from '@/lib/db';
import { resetSeo, saveSeo, saveSettingBlob } from '../../actions';

export const metadata = { title: 'SEO & Sitemap' };

type Page = { path: string; name: string; kind: string; title: string; description: string };

const STATIC: Page[] = [
  { path: '/', name: 'Home', kind: 'Page', title: 'ilyana Digital — Your 360° E-commerce & Technology Partner', description: '' },
  { path: '/services', name: 'Services', kind: 'Page', title: 'Services — Build, Grow, Operate & Automate Your Digital Business', description: '' },
  { path: '/pricing', name: 'Pricing', kind: 'Page', title: 'Pricing — Websites, Shopify Stores, Marketing, Store Management & AI', description: '' },
  { path: '/contact', name: 'Contact', kind: 'Page', title: 'Contact ilyana Digital — Tell Us About Your Project', description: '' },
  { path: '/ai-automation', name: 'AI & Automation', kind: 'Page', title: 'AI & Automation Services for E-commerce and Business', description: '' },
  { path: '/case-studies', name: 'Case studies', kind: 'Page', title: 'Case Studies — E-commerce Stores We Build, Grow and Run', description: '' },
  { path: '/work', name: 'Work', kind: 'Page', title: 'Our Work - E-commerce Stores We Build, Grow and Run', description: '' },
  { path: '/about', name: 'About', kind: 'Page', title: 'About ilyana Digital — Built by an E-commerce Operator', description: '' },
  { path: '/resources', name: 'Resources', kind: 'Page', title: 'Resources — Free Audit, Guides, Pricing, FAQs & Policies', description: '' },
  { path: '/blog', name: 'Blog', kind: 'Page', title: 'Blog — E-commerce, Shopify, Marketing & AI Guides', description: '' },
];

type Props = { searchParams: Promise<{ path?: string }> };

export default async function SeoAdmin({ searchParams }: Props) {
  const selected = (await searchParams).path ?? '/';
  const [services, posts, legal, overrides, settings] = await Promise.all([
    query<{ slug: string; data: string }>('SELECT slug, data FROM services ORDER BY sort'),
    query<{ slug: string; title: string; excerpt: string; seo_title: string; seo_description: string | null }>("SELECT slug, title, excerpt, seo_title, seo_description FROM posts WHERE status = 'published'"),
    query<{ slug: string; title: string }>('SELECT slug, title FROM legal_pages'),
    query('SELECT * FROM seo_meta').then(rows => Object.fromEntries(rows.map(r => [r.path, rowToSeo(r)])) as Record<string, SeoMeta>),
    getSettings(),
  ]);
  const pages: Page[] = [
    ...STATIC,
    ...services.map(s => { const d = parseJson<{ nav?: string; metaTitle?: string; metaDescription?: string }>(s.data, {}); return { path: `/${s.slug}`, name: d.nav ?? s.slug, kind: 'Service', title: d.metaTitle ?? '', description: d.metaDescription ?? '' }; }),
    ...posts.map(p => ({ path: `/blog/${p.slug}`, name: p.title, kind: 'Blog', title: p.seo_title || p.title, description: p.seo_description || p.excerpt })),
    ...legal.map(l => ({ path: `/${l.slug}`, name: l.title, kind: 'Legal', title: l.title, description: '' })),
  ];
  const page = pages.find(p => p.path === selected) ?? pages[0];
  const o = overrides[page.path];

  return (
    <>
      <PageHead title="SEO & Sitemap" lede="Override the title, description and social image of any page, hide pages from Google, and control the sitemap.">
        <a href="/sitemap.xml" target="_blank" rel="noopener noreferrer" className="ad-btn ad-btn--ghost">sitemap.xml ↗</a>
        <a href="/robots.txt" target="_blank" rel="noopener noreferrer" className="ad-btn ad-btn--ghost">robots.txt ↗</a>
        <a href="/llms.txt" target="_blank" rel="noopener noreferrer" className="ad-btn ad-btn--ghost">llms.txt ↗</a>
      </PageHead>

      <div className="ad-split">
        <div className="ad-card ad-split__list">
          {pages.map(p => {
            const ov = overrides[p.path];
            return (
              <a key={p.path} href={`/admin/seo?path=${encodeURIComponent(p.path)}`} className={`ad-seo-row${p.path === page.path ? ' is-on' : ''}`}>
                <span className="ad-seo-row__kind">{p.kind}</span>
                <b>{p.name}</b>
                <small className="ad-mono">{p.path}</small>
                <span className="ad-seo-row__flags">
                  {ov && <i className="ad-pill is-ok">custom</i>}
                  {ov?.noindex && <i className="ad-pill is-warn">noindex</i>}
                  {ov && !ov.inSitemap && <i className="ad-pill is-off">not in sitemap</i>}
                </span>
              </a>
            );
          })}
        </div>

        <div className="ad-split__edit">
          <form action={saveSeo} className="ad-card ad-form" key={page.path}>
            <input type="hidden" name="path" value={page.path} />
            <p className="ad-h3">{page.name} <span className="ad-mono ad-muted">{page.path}</span></p>
            <p className="ad-muted">Leave a field empty to use the page’s own value (shown greyed).</p>
            <SnippetFields path={page.path} title={o?.title ?? ''} description={o?.description ?? ''} titleName="title" descName="description" fallbackTitle={page.title} fallbackDesc={page.description} />
            <div className="ad-grid2">
              <label className="ad-field"><span>Social share image URL</span><input name="og_image" type="url" defaultValue={o?.ogImage ?? ''} placeholder="Auto-generated image" /></label>
              <label className="ad-field"><span>Canonical URL</span><input name="canonical" defaultValue={o?.canonical ?? ''} placeholder={page.path} /></label>
              <label className="ad-field"><span>Sitemap priority</span>
                <select name="priority" defaultValue={String(o?.priority ?? 0.7)}>{['1', '0.9', '0.8', '0.7', '0.6', '0.5', '0.3', '0.1'].map(v => <option key={v} value={v}>{v}</option>)}</select>
              </label>
              <label className="ad-field"><span>Change frequency</span>
                <select name="changefreq" defaultValue={o?.changefreq ?? 'monthly'}>{['daily', 'weekly', 'monthly', 'yearly'].map(v => <option key={v} value={v}>{v}</option>)}</select>
              </label>
              <SwitchField name="in_sitemap" label="Include in sitemap.xml" initial={o ? o.inSitemap : true} />
              <SwitchField name="noindex" label="Hide from search engines (noindex)" initial={o?.noindex ?? false} />
            </div>
            <div className="ad-savebar"><button className="ad-btn">Save SEO</button></div>
          </form>
          {o && (
            <form action={resetSeo} className="ad-inline-form">
              <input type="hidden" name="path" value={page.path} />
              <button className="ad-btn ad-btn--ghost ad-btn--sm">Reset to page defaults</button>
            </form>
          )}
        </div>
      </div>

      <form action={saveSettingBlob} className="ad-card ad-form ad-section">
        <input type="hidden" name="key" value="site" />
        <input type="hidden" name="return" value="/admin/seo" />
        <p className="ad-h3">Verification, robots.txt & sitemap</p>
        <JsonEditor schema={seoSettingsSchema} initial={settings} />
        <div className="ad-savebar"><button className="ad-btn">Save settings</button></div>
      </form>
    </>
  );
}
