import { redirect } from 'next/navigation';
import { Sidebar } from '@/components/admin/Sidebar';
import { logoutAction } from '../actions';
import { currentAdmin } from '@/lib/auth';
import { dbConfigured, query } from '@/lib/db';
import { isInstalled } from '@/lib/seed';

/** Signed-in admin area: sidebar, top bar and the page. */
export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  if (!dbConfigured()) redirect('/admin/setup');
  if (!(await isInstalled())) redirect('/admin/setup');
  const admin = await currentAdmin();
  if (!admin) redirect('/admin/login');
  const [{ n }] = await query<{ n: number }>("SELECT COUNT(*) AS n FROM leads WHERE status = 'new'");

  return (
    <div className="ad-shell">
      <Sidebar name={admin.name} newLeads={Number(n)} />
      <div className="ad-main">
        <header className="ad-top">
          <span className="ad-top__hello">Welcome back, {admin.name.split(' ')[0]} 👋</span>
          <form action={logoutAction}><button className="ad-btn ad-btn--ghost ad-btn--sm">Log out</button></form>
        </header>
        <div className="ad-page">{children}</div>
      </div>
    </div>
  );
}
