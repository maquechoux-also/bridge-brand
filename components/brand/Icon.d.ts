/** Lucide glyph, masked to currentColor. Intentional addition: Bridge has no proprietary icon set. */
export interface IconProps {
  /** Kebab-case Lucide icon id, e.g. "shield-check". */
  name: string;
  /** Square size in px. @default 18 */
  size?: number;
  /** Override the fill; defaults to currentColor. */
  strokeTone?: string;
  style?: React.CSSProperties;
}
export function Icon(props: IconProps): JSX.Element;
