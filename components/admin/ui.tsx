'use client';

import { ReactNode, useMemo, useState } from 'react';
import { marked } from 'marked';

/** Page title row used by every admin screen. */
export function PageHead({ title, lede, children }: { title: string; lede?: string; children?: ReactNode }) {
  return (
    <div className="ad-head">
      <div>
        <h1 className="ad-h1">{title}</h1>
        {lede && <p className="ad-lede">{lede}</p>}
      </div>
      {children && <div className="ad-head__actions">{children}</div>}
    </div>
  );
}

/** A submit button that asks before doing something destructive. */
export function ConfirmButton({ children, message = 'Are you sure? This cannot be undone.', className = 'ad-btn ad-btn--danger ad-btn--sm' }: { children: ReactNode; message?: string; className?: string }) {
  return <button className={className} onClick={e => { if (!confirm(message)) e.preventDefault(); }}>{children}</button>;
}

/** Markdown textarea with a small toolbar and a live preview. */
export function MarkdownField({ name, initial, label = 'Content' }: { name: string; initial: string; label?: string }) {
  const [value, setValue] = useState(initial);
  const [tab, setTab] = useState<'write' | 'preview'>('write');
  const html = useMemo(() => (tab === 'preview' ? (marked.parse(value, { async: false }) as string) : ''), [value, tab]);
  const words = value.trim() ? value.trim().split(/\s+/).length : 0;
  const wrap = (before: string, after = before) => {
    const el = document.getElementById(`md-${name}`) as HTMLTextAreaElement | null;
    if (!el) return;
    const { selectionStart: s, selectionEnd: e } = el;
    const next = value.slice(0, s) + before + value.slice(s, e) + after + value.slice(e);
    setValue(next);
    requestAnimationFrame(() => { el.focus(); el.selectionStart = s + before.length; el.selectionEnd = e + before.length; });
  };
  return (
    <div className="ad-md">
      <div className="ad-md__bar">
        <span className="ad-md__label">{label}</span>
        <div className="ad-md__tools">
          <button type="button" onClick={() => wrap('## ', '')} title="Heading">H2</button>
          <button type="button" onClick={() => wrap('**')} title="Bold"><b>B</b></button>
          <button type="button" onClick={() => wrap('*')} title="Italic"><i>I</i></button>
          <button type="button" onClick={() => wrap('[', '](https://)')} title="Link">🔗</button>
          <button type="button" onClick={() => wrap('- ', '')} title="List">•</button>
        </div>
        <div className="ad-md__tabs">
          <button type="button" className={tab === 'write' ? 'is-on' : ''} onClick={() => setTab('write')}>Write</button>
          <button type="button" className={tab === 'preview' ? 'is-on' : ''} onClick={() => setTab('preview')}>Preview</button>
        </div>
      </div>
      <textarea id={`md-${name}`} name={name} value={value} onChange={e => setValue(e.target.value)} hidden={tab === 'preview'} rows={22} />
      {tab === 'preview' && <div className="ad-md__preview prose" dangerouslySetInnerHTML={{ __html: html }} />}
      <small className="ad-md__meta">{words} words · about {Math.max(1, Math.round(words / 220))} min read · Markdown: ## heading, **bold**, - list, [text](url)</small>
    </div>
  );
}

/** Google search result preview with live title/description character counts. */
export function SnippetFields({ path, title: t0, description: d0, titleName = 'seo_title', descName = 'seo_description', fallbackTitle = '', fallbackDesc = '' }: {
  path: string; title: string; description: string; titleName?: string; descName?: string; fallbackTitle?: string; fallbackDesc?: string;
}) {
  const [title, setTitle] = useState(t0);
  const [desc, setDesc] = useState(d0);
  const shownTitle = title || fallbackTitle;
  const shownDesc = desc || fallbackDesc;
  const count = (n: number, max: number) => <em className={`je-count${n > max ? ' is-over' : n > max * 0.9 ? ' is-near' : ''}`}>{n}/{max}</em>;
  return (
    <div className="ad-snippet">
      <label className="ad-field ad-field--wide"><span>SEO title {count(title.length, 60)}</span><input name={titleName} value={title} onChange={e => setTitle(e.target.value)} placeholder={fallbackTitle} /></label>
      <label className="ad-field ad-field--wide"><span>SEO description {count(desc.length, 160)}</span><textarea name={descName} rows={3} value={desc} onChange={e => setDesc(e.target.value)} placeholder={fallbackDesc} /></label>
      <div className="ad-serp" aria-label="Google preview">
        <span className="ad-serp__url">ilyanadigital.com{path === '/' ? '' : path.replace(/\//g, ' › ').replace(/^ › /, ' › ')}</span>
        <b className="ad-serp__title">{shownTitle.length > 60 ? `${shownTitle.slice(0, 58)}…` : shownTitle || 'Page title'}</b>
        <p className="ad-serp__desc">{shownDesc.length > 160 ? `${shownDesc.slice(0, 157)}…` : shownDesc || 'Page description shown in Google results.'}</p>
      </div>
    </div>
  );
}

/** Toggle that submits as a normal checkbox. */
export function SwitchField({ name, label, initial }: { name: string; label: string; initial: boolean }) {
  const [on, setOn] = useState(initial);
  return (
    <label className="ad-check">
      <input type="checkbox" name={name} checked={on} onChange={e => setOn(e.target.checked)} hidden />
      <button type="button" role="switch" aria-checked={on} className={`ad-switch${on ? ' is-on' : ''}`} onClick={() => setOn(v => !v)}><i /></button>
      <span>{label}</span>
    </label>
  );
}
