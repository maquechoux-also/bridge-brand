export interface MechanismStep {
  /** The action, in plain language. Sentence case. */
  label: string;
  /** One or two sentences. What happens, and who does it. */
  body: string;
  /** Optional figure produced at this step. Mono and tabular; only if substantiated. */
  figure?: string;
}
export interface MechanismProps {
  steps: MechanismStep[];
  title?: string;
  /** The limit or caveat, in the same view as the explanation. */
  caption?: string;
  /** @default "paper" */
  tone?: "paper" | "inverse";
  style?: React.CSSProperties;
}
export function Mechanism(props: MechanismProps): JSX.Element;
