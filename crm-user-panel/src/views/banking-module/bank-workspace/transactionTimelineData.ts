export interface TimelineEntry {
  id: string;
  dotClassName: string;
  label: string;
  amountDisplay: string;
  amountColorClass?: string;
  timestamp: string;
}

export const TRANSACTION_TIMELINE: TimelineEntry[] = [
  {
    id: "stripe-payout",
    dotClassName: "timeline-dot badge-solid-success",
    label: "Stripe Payout received",
    amountDisplay: "+$48,200.00",
    amountColorClass: "u-color-color-success-600",
    timestamp: "Jul 21, 2026, 9:00 AM",
  },
  {
    id: "aws",
    dotClassName: "timeline-dot badge-solid-danger",
    label: "AWS Web Services",
    amountDisplay: "-$12,480.00",
    timestamp: "Jul 18, 2026, 2:14 AM",
  },
  {
    id: "payroll",
    dotClassName: "timeline-dot badge-solid-danger",
    label: "Payroll run — Jul 15",
    amountDisplay: "-$142,600.00",
    timestamp: "Jul 15, 2026, 6:00 AM",
  },
  {
    id: "wire-northstar",
    dotClassName: "timeline-dot badge-solid-danger",
    label: "Wire to Northstar Supplies",
    amountDisplay: "-$6,140.00",
    timestamp: "Jul 19, 2026, 11:30 AM",
  },
];
