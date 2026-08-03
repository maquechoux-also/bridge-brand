# Drift report — first reconciliation

Findings from comparing the standalone design system export against the brand-and-web
project export. Ordered by severity.

---

## 1. Two design systems existed, and the brand project was running the older one

The brand/web project shipped its own embedded copy of the design system
(`_ds/bridge-benefits-design-system-924a09c9…/`). It was **not** the same as the standalone
design system export.

| File | Status |
| --- | --- |
| `colors.css` | different |
| `fields.css` | different |
| `assets.css` | different |
| `typography.css`, `spacing.css`, `motion.css`, `elevation.css`, `fonts.css`, `base.css` | identical |

**Resolution:** the standalone design system export is canonical and is what now lives in
`tokens/`. It is demonstrably the newer of the two — see item 2, where the manual references
variable names that only exist in it.

Variables that were **renamed** between versions:

| Old (embedded copy) | New (canonical) |
| --- | --- |
| `--grain-noise` | `--grain-src` |
| `--grain-opacity` | `--grain-op` |
| `--grain-opacity-light` | `--grain-op-light` |
| `--mark-fill-field` | `--bug-fill-field` |
| `--mark-fill-ember` | `--bug-fill-ember` |

Palette changes: `--bloom-cool` `#7896DC` was **retired**. `--bloom-blush` `#F7E3DA` and
`--bloom-cobalt` `#5A64C0` replaced it.

Assets: `bridge-lockup-stacked.svg` and `bridge-lockup-stacked-currentcolor.svg` — plus the
`--mark-lockup-stacked` and `--mark-lockup-stacked-ratio` tokens — **existed only in the
canonical version**. The stacked lockup is a documented approved lockup in `DESIGN.md`. The
brand project could not render it.

---

## 2. The grain layer is silently dead in the manual — 27 occurrences

The manual references `var(--grain-src)` in 27 places. Its bundled design system defined
`--grain-noise`. The variable resolved to nothing, `background-image` was invalid, and **no
grain rendered.**

`--grain-op` was likewise undefined, but every call site carried a fallback
(`var(--grain-op,.18)`), so opacity looked correct — which is why this never surfaced
visually as an obvious error. The field just looked slightly flatter than intended.

Grain is not decoration here. `DESIGN.md` is explicit that it exists to kill the banding
large soft gradients show on cheap displays. Every field in the manual has been banding on
exactly the hardware a CPA is most likely to open it on.

**Fixed** by repointing the manual at `tokens/`. Verify visually before shipping.

---

## 3. The manual hand-rolls every gradient field — 55 of them

| File | `var(--field-*)` refs | inline gradients | raw hex | raw `rgba()` |
| --- | --- | --- | --- | --- |
| `brand-manual/index.html` | **0** | 55 | 93 | 50 |
| `wireframes/wireframes-wip.html` | **0** | 7 | 138 | 73 |
| `wireframes/homepage.html` | **0** | 2 | 73 | 0 |

Token adoption is otherwise good — the manual makes 516 `var()` calls. Colour, type and
spacing are properly tokenised. **Gradients are the sole exception, and they are 100%
hardcoded.**

The consequence is that the manual contains gradient fields that are near-copies of the
tokenised ones but with different stops — a second, undocumented set of fields. Twelve hex
values in the manual appear nowhere in any token file:

`#0D1B31` `#0E1A38` `#0F2E6E` `#16264F` `#162C4D` `#1B4AA8` `#22397A` `#26436F` `#2E4E9E`
`#3B5D8D` `#C4744A` `#E4DACE`

The manual's own cover is the clearest case. It uses
`linear-gradient(116deg, #0D1B31, #162C4D, #26436F, #3B5D8D)`.
The canonical `--field-dawn` base is
`linear-gradient(132deg, #101E38, #1A3156, #2C4A80, #3E67A0)`.
Same idea, different angle, four different stops. Neither is wrong. Having both is.

**The retired `--bloom-cool` `#7896DC` is still live in the manual** — as
`rgba(120,150,220,…)`, which is why a search for the hex missed it. It appears once in the
manual, once in the WIP wireframes, and **five times in `gradient-fields.html`**, the
document whose entire job is to specify the fields.

`#E4DACE` is the manual's own page background, set inline in `<style>`. It is not a paper
token. The document defining the paper palette does not sit on it.

**Not yet fixed.** Replacing 55 inline gradients with `var(--field-*)` will change the
manual's appearance — some fields are visibly different, not just numerically. That is a
design decision, not a find-and-replace. See the fix list.

---

## 4. The wireframes carry a full off-system greyscale

Twenty-two hex values in the wireframes appear in no token file, including a complete
neutral ramp (`#1A1A1A` `#3A3A3A` `#767676` `#9A9A9A` `#C9C9C9` `#E9E9E9` `#F0F0F0`
`#F6F6F6`), a warm neutral set (`#4A4842` `#6B6862` `#8A867E` `#F0EEE9` `#F5F2EC` `#FAF6F0`),
and a generic blue `#2A78D6` that is not royal.

