export interface ReconciliationPair {
  id: string;
  borderColorClass: string;
  surfaceClass: string;
  bankLabel: string;
  bankDate: string;
  bankAmount: string;
  ledgerLabel: string;
  ledgerDate: string;
  ledgerAmount: string;
  badgeClass: string;
  badgeText: string;
  showBadgeIcon: boolean;
  needsReview: boolean;
}

export const RECONCILIATION_PAIRS: ReconciliationPair[] = [
  {
    id: "pair-1",
    borderColorClass: "u-border-color-success-500",
    surfaceClass: "u-background-surface-sunken",
    bankLabel: "AWS Web Services",
    bankDate: "Jul 18, 2026",
    bankAmount: "-$12,480.00",
    ledgerLabel: "JE-08420 · Cloud Infrastructure",
    ledgerDate: "Jul 18, 2026",
    ledgerAmount: "$12,480.00",
    badgeClass: "badge-soft badge-success !text-[10.5px] whitespace-nowrap",
    badgeText: "Matched",
    showBadgeIcon: true,
    needsReview: false,
  },
  {
    id: "pair-2",
    borderColorClass: "u-border-color-warning-500",
    surfaceClass: "u-background-color-warning-50_border-1px-solid-color-warning-2",
    bankLabel: "STRIPE PAYOUT 8821X",
    bankDate: "Jul 21, 2026",
    bankAmount: "+$48,200.00",
    ledgerLabel: "JE-08421 · Sales Revenue",
    ledgerDate: "Jul 21, 2026",
    ledgerAmount: "$48,200.00",
    badgeClass: "badge-soft badge-success !text-[10.5px] whitespace-nowrap",
    badgeText: "98% match",
    showBadgeIcon: false,
    needsReview: true,
  },
  {
    id: "pair-3",
    borderColorClass: "u-border-color-success-500",
    surfaceClass: "u-background-surface-sunken",
    bankLabel: "Google Workspace",
    bankDate: "Jul 17, 2026",
    bankAmount: "-$1,240.00",
    ledgerLabel: "JE-08419 · Software Subscriptions",
    ledgerDate: "Jul 17, 2026",
    ledgerAmount: "$1,240.00",
    badgeClass: "badge-soft badge-success !text-[10.5px] whitespace-nowrap",
    badgeText: "94% match",
    showBadgeIcon: false,
    needsReview: false,
  },
  {
    id: "pair-4",
    borderColorClass: "u-border-color-success-500",
    surfaceClass: "u-background-surface-sunken",
    bankLabel: "Payroll – ADP",
    bankDate: "Jul 15, 2026",
    bankAmount: "-$84,600.00",
    ledgerLabel: "JE-08418 · Payroll Expense",
    ledgerDate: "Jul 15, 2026",
    ledgerAmount: "$84,600.00",
    badgeClass: "badge-soft badge-success !text-[10.5px] whitespace-nowrap",
    badgeText: "Matched",
    showBadgeIcon: true,
    needsReview: false,
  },
  {
    id: "pair-5",
    borderColorClass: "u-border-color-danger-500",
    surfaceClass: "u-background-color-danger-50_border-1px-solid-color-danger-200",
    bankLabel: "WIRE TRF 44821",
    bankDate: "Jul 14, 2026",
    bankAmount: "-$9,800.00",
    ledgerLabel: "JE-08417 · Unclassified Transfer",
    ledgerDate: "Jul 14, 2026",
    ledgerAmount: "$9,800.00",
    badgeClass: "badge-soft badge-warning !text-[10.5px] whitespace-nowrap",
    badgeText: "76% match",
    showBadgeIcon: false,
    needsReview: true,
  },
  {
    id: "pair-6",
    borderColorClass: "u-border-color-success-500",
    surfaceClass: "u-background-surface-sunken",
    bankLabel: "Customer Payment · Nova Retail",
    bankDate: "Jul 12, 2026",
    bankAmount: "+$22,400.00",
    ledgerLabel: "JE-08416 · Accounts Receivable",
    ledgerDate: "Jul 12, 2026",
    ledgerAmount: "$22,400.00",
    badgeClass: "badge-soft badge-success !text-[10.5px] whitespace-nowrap",
    badgeText: "Matched",
    showBadgeIcon: true,
    needsReview: false,
  },
  {
    id: "pair-7",
    borderColorClass: "u-border-color-success-500",
    surfaceClass: "u-background-surface-sunken",
    bankLabel: "Office Rent – July",
    bankDate: "Jul 10, 2026",
    bankAmount: "-$6,500.00",
    ledgerLabel: "JE-08415 · Facilities Expense",
    ledgerDate: "Jul 10, 2026",
    ledgerAmount: "$6,500.00",
    badgeClass: "badge-soft badge-success !text-[10.5px] whitespace-nowrap",
    badgeText: "Matched",
    showBadgeIcon: true,
    needsReview: false,
  },
];

export interface ApprovalQueueItem {
  id: string;
  bankLabel: string;
  ledgerRef: string;
  badgeClass: string;
  matchLabel: string;
  amount: string;
  date: string;
}

export const APPROVAL_QUEUE_ITEMS: ApprovalQueueItem[] = [
  {
    id: "approval-1",
    bankLabel: "STRIPE PAYOUT 8821X",
    ledgerRef: "JE-08421",
    badgeClass: "badge-soft badge-success !text-[10.5px]",
    matchLabel: "98% match",
    amount: "+$48,200.00",
    date: "Jul 21, 2026",
  },
  {
    id: "approval-2",
    bankLabel: "WIRE TRF 44821",
    ledgerRef: "JE-08417",
    badgeClass: "badge-soft badge-warning !text-[10.5px]",
    matchLabel: "76% match",
    amount: "-$9,800.00",
    date: "Jul 14, 2026",
  },
  {
    id: "approval-3",
    bankLabel: "Google Workspace",
    ledgerRef: "JE-08419",
    badgeClass: "badge-soft badge-success !text-[10.5px]",
    matchLabel: "94% match",
    amount: "-$1,240.00",
    date: "Jul 17, 2026",
  },
];
