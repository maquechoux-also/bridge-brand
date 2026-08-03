import React from "react";
import { Icon } from "../brand/Icon.jsx";

export function Tag({ children, onRemove, selected = false, onClick, style, ...rest }) {
  return (
    <span onClick={onClick} style={{ display: "inline-flex", alignItems: "center", gap: 6, borderRadius: "var(--radius-pill)", padding: "4px 11px", fontSize: 12.5, lineHeight: 1.4, cursor: onClick ? "pointer" : "default", background: selected ? "var(--ink-800)" : "var(--paper-000)", color: selected ? "var(--paper-100)" : "var(--text-body)", border: "1px solid " + (selected ? "var(--ink-800)" : "var(--border-default)"), transition: "var(--motion-hover)", ...style }} {...rest}>
      {children}
      {onRemove && <span onClick={(e) => { e.stopPropagation(); onRemove(e); }} style={{ display: "inline-flex", cursor: "pointer", opacity: 0.6 }}><Icon name="x" size={12} /></span>}
    </span>
  );
}
