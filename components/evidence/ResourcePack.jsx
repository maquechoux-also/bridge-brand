import React from "react";
import { Icon } from "../brand/Icon.jsx";

export function ResourcePack({ items = [], eyebrow = "For your CPA", title, body, footnote, tone = "paper", style, ...rest }) {
  const inverse = tone === "inverse";
  const line = inverse ? "var(--border-inverse)" : "var(--border-hairline)";
  return (
    <div style={{ background: inverse ? "var(--surface-inverse-soft)" : "var(--paper-000)", border: "1px solid " + (inverse ? "var(--border-inverse)" : "var(--border-default)"), borderRadius: "var(--radius-md)", boxShadow: inverse ? "none" : "var(--shadow-1)", overflow: "hidden", ...style }} {...rest}>
      <div style={{ padding: "20px 24px 18px" }}>
        {eyebrow && <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "var(--ls-eyebrow)", textTransform: "uppercase", color: inverse ? "var(--ink-300)" : "var(--text-muted)" }}>{eyebrow}</div>}
        {title && <div style={{ fontSize: 20, fontWeight: 500, letterSpacing: "-0.016em", color: inverse ? "var(--paper-100)" : "var(--text-primary)", marginTop: 10 }}>{title}</div>}
        {body && <div style={{ fontSize: 14, lineHeight: 1.62, color: inverse ? "var(--ink-200)" : "var(--text-body)", marginTop: 8, maxWidth: "56ch" }}>{body}</div>}
      </div>
      <div style={{ borderTop: "1px solid " + line }}>
        {items.map((it, i) => (
          <a key={i} href={it.href || "#"} onClick={it.href ? undefined : (e) => e.preventDefault()}
            style={{ display: "grid", gridTemplateColumns: "18px 1fr auto", gap: 14, alignItems: "center", padding: "14px 24px", borderTop: i === 0 ? "none" : "1px solid " + line, textDecoration: "none", borderBottom: "none", color: "inherit" }}>
            <span style={{ color: inverse ? "var(--ink-300)" : "var(--text-muted)", display: "grid" }}><Icon name={it.icon || "file-text"} size={17} /></span>
            <span style={{ minWidth: 0 }}>
              <span style={{ display: "block", fontSize: 14.5, fontWeight: 500, color: inverse ? "var(--paper-100)" : "var(--text-primary)", letterSpacing: "-0.008em" }}>{it.name}</span>
              {it.meta && <span style={{ display: "block", fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.04em", textTransform: "uppercase", color: inverse ? "var(--ink-300)" : "var(--text-muted)", marginTop: 4 }}>{it.meta}</span>}
            </span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 7, fontSize: 13, color: inverse ? "var(--paper-100)" : "var(--text-link)" }}>{it.action || "Download"}<Icon name="download" size={14} /></span>
          </a>
        ))}
      </div>
      {footnote && <div style={{ borderTop: "1px solid " + line, padding: "13px 24px", fontSize: 12.5, lineHeight: 1.6, color: inverse ? "var(--ink-300)" : "var(--text-muted)", background: inverse ? "transparent" : "var(--paper-50)" }}>{footnote}</div>}
    </div>
  );
}
