/**
 * Surface container: 8px radius, hairline border, near-flat shadow.
 * @startingPoint section="Core" subtitle="Card surfaces in all four tones" viewport="700x260"
 */
export interface CardProps {
  children?: React.ReactNode;
  /** @default "paper" */
  tone?: "paper" | "sunken" | "accent" | "inverse";
  /** @default "md" */
  padding?: "none" | "sm" | "md" | "lg";
  /** Adds hover elevation + pointer. @default false */
  interactive?: boolean;
  /** Mono uppercase kicker above the title. */
  eyebrow?: string;
  title?: string;
  style?: React.CSSProperties;
}
export function Card(props: CardProps): JSX.Element;
