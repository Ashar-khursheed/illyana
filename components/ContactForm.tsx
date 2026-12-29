'use client';

import { FormEvent, useEffect, useState } from 'react';
import { CONTACT_EMAIL } from '@/lib/content';
import { convertText } from '@/lib/currency';
import { useRegion } from './Region';

const SERVICES = [
  { id: 'build', label: 'Build' },
  { id: 'grow', label: 'Grow' },
  { id: 'operate', label: 'Operate' },
  { id: 'automate', label: 'Automate' },
];
const PLATFORMS = ['Shopify', 'WooCommerce', 'Other'];
const COUNTRIES = ['United Kingdom', 'United States', 'United Arab Emirates', 'Saudi Arabia', 'Qatar', 'Pakistan', 'Canada', 'Australia', 'Other'];
const BUDGETS = {
  global: ['Under $500', '$500 – $1,500', '$1,500 – $5,000', '$5,000+', 'Not sure yet'],
  pk: ['Under PKR 100,000', 'PKR 100,000 – 300,000', 'PKR 300,000 – 1,000,000', 'PKR 1,000,000+', 'Not sure yet'],
};
const SALES = {
  global: ['Not live yet', 'Under $5,000', '$5,000 – $25,000', '$25,000 – $100,000', '$100,000+'],
  pk: ['Not live yet', 'Under PKR 1M', 'PKR 1M – 5M', 'PKR 5M – 20M', 'PKR 20M+'],
};

/**
 * Contact and free-audit forms. Posts to /api/lead: the lead is saved in Admin → Leads and emailed
 * to the team. Only if the server can do neither does it fall back to the visitor's email app.
 */
