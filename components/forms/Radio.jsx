import React from "react";

export function Radio({ label, description, name, value, checked, disabled, onChange, style, ...rest }) {
  return (
    <label style={{ display: "flex", gap: 10, alignItems: "flex-start", cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.5 : 1, ...style }}>
      <input type="radio" name={name} value={value} checked={checked} disabled={disabled} onChange={onChange} style={{ position: "absolute", opacity: 0, width: 0, height: 0 }} {...rest} />
      <span style={{ flex: "0 0 auto", width: 17, height: 17, marginTop: 1, borderRadius: "50%", display: "inline-flex", alignItems: "center", justifyContent: "center", background: "var(--paper-000)", border: "1px solid " + (checked ? "var(--ink-800)" : "var(--border-strong)"), transition: "var(--motion-hover)" }}>
        {checked && <span style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--ink-800)" }} />}
      </span>
      <span>
        <span style={{ display: "block", fontSize: 14, color: "var(--text-primary)", lineHeight: 1.45 }}>{label}</span>
        {description && <span style={{ display: "block", fontSize: 12.5, color: "var(--text-muted)", marginTop: 2, lineHeight: 1.5 }}>{description}</span>}
      </span>
    </label>
  );
}
