# Bridge Benefits — Brand System

**`tokens/` is the single source of truth for this brand system.** Changes require a PR.
Everything else here — the manual, the wireframes, the components, the UI kits — is
**derived** from it and is regenerated after changes land.
**Do not edit brand values anywhere else.**

`DESIGN.md` is the source of truth for *why*. `tokens/` is the source of truth for *what*.
When the two disagree, that is a bug — open an issue, don't pick one.

---

## What's here

| Path | What it is | Who edits it |
| --- | --- | --- |
| `tokens/` | **Canonical.** 9 CSS files + `styles.css` entry point. Every colour, type step, space, radius, shadow, duration, gradient field. | PR only |
| `DESIGN.md` | Canonical rationale, content law, claims discipline, usage rules. | PR only |
| `assets/` | Brand vectors — coin, three lockups, wordmark, three brand markers. | PR only |
| `components/` | 25 React components in 6 groups. Each has a `.d.ts` props contract and a `.prompt.md` usage note. | Derived |
| `guidelines/` | Specimen cards — one HTML card per rule. Visual reference. | Derived |
| `ui-kits/` | Two reference builds: `website/`, `portal/`. | Derived |
| `templates/` | Marketing page and portal screen starting points. | Derived |
| `brand-manual/` | The brand standards manual. `source/` is Claude Design working files; `index.html` is the standalone export you actually open. See its README. | Derived |
| `wireframes/` | Website wireframes. **In progress — not a design.** Same source/export split as the manual. | Derived |
| `DRIFT.md` | Known inconsistencies and the fix list. Read before you touch anything. | Living |

## Checking it works

Open `tokens/preview.html` — every field, mark and colour ramp, plain HTML, one stylesheet
link, no build step. Serve the folder rather than using `file://` or SVG masks will be
blocked: `python3 -m http.server 8000` from the repo root.

## Using the tokens

Link one file. It `@import`s the rest.

```html
<link rel="stylesheet" href="tokens/styles.css">
```

Two tiers, and the rule is absolute:

- **Primitives** — `--royal-800`, `--ink-900`, `--space-7`, `--radius-md`. Raw values.
- **Semantics** — `--surface-page`, `--text-body`, `--action-primary-bg`, `--border-hairline`.

**Components reference semantics only.** Reaching past a semantic to a primitive is how a
system dies: the day royal shifts, every component that hardcoded `--royal-800` has to be
found by hand. If a semantic you need doesn't exist, add one in a PR — don't route around it.

Never a raw hex in a component. Never a raw `px` where a `--space-*` exists.

## Rules that are not style preferences

These are in `DESIGN.md` in full. They are here because they get broken most:

- **Seven flat colours, and the set is closed.** Royal, ink, paper, graphite, ember, plus
  status. The palette extends *only* as bloom hues inside a gradient field.
- **Bloom hues are not colours.** Never a flat fill, button, badge, border, type colour or
  chart series. Only ever a bloom layer inside a gradient field.
- **One ember per view.** A CTA *or* a figure, never both. Ember always takes ink type —
  paper on ember is 2.9:1 and is the most common misuse in the system.
- **Gradient fields are the one approved gradient.** Use `var(--field-*)`. Never hand-roll one.
- **Grain lives on a field and nowhere else.**
- **No claim without a citation.** `Stat` requires a `footnote` for this reason.
- **Velo is never named, linked, or visually associated on any Bridge surface.** Asset
  protection, not preference.

## Fonts — read before you ship anything

`tokens/fonts.css` currently loads **Cormorant Garamond** and **Geist** from Google Fonts as
**substitutes**. No licensed brand font files have been supplied. When real files arrive,
replace the `@import` with local `@font-face` rules and commit the files here — after
checking the licence permits redistribution in a repo.

Lucide 0.544 stands in for a commissioned icon set on the same basis.

## Working in Claude Design

Claude Design is a **consumer** of this repo, not the keeper of it.

1. Clone this repo.
2. From the repo directory, run Claude Code and add the design MCP server:
   `claude mcp add --scope user --transport http claude-design https://api.anthropic.com/v1/design/mcp`
3. `/design-login`
4. **`/design-sync` against this repo before every session.**

Skipping step 4 means generating against a stale system, which is exactly how the drift in
`DRIFT.md` happened. New Claude Design projects also inherit the *organisation* design system
by default — that is a second source of truth sitting upstream of this repo. Sync first, and
say explicitly in the prompt that repo tokens override anything inherited.

## What does not live here

Source art (`.ai`, `.psd`, After Effects projects), raw video, and print-resolution masters.
Git handles binaries badly and history never shrinks. Those live in Drive; link them from
`_source/`.

## Versioning

`tokens/` is tagged. The manual footer carries the same version. If the PDF on someone's
desktop says `v1.4` and the tag says `v1.6`, their copy is stale — that's the whole point of
the stamp.
