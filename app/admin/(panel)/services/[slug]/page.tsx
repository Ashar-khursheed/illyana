import { notFound } from 'next/navigation';
import { JsonEditor } from '@/components/admin/JsonEditor';
import { serviceSchema } from '@/components/admin/schema';
import { ConfirmButton, PageHead, SwitchField } from '@/components/admin/ui';
import { parseJson, query } from '@/lib/db';
import { deleteService, saveService } from '../../../actions';

export const metadata = { title: 'Edit service' };

type Props = { params: Promise<{ slug: string }> };

const NEW_SERVICE = {
  slug: '', group: 'build', variant: 'website', nav: '', short: '', keyword: '', metaTitle: '', metaDescription: '',
  eyebrow: '', h1: '', h1Accent: '', sub: '', proof: [], scene: { kicker: '', title: '', accent: '', sub: '' },
  pains: [], framework: { name: '', intro: '', phases: [] }, deliverables: [], kpis: [], stay: { headline: '', body: '', timeline: [] },
  compare: [], packages: [], priceNote: '', faqs: [], cta: { title: '', sub: '' },
};

export default async function EditService({ params }: Props) {
  const { slug } = await params;
  const isNew = slug === 'new';
  const [row] = isNew ? [] : await query<{ slug: string; sort: number; published: number; data: string }>('SELECT slug, sort, published, data FROM services WHERE slug = ?', [slug]);
  if (!isNew && !row) notFound();
  const prices = await query<{ id: string; name: string }>('SELECT id, name FROM price_items ORDER BY sort');
  const data = isNew ? NEW_SERVICE : parseJson<Record<string, unknown>>(row.data, NEW_SERVICE);

  return (
    <>
      <PageHead title={isNew ? 'New service' : String(data.nav || slug)} lede={isNew ? 'Fill in the page content. It goes live as soon as you save (unless hidden).' : `/${slug}`}>
        <a href="/admin/services" className="ad-btn ad-btn--ghost">← All services</a>
        {!isNew && <a href={`/${slug}`} target="_blank" rel="noopener noreferrer" className="ad-btn ad-btn--ghost">View page ↗</a>}
      </PageHead>

      <form action={saveService} className="ad-form">
        <input type="hidden" name="original" value={isNew ? '' : slug} />
        <div className="ad-card ad-form__meta">
          <SwitchField name="published" label="Live on the website" initial={isNew ? true : !!row.published} />
          <label className="ad-field ad-field--inline"><span>Menu order</span><input name="sort" type="number" defaultValue={isNew ? 99 : row.sort} /></label>
        </div>
        <JsonEditor schema={serviceSchema(prices.map(p => ({ value: p.id, label: p.name })))} initial={data} />
        <div className="ad-savebar">
          <button className="ad-btn">Save service</button>
          <span className="ad-muted">Saving updates the live page, menu, sitemap and chatbot links.</span>
        </div>
      </form>

      {!isNew && (
        <form action={deleteService} className="ad-danger">
          <input type="hidden" name="slug" value={slug} />
          <p>Delete this service page permanently. Consider hiding it instead.</p>
          <ConfirmButton>Delete service</ConfirmButton>
        </form>
      )}
    </>
  );
}
