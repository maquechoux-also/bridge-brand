/**
 * Figure + claim + source. Every Bridge number carries its footnote.
 * @startingPoint section="Core" subtitle="Substantiated figure with source footnote" viewport="700x180"
 */
export interface StatProps {
  /** The figure, pre-formatted (e.g. "$573", "18%"). */
  value: string;
  /** What the figure means, in plain language. */
  label: string;
  /** Source or method note — required for any external claim. */
  footnote?: string;
  /** @default "ink" */
  tone?: "ink" | "inverse";
  /** @default "left" */
  align?: "left" | "center";
  style?: React.CSSProperties;
}
export function Stat(props: StatProps): JSX.Element;
