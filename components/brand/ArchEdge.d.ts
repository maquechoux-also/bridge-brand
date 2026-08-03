export interface ArchEdgeProps {
  children?: React.ReactNode;
  /** Any flat brand ground, or a gradient field. @default "var(--ink-900)" */
  background?: string;
  /** Arch radius in px. @default 11 */
  radius?: number;
  /** Flat pier width between arches. Never 0 — the semicircles must not touch. @default 8 */
  gap?: number;
  /** Top corner radius. Never combine with a rounded BOTTOM corner. @default 8 */
  radiusTop?: number;
  /** Include ~16px extra bottom padding so type never sits inside an arch. @default "26px 26px 40px" */
  padding?: string;
  style?: React.CSSProperties;
}
export function ArchEdge(props: ArchEdgeProps): JSX.Element;
