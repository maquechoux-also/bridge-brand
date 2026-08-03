# Brand standards manual

## Two kinds of file here, and they are not interchangeable

**`source/*.dc.html`** — Claude Design working files. These reference `../../tokens/`, so
they stay on-system, and they are what you open **in Claude Design** to edit.

**They do not open in a browser.** They are wrapped in `<x-dc>`, depend on a React runtime
Claude Design injects, and compute their gradients from a `{{ cssVars }}` template at render
time. Double-clicking one gives you unstyled text. That is expected, not a bug.

**`index.html`** — the standalone export. This is the file people actually open. It has no
runtime dependency and no build step. **It does not exist yet** — see below.

## Regenerating index.html

The standalone export inlines its values, so it is a *snapshot*, not a live consumer of
`tokens/`. Order matters:

1. Push this repo.
2. In Claude Code from the repo root, run `/design-sync` so Claude Design picks up the
   canonical rev-2 tokens. **Do not skip this** — export before syncing and you ship the
   rev-1 gradients.
3. In Claude Design, open the manual project → **Export → Export as standalone HTML**.
4. Save it here as `index.html` and commit.
5. Export a PDF the same way for people who won't open a repo.

Re-run this whenever `tokens/` changes. The manual is derived; it is never the source.

## Checking the tokens themselves

`../tokens/preview.html` renders every field, mark and colour ramp in a plain browser with a
single stylesheet link. If that page looks right, the system is sound and any problem is in
the consuming document.
