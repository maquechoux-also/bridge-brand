import React from "react";

export function Tooltip({ label, children, placement = "top", style, ...rest }) {
  const [show, setShow] = React.useState(false);
  const pos = placement === "top"
    ? { bottom: "calc(100% + 7px)", left: "50%", transform: "translateX(-50%)" }
    : { top: "calc(100% + 7px)", left: "50%", transform: "translateX(-50%)" };
  return (
    <span style={{ position: "relative", display: "inline-flex", ...style }} onMouseEnter={() => setShow(true)} onMouseLeave={() => setShow(false)} {...rest}>
      {children}
      {show && (
        <span style={{ position: "absolute", zIndex: 40, whiteSpace: "nowrap", background: "var(--ink-900)", color: "var(--paper-100)", fontSize: 12, lineHeight: 1.4, padding: "6px 9px", borderRadius: "var(--radius-xs)", boxShadow: "var(--shadow-2)", ...pos }}>{label}</span>
      )}
    </span>
  );
}
