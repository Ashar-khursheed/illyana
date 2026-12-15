'use client';

import { FormEvent, useEffect, useState } from 'react';
import { CONTACT_EMAIL, needs } from '@/lib/content';

const PLATFORMS = ['Shopify', 'WooCommerce', 'Custom website', 'Daraz / Amazon', 'Not live yet'];

/**
 * Contact and free-audit form. Posts to /api/lead (saved in Admin → Leads and emailed);
 * if the server cannot store or email it, falls back to opening the visitor's mail app.
 */
export function ContactForm({ source = 'Home page', kind = 'contact' }: { source?: string; kind?: 'contact' | 'audit' }) {
  const [invalid, setInvalid] = useState<Record<string, boolean>>({});
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  // Ad attribution: keep utm_* / gclid / fbclid so every lead shows which campaign it came from.
  const [campaign, setCampaign] = useState('');
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    setCampaign(['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid']
      .filter(k => q.get(k)).map(k => `${k}=${q.get(k)}`).join(' · '));
  }, []);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const get = (k: string) => String(d.get(k) ?? '').trim();
    const errors = {
      name: !get('name'),
      email: !/^\S+@\S+\.\S+$/.test(get('email')),
      ...(kind === 'audit' ? { website: !get('website') } : { message: !get('message') }),
    };
    setInvalid(errors);
    if (Object.values(errors).some(Boolean)) return;

    const payload = {
      kind, source, campaign, hp: get('hp'),
      name: get('name'), email: get('email'), phone: get('phone'), company: get('company'),
      website: get('website'), platform: d.getAll('platform').join(', '), goal: get('goal'),
      needs: d.getAll('need').join(', '), message: get('message'),
    };
    setState('sending');
    try {
      const res = await fetch('/api/lead', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      if (res.ok) { setState('sent'); return; }
      if (res.status === 503) {
        const body = Object.entries(payload).filter(([k, v]) => v && k !== 'hp' && k !== 'kind').map(([k, v]) => `${k}: ${v}`).join('\n');
        window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`${kind === 'audit' ? 'Free audit' : 'Enquiry'} — ${payload.name}`)}&body=${encodeURIComponent(body)}`;
        setState('sent');
        return;
      }
      setState('error');
    } catch {
      setState('error');
    }
  };

  const field = (id: string, label: string, opts: { type?: string; area?: boolean; required?: boolean } = {}) => (
    <div className={`field${invalid[id] ? ' is-invalid' : ''}`}>
      {opts.area
        ? <textarea id={`f-${kind}-${id}`} name={id} rows={3} required={opts.required} placeholder=" " />
        : <input id={`f-${kind}-${id}`} name={id} type={opts.type ?? 'text'} required={opts.required} placeholder=" " />}
      <label htmlFor={`f-${kind}-${id}`}>{label}</label>
    </div>
  );

  if (state === 'sent') {
    return (
      <div className="form form--done" role="status">
        <span className="form__tick" aria-hidden="true">✓</span>
        <h3>{kind === 'audit' ? 'Audit request received.' : 'Thanks — we have your message.'}</h3>
        <p>A senior lead will reply soon on email or WhatsApp. Need us now? Message us on WhatsApp.</p>
        <button type="button" className="btn btn--ghost" onClick={() => setState('idle')}>Send another</button>
      </div>
    );
  }

  return (
    <form className="form" noValidate onSubmit={onSubmit}>
      <input type="text" name="hp" tabIndex={-1} autoComplete="off" className="form__hp" aria-hidden="true" />
      {field('name', 'Your name', { required: true })}
      {field('email', 'Email', { type: 'email', required: true })}
      {field('phone', 'WhatsApp / phone (optional)', { type: 'tel' })}
      {kind === 'audit' ? (
        <>
          {field('website', 'Store or website URL', { type: 'url', required: true })}
          <fieldset className="chips">
            <legend className="mono">Platform</legend>
            {PLATFORMS.map(n => <label key={n}><input type="checkbox" name="platform" value={n} /><span>{n}</span></label>)}
          </fieldset>
          {field('goal', 'What would you like to improve?', { area: true })}
        </>
      ) : (
        <>
          {field('company', 'Company')}
          <fieldset className="chips">
            <legend className="mono">I need help with</legend>
            {needs.map(n => <label key={n}><input type="checkbox" name="need" value={n} /><span>{n}</span></label>)}
          </fieldset>
          {field('message', 'Tell us about the project', { area: true, required: true })}
        </>
      )}
      <button type="submit" className="btn btn--wide" data-magnetic disabled={state === 'sending'}>
        {state === 'sending' ? 'Sending…' : kind === 'audit' ? 'Request my free audit' : 'Send brief'} <span className="arrow">→</span>
      </button>
      {state === 'error' && <p className="form__err" role="alert">Something went wrong. Please email {CONTACT_EMAIL} or message us on WhatsApp.</p>}
      <p className="form__note mono">NDA available on request · by sending you agree to our <a href="/privacy-policy">Privacy Policy</a></p>
    </form>
  );
}
