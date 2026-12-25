export type LedgerEntryStatus = "Posted" | "Unposted" | "Flagged";
export type LedgerAccountType = "Assets" | "Liabilities" | "Equity" | "Revenue" | "Expenses";

export interface LedgerPulseStat {
  label: string;
  value: string;
  icon: string;
  valueColorClass?: string;
}

export const LEDGER_PULSE: LedgerPulseStat[] = [
  { label: "Total Entries", value: "4,812", icon: "icon-list-tree text-[12px]" },
  {
    label: "Total Debits",
    value: "$209.4K",
    icon: "icon-arrow-down-circle text-[12px] u-color-color-danger-600",
    valueColorClass: "u-color-color-danger-600",
  },
  {
    label: "Total Credits",
    value: "$212.7K",
    icon: "icon-arrow-up-circle text-[12px] u-color-color-success-600",
    valueColorClass: "u-color-color-success-600",
  },
  {
    label: "Unposted",
    value: "18",
    icon: "icon-clock text-[12px] u-color-color-warning-600",
    valueColorClass: "u-color-color-warning-600",
  },
  {
    label: "Flagged",
    value: "4",
    icon: "icon-flag text-[12px] u-color-color-danger-600",
    valueColorClass: "u-color-color-danger-600",
  },
];

export const STATUS_BADGE_CLASS: Record<LedgerEntryStatus, string> = {
  Posted: "badge-soft badge-success !text-[10px]",
  Unposted: "badge-soft badge-warning !text-[10px]",
  Flagged: "badge-soft badge-danger !text-[10px]",
};

export interface LedgerEntry {
  id: string;
  status: LedgerEntryStatus;
  iconChipClass: string;
  iconClass: string;
  accountCode: string;
  accountName: string;
  accountType: LedgerAccountType;
  memo: string;
  amountDisplay: string;
  amountColorClass: string;
  amountType: "Credit" | "Debit";
}

export interface LedgerDayGroup {
  label: string;
  entries: LedgerEntry[];
}

export const LEDGER_GROUPS: LedgerDayGroup[] = [
  {
    label: "Today · Jul 21, 2026",
    entries: [
      {
        id: "JE-08421",
        status: "Posted",
        iconChipClass: "icon-chip is-success size-10 shrink-0",
        iconClass: "icon-trending-up text-[16px]",
        accountCode: "4010",
        accountName: "Sales Revenue",
        accountType: "Revenue",
        memo: "July SaaS subscription batch",
        amountDisplay: "+$48,200.00",
        amountColorClass: "u-color-color-success-600",
        amountType: "Credit",
      },
      {
        id: "JE-08420",
        status: "Unposted",
        iconChipClass: "icon-chip is-warning size-10 shrink-0",
        iconClass: "icon-server text-[16px]",
        accountCode: "6210",
        accountName: "Cloud Infrastructure",
        accountType: "Expenses",
        memo: "AWS invoice – June usage",
        amountDisplay: "−$12,480.00",
        amountColorClass: "u-color-color-danger-600",
        amountType: "Debit",
      },
    ],
  },
  {
    label: "Yesterday · Jul 20, 2026",
    entries: [
      {
        id: "JE-08419",
        status: "Flagged",
        iconChipClass: "icon-chip is-danger size-10 shrink-0",
        iconClass: "icon-alert-triangle text-[16px]",
        accountCode: "2010",
        accountName: "Accounts Payable",
        accountType: "Liabilities",
        memo: "Vendor payment – Northstar Supplies",
        amountDisplay: "+$6,140.00",
        amountColorClass: "u-color-color-success-600",
        amountType: "Credit",
      },
      {
        id: "JE-08418",
        status: "Posted",
        iconChipClass: "icon-chip is-primary size-10 shrink-0",
        iconClass: "icon-users text-[16px]",
        accountCode: "1010",
        accountName: "Operating Cash",
        accountType: "Assets",
        memo: "Payroll run – Jul 15",
        amountDisplay: "−$142,600.00",
        amountColorClass: "u-color-color-danger-600",
        amountType: "Debit",
      },
    ],
  },
];

export type AuditTrailChange =
  | { type: "amount"; before: string; after: string }
  | { type: "status"; before: string; after: string; beforeBadgeClass: string; afterBadgeClass: string };

export interface AuditTrailEntry {
  id: string;
  avatarSrc: string;
  avatarAlt: string;
  actor: string;
  action: string;
  timestamp: string;
  change: AuditTrailChange;
  showRestore: boolean;
}

// Shared by ledgerAuditTrail.tsx (standalone page) and the LedgerAuditTrailModal in
// ledgerExplorerModal.tsx (both render the same JE-08421 history).
export const AUDIT_TRAIL_ENTRIES: AuditTrailEntry[] = [
  {
    id: "amount-edit",
    avatarSrc: "assets/img/avatar/avatar-20.jpg",
    avatarAlt: "Lena Novak avatar",
    actor: "Lena Novak",
    action: "edited the amount",
    timestamp: "Jul 21, 2026, 8:52 AM",
    change: { type: "amount", before: "$47,900.00", after: "$48,200.00" },
    showRestore: false,
  },
  {
    id: "status-change",
    avatarSrc: "assets/img/avatar/avatar-05.jpg",
    avatarAlt: "Sofia Reyes avatar",
    actor: "Sofia Reyes",
    action: "changed status",
    timestamp: "Jul 21, 2026, 9:10 AM",
    change: {
      type: "status",
      before: "Pending Approval",
      after: "Approved",
      beforeBadgeClass: "badge-soft badge-warning",
      afterBadgeClass: "badge-soft badge-success",
    },
    showRestore: true,
  },
];
