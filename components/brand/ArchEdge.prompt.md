# ArchEdge

Semicircles cut **out** of the bottom edge, the way a postage stamp is perforated. What remains between them reads as piers; the run of them reads as a bridge crossing the foot of the page. This replaces the retired `ArchEdge`.

- **Bottom edge only.** Never the top or the sides. Once per surface.
- **A flat pier separates every arch.** Never set `gap` to 0 — the piers come to a point and the run reads as teeth. Default 11px radius with an 8px gap gives a 30px pitch; scale all three together with the sheet.
- The run is continuous, edge to edge — never inset, never partial.
- Keep the extra bottom padding. Type must never sit inside an arch.
- **Never on a button, input, table, badge or dialog**, and never combined with a rounded bottom corner.
- It belongs to the edge of a sheet, panel or card. It never floats inside a layout.
