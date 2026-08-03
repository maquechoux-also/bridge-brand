/** Square icon-only control. Always requires an accessible label. */
export interface IconButtonProps {
  /** Lucide icon id. */
  name: string;
  /** Accessible label; also the tooltip. */
  label: string;
  /** @default "ghost" */
  variant?: "ghost" | "outline" | "solid";
  /** @default "md" */
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  onClick?: (e: React.MouseEvent) => void;
  style?: React.CSSProperties;
}
export function IconButton(props: IconButtonProps): JSX.Element;
