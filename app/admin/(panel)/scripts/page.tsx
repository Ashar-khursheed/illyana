import { ConfirmButton, PageHead, SwitchField } from '@/components/admin/ui';
import { query } from '@/lib/db';
import { rowToScript } from '@/lib/data';
import { deleteScript, saveScript } from '../../actions';

export const metadata = { title: 'Head scripts' };

const CATEGORY_HELP: Record<string, string> = {
  necessary: 'Always loads. Only for things the site needs to work.',
  analytics: 'Loads after the visitor accepts analytics cookies (GA4, Clarity, Hotjar).',
  advertising: 'Loads after the visitor accepts advertising cookies (Meta Pixel, Google Ads, TikTok, LinkedIn).',
  functional: 'Loads after the visitor accepts functional cookies (booking widgets, embeds).',
};

const EXAMPLE = `<!-- Example: Google Analytics 4 — replace G-XXXXXXX -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXX"></script>
<script>
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXX');
</script>`;

type Props = { searchParams: Promise<{ id?: string }> };

export default async function ScriptsAdmin({ searchParams }: Props) {
  const sel = (await searchParams).id;
  const scripts = (await query('SELECT * FROM scripts ORDER BY sort, id')).map(rowToScript);
  const editing = sel === 'new' ? null : scripts.find(s => String(s.id) === sel) ?? null;
  const showForm = sel === 'new' || !!editing;

  return (
    <>
      <PageHead title="Head scripts" lede="Tracking pixels, analytics tags and other snippets. Each one loads only after the visitor consents to its cookie category, as our Cookie Policy promises.">
        <a href="/admin/scripts?id=new" className="ad-btn">+ Add script</a>
      </PageHead>

      <div className="ad-card">
        <table className="ad-table">
          <thead><tr><th>Name</th><th>Where</th><th>Consent category</th><th>Status</th><th /></tr></thead>
          <tbody>
            {scripts.map(s => (
              <tr key={s.id}>
                <td><a className="ad-strong" href={`/admin/scripts?id=${s.id}`}>{s.name}</a></td>
                <td className="ad-mono">{s.placement.replace('_', ' ')}</td>
                <td>{s.category}</td>
                <td><span className={`ad-pill ${s.active ? 'is-ok' : 'is-off'}`}>{s.active ? 'Active' : 'Off'}</span></td>
                <td className="ad-row-actions"><a href={`/admin/scripts?id=${s.id}`}>Edit</a></td>
              </tr>
            ))}
            {scripts.length === 0 && <tr><td colSpan={5} className="ad-muted">No scripts yet. Add Google Analytics, Meta Pixel, Search Console tags and more.</td></tr>}
          </tbody>
        </table>
      </div>

      {showForm && (
        <form action={saveScript} className="ad-card ad-form ad-section" key={sel}>
          <input type="hidden" name="id" value={editing?.id ?? ''} />
          <p className="ad-h3">{editing ? `Edit “${editing.name}”` : 'New script'}</p>
          <div className="ad-grid2">
            <label className="ad-field"><span>Name</span><input name="name" defaultValue={editing?.name ?? ''} placeholder="Google Analytics 4" required /></label>
            <label className="ad-field"><span>Order</span><input name="sort" type="number" defaultValue={editing?.sort ?? 0} /></label>
            <label className="ad-field"><span>Where on the page</span>
              <select name="placement" defaultValue={editing?.placement ?? 'head'}>
                <option value="head">&lt;head&gt;</option><option value="body_start">Start of &lt;body&gt;</option><option value="body_end">End of &lt;body&gt;</option>
              </select>
            </label>
            <label className="ad-field"><span>Cookie category</span>
              <select name="category" defaultValue={editing?.category ?? 'analytics'}>
                {Object.keys(CATEGORY_HELP).map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <small>{Object.entries(CATEGORY_HELP).map(([k, v]) => `${k}: ${v}`).join(' · ')}</small>
            </label>
            <label className="ad-field ad-field--wide"><span>Code</span><textarea name="code" rows={12} className="ad-code" defaultValue={editing?.code ?? ''} placeholder={EXAMPLE} required /></label>
            <SwitchField name="active" label="Active" initial={editing?.active ?? true} />
          </div>
          <div className="ad-savebar">
            <button className="ad-btn">Save script</button>
            <a href="/admin/scripts" className="ad-btn ad-btn--ghost">Cancel</a>
          </div>
        </form>
      )}
      {editing && (
        <form action={deleteScript} className="ad-danger">
          <input type="hidden" name="id" value={editing.id} />
          <p>Remove this script from the website.</p>
          <ConfirmButton>Delete script</ConfirmButton>
        </form>
      )}
    </>
  );
}
