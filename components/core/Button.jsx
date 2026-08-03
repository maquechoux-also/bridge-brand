import React from "react";
import { Icon } from "../brand/Icon.jsx";

const base = {
  display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8,
  fontFamily: "var(--font-sans)", fontWeight: 500, letterSpacing: "-0.005em",
  borderRadius: "var(--radius-sm)", border: "1px solid transparent", cursor: "pointer",
  transition: "var(--motion-hover), transform var(--dur-instant) var(--ease-out)",
  textDecoration: "none", whiteSpace: "nowrap"
};
const sizes = {
  sm: { height: "var(--control-h-sm)", padding: "0 12px", fontSize: 13 },
  md: { height: "var(--control-h-md)", padding: "0 16px", fontSize: 14 },
  lg: { height: "var(--control-h-lg)", padding: "0 22px", fontSize: 15 }
};
const variants = {
  primary: { background: "var(--action-primary-bg)", color: "var(--action-primary-fg)", boxShadow: "var(--shadow-1)" },
  secondary: { background: "var(--action-secondary-bg)", color: "var(--action-secondary-fg)", borderColor: "var(--border-default)", boxShadow: "var(--shadow-1)" },
  ghost: { background: "transparent", color: "var(--action-ghost-fg)" },
  ember: { background: "var(--ember-500)", color: "var(--ink-900)", boxShadow: "var(--shadow-1)" },
  inverse: { background: "var(--paper-100)", color: "var(--ink-900)" }
};
const hovers = {
  primary: { background: "var(--action-primary-bg-hover)" },
  secondary: { background: "var(--paper-50)", borderColor: "var(--border-strong)" },
  ghost: { background: "var(--royal-50)" },
  ember: { background: "var(--ember-600)" },
  inverse: { background: "#fff" }
};

export function Button({ children, variant = "primary", size = "md", icon, iconRight, disabled, href, onClick, style, ...rest }) {
  const [hover, setHover] = React.useState(false);
  const [press, setPress] = React.useState(false);
  const Tag = href ? "a" : "button";
  const css = {
    ...base, ...sizes[size], ...variants[variant],
    ...(hover && !disabled ? hovers[variant] : null),
    ...(press && !disabled ? { transform: "translateY(0.5px)", boxShadow: "none" } : null),
    ...(disabled ? { opacity: 0.42, cursor: "not-allowed", boxShadow: "none" } : null),
    ...style
  };
  return (
    <Tag href={href} onClick={disabled ? undefined : onClick} disabled={!href ? disabled : undefined} style={css}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => { setHover(false); setPress(false); }}
      onMouseDown={() => setPress(true)} onMouseUp={() => setPress(false)} {...rest}>
      {icon && <Icon name={icon} size={size === "lg" ? 17 : 15} />}
      {children}
      {iconRight && <Icon name={iconRight} size={size === "lg" ? 17 : 15} />}
    </Tag>
  );
}
