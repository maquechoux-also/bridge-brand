import React from "react";
import { IconButton } from "../core/IconButton.jsx";

export function Dialog({ open = true, title, eyebrow, children, footer, onClose, width = 520, style, ...rest }) {
  if (!open) return null;
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 60, display: "flex", alignItems: "center", justifyContent: "center", padding: 24, background: "var(--overlay-scrim)", backdropFilter: "var(--blur-veil)", WebkitBackdropFilter: "var(--blur-veil)" }}>
      <div role="dialog" aria-modal="true" style={{ width: "100%", maxWidth: width, background: "var(--surface-card)", border: "1px solid var(--border-hairline)", borderRadius: "var(--radius-lg)", boxShadow: "var(--shadow-3)", overflow: "hidden", ...style }} {...rest}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16, padding: "20px 20px 0" }}>
          <div>
            {eyebrow && <div style={{ fontFamily: "var(--font-mono)", fontSize: "var(--size-eyebrow)", letterSpacing: "var(--ls-eyebrow)", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: 8 }}>{eyebrow}</div>}
            {title && <h3 style={{ margin: 0 }}>{title}</h3>}
          </div>
          {onClose && <IconButton name="x" label="Close" size="sm" onClick={onClose} />}
        </div>
        <div style={{ padding: "14px 20px 20px", fontSize: 14, lineHeight: 1.6, color: "var(--text-body)" }}>{children}</div>
        {footer && <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, padding: "14px 20px", borderTop: "1px solid var(--border-hairline)", background: "var(--paper-50)" }}>{footer}</div>}
      </div>
    </div>
  );
}
