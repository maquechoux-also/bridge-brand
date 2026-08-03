# UI kit — Bridge employer portal

The logged-in surface for an employer administrator (and, read-only, their CPA). Sidebar shell, five screens, all composed from design-system components.

| File | What it is |
| --- | --- |
| `index.html` | Shell + router. Sidebar switches screens. |
| (inlined in `index.html`) | `Sidebar` (Navy-950, audit-readiness block, account footer), `TopBar` (breadcrumb + title + actions), `Page`. |
| (inlined in `index.html`) | Four stats, wage-base bar chart with a projected tail, "nothing needs your signature" card, recent-activity table. |
| (inlined in `index.html`) | Filterable employee table with live search, status badges, upload toast, exception callout. |
| (inlined in `index.html`) | Monthly close log / method note / notification settings tabs, plus the audit-file dialog. |
| (inlined in `index.html`) | Document list with states, CPA access rail, versioning note. |
| (inlined in `index.html`) | Employer position and by-department tables with reconciliation note. |

**Note.** No product source (codebase or Figma) was supplied for the portal; these screens are an original expression of the brand system, not a recreation. Data is illustrative and labelled as such.
