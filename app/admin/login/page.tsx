import { redirect } from 'next/navigation';
import { AuthForm } from '@/components/admin/AuthForm';
import { currentAdmin } from '@/lib/auth';
import { dbConfigured } from '@/lib/db';
import { isInstalled } from '@/lib/seed';
import { loginAction } from '../actions';

export const metadata = { title: 'Sign in' };

export default async function LoginPage() {
  if (!dbConfigured() || !(await isInstalled())) redirect('/admin/setup');
  if (await currentAdmin()) redirect('/admin');
  return <AuthForm mode="login" action={loginAction} />;
}
