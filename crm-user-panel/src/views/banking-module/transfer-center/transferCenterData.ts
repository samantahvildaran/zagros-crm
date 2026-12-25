export interface QuickSendPayee {
  name: string;
  account: string;
  initials: string;
}

export const QUICK_SEND_PAYEES: QuickSendPayee[] = [
  { name: "Northstar Supplies", account: "···· 8842", initials: "NS" },
  { name: "Meridian Property Group", account: "···· 2201", initials: "MP" },
  { name: "Aria Payroll Services", account: "···· 5510", initials: "AP" },
];

export interface LiveMetric {
  label: string;
  value: string;
  note: string;
  noteIcon?: string;
  noteClass: string;
  wrapClassName: string;
}

export const LIVE_METRICS: LiveMetric[] = [
  {
    label: "Sent Today",
    value: "$18,420",
    note: "6 transfers",
    noteIcon: "icon-arrow-up-right",
    noteClass: "u-color-color-success-600",
    wrapClassName: "p-4 border-e u-border-color-border-subtle",
  },
  {
    label: "This Month",
    value: "$284,600",
    note: "12.4%",
    noteIcon: "icon-arrow-up-right",
    noteClass: "u-color-color-success-600",
    wrapClassName: "p-4 lg:border-e u-border-color-border-subtle",
  },
  {
    label: "Avg. Processing",
    value: "1.2s",
    note: "Instant rail",
    noteClass: "u-color-text-tertiary",
    wrapClassName: "p-4 border-e u-border-color-border-subtle",
  },
  {
    label: "Success Rate",
    value: "99.6%",
    note: "1 failed",
    noteIcon: "icon-alert-triangle",
    noteClass: "u-color-color-warning-600",
    wrapClassName: "p-4",
  },
];

export interface TransferApproval {
  id: string;
  initials: string;
  description: string;
  requestedBy: string;
  date: string;
  amount: string;
  // Rows waiting on a second approver show a status badge instead of approve/decline controls.
  awaitingSecondApprover?: boolean;
}

export const TRANSFER_APPROVALS: TransferApproval[] = [
  {
    id: "wire-northstar",
    initials: "LN",
    description: "Wire to Northstar Supplies",
    requestedBy: "Lena Novak",
    date: "Jul 21, 2026",
    amount: "$6,140.00",
  },
  {
    id: "ach-aria",
    initials: "ML",
    description: "ACH to Aria Payroll Services",
    requestedBy: "Marcus Lee",
    date: "Jul 21, 2026",
    amount: "$186,420.00",
  },
  {
    id: "internal-reserve",
    initials: "AH",
    description: "Internal — Reserve to Operating",
    requestedBy: "Amelia Hart",
    date: "Jul 20, 2026",
    amount: "$40,000.00",
    awaitingSecondApprover: true,
  },
];

export type TransferType = "Internal" | "External" | "Bulk";
export type TransferStatus = "Completed" | "Pending" | "Failed";

export interface RecentTransfer {
  reference: string;
  party: string;
  type: TransferType;
  amountDisplay: string;
  amountPositive?: boolean;
  status: TransferStatus;
  date: string;
}

export const TRANSFER_TYPE_BADGE: Record<TransferType, string> = {
  Internal: "badge-info",
  External: "badge-neutral",
  Bulk: "badge-primary",
};

export const TRANSFER_STATUS_BADGE: Record<TransferStatus, string> = {
  Completed: "badge-success",
  Pending: "badge-warning",
  Failed: "badge-danger",
};

export const RECENT_TRANSFERS: RecentTransfer[] = [
  { reference: "TRF-88231", party: "Stripe Payout", type: "Internal", amountDisplay: "+$48,200.00", amountPositive: true, status: "Completed", date: "Jul 21, 2026" },
  { reference: "TRF-88228", party: "Northstar Supplies", type: "External", amountDisplay: "–$6,140.00", status: "Pending", date: "Jul 21, 2026" },
  { reference: "TRF-88214", party: "Reserve Savings", type: "Internal", amountDisplay: "–$40,000.00", status: "Completed", date: "Jul 20, 2026" },
  { reference: "TRF-88190", party: "Aria Payroll Services", type: "External", amountDisplay: "–$186,420.00", status: "Pending", date: "Jul 21, 2026" },
  { reference: "TRF-88171", party: "Meridian Property Group", type: "External", amountDisplay: "–$14,200.00", status: "Completed", date: "Jul 19, 2026" },
  { reference: "TRF-88144", party: "Batch Payroll (214 payees)", type: "Bulk", amountDisplay: "–$284,600.00", status: "Completed", date: "Jul 17, 2026" },
  { reference: "TRF-88102", party: "EUR Business Account", type: "Internal", amountDisplay: "–$20,000.00", status: "Failed", date: "Jul 15, 2026" },
];

export interface ScheduledTransfer {
  id: string;
  label: string;
  cadence: string;
  amount: string;
}

export const SCHEDULED_TRANSFERS: ScheduledTransfer[] = [
  { id: "office-lease", label: "Office Lease — August", cadence: "Recurring monthly · Next: Jul 28", amount: "$14,200.00" },
  { id: "equipment-loan", label: "Equipment Loan Installment", cadence: "Recurring monthly · Next: Jul 30", amount: "$2,840.00" },
  { id: "aws-usage", label: "AWS — Monthly Usage", cadence: "Recurring monthly · Next: Aug 1", amount: "$12,480.00" },
  { id: "payroll-run", label: "Payroll — August Run", cadence: "Recurring bi-weekly · Next: Aug 1", amount: "$186,420.00" },
];
