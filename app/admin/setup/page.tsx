import { redirect } from 'next/navigation';
import { AuthForm } from '@/components/admin/AuthForm';
import { dbConfigured } from '@/lib/db';
import { isInstalled } from '@/lib/seed';
import { setupAction } from '../actions';

export const metadata = { title: 'Setup' };

export default async function SetupPage() {
  if (!dbConfigured()) {
    return (
      <div className="ad-auth">
        <div className="ad-auth__card">
          <h1>Connect a database</h1>
          <p>Add <code>DATABASE_URL</code> (for example <code>mysql://user:password@host:3306/ilyana_digital</code>) and <code>ADMIN_SESSION_SECRET</code> (32+ random characters) to your environment variables, then reload this page.</p>
        </div>
      </div>
    );
  }
  // Setup only runs once: after the first admin exists it is closed for good.
  if (await isInstalled()) redirect('/admin/login');
  return <AuthForm mode="setup" action={setupAction} />;
}