This is **probably fine and probably intentional** — greyboxing is meant to look
un-branded so nobody mistakes a wireframe for a design. The WIP file also loads **Caveat**
from Google Fonts for annotation, which supports that reading.

The risk is only that these values survive into the build. Two options:

- Leave them, and add `wireframes/` to the adherence linter's ignore list so it stops
  flagging them.
- Move the greyscale into a `tokens/wireframe.css` that ships separately and is never
  imported by `styles.css`.

Second option is better if the wireframes will be handed to a developer, because then
"is this token a real one" has a mechanical answer.

---

## 5. Minor: four hardcoded values in components

`GradientField.jsx` and `ArchEdge.jsx` use `#000` (mask fills — legitimate, a mask needs an
opaque black and it is not a brand colour). `Button.jsx` and `Switch.jsx` use `#fff`. The
`#fff` cases should be `--paper-000` or a semantic; check whether pure white is intended,
because `--paper-000` is `#FFFDF9` and the system is deliberately warm.

Raw `px` in components is mostly `1px` hairlines (27 of them) — acceptable, `--hairline`
exists but inlining 1px is defensible. The `20px` / `14px` / `13px` cases are worth a pass
against the spacing and type scales.

---

## Fix list

Ordered. Items 1–2 are done; the rest need decisions.

- [x] Adopt the newer design system as canonical `tokens/`
- [x] Repoint the manual and wireframes at `tokens/` — fixes grain in 27 places
- [x] Swap the two exact-match mark gradients in the manual to `var(--bug-fill-ember)` (x3)
      and `var(--bug-fill-field)` (x1)
- [ ] **Promote revision 2.** See item 6 — three generations of gradient field exist and the
      manual carries the oldest. Promote the rev-2 set from `gradient-fields.html`.
- [ ] Resolve the grain values conflict (item 6)
- [ ] Purge retired `--bloom-cool` `#7896DC` (7 occurrences, all as `rgba(120,150,220,…)`),
      most urgently the 5 in `gradient-fields.html`
- [ ] Set the manual's page background to a paper token, not `#E4DACE`
- [ ] Decide the wireframe greyscale question (item 4)
- [ ] Replace `#fff` in `Button.jsx` and `Switch.jsx`
- [x] **Fonts — resolved, keep as is.** Cormorant Garamond and Geist (Google Fonts) and
      Lucide 0.544 are now the system's real choices, not placeholders. The "substitution
      flagged" notes in `tokens/fonts.css` and `DESIGN.md` should be rewritten as decisions
      so nobody re-opens this.
- [ ] Tag `tokens/` `v1.0` and stamp the manual footer to match


---

## 6. There are three generations of gradient field, not two

Discovered while promoting the manual's variants. The manual's fields are the **oldest**
version in the project, not a competing-but-equal one.

**Generation A — the manual's inline fields.** Written as `var(--f1, <fallback>)` through
`var(--f5, <fallback>)`. **`--f1` through `--f5` are not defined anywhere in the project**,
so the fallback renders every time — the indirection is decorative. Blooms fall off through
**two** stops.

**Generation B — `tokens/fields.css`.** Blooms fall off through **four** alpha stops. This is
what the repo currently ships as canonical.

**Generation C — `brand-manual/gradient-fields.html`, titled "revision 2".** Four stops with
**hue-shifted** falloff — the bloom cools or warms as it dissolves rather than only losing
alpha (`rgba(240,214,170)` → `(238,209,163)` → `(234,203,156)` → `(232,200,154)`). Adds a
second cooler bloom on a different axis to every field. Bloom shape is **parametric** via
`--br-w` / `--br-h`, driven by `bloomRoundness` and `bloomSpread` props. The base ramps are
different in every one of the five core fields — dawn runs `#0D1832 → #35569F` against
generation B's `#101E38 → #3E67A0`, and first-light is a completely different warm ramp
(`#FFFBF6 → #F5DFD5` vs `#FCF3E4 → #EFD7C0`). It also adds a **deepened register** for
secondary fields that must carry type, which is the behaviour `DESIGN.md` describes in prose
but no token implements.

**The v002 document shows generation A as "rev. 1" in its own side-by-side comparison.**
Promoting the manual's variants as-written would therefore roll the system backwards past
two revisions.

### Grain values conflict

| | `tokens/fields.css` (gen B) | `gradient-fields.html` (gen C) |
| --- | --- | --- |
| scale | `290px` | `200px` at hero, `140px` on a card |
| opacity (dark) | `.18` | `.34` |
| opacity (light) | `.086` | `.163` |

The v002 doc states the range is never below `.18` or above `.42` on a dark ground — which
makes generation B's `.18` the floor of the range, not the intended value. Generation C's
`.34` sits mid-range. The card-vs-hero scale distinction has no token at all in either.

### Retired `--bloom-cool` `#7896DC`

All seven occurrences sit inside generation A fields. Promoting generation C removes them
without a separate purge — the rev-2 fields use `rgba(126,156,226)` and `rgba(72,112,190)`
in that role instead. If generation B is kept instead, the purge still has to happen by hand.
