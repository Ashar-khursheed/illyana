'use client';

import { useActionState } from 'react';
import { LogoMark } from '../Logo';

type Action = (state: { error?: string } | undefined, f: FormData) => Promise<{ error?: string } | undefined>;

export function AuthForm({ mode, action }: { mode: 'login' | 'setup'; action: Action }) {
  const [state, formAction, pending] = useActionState(action, undefined);
  const setup = mode === 'setup';
  return (
    <div className="ad-auth">
      <div className="ad-auth__glow" aria-hidden="true" />
      <form action={formAction} className="ad-auth__card">
        <LogoMark className="ad-auth__mark" />
        <h1>{setup ? 'Set up your admin panel' : 'Welcome back'}</h1>
        <p>{setup ? 'This creates the database tables, loads all current website content and your first admin account.' : 'Sign in to manage the ilyana website.'}</p>
        {setup && (
          <label className="ad-field"><span>Your name</span><input name="name" required autoComplete="name" /></label>
        )}
        <label className="ad-field"><span>Email</span><input name="email" type="email" required autoComplete="email" /></label>
        <label className="ad-field"><span>Password{setup && ' (10+ characters)'}</span><input name="password" type="password" required minLength={setup ? 10 : undefined} autoComplete={setup ? 'new-password' : 'current-password'} /></label>
        {state?.error && <p className="ad-auth__err" role="alert">{state.error}</p>}
        <button className="ad-btn ad-btn--wide" disabled={pending}>{pending ? 'Please wait…' : setup ? 'Install & create admin' : 'Sign in'}</button>
      </form>
    </div>
  );
}
