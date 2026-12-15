/** Small SVG flags: emoji flags don't render on Windows (they show as letters). */
const FLAGS: Record<string, { name: string; svg: React.ReactNode }> = {
  GB: {
    name: 'United Kingdom',
    svg: (
      <>
        <rect width="60" height="40" fill="#012169" />
        <path d="M0 0l60 40M60 0L0 40" stroke="#fff" strokeWidth="8" />
        <path d="M0 0l60 40M60 0L0 40" stroke="#C8102E" strokeWidth="3" />
        <path d="M30 0v40M0 20h60" stroke="#fff" strokeWidth="12" />
        <path d="M30 0v40M0 20h60" stroke="#C8102E" strokeWidth="7" />
      </>
    ),
  },
  US: {
    name: 'United States',
    svg: (
      <>
        <rect width="60" height="40" fill="#fff" />
        {[0, 2, 4, 6, 8, 10, 12].map(i => <rect key={i} y={(i * 40) / 13} width="60" height={40 / 13} fill="#B22234" />)}
        <rect width="26" height={(40 / 13) * 7} fill="#3C3B6E" />
        {[0, 1, 2, 3].map(r => [0, 1, 2, 3, 4].map(c => <circle key={`${r}${c}`} cx={3 + c * 5} cy={3 + r * 5.2} r="1" fill="#fff" />))}
      </>
    ),
  },
  PK: {
    name: 'Pakistan',
    svg: (
      <>
        <rect width="60" height="40" fill="#01411C" />
        <rect width="15" height="40" fill="#fff" />
        <circle cx="38" cy="20" r="10" fill="#fff" />
        <circle cx="41" cy="17.5" r="9" fill="#01411C" />
        <path d="M44 13l1.2 3.4 3.6.1-2.9 2.2 1 3.5-2.9-2.1-3 2.1 1.1-3.5-2.9-2.2 3.6-.1z" fill="#fff" />
      </>
    ),
  },
  AE: {
    name: 'United Arab Emirates',
    svg: (
      <>
        <rect width="60" height="40" fill="#fff" />
        <rect width="60" height="13.4" fill="#00732F" />
        <rect y="26.6" width="60" height="13.4" fill="#000" />
        <rect width="16" height="40" fill="#FF0000" />
      </>
    ),
  },
};

/** Renders flags for codes like "GB" or "US AE"; unknown codes are shown as text. */
export function Flags({ codes, className = '' }: { codes?: string; className?: string }) {
  const list = (codes ?? '').split(/[\s,]+/).map(c => c.trim().toUpperCase()).filter(Boolean);
  if (!list.length) return null;
  return (
    <span className={`flags ${className}`}>
      {list.map(code => {
        const f = FLAGS[code];
        return f
          ? <svg key={code} viewBox="0 0 60 40" role="img" aria-label={f.name}><title>{f.name}</title>{f.svg}</svg>
          : <span key={code}>{code}</span>;
      })}
    </span>
  );
}
