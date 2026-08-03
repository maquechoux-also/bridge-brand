/* @ds-bundle: {"format":4,"namespace":"BridgeBenefitsDesignSystem_924a09","components":[{"name":"ArchEdge","sourcePath":"components/brand/ArchEdge.jsx"},{"name":"BrandMarker","sourcePath":"components/brand/BrandMarker.jsx"},{"name":"GradientField","sourcePath":"components/brand/GradientField.jsx"},{"name":"Icon","sourcePath":"components/brand/Icon.jsx"},{"name":"Wordmark","sourcePath":"components/brand/Wordmark.jsx"},{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Callout","sourcePath":"components/core/Callout.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"DataTable","sourcePath":"components/core/DataTable.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"Stat","sourcePath":"components/core/Stat.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"Mechanism","sourcePath":"components/evidence/Mechanism.jsx"},{"name":"ResourcePack","sourcePath":"components/evidence/ResourcePack.jsx"},{"name":"Dialog","sourcePath":"components/feedback/Dialog.jsx"},{"name":"Toast","sourcePath":"components/feedback/Toast.jsx"},{"name":"Tooltip","sourcePath":"components/feedback/Tooltip.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Radio","sourcePath":"components/forms/Radio.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"Breadcrumb","sourcePath":"components/navigation/Breadcrumb.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"}],"sourceHashes":{"components/brand/ArchEdge.jsx":"96e2697f46e2","components/brand/BrandMarker.jsx":"10d8ab02b4f3","components/brand/GradientField.jsx":"ecaafb6aa3a8","components/brand/Icon.jsx":"6cce7e55878a","components/brand/Wordmark.jsx":"775d65aaf7de","components/core/Badge.jsx":"09b795c04833","components/core/Button.jsx":"2223e5a3788d","components/core/Callout.jsx":"e99f3ad30562","components/core/Card.jsx":"590f7491a459","components/core/DataTable.jsx":"f683ff6523d1","components/core/IconButton.jsx":"b5e806503099","components/core/Stat.jsx":"3a522e1c0640","components/core/Tag.jsx":"572fce89beb0","components/evidence/Mechanism.jsx":"11dea40486fc","components/evidence/ResourcePack.jsx":"8abd62760466","components/feedback/Dialog.jsx":"77e02326e9b1","components/feedback/Toast.jsx":"58062d40de5d","components/feedback/Tooltip.jsx":"89d4d2e492a2","components/forms/Checkbox.jsx":"d6cca2d2e7a0","components/forms/Input.jsx":"38edd97de8fe","components/forms/Radio.jsx":"3ae90b83ebe0","components/forms/Select.jsx":"d123cfcfcf6c","components/forms/Switch.jsx":"ea718c228594","components/navigation/Breadcrumb.jsx":"64c5651a7a48","components/navigation/Tabs.jsx":"c5b846f85a59"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.BridgeBenefitsDesignSystem_924a09 = window.BridgeBenefitsDesignSystem_924a09 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/brand/ArchEdge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* The arch edge: an arcade cut OUT of the bottom edge of a sheet — postage-stamp
   perforation. What remains between the semicircles reads as piers, and the run of them
   reads as a bridge crossing the foot of the page. A die-cut, not a decoration. */
function ArchEdge({
  children,
  background = "var(--ink-900)",
  radius = 11,
  gap = 8,
  radiusTop = 8,
  padding = "26px 26px 40px",
  style,
  ...rest
}) {
  const r = Math.max(4, radius);
  const step = 2 * r + Math.max(2, gap);
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      background,
      borderRadius: radiusTop + "px " + radiusTop + "px 0 0",
      padding,
      "--arch-r": r + "px",
      "--arch-step": step + "px",
      WebkitMaskImage: "radial-gradient(circle at calc(" + step + "px / 2) 100%, transparent " + r + "px, #000 calc(" + r + "px + .5px))",
      maskImage: "radial-gradient(circle at calc(" + step + "px / 2) 100%, transparent " + r + "px, #000 calc(" + r + "px + .5px))",
      WebkitMaskSize: step + "px 100%",
      maskSize: step + "px 100%",
      WebkitMaskRepeat: "repeat-x",
      maskRepeat: "repeat-x",
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { ArchEdge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/ArchEdge.jsx", error: String((e && e.message) || e) }); }

// components/brand/GradientField.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* A deep ground lit from one corner — the system's one approved gradient. Blooms fall off
   through four alpha stops and a coarse grain sits over the whole field. Grain belongs to a
   field and nowhere else. */
const FIELDS = {
  dawn: "var(--field-dawn)",
  meridian: "var(--field-meridian)",
  "ember-dusk": "var(--field-ember-dusk)",
  deep: "var(--field-deep)",
  "first-light": "var(--field-first-light)",
  verdigris: "var(--field-verdigris)",
  harbour: "var(--field-harbour)",
  iris: "var(--field-iris)",
  brass: "var(--field-brass)",
  "clay-rose": "var(--field-clay-rose)",
  "slate-mist": "var(--field-slate-mist)"
};
const LIGHT = {
  "first-light": true
};
function GradientField({
  field = "dawn",
  children,
  minHeight,
  arch = false,
  grain = true,
  padding = "80px 64px 96px",
  style,
  ...rest
}) {
  const archStyle = arch ? {
    WebkitMaskImage: "radial-gradient(circle at calc(var(--arch-step) / 2) 100%, transparent var(--arch-r), #000 calc(var(--arch-r) + .5px))",
    maskImage: "radial-gradient(circle at calc(var(--arch-step) / 2) 100%, transparent var(--arch-r), #000 calc(var(--arch-r) + .5px))",
    WebkitMaskSize: "var(--arch-step) 100%",
    maskSize: "var(--arch-step) 100%",
    WebkitMaskRepeat: "repeat-x",
    maskRepeat: "repeat-x"
  } : null;
  const isLight = !!LIGHT[field];
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      position: "relative",
      overflow: "hidden",
      background: FIELDS[field] || FIELDS.dawn,
      minHeight,
      padding,
      ...archStyle,
      ...style
    }
  }, rest), grain ? /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      position: "absolute",
      inset: 0,
      backgroundImage: "var(--grain-src)",
      backgroundSize: "var(--grain-scale)",
      mixBlendMode: isLight ? "multiply" : "screen",
      opacity: isLight ? "var(--grain-op-light)" : "var(--grain-op)",
      pointerEvents: "none"
    }
  }) : null, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative"
    }
  }, children));
}
Object.assign(__ds_scope, { GradientField });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/GradientField.jsx", error: String((e && e.message) || e) }); }

