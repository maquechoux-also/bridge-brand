import React from "react";

export function Stat({ value, label, footnote, tone = "ink", align = "left", style, ...rest }) {
  const inverse = tone === "inverse";
  return (
    <div style={{ textAlign: align, ...style }} {...rest}>
      <div style={{ fontFamily: "var(--font-mono)", fontVariantNumeric: "tabular-nums", fontSize: "var(--size-data-lg)", fontWeight: 500, letterSpacing: "-0.02em", color: inverse ? "var(--paper-100)" : "var(--ink-800)", lineHeight: 1.1 }}>{value}</div>
      <div style={{ marginTop: 8, fontSize: 13.5, lineHeight: 1.5, color: inverse ? "var(--ink-300)" : "var(--text-body)", maxWidth: "34ch" }}>{label}</div>
      {footnote && <div style={{ marginTop: 8, fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.02em", color: inverse ? "rgba(147,160,181,.8)" : "var(--text-muted)" }}>{footnote}</div>}
    </div>
  );
}
