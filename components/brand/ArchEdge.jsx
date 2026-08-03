import React from "react";

/* The arch edge: an arcade cut OUT of the bottom edge of a sheet — postage-stamp
   perforation. What remains between the semicircles reads as piers, and the run of them
   reads as a bridge crossing the foot of the page. A die-cut, not a decoration. */
export function ArchEdge({ children, background = "var(--ink-900)", radius = 11, gap = 8, radiusTop = 8, padding = "26px 26px 40px", style, ...rest }) {
  const r = Math.max(4, radius);
  const step = 2 * r + Math.max(2, gap);
  return (
    <div style={{ background, borderRadius: radiusTop + "px " + radiusTop + "px 0 0", padding, "--arch-r": r + "px", "--arch-step": step + "px", WebkitMaskImage: "radial-gradient(circle at calc(" + step + "px / 2) 100%, transparent " + r + "px, #000 calc(" + r + "px + .5px))", maskImage: "radial-gradient(circle at calc(" + step + "px / 2) 100%, transparent " + r + "px, #000 calc(" + r + "px + .5px))", WebkitMaskSize: step + "px 100%", maskSize: step + "px 100%", WebkitMaskRepeat: "repeat-x", maskRepeat: "repeat-x", ...style }} {...rest}>
      {children}
    </div>
  );
}
