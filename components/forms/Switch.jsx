import React from "react";

export function Switch({ label, description, checked, defaultChecked, disabled, onChange, style, ...rest }) {
  const controlled = checked !== undefined;
  const [inner, setInner] = React.useState(!!defaultChecked);
  const on = controlled ? checked : inner;
  return (
    <label style={{ display: "flex", gap: 12, alignItems: "flex-start", cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.5 : 1, ...style }}>
      <input type="checkbox" role="switch" checked={on} disabled={disabled} onChange={(e) => { if (!controlled) setInner(e.target.checked); onChange && onChange(e); }} style={{ position: "absolute", opacity: 0, width: 0, height: 0 }} {...rest} />
      <span style={{ flex: "0 0 auto", width: 36, height: 21, marginTop: 1, borderRadius: "var(--radius-pill)", padding: 2, background: on ? "var(--royal-800)" : "var(--graphite-200)", transition: "background-color var(--dur-base) var(--ease-out)" }}>
        <span style={{ display: "block", width: 17, height: 17, borderRadius: "50%", background: "#fff", boxShadow: "var(--shadow-1)", transform: on ? "translateX(15px)" : "translateX(0)", transition: "transform var(--dur-base) var(--ease-out)" }} />
      </span>
      <span>
        <span style={{ display: "block", fontSize: 14, color: "var(--text-primary)", lineHeight: 1.45 }}>{label}</span>
        {description && <span style={{ display: "block", fontSize: 12.5, color: "var(--text-muted)", marginTop: 2, lineHeight: 1.5 }}>{description}</span>}
      </span>
    </label>
  );
}
