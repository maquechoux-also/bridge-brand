<!-- Canonical brand rationale for Bridge Benefits.
     Source of truth for WHY. tokens/ is the source of truth for VALUES.
     Generated from the Claude Design system export; edit here, not in Claude Design. -->

# Bridge Benefits — Design System

**bridge** *benefits* — people call us Bridge.

Bridge brokers a **Section 125 Fixed Indemnity Benefit Plan** — administered by US Health Center — that funds premium preventive and mental-health care out of payroll-tax efficiency. It is *not* a wellness plan, and the system never calls it one. The commercial problem is not awareness, it is **belief**. The #1 deal-killer is "too good to be true" — audit fear, IRS scrutiny, and CPA vetoes. Aggressive legacy vendors in this category (Attentive, Champ and their like) poisoned the well with unfootnoted savings claims.

So the entire design system is built around one instruction: **look like the receipts arrived before the pitch.** Premium, compliance-first, institutional — the upper-right quadrant of "clinically substantiated × modern credibility". Nothing here shouts.

**Audience, in priority order:** (1) cynical CPAs and tax attorneys, who are the gatekeepers to every deal; (2) audit-fearful owners and HR leads at manufacturing, engineering and contracting firms of 20+ employees paying $50k+ salaries; (3) their workforce — field and floor workers who suffer time poverty more than cost. Every surface leads with the employer/CPA case; employee content is a secondary section, never the front door. Not consumers. Never consumers.

## Sources given for this system

| Source | Status |
| --- | --- |
| **Phase 01 — Strategic Foundation** (Google Doc, revised) | **Read.** The source of truth for mission, UVP, pillars, differentiators, competitive set and every approved figure below. |
| `https://bridge.echotango.co/phase-1` (interactive presentation) | Not readable — passphrase-gated and the gate cannot be submitted from this environment. Superseded by the doc above. |
| Four reference brands (uploads/) | Read. Telegraph (deep teal ground, pale mint type), National Botanic Gardens (navy + warm blush geometric sans), Onward (cream ground, deep maroon, geometric grotesque), Meridian Financial (burgundy, cream, concentric hairline arcs, thin chevron mark). |
| Bridge product code / Figma | **None supplied.** The UI kits are an original expression of this system, not recreations of an existing product. |

---

## STRATEGIC FOUNDATION

From the Phase 01 document. This is content law, not background reading.

### Mission

> Bridge Benefits exists to make preventative healthcare and financial wellness more accessible to the everyday workforce. Through compliant benefit design, employer tax savings, and practical wellness tools, we help companies reduce costs while giving employees greater support for their health, finances, and future.

### Unique value proposition

> Bridge Benefits provides the modern workforce with premium, zero-net-cost preventative healthcare and mental health support, funded entirely through compliant payroll tax efficiencies that simultaneously increase employee take-home pay and reduce employer tax liabilities.

The employer is not buying an expense. They are reallocating a FICA liability they already carry.

### The three pillars

1. **Compliance as a foundation.** No "tax loophole" framing, ever. Bridge is a transparent Fixed Indemnity Benefit Plan rooted in clinical substantiation under §213(d). We openly acknowledge IRS scrutiny — including CCA 202323006, which holds that indemnity payments without actual, unreimbursed medical expense are taxable wages — and show how the plan sits on the right side of it.
2. **Prioritising the workforce.** FICA savings are the *funding mechanism*, never the product. The product is 24/7 access to physicians, nurses, licensed therapists and wellness coaches for people who cannot leave a shift to see a doctor.
3. **The strategic gateway *(internal only)*.** Publicly, Bridge is a healthcare brand and nothing else. **Velo is never named, linked or visually associated on any Bridge surface** — not in the footer, not in the portal, not in a deck. This is an asset-protection requirement, not a preference.

### The four points of differentiation

