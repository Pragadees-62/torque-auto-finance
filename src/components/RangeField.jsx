import { useEffect, useState } from 'react';

/* Slider + editable number box, kept in sync. Value is clamped on blur / Enter. */
export default function RangeField({ id, label, value, min, max, step, onChange, prefix, suffix, format, grouped = false }) {
  const [text, setText] = useState(String(value));
  const [focused, setFocused] = useState(false);
  useEffect(() => setText(String(value)), [value]);
  const shown = !focused && grouped ? Number(value).toLocaleString('en-IN') : text;

  const clamp = (n) => Math.min(max, Math.max(min, n));
  const commit = () => {
    const n = parseFloat(String(text).replace(/[^\d.]/g, ''));
    const next = Number.isFinite(n) ? clamp(n) : value;
    onChange(next);
    setText(String(next));
  };
  const pct = ((value - min) / (max - min)) * 100;

  return (
    <div className="range-field">
      <div className="range-field__top">
        <label htmlFor={id}>{label}</label>
        <div className="range-field__box">
          {prefix && <span>{prefix}</span>}
          <input
            id={id}
            inputMode="decimal"
            value={shown}
            onFocus={() => setFocused(true)}
            onChange={(e) => {
              setText(e.target.value);
              const n = parseFloat(e.target.value.replace(/[^\d.]/g, ''));
              if (Number.isFinite(n) && n >= min && n <= max) onChange(n);
            }}
            onBlur={() => {
              setFocused(false);
              commit();
            }}
            onKeyDown={(e) => e.key === 'Enter' && commit()}
            aria-label={`${label} value`}
          />
          {suffix && <span>{suffix}</span>}
        </div>
      </div>
      <input
        type="range"
        className="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ '--pct': `${pct}%` }}
        aria-label={label}
      />
      <div className="range-field__limits">
        <span>{format ? format(min) : min}</span>
        <span>{format ? format(max) : max}</span>
      </div>
    </div>
  );
}
