import { JsonEditor } from '@/components/admin/JsonEditor';
import { siteSchema } from '@/components/admin/schema';
import { ConfirmButton, PageHead } from '@/components/admin/ui';
import { currentAdmin } from '@/lib/auth';
import { getSettings } from '@/lib/data';
import { query } from '@/lib/db';
import { addAdmin, changePassword, loadBuiltInAction, removeAdmin, saveSettingBlob } from '../../actions';
import { pkDateTime } from '@/lib/time';

export const metadata = { title: 'Settings' };

export default async function SettingsAdmin() {
  const [settings, admins, me] = await Promise.all([
    getSettings(),
    query<{ id: number; name: string; email: string; last_login: Date | null }>('SELECT id, name, email, last_login FROM admins ORDER BY id'),
    currentAdmin(),
  ]);
  const env = [
    { name: 'Database (DATABASE_URL)', ok: !!process.env.DATABASE_URL },
    { name: 'Admin sessions (ADMIN_SESSION_SECRET)', ok: (process.env.ADMIN_SESSION_SECRET ?? '').length >= 32 },
    { name: 'Email notifications (SMTP_HOST, SMTP_USER, SMTP_PASS, TRANSCRIPT_TO)', ok: !!(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS && process.env.TRANSCRIPT_TO) },
  ];

  return (
    <>
      <PageHead title="Settings" lede="Company details shown across the site, admin accounts and system status." />

      <form action={saveSettingBlob} className="ad-card ad-form ad-section">
        <input type="hidden" name="key" value="site" />
        <input type="hidden" name="return" value="/admin/settings" />
        <p className="ad-h3">Company & contact</p>
        <JsonEditor schema={siteSchema} initial={settings} />
        <div className="ad-savebar"><button className="ad-btn">Save details</button></div>
      </form>

      <div className="ad-grid2 ad-section">
        <div className="ad-card">
          <p className="ad-h3">Admins</p>
          <table className="ad-table">
            <tbody>
              {admins.map(a => (
                <tr key={a.id}>
                  <td><b>{a.name}</b><small className="ad-muted">{a.email}</small></td>
                  <td className="ad-muted">{a.last_login ? `Last login ${pkDateTime(a.last_login)}` : 'Never logged in'}</td>
                  <td>{a.id !== me?.id && (
                    <form action={removeAdmin}><input type="hidden" name="id" value={a.id} /><ConfirmButton className="ad-btn ad-btn--ghost ad-btn--sm">Remove</ConfirmButton></form>
                  )}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <form action={addAdmin} className="ad-form ad-mini">
            <p className="ad-h3">Add an admin</p>
            <label className="ad-field"><span>Name</span><input name="name" required /></label>
            <label className="ad-field"><span>Email</span><input name="email" type="email" required /></label>
            <label className="ad-field"><span>Password (10+ characters)</span><input name="password" type="password" minLength={10} required autoComplete="new-password" /></label>
            <button className="ad-btn">Add admin</button>
          </form>
        </div>

        <div className="ad-card">
          <form action={changePassword} className="ad-form ad-mini">
            <p className="ad-h3">Change my password</p>
            <label className="ad-field"><span>Current password</span><input name="current" type="password" required autoComplete="current-password" /></label>
            <label className="ad-field"><span>New password (10+ characters)</span><input name="next" type="password" minLength={10} required autoComplete="new-password" /></label>
            <button className="ad-btn">Change password</button>
          </form>
          <div className="ad-mini">
            <p className="ad-h3">System status</p>
            <ul className="ad-status">
              {env.map(e => <li key={e.name}><i className={e.ok ? 'is-ok' : 'is-off'}>{e.ok ? '✓' : '!'}</i>{e.name}</li>)}
            </ul>
            <p className="ad-muted">These are set as environment variables (locally in .env.local, on Vercel under Settings → Environment Variables).</p>
          </div>
          <form action={loadBuiltInAction} className="ad-mini">
            <p className="ad-h3">Load latest built-in content</p>
            <p className="ad-muted">Replaces all built-in service pages, the home page and the portfolio with the newest copy from the website code. It also applies the latest wording updates to the legal pages and the USD price change for Mobile App and Web App. Other prices, blog posts, settings and services you added yourself are not touched. Your edits to built-in pages will be overwritten.</p>
            <ConfirmButton className="ad-btn ad-btn--ghost">Load latest content</ConfirmButton>
          </form>
        </div>
      </div>
    </>
  );
}