| | Why it cannot be copied |
| --- | --- |
| **Physical × financial wellness** | The wedge against Employers Choice Health, the closest direct competitor, whose plan is otherwise near-identical. No one else pairs the care with worker cash flow. |
| **Legal protection & audit defence** | Coverage for employer and employee audit representation. *Figures pending US Health Center approval — see claims discipline.* |
| **Zero-friction access to care** | 24/7 bilingual telemedicine, $0 copays, dashboard in 60+ languages. Aimed at time poverty, not price. |
| **Clinical substance over passive tracking** | A dynamic health risk assessment and predictive modelling, not step counts — which is exactly what the IRS has penalised. |

### Claims discipline

See the **Claims discipline** card for the full rules. In short:

- **Approved:** `$681` average net employer FICA saving per enrolled employee per year · `4%` average employee take-home increase · `$0` copay and zero *net* cost.
- **Never:** `$76/month` — the dollar equivalent of the 4% is unsubstantiated and varies per employee. The percentage is the claim; the dollar figure is not.
- **Unapproved:** the legal-protection coverage figures await US Health Center sign-off. A claim awaiting approval is drawn dashed and flagged so it cannot ship by accident.
- **Numbers never travel alone.** Every figure appears with the mechanism that produced it — that is what the `Mechanism` component is for.

---

## CONTENT FUNDAMENTALS

**The governing rule: no claim without a citation.** If a number cannot carry a footnote naming its source, method and sample, it does not ship. The `Stat` component requires a `footnote` for this reason.

**Person.** *You* for the reader (the employer, the CPA). *We* for Bridge — first person plural, never "Bridge Benefits believes…". Never royal, never faceless.

**Casing.** Sentence case everywhere: headlines, buttons, labels, table headers, nav. The only uppercase in the system is the mono eyebrow/citation line, and it is always letterspaced .14em at 11px. No Title Case Headlines. No ALL-CAPS emphasis in body copy.

**Tone.** Plain, declarative, unhurried. Short sentences. Concrete nouns. The reader has been lied to by this category before, so we sound like a memo from someone competent, not like marketing.

- ✅ "The tax position, the ruling it rests on, and the limits — before the savings number."
- ✅ "Not a tax credit. Not a loophole. Not a way to reduce taxable wages without a real benefit being delivered."
- ✅ "Nothing needs your signature."
- ❌ "Unlock hidden savings in your payroll!" / "Game-changing benefits platform" / "Maximize your ROI"

**Say the limit out loud.** Every explanation carries its own caveat in the same view, not in a footer three scrolls away — the `Callout` component has `caution` and `legal` tones for exactly this. We publish a document titled *"What we will not claim"*.

**Buttons name the outcome.** "Download the compliance package", "Model my census", "Produce audit file". Never "Learn more", "Get started", "Submit".

**Numbers.** Always mono, always tabular, always with the method beside them. Round only where precision would be false. Currency with the symbol; percentages with the base stated.

**Legal copy is not shrunk apology text** — it is set at 12.5px in graphite-500 inside a `legal` Callout, positioned where the claim is made.

**Emoji: never.** Not in product, not in decks, not in email. Unicode is used only for real typographic marks: § ¶ · — × ™ ©. The middot separates citation elements ("IRC §125 · Rev. Rul. 2002-3").

**Words we use:** substantiated, position, method, ruling, limits, filed, reconciled, disclosed, review.
**Words we don't:** unlock, hack, loophole, secret, hidden, effortless, revolutionary, seamless, empower, journey, solutions.

---

## VISUAL FOUNDATIONS

**Royal leads, navy is the floor, one ember per view.** Seven flat colours — and the seven are *closed*. The palette extends only as bloom hues, which exist solely inside a gradient field.