// components/brand/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CDN = "https://cdn.jsdelivr.net/npm/lucide-static@0.544.0/icons/";

/* Lucide, masked so it inherits currentColor. name = kebab-case Lucide id. */
function Icon({
  name,
  size = 18,
  strokeTone,
  style,
  ...rest
}) {
  const url = CDN + name + ".svg";
  return /*#__PURE__*/React.createElement("span", _extends({
    "aria-hidden": "true",
    style: {
      display: "inline-block",
      width: size,
      height: size,
      flex: "0 0 auto",
      background: strokeTone || "currentColor",
      WebkitMaskImage: "url(" + url + ")",
      maskImage: "url(" + url + ")",
      WebkitMaskSize: "contain",
      maskSize: "contain",
      WebkitMaskRepeat: "no-repeat",
      maskRepeat: "no-repeat",
      WebkitMaskPosition: "center",
      maskPosition: "center",
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Icon.jsx", error: String((e && e.message) || e) }); }

// components/brand/BrandMarker.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Section markers built on the coin's own construction — same ring, same stroke weight,
   same square artboard. Never inline icons. */
const MARKERS = {
  substantiation: "var(--marker-substantiation)",
  census: "var(--marker-census)",
  bridge: "var(--marker-bridge)"
};
function BrandMarker({
  name = "substantiation",
  size = 88,
  tone = "ink",
  glyph,
  style,
  ...rest
}) {
  const fill = tone === "inverse" ? "var(--paper-100)" : tone === "ember" ? "var(--ember-600)" : tone === "royal" ? "var(--royal-800)" : "var(--ink-900)";
  const url = MARKERS[name];
  if (!url) {
    return /*#__PURE__*/React.createElement("span", _extends({
      role: "img",
      "aria-label": name,
      style: {
        width: size,
        height: size,
        flex: "none",
        border: "2px solid " + fill,
        borderRadius: "50%",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        color: fill,
        ...style
      }
    }, rest), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
      name: glyph || name,
      size: Math.round(size * 0.4)
    }));
  }
  return /*#__PURE__*/React.createElement("span", _extends({
    role: "img",
    "aria-label": name,
    style: {
      display: "block",
      width: size,
      height: size,
      flex: "none",
      background: fill,
      WebkitMask: url + " center/contain no-repeat",
      mask: url + " center/contain no-repeat",
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { BrandMarker });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/BrandMarker.jsx", error: String((e && e.message) || e) }); }

// components/brand/Wordmark.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* The lockup: the Bridge coin — two B's turned to face each other, their bowls arches and
   their stems piers — with BRIDGE in the serif and BENEFITS in the sans beneath it.
   One flat colour, always, with one expansion: where the coin stands ALONE as the bug it may
   be filled with a gradient — a field on a light ground, ember on a dark one — applied to the
   whole mark at once. Never on the horizontal or stacked lockup, and never on the wordmark. */
const FLAT = {
  inverse: "var(--paper-100)",
  ember: "var(--ember-500)",
  royal: "var(--royal-800)",
  ink: "var(--ink-900)"
};
const GRADIENT = {
  "field-gradient": "var(--bug-fill-field)",
  "ember-gradient": "var(--bug-fill-ember)"
};
function Wordmark({
  size = "md",
  tone = "ink",
  lockup = "horizontal",
  style,
  ...rest
}) {
  const h = {
    sm: 22,
    md: 32,
    lg: 48,
    xl: 72
  }[size] || 32;
  const grad = lockup === "coin" ? GRADIENT[tone] : null;
  const fill = grad || FLAT[tone] || FLAT.ink;
  const mask = (url, w, ht) => ({
    display: "block",
    width: w,
    height: ht,
    flex: "none",
    background: fill,
    WebkitMask: url + " center/contain no-repeat",
    mask: url + " center/contain no-repeat"
  });
  if (lockup === "coin") return /*#__PURE__*/React.createElement("span", _extends({
    "aria-label": "Bridge Benefits",
    role: "img",
    style: {
      ...mask("var(--mark-coin)", Math.round(h * 1.0112), h),
      ...style
    }
  }, rest));
  if (lockup === "wordmark") return /*#__PURE__*/React.createElement("span", _extends({
    "aria-label": "Bridge Benefits",
    role: "img",
    style: {
      ...mask("var(--mark-wordmark)", Math.round(h * 3.7396), h),
      ...style
    }
  }, rest));
  // `size` always means the height of the TYPE, so a stacked mark scales up to keep BRIDGE
  // at the same cap height as the horizontal lockup at the same step.
  if (lockup === "stacked") {
    const t = h * 3.162;
    return /*#__PURE__*/React.createElement("span", _extends({
      "aria-label": "Bridge Benefits",
      role: "img",
      style: {
        ...mask("var(--mark-lockup-stacked)", Math.round(t * 0.9674), Math.round(t)),
        ...style
      }
    }, rest));
  }
  if (lockup === "horizontal") return /*#__PURE__*/React.createElement("span", _extends({
    "aria-label": "Bridge Benefits",
    role: "img",
    style: {
      ...mask("var(--mark-lockup)", Math.round(h * 4.4131), h),
      ...style
    }
  }, rest));
  return /*#__PURE__*/React.createElement("span", _extends({
    "aria-label": "Bridge Benefits",
    role: "img",
    style: {
      ...mask("var(--mark-lockup)", Math.round(h * 4.4131), h),
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { Wordmark });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Wordmark.jsx", error: String((e && e.message) || e) }); }

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const tones = {
  neutral: {
    bg: "var(--paper-200)",
    fg: "var(--graphite-700)"
  },
  verified: {
    bg: "var(--status-verified-bg)",
    fg: "var(--status-verified-fg)"
  },
  pending: {
    bg: "var(--status-pending-bg)",
    fg: "var(--status-pending-fg)"
  },
  risk: {
    bg: "var(--status-risk-bg)",
    fg: "var(--status-risk-fg)"
  },
  info: {
    bg: "var(--status-info-bg)",
    fg: "var(--status-info-fg)"
  },
  royal: {
    bg: "var(--royal-100)",
    fg: "var(--royal-800)"
  }
};
function Badge({
  children,
  tone = "neutral",
  icon,
  style,
  ...rest
}) {
  const t = tones[tone];
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 5,
      background: t.bg,
      color: t.fg,
      borderRadius: "var(--radius-xs)",
      padding: "3px 8px",
      fontSize: 12,
      fontWeight: 500,
      letterSpacing: "-0.002em",
      lineHeight: 1.35,
      ...style
    }
  }, rest), icon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 12
  }), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const base = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 8,
  fontFamily: "var(--font-sans)",
  fontWeight: 500,
  letterSpacing: "-0.005em",
  borderRadius: "var(--radius-sm)",
  border: "1px solid transparent",
  cursor: "pointer",
  transition: "var(--motion-hover), transform var(--dur-instant) var(--ease-out)",
  textDecoration: "none",
  whiteSpace: "nowrap"
};
const sizes = {
  sm: {
    height: "var(--control-h-sm)",
    padding: "0 12px",
    fontSize: 13
  },
  md: {
    height: "var(--control-h-md)",
    padding: "0 16px",
    fontSize: 14
  },
  lg: {
    height: "var(--control-h-lg)",
    padding: "0 22px",
    fontSize: 15
  }
};
const variants = {
  primary: {
    background: "var(--action-primary-bg)",
    color: "var(--action-primary-fg)",
    boxShadow: "var(--shadow-1)"
  },
  secondary: {
    background: "var(--action-secondary-bg)",
    color: "var(--action-secondary-fg)",
    borderColor: "var(--border-default)",
    boxShadow: "var(--shadow-1)"
  },
  ghost: {
    background: "transparent",
    color: "var(--action-ghost-fg)"
  },
  ember: {
    background: "var(--ember-500)",
    color: "var(--ink-900)",
    boxShadow: "var(--shadow-1)"
  },
  inverse: {
    background: "var(--paper-100)",
    color: "var(--ink-900)"
  }
};
const hovers = {
  primary: {
    background: "var(--action-primary-bg-hover)"
  },
  secondary: {
    background: "var(--paper-50)",
    borderColor: "var(--border-strong)"
  },
  ghost: {
    background: "var(--royal-50)"
  },
  ember: {
    background: "var(--ember-600)"
  },
  inverse: {
    background: "#fff"
  }
};
function Button({
  children,
  variant = "primary",
  size = "md",
  icon,
  iconRight,
  disabled,
  href,
  onClick,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const [press, setPress] = React.useState(false);
  const Tag = href ? "a" : "button";
  const css = {
    ...base,
    ...sizes[size],
    ...variants[variant],
    ...(hover && !disabled ? hovers[variant] : null),
    ...(press && !disabled ? {
      transform: "translateY(0.5px)",
      boxShadow: "none"
    } : null),
    ...(disabled ? {
      opacity: 0.42,
      cursor: "not-allowed",
      boxShadow: "none"
    } : null),
    ...style
  };
  return /*#__PURE__*/React.createElement(Tag, _extends({
    href: href,
    onClick: disabled ? undefined : onClick,
    disabled: !href ? disabled : undefined,
    style: css,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setPress(false);
    },
    onMouseDown: () => setPress(true),
    onMouseUp: () => setPress(false)
  }, rest), icon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: size === "lg" ? 17 : 15
  }), children, iconRight && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: iconRight,
    size: size === "lg" ? 17 : 15
  }));
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Callout.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const tones = {
  note: {
    bg: "var(--surface-accent-soft)",
    bd: "var(--ink-200)",
    fg: "var(--royal-800)",
    icon: "info"
  },
  evidence: {
    bg: "var(--paper-000)",
    bd: "var(--border-default)",
    fg: "var(--royal-800)",
    icon: "file-text"
  },
  caution: {
    bg: "var(--status-pending-bg)",
    bd: "rgba(154,106,20,.28)",
    fg: "var(--status-pending-fg)",
    icon: "alert-triangle"
  },
  legal: {
    bg: "var(--paper-200)",
    bd: "var(--border-hairline)",
    fg: "var(--graphite-500)",
    icon: "scale"
  }
};
function Callout({
  children,
  tone = "note",
  title,
  citation,
  style,
  ...rest
}) {
  const t = tones[tone];
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "flex",
      gap: 12,
      background: t.bg,
      border: "1px solid " + t.bd,
      borderRadius: "var(--radius-md)",
      padding: "14px 16px",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      color: t.fg,
      marginTop: 2
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: t.icon,
    size: 16
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, title && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 500,
      color: tone === "legal" ? "var(--graphite-700)" : "var(--text-primary)",
      marginBottom: 4
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: tone === "legal" ? 12.5 : 14,
      lineHeight: 1.6,
      color: tone === "legal" ? "var(--text-muted)" : "var(--text-body)"
    }
  }, children), citation && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8,
      fontFamily: "var(--font-mono)",
      fontSize: 11,
      letterSpacing: "0.04em",
      textTransform: "uppercase",
      color: "var(--text-muted)"
    }
  }, citation)));
}
Object.assign(__ds_scope, { Callout });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Callout.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Card({
  children,
  tone = "paper",
  padding = "md",
  interactive = false,
  eyebrow,
  title,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const tones = {
    paper: {
      background: "var(--surface-card)",
      border: "1px solid var(--border-hairline)",
      color: "var(--text-body)"
    },
    sunken: {
      background: "var(--surface-sunken)",
      border: "1px solid var(--border-hairline)",
      color: "var(--text-body)"
    },
    accent: {
      background: "var(--surface-accent-soft)",
      border: "1px solid var(--ink-200)",
      color: "var(--text-body)"
    },
    inverse: {
      background: "var(--surface-inverse)",
      border: "1px solid var(--border-inverse)",
      color: "var(--text-inverse-muted)"
    }
  };
  const pads = {
    none: 0,
    sm: "var(--space-5)",
    md: "var(--space-7)",
    lg: "var(--space-8)"
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      borderRadius: "var(--radius-md)",
      padding: pads[padding],
      boxShadow: interactive && hover ? "var(--shadow-2)" : "var(--shadow-1)",
      transition: "var(--motion-hover)",
      cursor: interactive ? "pointer" : "default",
      ...tones[tone],
      ...style
    }
  }, rest), eyebrow && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: "var(--size-eyebrow)",
      letterSpacing: "var(--ls-eyebrow)",
      textTransform: "uppercase",
      color: tone === "inverse" ? "var(--ink-300)" : "var(--text-muted)",
      marginBottom: 10
    }
  }, eyebrow), title && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--size-h3)",
      lineHeight: "var(--lh-h3)",
      letterSpacing: "var(--ls-h3)",
      fontWeight: 500,
      color: tone === "inverse" ? "var(--paper-100)" : "var(--text-primary)",
      marginBottom: 8
    }
  }, title), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/DataTable.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function DataTable({
  columns = [],
  rows = [],
  dense = false,
  caption,
  style,
  ...rest
}) {
  const pad = dense ? "8px 12px" : "12px 14px";
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      border: "1px solid var(--border-hairline)",
      borderRadius: "var(--radius-md)",
      overflow: "hidden",
      background: "var(--surface-card)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("table", {
    style: {
      width: "100%",
      borderCollapse: "collapse",
      fontSize: dense ? 13 : 14
    }
  }, caption && /*#__PURE__*/React.createElement("caption", {
    style: {
      captionSide: "top",
      textAlign: "left",
      padding: "12px 14px",
      fontFamily: "var(--font-mono)",
      fontSize: "var(--size-eyebrow)",
      letterSpacing: "var(--ls-eyebrow)",
      textTransform: "uppercase",
      color: "var(--text-muted)",
      borderBottom: "1px solid var(--border-hairline)"
    }
  }, caption), /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", {
    style: {
      background: "var(--paper-50)"
    }
  }, columns.map((c, i) => /*#__PURE__*/React.createElement("th", {
    key: i,
    style: {
      textAlign: c.align || "left",
      padding: pad,
      fontWeight: 500,
      fontSize: 12.5,
      color: "var(--text-muted)",
      borderBottom: "1px solid var(--border-hairline)",
      whiteSpace: "nowrap"
    }
  }, c.label)))), /*#__PURE__*/React.createElement("tbody", null, rows.map((r, ri) => /*#__PURE__*/React.createElement("tr", {
    key: ri
  }, columns.map((c, ci) => /*#__PURE__*/React.createElement("td", {
    key: ci,
    style: {
      textAlign: c.align || "left",
      padding: pad,
      color: ci === 0 ? "var(--text-primary)" : "var(--text-body)",
      borderBottom: ri === rows.length - 1 ? "none" : "1px solid var(--border-hairline)",
      fontFamily: c.numeric ? "var(--font-mono)" : "inherit",
      fontVariantNumeric: c.numeric ? "tabular-nums" : "normal"
    }
  }, r[c.key])))))));
}
Object.assign(__ds_scope, { DataTable });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/DataTable.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function IconButton({
  name,
  label,
  variant = "ghost",
  size = "md",
  disabled,
  onClick,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const dim = {
    sm: 30,
    md: 38,
    lg: 46
  }[size];
  const variants = {
    ghost: {
      background: hover ? "var(--royal-50)" : "transparent",
      color: "var(--action-ghost-fg)",
      border: "1px solid transparent"
    },
    outline: {
      background: hover ? "var(--paper-50)" : "var(--paper-000)",
      color: "var(--ink-900)",
      border: "1px solid " + (hover ? "var(--border-strong)" : "var(--border-default)")
    },
    solid: {
      background: hover ? "var(--action-primary-bg-hover)" : "var(--action-primary-bg)",
      color: "var(--action-primary-fg)",
      border: "1px solid transparent"
    }
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    "aria-label": label,
    title: label,
    onClick: disabled ? undefined : onClick,
    disabled: disabled,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      width: dim,
      height: dim,
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      borderRadius: "var(--radius-sm)",
      cursor: disabled ? "not-allowed" : "pointer",
      opacity: disabled ? 0.42 : 1,
      transition: "var(--motion-hover)",
      ...variants[variant],
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: name,
    size: size === "sm" ? 15 : 18
  }));
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/core/Stat.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Stat({
  value,
  label,
  footnote,
  tone = "ink",
  align = "left",
  style,
  ...rest
}) {
  const inverse = tone === "inverse";
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      textAlign: align,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-mono)",
      fontVariantNumeric: "tabular-nums",
      fontSize: "var(--size-data-lg)",
      fontWeight: 500,
      letterSpacing: "-0.02em",
      color: inverse ? "var(--paper-100)" : "var(--ink-800)",
      lineHeight: 1.1
    }
  }, value), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8,
      fontSize: 13.5,
      lineHeight: 1.5,
      color: inverse ? "var(--ink-300)" : "var(--text-body)",
      maxWidth: "34ch"
    }
  }, label), footnote && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8,
      fontFamily: "var(--font-mono)",
      fontSize: 11,
      letterSpacing: "0.02em",
      color: inverse ? "rgba(147,160,181,.8)" : "var(--text-muted)"
    }
  }, footnote));
}
Object.assign(__ds_scope, { Stat });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Stat.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Tag({
  children,
  onRemove,
  selected = false,
  onClick,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    onClick: onClick,
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 6,
      borderRadius: "var(--radius-pill)",
      padding: "4px 11px",
      fontSize: 12.5,
      lineHeight: 1.4,
      cursor: onClick ? "pointer" : "default",
      background: selected ? "var(--ink-800)" : "var(--paper-000)",
      color: selected ? "var(--paper-100)" : "var(--text-body)",
      border: "1px solid " + (selected ? "var(--ink-800)" : "var(--border-default)"),
      transition: "var(--motion-hover)",
      ...style
    }
  }, rest), children, onRemove && /*#__PURE__*/React.createElement("span", {
    onClick: e => {
      e.stopPropagation();
      onRemove(e);
    },
    style: {
      display: "inline-flex",
      cursor: "pointer",
      opacity: 0.6
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "x",
    size: 12
  })));
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/evidence/Mechanism.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Mechanism({
  steps = [],
  title,
  caption,
  tone = "paper",
  style,
  ...rest
}) {
  const inverse = tone === "inverse";
  const line = inverse ? "var(--border-inverse)" : "var(--border-default)";
  return /*#__PURE__*/React.createElement("div", _extends({
    style: style
  }, rest), title && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 19,
      fontWeight: 500,
      letterSpacing: "-0.014em",
      color: inverse ? "var(--paper-100)" : "var(--text-primary)",
      marginBottom: 22
    }
  }, title), /*#__PURE__*/React.createElement("ol", {
    style: {
      listStyle: "none",
      margin: 0,
      padding: 0,
      display: "flex",
      flexDirection: "column",
      gap: 0
    }
  }, steps.map((s, i) => /*#__PURE__*/React.createElement("li", {
    key: i,
    style: {
      display: "grid",
      gridTemplateColumns: "34px 1fr",
      gap: 16,
      paddingBottom: i === steps.length - 1 ? 0 : 26,
      position: "relative"
    }
  }, i !== steps.length - 1 && /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      position: "absolute",
      left: 16,
      top: 24,
      bottom: 0,
      width: 1,
      background: line
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: 11,
      letterSpacing: "0.1em",
      color: inverse ? "var(--ink-300)" : "var(--text-muted)",
      border: "1px solid " + line,
      borderRadius: "var(--radius-sm)",
      height: 24,
      display: "grid",
      placeItems: "center",
      background: inverse ? "transparent" : "var(--paper-000)",
      position: "relative",
      zIndex: 1
    }
  }, String(i + 1).padStart(2, "0")), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0,
      paddingTop: 2
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      fontWeight: 500,
      color: inverse ? "var(--paper-100)" : "var(--text-primary)",
      letterSpacing: "-0.008em"
    }
  }, s.label), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      lineHeight: 1.62,
      color: inverse ? "var(--ink-200)" : "var(--text-body)",
      marginTop: 5,
      maxWidth: "62ch"
    }
  }, s.body), s.figure && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-mono)",
      fontVariantNumeric: "tabular-nums",
      fontSize: 15,
      fontWeight: 500,
      color: inverse ? "var(--paper-100)" : "var(--royal-800)",
      marginTop: 8
    }
  }, s.figure))))), caption && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      lineHeight: 1.6,
      color: inverse ? "var(--ink-300)" : "var(--text-muted)",
      marginTop: 20,
      maxWidth: "62ch"
    }
  }, caption));
}
Object.assign(__ds_scope, { Mechanism });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/evidence/Mechanism.jsx", error: String((e && e.message) || e) }); }

