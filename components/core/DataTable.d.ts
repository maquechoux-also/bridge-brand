/** Hairline data table with mono numerics. Used for plan, census and savings data. */
export interface DataTableColumn {
  key: string;
  label: string;
  align?: "left" | "right" | "center";
  /** Render this column in tabular mono figures. */
  numeric?: boolean;
}
export interface DataTableProps {
  columns?: DataTableColumn[];
  rows?: Record<string, React.ReactNode>[];
  /** @default false */
  dense?: boolean;
  /** Mono uppercase caption above the header row. */
  caption?: string;
  style?: React.CSSProperties;
}
export function DataTable(props: DataTableProps): JSX.Element;
