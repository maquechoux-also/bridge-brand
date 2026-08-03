# BrandMarker

Two icon registers exist and they do not mix. BrandMarker is the **section** register: custom art built on the coin's construction, one per section, 48px and up. Everything inline stays a bare Lucide glyph at 14–18px via `Icon`. Nothing sits between the two.

- **The three markers are section headers, not inline icons.** Never below 48px, never inside a filled tile, never re-coloured stroke by stroke.
- All three share the coin's ring, stroke weight and square artboard, so a marker and the mark sit on one baseline with no adjustment.
- Single colour: paper on dark, ink on light, ember only when it is the view's one accent.
- **The ring fallback is a stand-in, not a peer.** Passing an unlisted `name` sets a Lucide glyph inside a 2px ring at the same diameter — fine for a one-off (care delivered, the ruling), but anything used repeatedly should be commissioned as custom art in the manner of the three.
- `census` rides the primary CTA. `substantiation` heads the audit-defence section. `bridge` is the mechanism — what bridges health and financial benefit.
