/** Hover hint. For anything longer than a phrase, use Callout instead. */
export interface TooltipProps {
  label: string;
  children?: React.ReactNode;
  /** @default "top" */
  placement?: "top" | "bottom";
  style?: React.CSSProperties;
}
export function Tooltip(props: TooltipProps): JSX.Element;
