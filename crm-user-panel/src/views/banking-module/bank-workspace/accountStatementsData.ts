export interface AccountStatement {
  id: string;
  title: string;
  period: string;
  status: "preview" | "ready";
}

// Shared by accountStatements.tsx (standalone page) and the StatementsModal in
// bankWorkspaceModal.tsx (both render the same Operating Account statement list).
export const ACCOUNT_STATEMENTS: AccountStatement[] = [
  {
    id: "jul-2026",
    title: "July 2026 Statement",
    period: "Jul 1 – Jul 21, 2026 · In progress",
    status: "preview",
  },
  {
    id: "jun-2026",
    title: "June 2026 Statement",
    period: "Jun 1 – Jun 30, 2026",
    status: "ready",
  },
  {
    id: "may-2026",
    title: "May 2026 Statement",
    period: "May 1 – May 31, 2026",
    status: "ready",
  },
];
