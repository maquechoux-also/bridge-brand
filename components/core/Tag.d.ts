/** Pill-shaped filter or metadata token. The only pill-radius element in the system. */
export interface TagProps {
  children?: React.ReactNode;
  /** Renders a remove affordance. */
  onRemove?: (e: React.MouseEvent) => void;
  /** @default false */
  selected?: boolean;
  onClick?: (e: React.MouseEvent) => void;
  style?: React.CSSProperties;
}
export function Tag(props: TagProps): JSX.Element;
