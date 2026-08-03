import React from "react";

export function Tabs({ items = [], value, defaultValue, onChange, variant = "underline", style, ...rest }) {
  const controlled = value !== undefined;
  const [inner, setInner] = React.useState(defaultValue ?? (items[0] && items[0].value));
  const active = controlled ? value : inner;
  const pick = (v) => { if (!controlled) setInner(v); onChange && onChange(v); };
  const underline = variant === "underline";
  return (
    <div role="tablist" style={{ display: "flex", gap: underline ? 24 : 4, borderBottom: underline ? "1px solid var(--border-hairline)" : "none", background: underline ? "transparent" : "var(--surface-sunken)", padding: underline ? 0 : 3, borderRadius: underline ? 0 : "var(--radius-sm)", ...style }} {...rest}>
      {items.map((it) => {
        const on = it.value === active;
        return (
          <button key={it.value} role="tab" aria-selected={on} onClick={() => pick(it.value)}
            style={{ appearance: "none", cursor: "pointer", fontFamily: "var(--font-sans)", fontSize: 14, fontWeight: on ? 500 : 400, color: on ? "var(--text-primary)" : "var(--text-muted)", background: underline ? "transparent" : on ? "var(--paper-000)" : "transparent", border: 0, borderBottom: underline ? "2px solid " + (on ? "var(--royal-800)" : "transparent") : "none", boxShadow: !underline && on ? "var(--shadow-1)" : "none", borderRadius: underline ? 0 : "var(--radius-xs)", padding: underline ? "0 0 10px" : "6px 12px", marginBottom: underline ? -1 : 0, transition: "var(--motion-hover)" }}>
            {it.label}
            {it.count !== undefined && <span style={{ marginLeft: 7, fontFamily: "var(--font-mono)", fontSize: 11.5, color: "var(--text-muted)" }}>{it.count}</span>}
          </button>
        );
      })}
    </div>
  );
}
