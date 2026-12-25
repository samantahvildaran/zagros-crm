export type TransferHistoryType = "Internal" | "External";
export type TransferHistoryStatus = "Completed" | "Pending Approval";

export interface TransferHistoryEntry {
  id: string;
  type: TransferHistoryType;
  from: string;
  to: string;
  amount: string;
  date: string;
  status: TransferHistoryStatus;
}

export const TRANSFER_HISTORY_TYPE_BADGE: Record<TransferHistoryType, string> = {
  Internal: "badge-primary",
  External: "badge-info",
};

export const TRANSFER_HISTORY_STATUS_BADGE: Record<TransferHistoryStatus, string> = {
  Completed: "badge-success",
  "Pending Approval": "badge-warning",
};

export const TRANSFER_HISTORY: TransferHistoryEntry[] = [
  {
    id: "operating-tax-reserve",
    type: "Internal",
    from: "Operating Account",
    to: "Tax Reserve",
    amount: "$61,560.00",
    date: "Jul 20, 2026",
    status: "Completed",
  },
  {
    id: "operating-aws",
    type: "External",
    from: "Operating Account",
    to: "AWS Web Services",
    amount: "$12,480.00",
    date: "Jul 18, 2026",
    status: "Completed",
  },
  {
    id: "operating-northstar",
    type: "External",
    from: "Operating Account",
    to: "Northstar Supplies",
    amount: "$6,140.00",
    date: "Jul 21, 2026",
    status: "Pending Approval",
  },
];
