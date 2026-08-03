import React from "react";

/* A deep ground lit from one corner — the system's one approved gradient. Blooms fall off
   through four alpha stops and a coarse grain sits over the whole field. Grain belongs to a
   field and nowhere else. */
const FIELDS = {
  dawn: "var(--field-dawn)", meridian: "var(--field-meridian)", "ember-dusk": "var(--field-ember-dusk)",
  deep: "var(--field-deep)", "first-light": "var(--field-first-light)",
  verdigris: "var(--field-verdigris)", harbour: "var(--field-harbour)", iris: "var(--field-iris)",
  brass: "var(--field-brass)", "clay-rose": "var(--field-clay-rose)", "slate-mist": "var(--field-slate-mist)"
};
const LIGHT = { "first-light": true };

export function GradientField({ field = "dawn", children, minHeight, arch = false, grain = true, padding = "80px 64px 96px", style, ...rest }) {
  const archStyle = arch ? { WebkitMaskImage: "radial-gradient(circle at calc(var(--arch-step) / 2) 100%, transparent var(--arch-r), #000 calc(var(--arch-r) + .5px))", maskImage: "radial-gradient(circle at calc(var(--arch-step) / 2) 100%, transparent var(--arch-r), #000 calc(var(--arch-r) + .5px))", WebkitMaskSize: "var(--arch-step) 100%", maskSize: "var(--arch-step) 100%", WebkitMaskRepeat: "repeat-x", maskRepeat: "repeat-x" } : null;
  const isLight = !!LIGHT[field];
  return (
    <div style={{ position: "relative", overflow: "hidden", background: FIELDS[field] || FIELDS.dawn, minHeight, padding, ...archStyle, ...style }} {...rest}>
      {grain ? <span aria-hidden="true" style={{ position: "absolute", inset: 0, backgroundImage: "var(--grain-src)", backgroundSize: "var(--grain-scale)", mixBlendMode: isLight ? "multiply" : "screen", opacity: isLight ? "var(--grain-op-light)" : "var(--grain-op)", pointerEvents: "none" }} /> : null}
      <div style={{ position: "relative" }}>{children}</div>
    </div>
  );
}
