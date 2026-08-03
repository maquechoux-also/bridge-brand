/** Path trail for deep document and portal views. */
export interface BreadcrumbItem { label: string; href?: string }
export interface BreadcrumbProps { items?: BreadcrumbItem[]; style?: React.CSSProperties }
export function Breadcrumb(props: BreadcrumbProps): JSX.Element;
