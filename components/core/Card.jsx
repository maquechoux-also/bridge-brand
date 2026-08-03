import React from "react";

export function Card({ children, tone = "paper", padding = "md", interactive = false, eyebrow, title, style, ...rest }) {
  const [hover, setHover] = React.useState(false);
  const tones = {
    paper: { background: "var(--surface-card)", border: "1px solid var(--border-hairline)", color: "var(--text-body)" },
    sunken: { background: "var(--surface-sunken)", border: "1px solid var(--border-hairline)", color: "var(--text-body)" },
    accent: { background: "var(--surface-accent-soft)", border: "1px solid var(--ink-200)", color: "var(--text-body)" },
    inverse: { background: "var(--surface-inverse)", border: "1px solid var(--border-inverse)", color: "var(--text-inverse-muted)" }
  };
  const pads = { none: 0, sm: "var(--space-5)", md: "var(--space-7)", lg: "var(--space-8)" };
  return (
    <div onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{ borderRadius: "var(--radius-md)", padding: pads[padding], boxShadow: interactive && hover ? "var(--shadow-2)" : "var(--shadow-1)", transition: "var(--motion-hover)", cursor: interactive ? "pointer" : "default", ...tones[tone], ...style }} {...rest}>
      {eyebrow && <div style={{ fontFamily: "var(--font-mono)", fontSize: "var(--size-eyebrow)", letterSpacing: "var(--ls-eyebrow)", textTransform: "uppercase", color: tone === "inverse" ? "var(--ink-300)" : "var(--text-muted)", marginBottom: 10 }}>{eyebrow}</div>}
      {title && <div style={{ fontSize: "var(--size-h3)", lineHeight: "var(--lh-h3)", letterSpacing: "var(--ls-h3)", fontWeight: 500, color: tone === "inverse" ? "var(--paper-100)" : "var(--text-primary)", marginBottom: 8 }}>{title}</div>}
      {children}
    </div>
  );
}