- **Royal** (`--royal-900…50`) is the brand. `royal-800` `#1F3168` fills primary buttons, links and accent type; `royal-500` `#5A64C0` is cobalt — brand fields and large brand surfaces. The ramp is a muted steel-navy blue, not a saturated one. Cobalt on ink is 3.1:1 and clears AA only at 24px and above: never body copy, a label or a link.
- **Ink** (`--ink-950…50`) is navy, and navy is no longer the brand colour. `ink-900` `#131C2D` is all primary text and the deepest surface; `ink-800` `#13223B` is dark panels, the portal sidebar and printed covers; `ink-300` is the only muted text permitted on an ink ground (6.5:1).
- **Paper** (`--paper-000…400`) gives two light grounds: `paper-100` `#F9EEDD` is the page, `paper-300` `#F1DCCB` is blush — the quiet second ground, never adjacent to paper without a rule between them. The warmth is deliberate: Bridge reads as a *document*, not a dashboard.
- **Graphite** carries body text and hairlines. Body copy is `graphite-700`, never pure black.
- **Ember** (`#E3753D`) is the single accent — one element per view, a CTA *or* a figure, never both. **Ember always takes ink type.** Paper on ember is 2.9:1 and is the most common misuse in the system; for orange type on a light ground use `ember-700` (4.7:1).
- **Bloom hues** are palette extensions that live only as bloom layers inside a gradient field — never a flat fill, a button, a badge, a border, a type colour or a chart series. Core: gold `#E8C89A`, blush bloom `#F7E3DA`, cobalt `#5A64C0`. Six secondaries each ground a field of their own — verdigris `#3E9E82` (evidence, substantiation), harbour `#1F86B4` (data-heavy headers, reports), iris `#7A4FD0`, brass `#D79A2B` (seals, certificates, the audit file), clay rose `#E88C72` (employee-facing), slate mist `#8FB0E8` (long display type). One secondary per field, and never in the same field as ember. If you want one as a flat swatch, the answer is royal, ink, paper, blush or ember.
- **Status** colours map to compliance states, not moods: verified/green, pending/amber, risk/red, filed/teal.
- Four surface pairings are approved and two are documented failures (see the "Approved surface pairings" card). Max two background colours per page or deck.

### Type
**Cormorant Garamond over Geist.** The serif carries the wordmark, hero statements and every h1/h2 — set at weight 500 with *positive* tracking, because a high-contrast serif wants air, not tightening. Geist carries every heading below h2, all body copy and all UI. Geist Mono stays the brand's tell: every eyebrow, every figure, every source line. Body 15px/1.62 at a 66ch measure. Nothing is bold-700 except rare data emphasis.

The wordmark lockup is fixed: BRIDGE in the serif at weight 500 and +.16em, BENEFITS in the sans at weight 400 and +.34em, optically aligned so BENEFITS spans the BRIDGE width. The serif and the sans never swap between the two words.

*Substitution flagged:* no licensed brand font files were supplied. Cormorant Garamond and Geist (both Google Fonts) stand in. Send real files and swap `tokens/fonts.css` for local `@font-face` rules.

### Spacing & layout
4px base; layouts use 16/24/32; sections breathe at 96px vertical. `--container-max: 1200px`, 40px page gutters, `--container-text: 720px` for long-form. Header is sticky and veiled; sidebars are fixed-width 236px. Generous white space is the credibility signal — density is reserved for tables, where it reads as rigour.

### Backgrounds
No photography-led hero. Three background treatments, and no others:

1. **Flat ground** — ink for statement sections and the portal sidebar; royal for a brand moment; paper or blush for everything else.
2. **Gradient field** (`GradientField`) — a deep base with soft blooms entering from a corner: light falling across a dark surface, not a band chart. **This is the one approved gradient in the system; everything else stays flat.** Five core fields: `dawn` (the default — covers, hero fields, title slides), `meridian` (section headers), `ember-dusk` (the one field carrying ember, once per document), `deep` (the workhorse, where type density is high), `first-light` (the light-ground field); plus six secondary fields, one per bloom hue. One bloom, two at most, each falling off through **four alpha stops** so its edge dissolves rather than ends; the bloom enters from a corner or an edge, never the centre, and the opposite corner stays darkest. A coarse monochrome **grain** sits over the whole field — screened on dark grounds, multiplied at roughly half strength on light ones. It gives the surface a tooth and kills the banding large soft gradients show on cheap displays. A field carries a lockup, a statement, or nothing — never body copy, a table, a form, a card, a button or a dialog, and never two fields in one view.
3. **The arch edge** (`ArchEdge`) — an arcade cut *out* of the bottom edge of a sheet, the way a postage stamp is perforated. What remains between the semicircles reads as piers; the run of them reads as a bridge crossing the foot of the page. A die-cut, not a decoration: bottom edge only, once per surface, continuous edge to edge. 11px radius with an 8px gap gives a 30px pitch — never close the gap, or the piers come to a point and the run reads as teeth.

