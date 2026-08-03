/** Single-choice control within a named group. */
export interface RadioProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?: React.ReactNode;
  description?: string;
}
export function Radio(props: RadioProps): JSX.Element;
