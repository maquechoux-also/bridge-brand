import React from "react";
import { Icon } from "../brand/Icon.jsx";

export function Checkbox({ label, description, checked, defaultChecked, disabled, onChange, style, ...rest }) {
  const controlled = checked !== undefined;
  const [inner, setInner] = React.useState(!!defaultChecked);
  const on = controlled ? checked : inner;
  return (
    <label style={{ display: "flex", gap: 10, alignItems: "flex-start", cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.5 : 1, ...style }}>
      <input type="checkbox" checked={on} disabled={disabled} onChange={(e) => { if (!controlled) setInner(e.target.checked); onChange && onChange(e); }} style={{ position: "absolute", opacity: 0, width: 0, height: 0 }} {...rest} />
      <span style={{ flex: "0 0 auto", width: 17, height: 17, marginTop: 1, borderRadius: "var(--radius-xs)", display: "inline-flex", alignItems: "center", justifyContent: "center", background: on ? "var(--ink-800)" : "var(--paper-000)", border: "1px solid " + (on ? "var(--ink-800)" : "var(--border-strong)"), color: "var(--paper-100)", transition: "var(--motion-hover)" }}>
        {on && <Icon name="check" size={12} />}
      </span>
      <span>
        <span style={{ display: "block", fontSize: 14, color: "var(--text-primary)", lineHeight: 1.45 }}>{label}</span>
        {description && <span style={{ display: "block", fontSize: 12.5, color: "var(--text-muted)", marginTop: 2, lineHeight: 1.5 }}>{description}</span>}
      </span>
    </label>
  );
}
