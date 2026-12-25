export interface AccountMappingRow {
  glCode: string;
  glName: string;
  status: "Synced" | "Unmapped";
  targetIcon: string;
  targetLabel: string;
}

export const ACCOUNT_MAPPINGS: AccountMappingRow[] = [
  {
    glCode: "4010",
    glName: "Sales Revenue",
    status: "Synced",
    targetIcon: "icon-network",
    targetLabel: "Stripe: Revenue — SaaS",
  },
  {
    glCode: "6210",
    glName: "Cloud Infrastructure",
    status: "Synced",
    targetIcon: "icon-network",
    targetLabel: "QuickBooks: Software & Hosting",
  },
  {
    glCode: "6410",
    glName: "Payroll Expense",
    status: "Unmapped",
    targetIcon: "icon-triangle-alert",
    targetLabel: "Unmapped",
  },
];
