import React from "react";

const CDN = "https://cdn.jsdelivr.net/npm/lucide-static@0.544.0/icons/";

/* Lucide, masked so it inherits currentColor. name = kebab-case Lucide id. */
export function Icon({ name, size = 18, strokeTone, style, ...rest }) {
  const url = CDN + name + ".svg";
  return (
    <span aria-hidden="true" style={{ display: "inline-block", width: size, height: size, flex: "0 0 auto", background: strokeTone || "currentColor", WebkitMaskImage: "url(" + url + ")", maskImage: "url(" + url + ")", WebkitMaskSize: "contain", maskSize: "contain", WebkitMaskRepeat: "no-repeat", maskRepeat: "no-repeat", WebkitMaskPosition: "center", maskPosition: "center", ...style }} {...rest} />
  );
}
