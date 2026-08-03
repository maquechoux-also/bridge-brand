import React from "react";

export function Mechanism({ steps = [], title, caption, tone = "paper", style, ...rest }) {
  const inverse = tone === "inverse";
  const line = inverse ? "var(--border-inverse)" : "var(--border-default)";
  return (
    <div style={style} {...rest}>
      {title && <div style={{ fontSize: 19, fontWeight: 500, letterSpacing: "-0.014em", color: inverse ? "var(--paper-100)" : "var(--text-primary)", marginBottom: 22 }}>{title}</div>}
      <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 0 }}>
        {steps.map((s, i) => (
          <li key={i} style={{ display: "grid", gridTemplateColumns: "34px 1fr", gap: 16, paddingBottom: i === steps.length - 1 ? 0 : 26, position: "relative" }}>
            {i !== steps.length - 1 && <span aria-hidden="true" style={{ position: "absolute", left: 16, top: 24, bottom: 0, width: 1, background: line }} />}
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.1em", color: inverse ? "var(--ink-300)" : "var(--text-muted)", border: "1px solid " + line, borderRadius: "var(--radius-sm)", height: 24, display: "grid", placeItems: "center", background: inverse ? "transparent" : "var(--paper-000)", position: "relative", zIndex: 1 }}>{String(i + 1).padStart(2, "0")}</span>
            <div style={{ minWidth: 0, paddingTop: 2 }}>
              <div style={{ fontSize: 15, fontWeight: 500, color: inverse ? "var(--paper-100)" : "var(--text-primary)", letterSpacing: "-0.008em" }}>{s.label}</div>
              <div style={{ fontSize: 14, lineHeight: 1.62, color: inverse ? "var(--ink-200)" : "var(--text-body)", marginTop: 5, maxWidth: "62ch" }}>{s.body}</div>
              {s.figure && <div style={{ fontFamily: "var(--font-mono)", fontVariantNumeric: "tabular-nums", fontSize: 15, fontWeight: 500, color: inverse ? "var(--paper-100)" : "var(--royal-800)", marginTop: 8 }}>{s.figure}</div>}
            </div>
          </li>
        ))}
      </ol>
      {caption && <div style={{ fontSize: 12.5, lineHeight: 1.6, color: inverse ? "var(--ink-300)" : "var(--text-muted)", marginTop: 20, maxWidth: "62ch" }}>{caption}</div>}
    </div>
  );
}
