export interface WordmarkProps {
  /** The height of the mark's type — sm 22 · md 32 · lg 48 · xl 72 — so BRIDGE reads at the same cap height on every lockup. `horizontal`, `wordmark` and `coin` are that tall; `stacked` scales to 3.16× it (the coin and the gap sit above the type), so `md` is a 98×101 stack and `xl` a 220×228 one. @default "md" */
  size?: "sm" | "md" | "lg" | "xl";
  /** Single colour, always — except the two gradient fills, which are only legal on `lockup="coin"` (the bug standing alone): field-gradient on a light ground, ember-gradient on a dark one. Ignored on every other lockup. @default "ink" */
  tone?: "ink" | "inverse" | "royal" | "ember" | "field-gradient" | "ember-gradient";
  /** horizontal is the default (nav, letterhead, decks); stacked for covers, cards and square formats; coin only where the name is already set nearby (app icon, apparel, seals); wordmark for separated placement, where the bug sits elsewhere in the same view — one mark per view, never two. @default "horizontal" */
  lockup?: "horizontal" | "stacked" | "coin" | "wordmark";
  style?: React.CSSProperties;
}
export function Wordmark(props: WordmarkProps): JSX.Element;
