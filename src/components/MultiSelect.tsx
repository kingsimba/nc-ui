import { useEffect, useMemo, useRef, useState } from 'react';

type Option = { label: string; value: string };

export interface MultiSelectProps {
  /** Array of currently selected values */
  values: string[];
  /** Callback when selection changes */
  onChange: (values: string[]) => void;
  /** Available options to select from */
  options: Option[];
  /** Placeholder text when no items are selected */
  placeholder?: string;
  /** Label text displayed above the select */
  label?: string;
}

export function MultiSelect({ values, onChange, options, placeholder = 'Select…', label }: MultiSelectProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const ref = useRef<HTMLDivElement | null>(null);
  const filtered = useMemo(() => options.filter((o) => o.label.toLowerCase().includes(query.toLowerCase())), [options, query]);

  useEffect(() => {
    function onDoc(e: MouseEvent) {
      if (!(e.target instanceof Node) || !ref.current) return;
      if (!ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, []);

  const toggle = (v: string) => {
    if (values.includes(v)) onChange(values.filter((x) => x !== v));
    else onChange([...values, v]);
  };

  return (
    <div ref={ref} className="nc-col" style={{ position: 'relative' }}>
      {label && <span className="nc-label">{label}</span>}
      <div
        className="nc-row"
        style={{
          flexWrap: 'wrap',
          gap: 'var(--nc-space-sm)',
          minHeight: 'var(--nc-control-height-md)',
          alignItems: 'center',
          border: '1px solid var(--nc-button-border)',
          borderRadius: 8,
          background: 'var(--nc-input-bg)',
          padding: 'var(--nc-space-xs) var(--nc-space-md)',
        }}
      >
        {values.length === 0 && <span className="nc-label" style={{ marginBottom: 0 }}>{placeholder}</span>}
        {values.map((v) => {
          const o = options.find((o) => o.value === v);
          if (!o) return null;
          return (
            <span
              key={v}
              style={{
                padding: '2px var(--nc-space-md)',
                borderRadius: 6,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 'var(--nc-space-xs)',
                fontSize: 'var(--nc-font-size-md)',
                background: 'var(--nc-bg-tertiary)',
                border: '1px solid var(--nc-border)',
              }}
            >
              {o.label}
              <button
                className="nc-button nc-ghost"
                style={{ padding: 0, minHeight: 0, height: 'var(--nc-icon-size-lg)', width: 'var(--nc-icon-size-lg)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', border: 'none' }}
                onClick={() => toggle(v)}
                aria-label={`Remove ${o.label}`}
              >
                ✕
              </button>
            </span>
          );
        })}
        <input
          className="nc-input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setOpen(true)}
          style={{ minWidth: 50, border: 'none', background: 'transparent', padding: 'var(--nc-space-xs)', minHeight: 'calc(var(--nc-control-height-md) - 10px)', height: 'calc(var(--nc-control-height-md) - 10px)', flex: 1, boxShadow: 'none' }}
        />
      </div>
      {open && (
        <div className="nc-combo-dropdown" style={{ position: 'absolute', top: '100%', left: 0, right: 0, zIndex: 10, marginTop: 'var(--nc-space-xs)' }}>
          {filtered.map((o) => {
            const selected = values.includes(o.value);
            return (
              <div key={o.value} className="nc-section nc-row" style={{ justifyContent: 'space-between', cursor: 'pointer', padding: 'var(--nc-space-md) var(--nc-space-lg)' }} onMouseDown={() => toggle(o.value)}>
                <span>{o.label}</span>
                <span style={{ color: 'var(--nc-primary)', fontWeight: 600 }}>{selected ? '✓' : ''}</span>
              </div>
            );
          })}
          {filtered.length === 0 && <div className="nc-section nc-label">No results</div>}
        </div>
      )}
    </div>
  );
}
