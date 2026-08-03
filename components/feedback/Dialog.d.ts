/** Modal for confirmations and short forms. Scrim is Navy at 42% with a light blur. */
export interface DialogProps {
  /** @default true */
  open?: boolean;
  title?: string;
  eyebrow?: string;
  children?: React.ReactNode;
  /** Action row, right-aligned. */
  footer?: React.ReactNode;
  onClose?: () => void;
  /** Max width in px. @default 520 */
  width?: number;
  style?: React.CSSProperties;
}
export function Dialog(props: DialogProps): JSX.Element | null;
