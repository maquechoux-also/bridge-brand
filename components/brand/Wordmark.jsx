import React from "react";

/* The lockup: the Bridge coin — two B's turned to face each other, their bowls arches and
   their stems piers — with BRIDGE in the serif and BENEFITS in the sans beneath it.
   One flat colour, always, with one expansion: where the coin stands ALONE as the bug it may
   be filled with a gradient — a field on a light ground, ember on a dark one — applied to the
   whole mark at once. Never on the horizontal or stacked lockup, and never on the wordmark. */
const FLAT = { inverse: "var(--paper-100)", ember: "var(--ember-500)", royal: "var(--royal-800)", ink: "var(--ink-900)" };
const GRADIENT = { "field-gradient": "var(--bug-fill-field)", "ember-gradient": "var(--bug-fill-ember)" };

export function Wordmark({ size = "md", tone = "ink", lockup = "horizontal", style, ...rest }) {
  const h = { sm: 22, md: 32, lg: 48, xl: 72 }[size] || 32;
  const grad = lockup === "coin" ? GRADIENT[tone] : null;
  const fill = grad || FLAT[tone] || FLAT.ink;
  const mask = (url, w, ht) => ({ display: "block", width: w, height: ht, flex: "none", background: fill, WebkitMask: url + " center/contain no-repeat", mask: url + " center/contain no-repeat" });

  if (lockup === "coin") return <span aria-label="Bridge Benefits" role="img" style={{ ...mask("var(--mark-coin)", Math.round(h * 1.0112), h), ...style }} {...rest} />;
  if (lockup === "wordmark") return <span aria-label="Bridge Benefits" role="img" style={{ ...mask("var(--mark-wordmark)", Math.round(h * 3.7396), h), ...style }} {...rest} />;
  // `size` always means the height of the TYPE, so a stacked mark scales up to keep BRIDGE
  // at the same cap height as the horizontal lockup at the same step.
  if (lockup === "stacked") { const t = h * 3.162; return <span aria-label="Bridge Benefits" role="img" style={{ ...mask("var(--mark-lockup-stacked)", Math.round(t * 0.9674), Math.round(t)), ...style }} {...rest} />; }
  if (lockup === "horizontal") return <span aria-label="Bridge Benefits" role="img" style={{ ...mask("var(--mark-lockup)", Math.round(h * 4.4131), h), ...style }} {...rest} />;
  return <span aria-label="Bridge Benefits" role="img" style={{ ...mask("var(--mark-lockup)", Math.round(h * 4.4131), h), ...style }} {...rest} />;
}
