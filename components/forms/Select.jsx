import React from "react";
import { Icon } from "../brand/Icon.jsx";

export function Select({ label, hint, options = [], size = "md", disabled, style, ...rest }) {
  const [focus, setFocus] = React.useState(false);
  const h = { sm: "var(--control-h-sm)", md: "var(--control-h-md)", lg: "var(--control-h-lg)" }[size];
  return (
    <label style={{ display: "block", ...style }}>
      {label && <span style={{ display: "block", fontSize: "var(--size-label)", fontWeight: 500, color: "var(--text-primary)", marginBottom: 6 }}>{label}</span>}
      <span style={{ position: "relative", display: "flex", alignItems: "center", height: h, background: disabled ? "var(--paper-200)" : "var(--paper-000)", border: "1px solid " + (focus ? "var(--border-focus)" : "var(--border-default)"), borderRadius: "var(--radius-sm)", boxShadow: focus ? "var(--ring-focus)" : "none", transition: "var(--motion-hover)" }}>
        <select disabled={disabled} onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
          style={{ appearance: "none", width: "100%", height: "100%", border: 0, outline: 0, background: "transparent", padding: "0 34px 0 var(--field-pad-x)", fontFamily: "var(--font-sans)", fontSize: size === "sm" ? 13 : 14, color: "var(--text-primary)", cursor: disabled ? "not-allowed" : "pointer" }} {...rest}>
          {options.map((o, i) => <option key={i} value={o.value ?? o}>{o.label ?? o}</option>)}
        </select>
        <span style={{ position: "absolute", right: 11, color: "var(--text-muted)", pointerEvents: "none" }}><Icon name="chevron-down" size={15} /></span>
      </span>
      {hint && <span style={{ display: "block", marginTop: 6, fontSize: 12.5, color: "var(--text-muted)" }}>{hint}</span>}
    </label>
  );
}
