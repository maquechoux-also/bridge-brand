export interface BrandMarkerProps {
  /** The three custom markers: substantiation (the shield and check — audit defence, and any documented encounter) · census (the people — rides the primary CTA, where the employee is addressed personally) · bridge (the mechanism itself). Any other name falls back to the ring + Lucide stand-in pattern. @default "substantiation" */
  name?: "substantiation" | "census" | "bridge" | string;
  /** Never below 48. @default 88 */
  size?: number;
  /** Single colour, always. @default "ink" */
  tone?: "ink" | "inverse" | "royal" | "ember";
  /** Lucide glyph for the ring fallback, when `name` is not one of the three. */
  glyph?: string;
  style?: React.CSSProperties;
}
export function BrandMarker(props: BrandMarkerProps): JSX.Element;
