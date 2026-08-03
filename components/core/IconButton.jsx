import React from "react";
import { Icon } from "../brand/Icon.jsx";

export function IconButton({ name, label, variant = "ghost", size = "md", disabled, onClick, style, ...rest }) {
  const [hover, setHover] = React.useState(false);
  const dim = { sm: 30, md: 38, lg: 46 }[size];
  const variants = {
    ghost: { background: hover ? "var(--royal-50)" : "transparent", color: "var(--action-ghost-fg)", border: "1px solid transparent" },
    outline: { background: hover ? "var(--paper-50)" : "var(--paper-000)", color: "var(--ink-900)", border: "1px solid " + (hover ? "var(--border-strong)" : "var(--border-default)") },
    solid: { background: hover ? "var(--action-primary-bg-hover)" : "var(--action-primary-bg)", color: "var(--action-primary-fg)", border: "1px solid transparent" }
  };
  return (
    <button aria-label={label} title={label} onClick={disabled ? undefined : onClick} disabled={disabled}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{ width: dim, height: dim, display: "inline-flex", alignItems: "center", justifyContent: "center", borderRadius: "var(--radius-sm)", cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.42 : 1, transition: "var(--motion-hover)", ...variants[variant], ...style }} {...rest}>
      <Icon name={name} size={size === "sm" ? 15 : 18} />
    </button>
  );
}
