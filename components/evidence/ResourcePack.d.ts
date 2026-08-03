export interface ResourceItem {
  /** Document title, sentence case. Name what it proves, not what it is. */
  name: string;
  /** Mono meta line: format, length, review date. e.g. "PDF · 14 pp · reviewed Jan 2026". */
  meta?: string;
  href?: string;
  /** Lucide glyph. @default "file-text" */
  icon?: string;
  /** Link label. @default "Download" */
  action?: string;
}
export interface ResourcePackProps {
  items: ResourceItem[];
  /** @default "For your CPA" */
  eyebrow?: string;
  title?: string;
  body?: string;
  /** The commitment that removes the risk of asking — e.g. "No form, no call, nothing needs your signature." */
  footnote?: string;
  /** @default "paper" */
  tone?: "paper" | "inverse";
  style?: React.CSSProperties;
}
export function ResourcePack(props: ResourcePackProps): JSX.Element;
