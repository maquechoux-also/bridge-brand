import React from "react";
import { Icon } from "../brand/Icon.jsx";
import { IconButton } from "../core/IconButton.jsx";

const tones = { neutral: "info", success: "circle-check", caution: "alert-triangle", error: "octagon-alert" };
const colors = { neutral: "var(--royal-800)", success: "var(--green-600)", caution: "var(--amber-600)", error: "var(--red-600)" };

export function Toast({ title, children, tone = "neutral", onClose, style, ...rest }) {
  return (
    <div role="status" style={{ display: "flex", gap: 11, alignItems: "flex-start", minWidth: 300, maxWidth: 420, background: "var(--surface-card)", border: "1px solid var(--border-hairline)", borderRadius: "var(--radius-md)", boxShadow: "var(--shadow-3)", padding: "13px 13px 13px 15px", ...style }} {...rest}>
      <span style={{ color: colors[tone], marginTop: 1 }}><Icon name={tones[tone]} size={16} /></span>
      <div style={{ flex: 1, minWidth: 0 }}>
        {title && <div style={{ fontSize: 14, fontWeight: 500, color: "var(--text-primary)" }}>{title}</div>}
        {children && <div style={{ fontSize: 13, lineHeight: 1.55, color: "var(--text-muted)", marginTop: 2 }}>{children}</div>}
      </div>
      {onClose && <IconButton name="x" label="Dismiss" size="sm" onClick={onClose} />}
    </div>
  );
}
