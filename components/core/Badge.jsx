import React from "react";
import { Icon } from "../brand/Icon.jsx";

const tones = {
  neutral: { bg: "var(--paper-200)", fg: "var(--graphite-700)" },
  verified: { bg: "var(--status-verified-bg)", fg: "var(--status-verified-fg)" },
  pending: { bg: "var(--status-pending-bg)", fg: "var(--status-pending-fg)" },
  risk: { bg: "var(--status-risk-bg)", fg: "var(--status-risk-fg)" },
  info: { bg: "var(--status-info-bg)", fg: "var(--status-info-fg)" },
  royal: { bg: "var(--royal-100)", fg: "var(--royal-800)" }
};

export function Badge({ children, tone = "neutral", icon, style, ...rest }) {
  const t = tones[tone];
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 5, background: t.bg, color: t.fg, borderRadius: "var(--radius-xs)", padding: "3px 8px", fontSize: 12, fontWeight: 500, letterSpacing: "-0.002em", lineHeight: 1.35, ...style }} {...rest}>
      {icon && <Icon name={icon} size={12} />}
      {children}
    </span>
  );
}
