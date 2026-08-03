/**
 * Evidence, caution, and legal-footing blocks — the brand's credibility workhorse.
 * @startingPoint section="Core" subtitle="Note, evidence, caution and legal callouts" viewport="700x300"
 */
export interface CalloutProps {
  children?: React.ReactNode;
  /** @default "note" */
  tone?: "note" | "evidence" | "caution" | "legal";
  title?: string;
  /** Mono uppercase source line, e.g. "IRC §125 · Rev. Rul. 2002-3". */
  citation?: string;
  style?: React.CSSProperties;
}
export function Callout(props: CalloutProps): JSX.Element;
