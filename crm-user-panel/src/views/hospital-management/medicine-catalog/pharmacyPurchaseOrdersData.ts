import type { FilterDrawerConfig } from "../../../components/filter-drawer/useFilterDrawer";

export type PoStatus = "Awaiting Delivery" | "Received" | "Cancelled";

export interface PurchaseOrder {
  id: string;
  supplier: string;
  itemsLabel: string;
  amount: number;
  status: PoStatus;
  statusBadgeClass: "badge-warning" | "badge-success" | "badge-danger";
  showPrint: boolean;
  showEdit: boolean;
  showMarkReceived: boolean;
  showCancel: boolean;
  // Not shown; the filter drawer's Category tag filters by it.
  category: "Antibiotics" | "Chronic Care" | "OTC" | "Respiratory";
}

export const SUPPLIERS = ["MedSource Distributors", "Pharma Direct Inc.", "Global Meds Co."];

export const formatAmount = (value: number) =>
  `$${value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export const PURCHASE_ORDERS: PurchaseOrder[] = [
  {
    id: "PO-4821",
    supplier: "MedSource Distributors",
    itemsLabel: "Amoxicillin 500mg × 2,000",
    amount: 360,
    status: "Awaiting Delivery",
    statusBadgeClass: "badge-warning",
    showPrint: true,
    showEdit: true,
    showMarkReceived: true,
    showCancel: true,
    category: "Antibiotics",
  },
  {
    id: "PO-4818",
    supplier: "Pharma Direct Inc.",
    itemsLabel: "Insulin Glargine × 300",
    amount: 8580,
    status: "Received",
    statusBadgeClass: "badge-success",
    showPrint: true,
    showEdit: false,
    showMarkReceived: false,
    showCancel: false,
    category: "Chronic Care",
  },
  {
    id: "PO-4805",
    supplier: "Global Meds Co.",
    itemsLabel: "Paracetamol 650mg × 5,000",
    amount: 300,
    status: "Received",
    statusBadgeClass: "badge-success",
    showPrint: true,
    showEdit: false,
    showMarkReceived: false,
    showCancel: false,
    category: "OTC",
  },
  {
    id: "PO-4792",
    supplier: "MedSource Distributors",
    itemsLabel: "Azithromycin 250mg × 500",
    amount: 475,
    status: "Awaiting Delivery",
    statusBadgeClass: "badge-warning",
    showPrint: false,
    showEdit: true,
    showMarkReceived: true,
    showCancel: true,
    category: "Antibiotics",
  },
  {
    id: "PO-4780",
    supplier: "Pharma Direct Inc.",
    itemsLabel: "Atorvastatin 20mg × 3,000",
    amount: 990,
    status: "Received",
    statusBadgeClass: "badge-success",
    showPrint: true,
    showEdit: false,
    showMarkReceived: false,
    showCancel: false,
    category: "Chronic Care",
  },
  {
    id: "PO-4771",
    supplier: "Global Meds Co.",
    itemsLabel: "Losartan 50mg × 2,500",
    amount: 700,
    status: "Cancelled",
    statusBadgeClass: "badge-danger",
    showPrint: false,
    showEdit: false,
    showMarkReceived: false,
    showCancel: false,
    category: "Chronic Care",
  },
  {
    id: "PO-4760",
    supplier: "MedSource Distributors",
    itemsLabel: "Omeprazole 20mg × 4,000",
    amount: 840,
    status: "Awaiting Delivery",
    statusBadgeClass: "badge-warning",
    showPrint: false,
    showEdit: true,
    showMarkReceived: true,
    showCancel: true,
    category: "OTC",
  },
  {
    id: "PO-4748",
    supplier: "Pharma Direct Inc.",
    itemsLabel: "Salbutamol Inhaler × 250",
    amount: 1187.5,
    status: "Received",
    statusBadgeClass: "badge-success",
    showPrint: true,
    showEdit: false,
    showMarkReceived: false,
    showCancel: false,
    category: "Respiratory",
  },
  {
    id: "PO-4735",
    supplier: "Global Meds Co.",
    itemsLabel: "Levothyroxine 100mcg × 1,200",
    amount: 180,
    status: "Awaiting Delivery",
    statusBadgeClass: "badge-warning",
    showPrint: false,
    showEdit: true,
    showMarkReceived: true,
    showCancel: true,
    category: "Chronic Care",
  },
];

export const PO_FILTERS: FilterDrawerConfig = {
  checks: {
    Status: { options: ["Awaiting Delivery", "Received", "Cancelled"], initial: ["Awaiting Delivery"] },
  },
  selects: {
    supplier: { options: ["All Suppliers", ...SUPPLIERS] },
  },
  ranges: {
    amount: { min: 0, max: 9000, prefix: "$" },
  },
  tags: {
    options: ["Antibiotics", "Chronic Care", "OTC", "Respiratory"],
    initial: ["Antibiotics"],
  },
};
