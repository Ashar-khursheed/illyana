'use client';

import { useState } from 'react';
import type { Field } from './schema';

type Val = any; // eslint-disable-line @typescript-eslint/no-explicit-any

const blank = (fields: Field[]): Val => Object.fromEntries(fields.map(f => [f.key,
  f.type === 'strings' || f.type === 'list' ? [] : f.type === 'object' ? blank(f.fields) : f.type === 'bool' ? false : f.type === 'number' ? 0 : '']));

/**
 * Schema-driven editor for nested JSON content. Lives inside a <form> and keeps the
 * whole value in a hidden input named `name`, so a server action can save it as one document.
 */
export function JsonEditor({ schema, initial, name = 'data' }: { schema: Field[]; initial: Val; name?: string }) {
  const [value, setValue] = useState<Val>(initial ?? blank(schema));
  return (
    <div className="je">
      <input type="hidden" name={name} value={JSON.stringify(value)} readOnly />
      <Fields fields={schema} value={value} onChange={setValue} depth={0} />
    </div>
  );
}

function Fields({ fields, value, onChange, depth }: { fields: Field[]; value: Val; onChange: (v: Val) => void; depth: number }) {
  const set = (k: string, v: Val) => onChange({ ...value, [k]: v });
  return (
    <div className={`je-fields je-depth-${depth}`}>
      {fields.map(f => <FieldInput key={f.key} field={f} value={value?.[f.key]} onChange={v => set(f.key, v)} depth={depth} />)}
    </div>
  );
}

function Counter({ value, max }: { value: string; max?: number }) {
  if (!max) return null;
  const n = (value ?? '').length;
  return <em className={`je-count${n > max ? ' is-over' : n > max * 0.9 ? ' is-near' : ''}`}>{n}/{max}</em>;
}

function FieldInput({ field: f, value, onChange, depth }: { field: Field; value: Val; onChange: (v: Val) => void; depth: number }) {
  switch (f.type) {
    case 'text':
    case 'url':
    case 'number':
      return (
        <label className={`ad-field${'wide' in f && f.wide ? ' ad-field--wide' : ''}`}>
          <span>{f.label}<Counter value={String(value ?? '')} max={'max' in f ? f.max : undefined} /></span>
          <input type={f.type === 'number' ? 'number' : f.type === 'url' ? 'url' : 'text'} value={value ?? ''} onChange={e => onChange(f.type === 'number' ? Number(e.target.value) : e.target.value)} />
          {f.hint && <small>{f.hint}</small>}
        </label>
      );
    case 'textarea':
      return (
        <label className="ad-field ad-field--wide">
          <span>{f.label}<Counter value={String(value ?? '')} max={f.max} /></span>
          <textarea rows={3} value={value ?? ''} onChange={e => onChange(e.target.value)} />
          {f.hint && <small>{f.hint}</small>}
        </label>
      );
    case 'select':
      return (
        <label className="ad-field">
          <span>{f.label}</span>
          <select value={value ?? ''} onChange={e => onChange(e.target.value)}>
            <option value="">—</option>
            {f.options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
          {f.hint && <small>{f.hint}</small>}
        </label>
      );
    case 'bool':
      return (
        <label className="ad-check">
          <button type="button" role="switch" aria-checked={!!value} className={`ad-switch${value ? ' is-on' : ''}`} onClick={() => onChange(!value)}><i /></button>
          <span>{f.label}</span>
        </label>
      );
    case 'strings': {
      const list: string[] = Array.isArray(value) ? value : [];
      const set = (i: number, v: string) => onChange(list.map((x, j) => (j === i ? v : x)));
      return (
        <fieldset className="je-strings ad-field--wide">
          <legend>{f.label}</legend>
          {list.map((s, i) => (
            <div key={i} className="je-strings__row">
              <input value={s} onChange={e => set(i, e.target.value)} aria-label={`${f.itemLabel ?? 'item'} ${i + 1}`} />
              <button type="button" className="je-icon" onClick={() => onChange(list.filter((_, j) => j !== i))} aria-label="Remove">×</button>
            </div>
          ))}
          <button type="button" className="je-add" onClick={() => onChange([...list, ''])}>+ Add {f.itemLabel ?? 'item'}</button>
        </fieldset>
      );
    }
    case 'object':
      return (
        <details className="je-group ad-field--wide" open={f.open || depth > 0}>
          <summary>{f.label}{f.hint && <small>{f.hint}</small>}</summary>
          <Fields fields={f.fields} value={value ?? blank(f.fields)} onChange={onChange} depth={depth + 1} />
        </details>
      );
    case 'list': {
      const list: Val[] = Array.isArray(value) ? value : [];
      const move = (i: number, d: number) => {
        const j = i + d;
        if (j < 0 || j >= list.length) return;
        const next = [...list];
        [next[i], next[j]] = [next[j], next[i]];
        onChange(next);
      };
      return (
        <details className="je-group ad-field--wide" open={depth > 0}>
          <summary>{f.label} <b className="je-n">{list.length}</b>{f.hint && <small>{f.hint}</small>}</summary>
          <div className="je-list">
            {list.map((item, i) => (
              <div key={i} className="je-item">
                <div className="je-item__head">
                  <span>{String((f.itemTitle && item?.[f.itemTitle]) || `${f.itemLabel ?? 'Item'} ${i + 1}`)}</span>
                  <div>
                    <button type="button" className="je-icon" onClick={() => move(i, -1)} aria-label="Move up">↑</button>
                    <button type="button" className="je-icon" onClick={() => move(i, 1)} aria-label="Move down">↓</button>
                    <button type="button" className="je-icon je-icon--danger" onClick={() => onChange(list.filter((_, j) => j !== i))} aria-label="Remove">×</button>
                  </div>
                </div>
                <Fields fields={f.fields} value={item} onChange={v => onChange(list.map((x, j) => (j === i ? v : x)))} depth={depth + 1} />
              </div>
            ))}
            <button type="button" className="je-add" onClick={() => onChange([...list, blank(f.fields)])}>+ Add {f.itemLabel ?? 'item'}</button>
          </div>
        </details>
      );
    }
  }
}
