/** Transient confirmation. Bridge never uses toasts for errors that need a decision. */
export interface ToastProps {
  title?: string;
  children?: React.ReactNode;
  /** @default "neutral" */
  tone?: "neutral" | "success" | "caution" | "error";
  onClose?: () => void;
  style?: React.CSSProperties;
}
export function Toast(props: ToastProps): JSX.Element;