No repeating patterns, no photographic textures, no hand-drawn illustration. **Grain is permitted on a gradient field and nowhere else** — not on paper, not on a card, not behind type.

### Borders, cards, elevation
Hairlines do the work: `rgba(19,28,45,.10)` default, `.16` on controls, `.28` for strong. Cards are `paper-000`, 8px radius, 1px hairline, `--shadow-1` (almost invisible: `0 1px 1px/.04` + `0 1px 3px/.05`). Hover on an interactive card lifts to `--shadow-2`; nothing ever exceeds `--shadow-3` (dialogs). Never a card with a coloured left border only. Never a card without a hairline.

### Radii
3px (badges, checkboxes) · 5px (buttons, inputs) · 8px (cards, callouts) · 12px (dialogs) · 18px (large plates) · pill **only** for `Tag`. Corners are tight — soft-but-square, not friendly-rounded.

### Interaction
- **Hover:** one step darker on fills (`navy-800 → navy-700`), `paper-50` wash on secondary/ghost, border `.16 → .28`. Never opacity fades on buttons.
- **Press:** `translateY(0.5px)` and the shadow drops. No scale, no ripple.
- **Focus:** 3px Navy ring at 22% (`--ring-focus`) plus the border going solid `navy-500`.
- **Disabled:** 42% opacity, no shadow, `not-allowed`.

### Motion
80ms instant · 140ms hover · 220ms toggles/tabs · 420ms dialogs · 700ms scroll reveals (6px rise + fade, once). Easing is `cubic-bezier(.16,1,.3,1)` for entrances. **Nothing bounces, springs, or overshoots** — a spring animation in a compliance product reads as a toy. `prefers-reduced-motion` zeroes every duration.

### Transparency & blur
Exactly two uses: the sticky header (`rgba(250,246,240,.86)` + `saturate(140%) blur(14px)`) and the dialog scrim (Navy 950 at 42% + the same veil). Never blurred cards, never frosted panels as decoration.

### Imagery
When photography is used it is cool-toned, architectural, and unpeopled — concrete, glazing, plan drawings, machine floors — closer to the Meridian reference than to stock "smiling team" benefits imagery. Never warm-filtered lifestyle photography. Never illustration of people. If there is no real photograph, use flat Navy or an arc field instead; an empty field beats a stock image.

---

## ICONOGRAPHY

