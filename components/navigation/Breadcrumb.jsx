import React from "react";
import { Icon } from "../brand/Icon.jsx";

export function Breadcrumb({ items = [], style, ...rest }) {
  return (
    <nav style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 12.5, color: "var(--text-muted)", ...style }} {...rest}>
      {items.map((it, i) => (
        <React.Fragment key={i}>
          {i > 0 && <span style={{ opacity: 0.5, display: "inline-flex" }}><Icon name="chevron-right" size={13} /></span>}
          {it.href && i < items.length - 1
            ? <a href={it.href} style={{ color: "var(--text-muted)", borderBottom: "none" }}>{it.label}</a>
            : <span style={{ color: i === items.length - 1 ? "var(--text-primary)" : "var(--text-muted)" }}>{it.label}</span>}
        </React.Fragment>
      ))}
    </nav>
  );
}
