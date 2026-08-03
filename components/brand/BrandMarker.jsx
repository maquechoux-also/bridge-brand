import React from "react";
import { Icon } from "./Icon.jsx";

/* Section markers built on the coin's own construction — same ring, same stroke weight,
   same square artboard. Never inline icons. */
const MARKERS = { substantiation: "var(--marker-substantiation)", census: "var(--marker-census)", bridge: "var(--marker-bridge)" };

export function BrandMarker({ name = "substantiation", size = 88, tone = "ink", glyph, style, ...rest }) {
  const fill = tone === "inverse" ? "var(--paper-100)" : tone === "ember" ? "var(--ember-600)" : tone === "royal" ? "var(--royal-800)" : "var(--ink-900)";
  const url = MARKERS[name];
  if (!url) {
    return (
      <span role="img" aria-label={name} style={{ width: size, height: size, flex: "none", border: "2px solid " + fill, borderRadius: "50%", display: "inline-flex", alignItems: "center", justifyContent: "center", color: fill, ...style }} {...rest}>
        <Icon name={glyph || name} size={Math.round(size * 0.4)} />
      </span>
    );
  }
  return <span role="img" aria-label={name} style={{ display: "block", width: size, height: size, flex: "none", background: fill, WebkitMask: url + " center/contain no-repeat", mask: url + " center/contain no-repeat", ...style }} {...rest} />;
}
