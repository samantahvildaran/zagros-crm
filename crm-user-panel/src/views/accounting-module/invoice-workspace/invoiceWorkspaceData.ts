export type InvoiceStatus = "overdue" | "paid" | "sent" | "draft";

export interface WorkspaceLineItem {
  desc: string;
  qty: number;
  rate: number;
}

export interface WorkspaceInvoice {
  id: string;
  number: string;
  client: string;
  status: InvoiceStatus;
  rowIconClass: string;
  rowIcon: string;
  statusBadgeClass: string;
  statusLabel: string;
  subline: string;
  search: string;
  amount: string;
  paymentMethod: string;
  dateLabel: string;
  dateValue: string;
  terms: string;
  reminders: string;
  progressPercent: number;
  progressLabel: string;
  progressColor: string;
  borderColor: string;
  showReminderBtn: boolean;
  items: WorkspaceLineItem[];
  taxRate: number;
}

export const WORKSPACE_INVOICES: WorkspaceInvoice[] = [
  {
    id: "inv1",
    number: "INV-3421",
    client: "Northwind Traders",
    status: "overdue",
    rowIconClass: "icon-chip is-warning size-9 shrink-0",
    rowIcon: "icon-alert-triangle text-[15px]",
    statusBadgeClass: "badge-soft badge-warning",
    statusLabel: "Overdue · 6 days",
    subline: "Northwind Traders · Due Jul 15, 2026",
    search: "inv-3421 northwind traders",
    amount: "$8,400.00",
    paymentMethod: "Bank Transfer",
    dateLabel: "Issued",
    dateValue: "Jun 15, 2026",
    terms: "Net 30",
    reminders: "2",
    progressPercent: 0,
    progressLabel: "0% collected · 6 days overdue",
    progressColor: "var(--color-warning-500)",
    borderColor: "var(--color-warning-500)",
    showReminderBtn: true,
    items: [
      { desc: "Consulting Services (40 hrs)", qty: 40, rate: 150 },
      { desc: "Software License (Annual)", qty: 1, rate: 1800 },
      { desc: "Onboarding Support", qty: 1, rate: 200 },
    ],
    taxRate: 0.05,
  },
  {
    id: "inv2",
    number: "INV-3420",
    client: "Blue Harbor Co.",
    status: "paid",
    rowIconClass: "icon-chip is-success size-9 shrink-0",
    rowIcon: "icon-check-circle text-[15px]",
    statusBadgeClass: "badge-soft badge-success",
    statusLabel: "Paid",
    subline: "Blue Harbor Co. · Paid Jul 10, 2026",
    search: "inv-3420 blue harbor co.",
    amount: "$2,800.00",
    paymentMethod: "Credit Card",
    dateLabel: "Paid On",
    dateValue: "Jul 10, 2026",
    terms: "Net 30",
    reminders: "0",
    progressPercent: 100,
    progressLabel: "100% collected · Paid in full",
    progressColor: "var(--color-success-500)",
    borderColor: "var(--color-success-500)",
    showReminderBtn: false,
    items: [{ desc: "Website Maintenance — July", qty: 1, rate: 2800 }],
    taxRate: 0,
  },
  {
    id: "inv3",
    number: "INV-3419",
    client: "Summit Retail Group",
    status: "sent",
    rowIconClass: "icon-chip is-info size-9 shrink-0",
    rowIcon: "icon-send text-[15px]",
    statusBadgeClass: "badge-soft badge-info",
    statusLabel: "Sent",
    subline: "Summit Retail Group · Due Aug 02, 2026",
    search: "inv-3419 summit retail group",
    amount: "$6,100.00",
    paymentMethod: "ACH",
    dateLabel: "Issued",
    dateValue: "Jul 02, 2026",
    terms: "Net 30",
    reminders: "0",
    progressPercent: 0,
    progressLabel: "0% collected · Due in 2 days",
    progressColor: "var(--color-info-500)",
    borderColor: "var(--color-info-500)",
    showReminderBtn: true,
    items: [{ desc: "Q3 Retail Analytics Package", qty: 1, rate: 6100 }],
    taxRate: 0,
  },
  {
    id: "inv4",
    number: "INV-3418",
    client: "Cedar Analytics",
    status: "draft",
    rowIconClass: "icon-chip is-neutral size-9 shrink-0",
    rowIcon: "icon-file text-[15px]",
    statusBadgeClass: "badge-soft badge-neutral",
    statusLabel: "Draft",
    subline: "Cedar Analytics · Not yet sent",
    search: "inv-3418 cedar analytics",
    amount: "$14,200.00",
    paymentMethod: "—",
    dateLabel: "Created",
    dateValue: "Jul 28, 2026",
    terms: "Net 15",
    reminders: "0",
    progressPercent: 0,
    progressLabel: "Not sent yet",
    progressColor: "var(--color-neutral-400)",
    borderColor: "var(--color-neutral-400)",
    showReminderBtn: false,
    items: [
      { desc: "Data Pipeline Overhaul", qty: 1, rate: 10000 },
      { desc: "Custom Dashboard Build", qty: 1, rate: 4200 },
    ],
    taxRate: 0,
  },
];

export const WORKSPACE_FILTERS: { key: "all" | InvoiceStatus; label: string; badgeClass?: string }[] = [
  { key: "all", label: "All Invoices" },
  { key: "overdue", label: "Overdue", badgeClass: "badge-soft badge-warning" },
  { key: "sent", label: "Sent", badgeClass: "badge-soft badge-info" },
  { key: "paid", label: "Paid", badgeClass: "badge-soft badge-success" },
  { key: "draft", label: "Draft", badgeClass: "badge-soft badge-neutral" },
];

export const formatCurrency = (amount: number) =>
  `$${amount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
