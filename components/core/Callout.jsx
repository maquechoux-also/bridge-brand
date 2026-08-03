import React from "react";
import { Icon } from "../brand/Icon.jsx";

const tones = {
  note: { bg: "var(--surface-accent-soft)", bd: "var(--ink-200)", fg: "var(--royal-800)", icon: "info" },
  evidence: { bg: "var(--paper-000)", bd: "var(--border-default)", fg: "var(--royal-800)", icon: "file-text" },
  caution: { bg: "var(--status-pending-bg)", bd: "rgba(154,106,20,.28)", fg: "var(--status-pending-fg)", icon: "alert-triangle" },
  legal: { bg: "var(--paper-200)", bd: "var(--border-hairline)", fg: "var(--graphite-500)", icon: "scale" }
};

export function Callout({ children, tone = "note", title, citation, style, ...rest }) {
  const t = tones[tone];
  return (
    <div style={{ display: "flex", gap: 12, background: t.bg, border: "1px solid " + t.bd, borderRadius: "var(--radius-md)", padding: "14px 16px", ...style }} {...rest}>
      <span style={{ color: t.fg, marginTop: 2 }}><Icon name={t.icon} size={16} /></span>
      <div style={{ minWidth: 0 }}>
        {title && <div style={{ fontSize: 14, fontWeight: 500, color: tone === "legal" ? "var(--graphite-700)" : "var(--text-primary)", marginBottom: 4 }}>{title}</div>}
        <div style={{ fontSize: tone === "legal" ? 12.5 : 14, lineHeight: 1.6, color: tone === "legal" ? "var(--text-muted)" : "var(--text-body)" }}>{children}</div>
        {citation && <div style={{ marginTop: 8, fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.04em", textTransform: "uppercase", color: "var(--text-muted)" }}>{citation}</div>}
      </div>
    </div>
  );
}
