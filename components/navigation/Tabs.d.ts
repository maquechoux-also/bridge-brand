/**
 * Section switcher — underline for page level, segmented for in-card level.
 * @startingPoint section="Navigation" subtitle="Underline and segmented tab bars" viewport="700x160"
 */
export interface TabItem { value: string; label: string; count?: number }
export interface TabsProps {
  items?: TabItem[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** @default "underline" */
  variant?: "underline" | "segmented";
  style?: React.CSSProperties;
}
export function Tabs(props: TabsProps): JSX.Element;
