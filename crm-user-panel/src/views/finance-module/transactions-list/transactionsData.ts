import type { FilterDrawerConfig } from "../../../components/filter-drawer/useFilterDrawer";

export type TxnType = "Debit" | "Credit" | "Recurring";
export type TxnStatus = "Completed" | "Pending" | "Scheduled" | "Failed";

export type Transaction = {
  id: string;
  description: string;
  account: string;
  type: TxnType;
  // Signed amount; the row shows it with its own colour class.
  amount: number;
  status: TxnStatus;
  date: string;
};

export const TYPE_STYLES: Record<TxnType, { badge: string; icon: string }> = {
  Debit: { badge: "badge-danger", icon: "icon-arrow-up-from-line" },
  Credit: { badge: "badge-success", icon: "icon-arrow-down-to-line" },
  Recurring: { badge: "badge-info", icon: "icon-repeat-2" },
};

export const STATUS_BADGE: Record<TxnStatus, string> = {
  Completed: "badge-success",
  Pending: "badge-neutral",
  Scheduled: "badge-info",
  Failed: "badge-danger",
};

export const TRANSACTIONS: Transaction[] = [
  {
    id: "TXN-88231",
    description: "Payment to Nova Components",
    account: "Operating Account",
    type: "Debit",
    amount: -48200,
    status: "Completed",
    date: "Jul 20, 2026",
  },
  {
    id: "TXN-88230",
    description: "Customer payment – Vantage Retail",
    account: "Operating Account",
    type: "Credit",
    amount: 42000,
    status: "Pending",
    date: "Jul 20, 2026",
  },
  {
    id: "TXN-88214",
    description: "Monthly payroll run",
    account: "Payroll Reserve",
    type: "Recurring",
    amount: -96400,
    status: "Scheduled",
    date: "Jul 31, 2026",
  },
  {
    id: "TXN-88190",
    description: "Card payment declined",
    account: "Marketing Credit Line",
    type: "Debit",
    amount: -2140,
    status: "Failed",
    date: "Jul 18, 2026",
  },
  {
    id: "TXN-88175",
    description: "Payment to Cedar Analytics",
    account: "Operating Account",
    type: "Debit",
    amount: -14200,
    status: "Completed",
    date: "Jul 16, 2026",
  },
  {
    id: "TXN-88162",
    description: "Customer payment – Summit Retail",
    account: "Operating Account",
    type: "Credit",
    amount: 6100,
    status: "Completed",
    date: "Jul 14, 2026",
  },
  {
    id: "TXN-88140",
    description: "Software subscription renewal",
    account: "R&D Innovation Fund",
    type: "Recurring",
    amount: -1890,
    status: "Scheduled",
    date: "Jul 25, 2026",
  },
  {
    id: "TXN-88121",
    description: "Refund issued – Blue Harbor Co.",
    account: "Operating Account",
    type: "Debit",
    amount: -2800,
    status: "Pending",
    date: "Jul 12, 2026",
  },
  {
    id: "TXN-88098",
    description: "Wire transfer – office lease",
    account: "Vendor Escrow Account",
    type: "Debit",
    amount: -31750,
    status: "Failed",
    date: "Jul 9, 2026",
  },
  {
    id: "TXN-88075",
    description: "Customer payment – Northwind Traders",
    account: "Operating Account",
    type: "Credit",
    amount: 8400,
    status: "Completed",
    date: "Jul 6, 2026",
  },
];

// Credits are green and signed; debits keep the plain amount class.
export const amountClass = (amount: number) =>
  amount > 0 ? "font-semibold u-color-color-success-600" : "font-semibold";

export const formatAmount = (amount: number) =>
  `${amount > 0 ? "+" : "-"}$${Math.abs(amount).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

// The tabs match a transaction's type or its status.
export const TXN_TABS = ["All", "Pending", "Scheduled", "Recurring", "Failed"];

export const TXN_FILTERS = {
  checks: {
    Type: { options: ["Debit", "Credit", "Recurring"], initial: ["Debit", "Credit"] },
    Status: { options: ["Completed", "Pending", "Scheduled", "Failed"], initial: ["Completed"] },
  },
  ranges: {
    amount: { min: 0, max: 10000, prefix: "$" },
  },
} satisfies FilterDrawerConfig;
