/** Immediate-effect toggle. Use only where the change applies without a save step. */
export interface SwitchProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?: React.ReactNode;
  description?: string;
}
export function Switch(props: SwitchProps): JSX.Element;