export function ContactForm({ source = 'Home page', kind = 'contact', preselect }: { source?: string; kind?: 'contact' | 'audit'; preselect?: string }) {
  const { region, currency } = useRegion();
  const local = (options: string[]) => options.map(o => convertText(o, currency));
  const [invalid, setInvalid] = useState<Record<string, boolean>>({});
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  // Ad attribution: keep utm_* / gclid / fbclid so every lead shows which campaign it came from.
  const [campaign, setCampaign] = useState('');
  // The page the visitor was on before this one, e.g. /pricing for its "Get a quote" buttons.
  const [cameFrom, setCameFrom] = useState('');
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    setCampaign(['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid']
      .filter(k => q.get(k)).map(k => `${k}=${q.get(k)}`).join(' · '));
    if (document.referrer) {
      const from = new URL(document.referrer);
      setCameFrom(from.host === location.host ? from.pathname : from.host);
    }
  }, []);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const get = (k: string) => String(d.get(k) ?? '').trim();
    const errors: Record<string, boolean> = kind === 'audit'
      ? { name: !get('name'), email: !/^\S+@\S+\.\S+$/.test(get('email')), website: !get('website'), goal: !get('goal') }
      : { name: !get('name'), email: !/^\S+@\S+\.\S+$/.test(get('email')), phone: get('phone').replace(/\D/g, '').length < 7, message: !get('message'), consent: !d.get('consent') };
    setInvalid(errors);
    const firstBad = Object.keys(errors).find(k => errors[k]);
    if (firstBad) { e.currentTarget.querySelector<HTMLElement>(`[name="${firstBad}"]`)?.focus(); return; }

    const payload = {
      kind, source, 'came from': cameFrom, campaign, hp: get('hp'),
      name: get('name'), email: get('email'), phone: get('phone'), company: get('company'),
      website: get('website'), country: get('country'), platform: get('platform'), sales: get('sales'),
      budget: get('budget'), goal: get('goal'), needs: d.getAll('need').join(', '), message: get('message'),
      consent: d.get('consent') ? 'Agreed to the Privacy Policy' : '',
    };
    setState('sending');
    try {
      const res = await fetch('/api/lead', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      if (res.ok) {
        // Analytics: fire once, only after the server confirmed the lead (never on click or on errors).
        const w = window as unknown as { dataLayer?: object[] };
        w.dataLayer = w.dataLayer || [];
        w.dataLayer.push({ event: 'generate_lead', form_name: kind === 'audit' ? 'free_audit_form' : 'contact_form', form_source: source });
        setState('sent');
        return;
      }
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

  const id = (name: string) => `f-${kind}-${name}`;
  const field = (name: string, label: string, opts: { type?: string; area?: boolean; required?: boolean } = {}) => (
    <div className={`field${invalid[name] ? ' is-invalid' : ''}`}>
      {opts.area
        ? <textarea id={id(name)} name={name} rows={3} required={opts.required} aria-invalid={!!invalid[name]} placeholder=" " />
        : <input id={id(name)} name={name} type={opts.type ?? 'text'} required={opts.required} aria-invalid={!!invalid[name]} placeholder=" " />}
      <label htmlFor={id(name)}>{label}</label>
    </div>
  );
  const select = (name: string, label: string, options: string[]) => (
    <div className="field field--select">
      <select id={id(name)} name={name} defaultValue="">
        <option value="" disabled>{label}</option>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
      <label htmlFor={id(name)} className="field__fixed">{label}</label>
    </div>
  );

  if (state === 'sent') {
    return (
      <div className="form form--done" role="status">
        <span className="form__tick" aria-hidden="true">✓</span>
        <h3>Thanks!</h3>
        <p>{kind === 'audit' ? 'Your audit will be in your inbox within 3 working days.' : 'A senior lead will reply within 4 business hours.'}</p>
        <button type="button" className="btn btn--ghost" onClick={() => setState('idle')}>Send another</button>
      </div>
    );
  }

  return (
    <form className="form" noValidate onSubmit={onSubmit}>
      <input type="text" name="hp" tabIndex={-1} autoComplete="off" className="form__hp" aria-hidden="true" />
      {field('name', 'Name', { required: true })}
      {field('email', 'Email', { type: 'email', required: true })}
      {kind === 'audit' ? (
        <>
          {field('phone', 'WhatsApp (optional)', { type: 'tel' })}
          {field('website', 'Store URL', { type: 'url', required: true })}
          <fieldset className="chips">
            <legend className="mono">Platform</legend>
            {PLATFORMS.map(n => <label key={n}><input type="radio" name="platform" value={n} defaultChecked={n === 'Shopify'} /><span>{n}</span></label>)}
          </fieldset>
          {select('sales', 'Monthly sales range (optional)', local(SALES[region]))}
          {field('goal', 'Biggest problem right now', { area: true, required: true })}
        </>
      ) : (
        <>
          {field('phone', 'WhatsApp number', { type: 'tel', required: true })}
          {field('company', 'Company / website URL')}
          {select('country', 'Country', COUNTRIES)}
          <fieldset className="chips">
            <legend className="mono">Service needed</legend>
            {SERVICES.map(n => <label key={n.id}><input type="checkbox" name="need" value={n.label} defaultChecked={n.id === preselect} /><span>{n.label}</span></label>)}
          </fieldset>
          {select('budget', 'Monthly budget', local(BUDGETS[region]))}
          {field('message', 'Message', { area: true, required: true })}
          <label className={`consent${invalid.consent ? ' is-invalid' : ''}`}>
            <input type="checkbox" name="consent" value="yes" aria-invalid={!!invalid.consent} />
            <span>I agree to the <a href="/privacy-policy">Privacy Policy</a></span>
          </label>
        </>
      )}
      <button type="submit" className="btn btn--wide" data-magnetic disabled={state === 'sending'}>
        {state === 'sending' ? 'Sending…' : kind === 'audit' ? 'Request my free audit' : 'Send'} <span className="arrow">→</span>
      </button>
      {state === 'error' && <p className="form__err" role="alert">Something went wrong. Please email {CONTACT_EMAIL} or message us on WhatsApp.</p>}
      <p className="form__note mono">{kind === 'audit' ? 'No payment details, no obligation.' : 'NDA available on request.'}</p>
    </form>
  );
}
