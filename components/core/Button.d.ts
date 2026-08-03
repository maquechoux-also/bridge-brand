/**
 * Primary action control. Square-ish 5px radius, hairline borders, no gradients.
 * @startingPoint section="Core" subtitle="Buttons in every variant and size" viewport="700x200"
 */
export interface ButtonProps {
  children?: React.ReactNode;
  /** primary = royal fill (the brand action) · inverse = paper fill with ink type, for use ON royal or a gradient field · ember carries the view's one accent and is limited to a single CTA per page. @default "primary" */
  variant?: "primary" | "secondary" | "ghost" | "ember" | "inverse";
  /** @default "md" */
  size?: "sm" | "md" | "lg";
  /** Lucide icon id rendered before the label. */
  icon?: string;
  /** Lucide icon id rendered after the label. */
  iconRight?: string;
  disabled?: boolean;
  /** Renders an anchor instead of a button. */
  href?: string;
  onClick?: (e: React.MouseEvent) => void;
  style?: React.CSSProperties;
}
export function Button(props: ButtonProps): JSX.Element;
