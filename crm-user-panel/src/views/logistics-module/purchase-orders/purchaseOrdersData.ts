export type PoStatus = "Pending Approval" | "Ordered" | "Received" | "Cancelled";
export type PoPayment = "Paid" | "Partial" | "Unpaid" | "Refunded";

export type PurchaseOrder = {
  no: string;
  supplier: string;
  items: number;
  amount: number;
  // "2026-07-28".
  delivery: string;
  status: PoStatus;
  payment: PoPayment;
  // Not shown; the filter drawer's Delivery tags filter by it.
  deliveryTag: "On Time" | "Delayed" | "Urgent" | "Backordered";
};

export const PURCHASE_ORDERS: PurchaseOrder[] = [
  {
    no: "PO-8821",
    supplier: "Nova Components Ltd",
    items: 12,
    amount: 48200,
    delivery: "2026-07-28",
    status: "Ordered",
    payment: "Partial",
    deliveryTag: "On Time",
  },
  {
    no: "PO-8820",
    supplier: "Cedarline Textiles",
    items: 6,
    amount: 18900,
    delivery: "2026-07-24",
    status: "Pending Approval",
    payment: "Unpaid",
    deliveryTag: "Urgent",
  },
  {
    no: "PO-8819",
    supplier: "Solstice Electronics",
    items: 24,
    amount: 96400,
    delivery: "2026-07-19",
    status: "Received",
    payment: "Paid",
    deliveryTag: "On Time",
  },
  {
    no: "PO-8818",
    supplier: "Harbor Freight Supply",
    items: 8,
    amount: 12340,
    delivery: "2026-07-15",
    status: "Received",
    payment: "Paid",
    deliveryTag: "Delayed",
  },
  {
    no: "PO-8817",
    supplier: "Northline Packaging Co.",
    items: 30,
    amount: 54900,
    delivery: "2026-07-12",
    status: "Received",
    payment: "Paid",
    deliveryTag: "On Time",
  },
  {
    no: "PO-8816",
    supplier: "Nova Components Ltd",
    items: 4,
    amount: 9200,
    delivery: "2026-07-10",
    status: "Cancelled",
    payment: "Refunded",
    deliveryTag: "Backordered",
  },
];

export const SUPPLIERS = [
  "Nova Components Ltd",
  "Cedarline Textiles",
  "Solstice Electronics",
  "Harbor Freight Supply",
  "Northline Packaging Co.",
];

export const STATUS_BADGE: Record<PoStatus, { badge: string; icon: string }> = {
  "Pending Approval": { badge: "badge-neutral", icon: "icon-hourglass" },
  Ordered: { badge: "badge-info", icon: "icon-clock" },
  Received: { badge: "badge-success", icon: "icon-check" },
  Cancelled: { badge: "badge-danger", icon: "icon-x" },
};
export const PAYMENT_BADGE: Record<PoPayment, string> = {
  Paid: "badge-success",
  Partial: "badge-warning",
  Unpaid: "badge-danger",
  Refunded: "badge-neutral",
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
// "Jul 28, 2026".
export const formatDelivery = (iso: string) => {
  const [year, month, day] = iso.split("-").map(Number);
  return `${MONTHS[month - 1]} ${day}, ${year}`;
};
export const formatPoAmount = (value: number) => `$${Math.round(value).toLocaleString("en-US")}`;
export const itemsLabel = (count: number) => `${count} ${count === 1 ? "item" : "items"}`;
// Email Supplier's address.
export const supplierEmail = (supplier: string) => `${supplier.toLowerCase().replace(/[^a-z0-9]+/g, "")}@vendor.com`;
export const findPurchaseOrder = (no: string | null) => PURCHASE_ORDERS.find((po) => po.no === no) ?? null;

export const PO_FILTERS = {
  checks: {
    Status: { options: ["Ordered", "Pending Approval", "Received", "Cancelled"], initial: ["Ordered"] },
    Payment: { options: ["Paid", "Partial", "Unpaid", "Refunded"], initial: ["Paid"] },
  },
  selects: {
    supplier: {
      options: [
        "All Suppliers",
        "Nova Components Ltd",
        "Cedarline Textiles",
        "Solstice Electronics",
        "Harbor Freight Supply",
        "Northline Packaging Co.",
      ],
    },
  },
  ranges: { amount: { min: 0, max: 100000, prefix: "$" } },
  tags: { options: ["On Time", "Delayed", "Urgent", "Backordered"], initial: ["On Time"] },
};
