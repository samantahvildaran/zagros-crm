import type { FilterDrawerConfig } from "../../../components/filter-drawer/useFilterDrawer";

export type InvoiceStatus = "Draft" | "Sent" | "Overdue" | "Paid";

export interface Invoice {
  id: string;
  customer: string;
  amount: number;
  // "—" for invoices that haven't been sent yet.
  dueDate: string;
  // Overdue due dates render in the danger color.
  dueUrgent: boolean;
  status: InvoiceStatus;
}

export const STATUS_BADGE: Record<InvoiceStatus, string> = {
  Draft: "badge-neutral",
  Sent: "badge-info",
  Overdue: "badge-warning",
  Paid: "badge-success",
};

export const INVOICES: Invoice[] = [
  { id: "INV-3421", customer: "Northwind Traders", amount: 8400, dueDate: "Jul 15, 2026", dueUrgent: true, status: "Overdue" },
  { id: "INV-3420", customer: "Blue Harbor Co.", amount: 2800, dueDate: "Jul 5, 2026", dueUrgent: false, status: "Paid" },
  { id: "INV-3419", customer: "Summit Retail Group", amount: 6100, dueDate: "Aug 4, 2026", dueUrgent: false, status: "Sent" },
  { id: "INV-3418", customer: "Cedar Analytics", amount: 14200, dueDate: "—", dueUrgent: false, status: "Draft" },
  { id: "INV-3417", customer: "Silverline Logistics", amount: 11050, dueDate: "Jul 2, 2026", dueUrgent: false, status: "Paid" },
  { id: "INV-3416", customer: "Maple & Co. Supplies", amount: 3975, dueDate: "Jul 28, 2026", dueUrgent: false, status: "Sent" },
  { id: "INV-3415", customer: "Harbor View Realty", amount: 22600, dueDate: "Jul 9, 2026", dueUrgent: true, status: "Overdue" },
  { id: "INV-3414", customer: "Golden Gate Foods", amount: 5320, dueDate: "Jun 28, 2026", dueUrgent: false, status: "Paid" },
  { id: "INV-3413", customer: "Pinecrest Interiors", amount: 9840, dueDate: "—", dueUrgent: false, status: "Draft" },
  { id: "INV-3412", customer: "Ridgeline Manufacturing", amount: 17250, dueDate: "Jul 22, 2026", dueUrgent: false, status: "Sent" },
];

export const formatInvoiceAmount = (amount: number) =>
  `$${amount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export const INVOICE_STATUS_OPTIONS = ["All Status", "Draft", "Sent", "Overdue", "Paid"];

export const INVOICE_FILTERS = {
  checks: {
    Status: { options: ["Draft", "Sent", "Overdue", "Paid"], initial: ["Sent", "Overdue", "Paid"] },
  },
  ranges: {
    amount: { min: 0, max: 25000, prefix: "$" },
  },
} satisfies FilterDrawerConfig;
