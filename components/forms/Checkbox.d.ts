/** Square checkbox with optional description line. */
export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?: React.ReactNode;
  /** Secondary line under the label. */
  description?: string;
}
export function Checkbox(props: CheckboxProps): JSX.Element;