- **Set:** [Lucide](https://lucide.dev) 0.544, loaded from jsDelivr and masked to `currentColor` by the `Icon` component. *Substitution flagged:* no proprietary Bridge icon set was supplied; Lucide was chosen for its even, geometric, single-weight stroke — the closest match to the reference grotesques. Lucide's native stroke is 2px; if you commission a real set, target 1.5px at 24px.
- **No SVGs were hand-drawn for this system**, and none should be. If you need a glyph that isn't in Lucide, ask for it rather than drawing it.
- **Sizes:** 12px inside badges, 14–15px inline in buttons, 16–18px in lists and nav, 20px maximum. Icons never appear larger than 20px — no icon-as-illustration, no icon circles, no coloured icon tiles.
- **Colour:** icons inherit text colour. The only exception is a status icon inside a `Badge`/`Callout`, which takes the status foreground.
- **Approved core glyphs:** `shield-check` (substantiation), `file-text` (documents), `scale` (rulings/law), `landmark` (IRS/entity), `stethoscope` (care), `chart-line` (outcomes), `users` (census), `lock`, `check`, `circle-check`, `arrow-right`, `chevron-down`, `chevron-right`, `external-link`, `download`, `upload`, `search`, `info`, `alert-triangle`, `x`.
- **Emoji are never used as icons.** Unicode is used only for typographic marks (§ · — ™).
### Section markers

Two icon registers exist and **they do not mix.** Above are the inline Lucide glyphs. The other is `BrandMarker`: three pieces of custom art — **substantiation** (the shield and check — audit defence, and any documented encounter), **census** (the people, riding the primary CTA where the employee is addressed personally), and **the bridge** (the mechanism itself). All three are built on the coin's own construction — same ring, same stroke weight, same square artboard — so a marker and the mark sit on one baseline with no adjustment. They are section markers: never below 48px, never inside a filled tile, never re-coloured stroke by stroke. Where a section needs a marker the three don't cover, a Lucide glyph inside a 2px ring at the same diameter is a **stand-in, not a peer** — anything used repeatedly should be commissioned as custom art.

### The mark

**The Bridge Coin.** The mark begins with two letter B's — one for Bridge, one for Benefits — turned to face each other, so their bowls become arches and their stems become piers: the geometry of a structure built to carry weight. One vector, monoline, always circular. It ships from `assets/` and is rendered by `Wordmark`. It is normally **one flat colour**, with one expansion, below.

- **Three approved lockups, all shipping as vectors:** `horizontal` (the default — nav, letterhead, decks, signatures), `stacked` (covers, cards, square formats, page feet — coin centred over the wordmark, ratio 0.967), `coin` alone (only where the name is already set nearby — app icon, apparel, seals). A fourth render, `wordmark`, is the wordmark on its own, for separated placement only. `size` always means the height of the mark's **type**, so BRIDGE reads at the same cap height on every lockup — the stacked mark scales to 3.16× it, because the coin and the gap sit above the type.
- **A gradient may fill the coin, and only when the coin stands alone as the bug.** `tone="field-gradient"` on a light ground, `tone="ember-gradient"` on a dark one, applied to the whole mark at once, corner to corner — never stroke by stroke, never reversed inside the ring, never twice in one view. Never on the horizontal or stacked lockup, and never on the wordmark. The ember fill is the one place ember touches the mark, and it counts as the view's single ember element.
- **Separated placement.** The bug may be lifted off the lockup and set on its own — a corner, a spine, the head of a page — with `lockup="wordmark"` elsewhere in the same view. Separated, the wordmark carries no coin of its own: **one mark per view, never two.**
- **Clearspace** equals half the coin's diameter on all four sides. Nothing enters it.
- **Minimum size** 24px on screen, 8mm in print. Below that the inner arches close up.
- **Never:** a second colour inside the ring · a drop shadow · stretching, rotating or re-weighted strokes · the coin on a photograph without a solid plate · a second circle, square or tile around it · Title Case or lowercase BRIDGE · a gradient fill on a lockup · a coin beside a separated wordmark · an ember gradient on a light ground.

---

## Index

**Root**
- `styles.css` — the entry point consumers link. `@import` lines only.
- `thumbnail.html` — homepage tile.
- `SKILL.md` — Agent Skills wrapper.
- `readme.md` — this file.

**`assets/`** — the brand vectors: `bridge-coin.svg`, `bridge-lockup-horizontal.svg`, `bridge-lockup-stacked.svg`, `bridge-wordmark.svg` (each with a `-currentcolor` variant where useful), and the three markers `icon-substantiation.svg`, `icon-census.svg`, `icon-bridge.svg`. Referenced through mask tokens in `tokens/assets.css`, so paths resolve for consuming projects without rewriting.

**`tokens/`** — `fonts.css` (Cormorant Garamond + Geist via Google Fonts), `colors.css`, `typography.css`, `spacing.css`, `elevation.css`, `motion.css`, `assets.css` (brand-vector mask tokens), `fields.css` (the five gradient fields + arch geometry), `base.css` (element resets + `.br-*` utility classes).

**`guidelines/`** — specimen cards: Royal / Ink / Paper / Ember & blooms / Secondary blooms / Status / Approved surface pairings · The Bridge Coin / Iconography / Gradient fields / The arch edge / **Claims discipline** / **Retired, and what replaced it** · Display / Headings / Body / Mono / Scale reference · Spacing scale / Spacing in use / Radii & elevation · Interaction states / Motion.

**`components/`** — 25 components in six groups:

| Group | Components |
| --- | --- |
| `brand/` | **Wordmark**, **BrandMarker**, **GradientField**, **ArchEdge**, **Icon** |
| `core/` | **Button**, **IconButton**, **Card**, **Badge**, **Tag**, **Stat**, **Callout**, **DataTable** |
| `evidence/` | **Mechanism**, **ResourcePack** |
| `forms/` | **Input**, **Select**, **Checkbox**, **Radio**, **Switch** |
| `navigation/` | **Tabs**, **Breadcrumb** |
| `feedback/` | **Dialog**, **Toast**, **Tooltip** |

Each has a `.d.ts` props contract and a `.prompt.md` usage note; each directory has one `@dsCard` HTML showing its states.

**Intentional additions** (no source defined an inventory, so a standard set was authored): `Icon` wraps the Lucide glyph set; `Stat`, `Callout` and `DataTable` exist because substantiated figures, cited evidence and reconcilable tables are the brand's core content types, not optional extras. `Mechanism` and `ResourcePack` were added after the Phase 01 document: the first because a savings figure must never appear without the process that produced it, the second because the strategy is to arm the CPA rather than bypass them.

---

## Revision log

### rev. 07.2026 — revised against the Bridge Brand Manual

The manual is now the source of truth for everything visual. What changed, and why:

- **A real mark exists.** The type-only lowercase lockup is void, replaced by the Bridge Coin and its three approved lockups. `assets/` now holds the vectors; `Wordmark` renders them as single-colour masks.
- **Royal `#1F3168` is the brand colour; navy became ink.** Navy-as-primary is retired — it now carries text and dark surfaces only. Every ramp was renamed (`--navy-*` → `--ink-*` / `--royal-*`).
- **Clay and vault burgundy are retired.** Ember `#E3753D` is the single accent, with ink type on it, always.
- **Cormorant Garamond joins Geist.** The serif takes the wordmark, display and h1/h2 at positive tracking; Geist keeps h3 down, body, UI and mono.
- **Gradient fields are now the one approved gradient** — five named fields, replacing the mint arc field and the blanket no-gradients rule.
- **`SpanRule` → `ArchEdge`.** The single raised arc is superseded by the arcade cut out of the sheet's bottom edge.
- **`BrandMarker` added** for the three custom section markers, with the ring + Lucide pattern as an explicit stand-in.
- **New cards:** The Bridge Coin, Iconography, Gradient fields, The arch edge, Royal, Ink, Ember & blooms, and a Retired table so nothing retired quietly reappears.

### rev. 07.2026b — the manual's later revision

The manual was revised again after the first alignment pass. Everything below follows it; nothing here was decided locally.

- **The colour register was re-cut.** Royal moved from a saturated blue to the manual's muted steel-navy (`royal-800` `#1F3168`, `royal-500` `#5A64C0` cobalt) and paper went warmer (`paper-100` `#F9EEDD`, blush `#F1DCCB`). Every ramp, card, template and kit screen follows.
- **Six secondary blooms added, and the flat palette closed.** Verdigris, harbour, iris, brass, clay rose and slate mist exist only as gradient fields — `--bloom-*` for the hue, `--field-*` for the field it grounds. No new flat colours will be added; the palette extends only as blooms.
- **Blooms now fall off through four alpha stops**, so a bloom's edge dissolves instead of ending. `meridian` and `first-light` took new base ramps.
- **Grain arrived, on fields only.** A coarse monochrome grain over the whole field — screened on dark grounds, multiplied at half strength on light ones. The old blanket "no grain" rule is retired; grain is still forbidden on paper, cards and behind type.
- **The coin may take a gradient — as the bug alone.** `tone="field-gradient"` / `"ember-gradient"` on `lockup="coin"`, with separated placement and the one-mark-per-view rule now stated.
- **`bridge-wordmark.svg` added** and `lockup="wordmark"` with it; the stacked lockup now renders the vector rather than live type, so the specified tracking cannot drift.
- **New card:** Secondary blooms.
- **The stacked lockup ships as artwork.** It was previously assembled from the coin plus live type, so its tracking could drift; it is now `bridge-lockup-stacked.svg`, composed from the official coin and wordmark at the artwork's own proportions (coin 47% of the lockup width, gap 0.64 of the coin's diameter). `bridge-wordmark.svg` was also re-cut to hold only the wordmark paths rather than the full lockup behind a clipped viewBox.
- **Lockups applied to both templates.** The marketing page keeps the horizontal lockup in the header with clearspace, and gains an ink foot carrying the stacked lockup centred over a single mono line, with the arch edge cut out of the sheet's bottom. The portal sidebar's lockup moves from `sm` to `md` with clearspace and a hairline beneath it, so the identity reads as the masthead it is.

