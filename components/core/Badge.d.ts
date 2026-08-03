/** Small status marker. Square 3px radius — badges are stamps, not pills. */
export interface BadgeProps {
  children?: React.ReactNode;
  /** @default "neutral" */
  tone?: "neutral" | "verified" | "pending" | "risk" | "info" | "royal";
  /** Lucide icon id. */
  icon?: string;
  style?: React.CSSProperties;
}
export function Badge(props: BadgeProps): JSX.Element;
