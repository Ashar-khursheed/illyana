import { JsonEditor } from '@/components/admin/JsonEditor';
import { priceSchema } from '@/components/admin/schema';
import { PageHead } from '@/components/admin/ui';
import { query } from '@/lib/db';
import { rowToItem } from '@/lib/data';
import { savePriceItems } from '../../actions';

export const metadata = { title: 'Pricing' };

export default async function PricingAdmin() {
  const rows = await query('SELECT * FROM price_items ORDER BY sort, id');
  const items = rows.map(r => ({ ...rowToItem(r), active: !!r.active }));
  return (
    <>
      <PageHead title="Pricing" lede="One price list for the whole site — the Pricing page, service page packages, the mega menu and the chatbot all read from here.">
        <a href="/pricing" target="_blank" rel="noopener noreferrer" className="ad-btn ad-btn--ghost">View pricing page ↗</a>
      </PageHead>
      <form action={savePriceItems} className="ad-form">
        <JsonEditor schema={priceSchema} initial={{ items }} />
        <div className="ad-savebar">
          <button className="ad-btn">Save prices</button>
          <span className="ad-muted">Removing a package here also removes it from any service page that lists it.</span>
        </div>
      </form>
    </>
  );
}
