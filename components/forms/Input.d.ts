/**
 * Single-line text field with label, hint and error states.
 * @startingPoint section="Forms" subtitle="Text fields with labels, hints and errors" viewport="700x260"
 */
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  /** Helper text below the field. */
  hint?: string;
  /** Replaces the hint and turns the border red. */
  error?: string;
  /** Mono prefix inside the field, e.g. "$". */
  prefix?: string;
  /** Mono suffix inside the field, e.g. "/mo". */
  suffix?: string;
  /** Lucide icon id shown at the field start. */
  icon?: string;
  /** @default "md" */
  size?: "sm" | "md" | "lg";
}
export function Input(props: InputProps): JSX.Element;
