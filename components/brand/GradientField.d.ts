export interface GradientFieldProps {
  /** Core fields: dawn is the default (covers, hero fields, title slides) · meridian for section headers · ember-dusk once per document, for closings and back covers · deep where type density is high · first-light for light-ground sections. Secondary fields ground their own hue — verdigris (evidence, substantiation) · harbour (data-heavy headers, reports) · iris · brass (seals, certificates, the audit file) · clay-rose (employee-facing) · slate-mist (long display type). One secondary per field, never in the same view as ember. @default "dawn" */
  field?: "dawn" | "meridian" | "ember-dusk" | "deep" | "first-light" | "verdigris" | "harbour" | "iris" | "brass" | "clay-rose" | "slate-mist";
  children?: React.ReactNode;
  minHeight?: number | string;
  /** Cut the arch edge out of the field's bottom edge. @default false */
  arch?: boolean;
  /** The coarse grain overlay. Fields only — never on paper, a card, or behind type. @default true */
  grain?: boolean;
  /** @default "80px 64px 96px" */
  padding?: string;
  style?: React.CSSProperties;
}
export function GradientField(props: GradientFieldProps): JSX.Element;