**Not from the manual, decided here:** the intermediate ramp steps (the manual names seven flat colours; a system needs full ramps), `ink-300` as the one muted text on dark, and `Button variant="ember"` replacing `variant="clay"`. Contrast ratios are carried over from the manual's own measurements.

### Earlier — revised against Phase 01, Strategic Foundation Changes from the first build, which worked from the written brief alone:

- **Palette moved from Harbor teal to Navy.** Cream and burgundy are unchanged; the freed teal now carries the *filed / informational* status colour. Navy reads fiduciary where teal read clinical, and the audience that matters most is fiduciary.
- **Product renamed throughout** to Fixed Indemnity Benefit Plan. "Participatory wellness plan" was wrong and is now a forbidden phrase — Champ Healthplan's semantic games around exactly this wording are a competitive liability, not a model.
- **Strategy is now in the system**, not inferred: mission, UVP, the three pillars, the four differentiators, the competitive set.
- **Claims discipline card** added, with the three approved figures, the two forbidden ones, and the unapproved-claim convention.
- **`Mechanism`** added — figures now ship paired with their mechanism.
- **`ResourcePack`** added — ungated CPA documents, no email capture.
- **Velo firewall** written down as a rule.

**Decided without an answer on the form** (say the word and any of these change): employer/CPA-first IA; figures always paired with mechanism; no multilingual UI for now (noted below as a gap); a `Citation` component and a legal-protection card were built and then removed as unselected — `Callout tone="legal"` and `Stat.footnote` already carry citations.

**Known gaps.** The twelve kit screens are on the new palette, type and motifs, but their *copy* still dates from the first build — headlines, stat framing and competitive positioning need a pass against the Phase 01 document, and the employee-facing section the strategy calls for does not exist yet in the website kit. The multilingual requirement (bilingual telemedicine, 60+ languages) has no UI expression; when it is wanted, it belongs in the top bar of employee surfaces, not the footer. Outstanding from the manual's own list: real font files, a simplified coin cut for favicon and embroidery, and the suspension-bridge glyph as vector.

**`ui_kits/`**
- `website/` — bridgebenefits.com: home, how it works, evidence library, estimator, why us. See its README.
- `portal/` — employer portal: overview, census, substantiation, documents, reports. See its README.

**`templates/`** — starting folders consuming projects can copy: `marketing-page/` (dawn gradient-field hero, stat strip, evidence callouts, ember-dusk closing CTA) and `portal-screen/` (sidebar shell, breadcrumb top bar, stat row, activity table). Each loads the system through its own `ds-base.js` — one line to repoint in a consuming project.

**`uploads/`** — the four reference brand images supplied with the brief.
