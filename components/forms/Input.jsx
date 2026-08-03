import React from "react";
import { Icon } from "../brand/Icon.jsx";

export function Input({ label, hint, error, prefix, suffix, icon, size = "md", disabled, style, ...rest }) {
  const [focus, setFocus] = React.useState(false);
  const h = { sm: "var(--control-h-sm)", md: "var(--control-h-md)", lg: "var(--control-h-lg)" }[size];
  return (
    <label style={{ display: "block", ...style }}>
      {label && <span style={{ display: "block", fontSize: "var(--size-label)", fontWeight: 500, color: "var(--text-primary)", marginBottom: 6 }}>{label}</span>}
      <span style={{ display: "flex", alignItems: "center", gap: 8, height: h, padding: "0 var(--field-pad-x)", background: disabled ? "var(--paper-200)" : "var(--paper-000)", border: "1px solid " + (error ? "var(--red-600)" : focus ? "var(--border-focus)" : "var(--border-default)"), borderRadius: "var(--radius-sm)", boxShadow: focus ? "var(--ring-focus)" : "none", transition: "var(--motion-hover)" }}>
        {icon && <span style={{ color: "var(--text-muted)" }}><Icon name={icon} size={15} /></span>}
        {prefix && <span style={{ fontFamily: "var(--font-mono)", fontSize: 13, color: "var(--text-muted)" }}>{prefix}</span>}
        <input disabled={disabled} onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
          style={{ flex: 1, minWidth: 0, border: 0, outline: 0, background: "transparent", fontFamily: "var(--font-sans)", fontSize: size === "sm" ? 13 : 14, color: "var(--text-primary)" }} {...rest} />
        {suffix && <span style={{ fontFamily: "var(--font-mono)", fontSize: 13, color: "var(--text-muted)" }}>{suffix}</span>}
      </span>
      {(hint || error) && <span style={{ display: "block", marginTop: 6, fontSize: 12.5, color: error ? "var(--red-600)" : "var(--text-muted)" }}>{error || hint}</span>}
    </label>
  );
}
