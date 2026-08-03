import React from "react";

export function DataTable({ columns = [], rows = [], dense = false, caption, style, ...rest }) {
  const pad = dense ? "8px 12px" : "12px 14px";
  return (
    <div style={{ border: "1px solid var(--border-hairline)", borderRadius: "var(--radius-md)", overflow: "hidden", background: "var(--surface-card)", ...style }} {...rest}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: dense ? 13 : 14 }}>
        {caption && <caption style={{ captionSide: "top", textAlign: "left", padding: "12px 14px", fontFamily: "var(--font-mono)", fontSize: "var(--size-eyebrow)", letterSpacing: "var(--ls-eyebrow)", textTransform: "uppercase", color: "var(--text-muted)", borderBottom: "1px solid var(--border-hairline)" }}>{caption}</caption>}
        <thead>
          <tr style={{ background: "var(--paper-50)" }}>
            {columns.map((c, i) => (
              <th key={i} style={{ textAlign: c.align || "left", padding: pad, fontWeight: 500, fontSize: 12.5, color: "var(--text-muted)", borderBottom: "1px solid var(--border-hairline)", whiteSpace: "nowrap" }}>{c.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, ri) => (
            <tr key={ri}>
              {columns.map((c, ci) => (
                <td key={ci} style={{ textAlign: c.align || "left", padding: pad, color: ci === 0 ? "var(--text-primary)" : "var(--text-body)", borderBottom: ri === rows.length - 1 ? "none" : "1px solid var(--border-hairline)", fontFamily: c.numeric ? "var(--font-mono)" : "inherit", fontVariantNumeric: c.numeric ? "tabular-nums" : "normal" }}>{r[c.key]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
