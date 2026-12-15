'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';

const MESSAGES: Record<string, [string, 'ok' | 'warn']> = {
  saved: ['Saved — the website is updated.', 'ok'],
  deleted: ['Deleted.', 'ok'],
  reset: ['Reset to defaults.', 'ok'],
  installed: ['Setup complete — all your content is now in the database.', 'ok'],
  'admin-added': ['Admin added.', 'ok'],
  'password-changed': ['Password changed.', 'ok'],
  'wrong-password': ['Current password is incorrect.', 'warn'],
  invalid: ['Please check the form — use a valid email and a 10+ character password.', 'warn'],
  'cannot-remove-self': ['You cannot remove your own account.', 'warn'],
};

/** Shows the result of the last save (?toast=…) and then removes it from the URL. */
export function Toast() {
  const params = useSearchParams();
  const router = useRouter();
  const path = usePathname();
  const key = params.get('toast');
  const [msg, setMsg] = useState<[string, 'ok' | 'warn'] | null>(null);

  useEffect(() => {
    if (!key) return;
    setMsg(MESSAGES[key] ?? [key, 'ok']);
    const rest = new URLSearchParams(params);
    rest.delete('toast');
    router.replace(rest.size ? `${path}?${rest}` : path, { scroll: false });
    const t = setTimeout(() => setMsg(null), 3600);
    return () => clearTimeout(t);
  }, [key, params, path, router]);

  if (!msg) return null;
  return <div className={`ad-toast ad-toast--${msg[1]}`} role="status"><i>{msg[1] === 'ok' ? '✓' : '!'}</i>{msg[0]}</div>;
}