// components/evidence/ResourcePack.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function ResourcePack({
  items = [],
  eyebrow = "For your CPA",
  title,
  body,
  footnote,
  tone = "paper",
  style,
  ...rest
}) {
  const inverse = tone === "inverse";
  const line = inverse ? "var(--border-inverse)" : "var(--border-hairline)";
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      background: inverse ? "var(--surface-inverse-soft)" : "var(--paper-000)",
      border: "1px solid " + (inverse ? "var(--border-inverse)" : "var(--border-default)"),
      borderRadius: "var(--radius-md)",
      boxShadow: inverse ? "none" : "var(--shadow-1)",
      overflow: "hidden",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "20px 24px 18px"
    }
  }, eyebrow && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: 11,
      letterSpacing: "var(--ls-eyebrow)",
      textTransform: "uppercase",
      color: inverse ? "var(--ink-300)" : "var(--text-muted)"
    }
  }, eyebrow), title && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 20,
      fontWeight: 500,
      letterSpacing: "-0.016em",
      color: inverse ? "var(--paper-100)" : "var(--text-primary)",
      marginTop: 10
    }
  }, title), body && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      lineHeight: 1.62,
      color: inverse ? "var(--ink-200)" : "var(--text-body)",
      marginTop: 8,
      maxWidth: "56ch"
    }
  }, body)), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: "1px solid " + line
    }
  }, items.map((it, i) => /*#__PURE__*/React.createElement("a", {
    key: i,
    href: it.href || "#",
    onClick: it.href ? undefined : e => e.preventDefault(),
    style: {
      display: "grid",
      gridTemplateColumns: "18px 1fr auto",
      gap: 14,
      alignItems: "center",
      padding: "14px 24px",
      borderTop: i === 0 ? "none" : "1px solid " + line,
      textDecoration: "none",
      borderBottom: "none",
      color: "inherit"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: inverse ? "var(--ink-300)" : "var(--text-muted)",
      display: "grid"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: it.icon || "file-text",
    size: 17
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      fontSize: 14.5,
      fontWeight: 500,
      color: inverse ? "var(--paper-100)" : "var(--text-primary)",
      letterSpacing: "-0.008em"
    }
  }, it.name), it.meta && /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      fontFamily: "var(--font-mono)",
      fontSize: 11,
      letterSpacing: "0.04em",
      textTransform: "uppercase",
      color: inverse ? "var(--ink-300)" : "var(--text-muted)",
      marginTop: 4
    }
  }, it.meta)), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 7,
      fontSize: 13,
      color: inverse ? "var(--paper-100)" : "var(--text-link)"
    }
  }, it.action || "Download", /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "download",
    size: 14
  }))))), footnote && /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: "1px solid " + line,
      padding: "13px 24px",
      fontSize: 12.5,
      lineHeight: 1.6,
      color: inverse ? "var(--ink-300)" : "var(--text-muted)",
      background: inverse ? "transparent" : "var(--paper-50)"
    }
  }, footnote));
}
Object.assign(__ds_scope, { ResourcePack });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/evidence/ResourcePack.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Dialog.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Dialog({
  open = true,
  title,
  eyebrow,
  children,
  footer,
  onClose,
  width = 520,
  style,
  ...rest
}) {
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      inset: 0,
      zIndex: 60,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: 24,
      background: "var(--overlay-scrim)",
      backdropFilter: "var(--blur-veil)",
      WebkitBackdropFilter: "var(--blur-veil)"
    }
  }, /*#__PURE__*/React.createElement("div", _extends({
    role: "dialog",
    "aria-modal": "true",
    style: {
      width: "100%",
      maxWidth: width,
      background: "var(--surface-card)",
      border: "1px solid var(--border-hairline)",
      borderRadius: "var(--radius-lg)",
      boxShadow: "var(--shadow-3)",
      overflow: "hidden",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "flex-start",
      justifyContent: "space-between",
      gap: 16,
      padding: "20px 20px 0"
    }
  }, /*#__PURE__*/React.createElement("div", null, eyebrow && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: "var(--size-eyebrow)",
      letterSpacing: "var(--ls-eyebrow)",
      textTransform: "uppercase",
      color: "var(--text-muted)",
      marginBottom: 8
    }
  }, eyebrow), title && /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0
    }
  }, title)), onClose && /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
    name: "x",
    label: "Close",
    size: "sm",
    onClick: onClose
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "14px 20px 20px",
      fontSize: 14,
      lineHeight: 1.6,
      color: "var(--text-body)"
    }
  }, children), footer && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "flex-end",
      gap: 8,
      padding: "14px 20px",
      borderTop: "1px solid var(--border-hairline)",
      background: "var(--paper-50)"
    }
  }, footer)));
}
Object.assign(__ds_scope, { Dialog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Dialog.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Toast.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const tones = {
  neutral: "info",
  success: "circle-check",
  caution: "alert-triangle",
  error: "octagon-alert"
};
const colors = {
  neutral: "var(--royal-800)",
  success: "var(--green-600)",
  caution: "var(--amber-600)",
  error: "var(--red-600)"
};
function Toast({
  title,
  children,
  tone = "neutral",
  onClose,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    role: "status",
    style: {
      display: "flex",
      gap: 11,
      alignItems: "flex-start",
      minWidth: 300,
      maxWidth: 420,
      background: "var(--surface-card)",
      border: "1px solid var(--border-hairline)",
      borderRadius: "var(--radius-md)",
      boxShadow: "var(--shadow-3)",
      padding: "13px 13px 13px 15px",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      color: colors[tone],
      marginTop: 1
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: tones[tone],
    size: 16
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, title && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 500,
      color: "var(--text-primary)"
    }
  }, title), children && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      lineHeight: 1.55,
      color: "var(--text-muted)",
      marginTop: 2
    }
  }, children)), onClose && /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
    name: "x",
    label: "Dismiss",
    size: "sm",
    onClick: onClose
  }));
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Toast.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Tooltip.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Tooltip({
  label,
  children,
  placement = "top",
  style,
  ...rest
}) {
  const [show, setShow] = React.useState(false);
  const pos = placement === "top" ? {
    bottom: "calc(100% + 7px)",
    left: "50%",
    transform: "translateX(-50%)"
  } : {
    top: "calc(100% + 7px)",
    left: "50%",
    transform: "translateX(-50%)"
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      position: "relative",
      display: "inline-flex",
      ...style
    },
    onMouseEnter: () => setShow(true),
    onMouseLeave: () => setShow(false)
  }, rest), children, show && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      zIndex: 40,
      whiteSpace: "nowrap",
      background: "var(--ink-900)",
      color: "var(--paper-100)",
      fontSize: 12,
      lineHeight: 1.4,
      padding: "6px 9px",
      borderRadius: "var(--radius-xs)",
      boxShadow: "var(--shadow-2)",
      ...pos
    }
  }, label));
}
Object.assign(__ds_scope, { Tooltip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tooltip.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Checkbox({
  label,
  description,
  checked,
  defaultChecked,
  disabled,
  onChange,
  style,
  ...rest
}) {
  const controlled = checked !== undefined;
  const [inner, setInner] = React.useState(!!defaultChecked);
  const on = controlled ? checked : inner;
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: "flex",
      gap: 10,
      alignItems: "flex-start",
      cursor: disabled ? "not-allowed" : "pointer",
      opacity: disabled ? 0.5 : 1,
      ...style
    }
  }, /*#__PURE__*/React.createElement("input", _extends({
    type: "checkbox",
    checked: on,
    disabled: disabled,
    onChange: e => {
      if (!controlled) setInner(e.target.checked);
      onChange && onChange(e);
    },
    style: {
      position: "absolute",
      opacity: 0,
      width: 0,
      height: 0
    }
  }, rest)), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: "0 0 auto",
      width: 17,
      height: 17,
      marginTop: 1,
      borderRadius: "var(--radius-xs)",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      background: on ? "var(--ink-800)" : "var(--paper-000)",
      border: "1px solid " + (on ? "var(--ink-800)" : "var(--border-strong)"),
      color: "var(--paper-100)",
      transition: "var(--motion-hover)"
    }
  }, on && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "check",
    size: 12
  })), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      fontSize: 14,
      color: "var(--text-primary)",
      lineHeight: 1.45
    }
  }, label), description && /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      fontSize: 12.5,
      color: "var(--text-muted)",
      marginTop: 2,
      lineHeight: 1.5
    }
  }, description)));
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Input({
  label,
  hint,
  error,
  prefix,
  suffix,
  icon,
  size = "md",
  disabled,
  style,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const h = {
    sm: "var(--control-h-sm)",
    md: "var(--control-h-md)",
    lg: "var(--control-h-lg)"
  }[size];
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: "block",
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      fontSize: "var(--size-label)",
      fontWeight: 500,
      color: "var(--text-primary)",
      marginBottom: 6
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      height: h,
      padding: "0 var(--field-pad-x)",
      background: disabled ? "var(--paper-200)" : "var(--paper-000)",
      border: "1px solid " + (error ? "var(--red-600)" : focus ? "var(--border-focus)" : "var(--border-default)"),
      borderRadius: "var(--radius-sm)",
      boxShadow: focus ? "var(--ring-focus)" : "none",
      transition: "var(--motion-hover)"
    }
  }, icon && /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--text-muted)"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 15
  })), prefix && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: 13,
      color: "var(--text-muted)"
    }
  }, prefix), /*#__PURE__*/React.createElement("input", _extends({
    disabled: disabled,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      flex: 1,
      minWidth: 0,
      border: 0,
      outline: 0,
      background: "transparent",
      fontFamily: "var(--font-sans)",
      fontSize: size === "sm" ? 13 : 14,
      color: "var(--text-primary)"
    }
  }, rest)), suffix && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: 13,
      color: "var(--text-muted)"
    }
  }, suffix)), (hint || error) && /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      marginTop: 6,
      fontSize: 12.5,
      color: error ? "var(--red-600)" : "var(--text-muted)"
    }
  }, error || hint));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Radio.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Radio({
  label,
  description,
  name,
  value,
  checked,
  disabled,
  onChange,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: "flex",
      gap: 10,
      alignItems: "flex-start",
      cursor: disabled ? "not-allowed" : "pointer",
      opacity: disabled ? 0.5 : 1,
      ...style
    }
  }, /*#__PURE__*/React.createElement("input", _extends({
    type: "radio",
    name: name,
    value: value,
    checked: checked,
    disabled: disabled,
    onChange: onChange,
    style: {
      position: "absolute",
      opacity: 0,
      width: 0,
      height: 0
    }
  }, rest)), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: "0 0 auto",
      width: 17,
      height: 17,
      marginTop: 1,
      borderRadius: "50%",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      background: "var(--paper-000)",
      border: "1px solid " + (checked ? "var(--ink-800)" : "var(--border-strong)"),
      transition: "var(--motion-hover)"
    }
  }, checked && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 8,
      height: 8,
      borderRadius: "50%",
      background: "var(--ink-800)"
    }
  })), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      fontSize: 14,
      color: "var(--text-primary)",
      lineHeight: 1.45
    }
  }, label), description && /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      fontSize: 12.5,
      color: "var(--text-muted)",
      marginTop: 2,
      lineHeight: 1.5
    }
  }, description)));
}
Object.assign(__ds_scope, { Radio });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Radio.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Select({
  label,
  hint,
  options = [],
  size = "md",
  disabled,
  style,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const h = {
    sm: "var(--control-h-sm)",
    md: "var(--control-h-md)",
    lg: "var(--control-h-lg)"
  }[size];
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: "block",
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      fontSize: "var(--size-label)",
      fontWeight: 500,
      color: "var(--text-primary)",
      marginBottom: 6
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      display: "flex",
      alignItems: "center",
      height: h,
      background: disabled ? "var(--paper-200)" : "var(--paper-000)",
      border: "1px solid " + (focus ? "var(--border-focus)" : "var(--border-default)"),
      borderRadius: "var(--radius-sm)",
      boxShadow: focus ? "var(--ring-focus)" : "none",
      transition: "var(--motion-hover)"
    }
  }, /*#__PURE__*/React.createElement("select", _extends({
    disabled: disabled,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      appearance: "none",
      width: "100%",
      height: "100%",
      border: 0,
      outline: 0,
      background: "transparent",
      padding: "0 34px 0 var(--field-pad-x)",
      fontFamily: "var(--font-sans)",
      fontSize: size === "sm" ? 13 : 14,
      color: "var(--text-primary)",
      cursor: disabled ? "not-allowed" : "pointer"
    }
  }, rest), options.map((o, i) => /*#__PURE__*/React.createElement("option", {
    key: i,
    value: o.value ?? o
  }, o.label ?? o))), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      right: 11,
      color: "var(--text-muted)",
      pointerEvents: "none"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "chevron-down",
    size: 15
  }))), hint && /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      marginTop: 6,
      fontSize: 12.5,
      color: "var(--text-muted)"
    }
  }, hint));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Switch({
  label,
  description,
  checked,
  defaultChecked,
  disabled,
  onChange,
  style,
  ...rest
}) {
  const controlled = checked !== undefined;
  const [inner, setInner] = React.useState(!!defaultChecked);
  const on = controlled ? checked : inner;
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: "flex",
      gap: 12,
      alignItems: "flex-start",
      cursor: disabled ? "not-allowed" : "pointer",
      opacity: disabled ? 0.5 : 1,
      ...style
    }
  }, /*#__PURE__*/React.createElement("input", _extends({
    type: "checkbox",
    role: "switch",
    checked: on,
    disabled: disabled,
    onChange: e => {
      if (!controlled) setInner(e.target.checked);
      onChange && onChange(e);
    },
    style: {
      position: "absolute",
      opacity: 0,
      width: 0,
      height: 0
    }
  }, rest)), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: "0 0 auto",
      width: 36,
      height: 21,
      marginTop: 1,
      borderRadius: "var(--radius-pill)",
      padding: 2,
      background: on ? "var(--royal-800)" : "var(--graphite-200)",
      transition: "background-color var(--dur-base) var(--ease-out)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      width: 17,
      height: 17,
      borderRadius: "50%",
      background: "#fff",
      boxShadow: "var(--shadow-1)",
      transform: on ? "translateX(15px)" : "translateX(0)",
      transition: "transform var(--dur-base) var(--ease-out)"
    }
  })), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      fontSize: 14,
      color: "var(--text-primary)",
      lineHeight: 1.45
    }
  }, label), description && /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      fontSize: 12.5,
      color: "var(--text-muted)",
      marginTop: 2,
      lineHeight: 1.5
    }
  }, description)));
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Breadcrumb.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Breadcrumb({
  items = [],
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("nav", _extends({
    style: {
      display: "flex",
      alignItems: "center",
      gap: 7,
      fontSize: 12.5,
      color: "var(--text-muted)",
      ...style
    }
  }, rest), items.map((it, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: i
  }, i > 0 && /*#__PURE__*/React.createElement("span", {
    style: {
      opacity: 0.5,
      display: "inline-flex"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "chevron-right",
    size: 13
  })), it.href && i < items.length - 1 ? /*#__PURE__*/React.createElement("a", {
    href: it.href,
    style: {
      color: "var(--text-muted)",
      borderBottom: "none"
    }
  }, it.label) : /*#__PURE__*/React.createElement("span", {
    style: {
      color: i === items.length - 1 ? "var(--text-primary)" : "var(--text-muted)"
    }
  }, it.label))));
}
Object.assign(__ds_scope, { Breadcrumb });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Breadcrumb.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Tabs({
  items = [],
  value,
  defaultValue,
  onChange,
  variant = "underline",
  style,
  ...rest
}) {
  const controlled = value !== undefined;
  const [inner, setInner] = React.useState(defaultValue ?? (items[0] && items[0].value));
  const active = controlled ? value : inner;
  const pick = v => {
    if (!controlled) setInner(v);
    onChange && onChange(v);
  };
  const underline = variant === "underline";
  return /*#__PURE__*/React.createElement("div", _extends({
    role: "tablist",
    style: {
      display: "flex",
      gap: underline ? 24 : 4,
      borderBottom: underline ? "1px solid var(--border-hairline)" : "none",
      background: underline ? "transparent" : "var(--surface-sunken)",
      padding: underline ? 0 : 3,
      borderRadius: underline ? 0 : "var(--radius-sm)",
      ...style
    }
  }, rest), items.map(it => {
    const on = it.value === active;
    return /*#__PURE__*/React.createElement("button", {
      key: it.value,
      role: "tab",
      "aria-selected": on,
      onClick: () => pick(it.value),
      style: {
        appearance: "none",
        cursor: "pointer",
        fontFamily: "var(--font-sans)",
        fontSize: 14,
        fontWeight: on ? 500 : 400,
        color: on ? "var(--text-primary)" : "var(--text-muted)",
        background: underline ? "transparent" : on ? "var(--paper-000)" : "transparent",
        border: 0,
        borderBottom: underline ? "2px solid " + (on ? "var(--royal-800)" : "transparent") : "none",
        boxShadow: !underline && on ? "var(--shadow-1)" : "none",
        borderRadius: underline ? 0 : "var(--radius-xs)",
        padding: underline ? "0 0 10px" : "6px 12px",
        marginBottom: underline ? -1 : 0,
        transition: "var(--motion-hover)"
      }
    }, it.label, it.count !== undefined && /*#__PURE__*/React.createElement("span", {
      style: {
        marginLeft: 7,
        fontFamily: "var(--font-mono)",
        fontSize: 11.5,
        color: "var(--text-muted)"
      }
    }, it.count));
  }));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

__ds_ns.ArchEdge = __ds_scope.ArchEdge;

__ds_ns.BrandMarker = __ds_scope.BrandMarker;

__ds_ns.GradientField = __ds_scope.GradientField;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.Wordmark = __ds_scope.Wordmark;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Callout = __ds_scope.Callout;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.DataTable = __ds_scope.DataTable;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Stat = __ds_scope.Stat;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Mechanism = __ds_scope.Mechanism;

__ds_ns.ResourcePack = __ds_scope.ResourcePack;

__ds_ns.Dialog = __ds_scope.Dialog;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.Tooltip = __ds_scope.Tooltip;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Radio = __ds_scope.Radio;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.Breadcrumb = __ds_scope.Breadcrumb;

__ds_ns.Tabs = __ds_scope.Tabs;

})();
