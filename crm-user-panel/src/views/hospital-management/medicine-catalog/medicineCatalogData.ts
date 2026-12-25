import type { FilterDrawerConfig } from "../../../components/filter-drawer/useFilterDrawer";

export interface Medicine {
  id: string;
  name: string;
  subtitle: string;
  iconClass: string;
  chipVariant: "is-primary" | "is-warning" | "is-info" | "is-success" | "is-danger";
  category: string;
  stockUnits: number;
  stockDisplay: string;
  unitPrice: string;
  statusLabel: "In Stock" | "Low Stock" | "Out of Stock";
  statusBadgeClass: "badge-success" | "badge-warning" | "badge-danger";
}

export const MEDICINE_CATEGORIES = ["Antibiotics", "Cardiac", "Analgesics", "Endocrine", "Gastrointestinal", "Respiratory"];

export const MEDICINES: Medicine[] = [
  {
    id: "metoprolol-50mg",
    name: "Metoprolol 50mg",
    subtitle: "Tablet · 30/strip",
    iconClass: "icon-heart-pulse",
    chipVariant: "is-primary",
    category: "Cardiac",
    stockUnits: 2840,
    stockDisplay: "2,840 units",
    unitPrice: "$0.42",
    statusLabel: "In Stock",
    statusBadgeClass: "badge-success",
  },
  {
    id: "amoxicillin-500mg",
    name: "Amoxicillin 500mg",
    subtitle: "Capsule · 20/box",
    iconClass: "icon-syringe",
    chipVariant: "is-warning",
    category: "Antibiotics",
    stockUnits: 86,
    stockDisplay: "86 units",
    unitPrice: "$0.18",
    statusLabel: "Low Stock",
    statusBadgeClass: "badge-warning",
  },
  {
    id: "insulin-glargine",
    name: "Insulin Glargine",
    subtitle: "Injection · 10ml vial",
    iconClass: "icon-droplet",
    chipVariant: "is-info",
    category: "Endocrine",
    stockUnits: 412,
    stockDisplay: "412 units",
    unitPrice: "$28.60",
    statusLabel: "In Stock",
    statusBadgeClass: "badge-success",
  },
  {
    id: "paracetamol-650mg",
    name: "Paracetamol 650mg",
    subtitle: "Tablet · 15/strip",
    iconClass: "icon-pill",
    chipVariant: "is-success",
    category: "Analgesics",
    stockUnits: 5120,
    stockDisplay: "5,120 units",
    unitPrice: "$0.06",
    statusLabel: "In Stock",
    statusBadgeClass: "badge-success",
  },
  {
    id: "azithromycin-250mg",
    name: "Azithromycin 250mg",
    subtitle: "Tablet · 6/strip",
    iconClass: "icon-syringe",
    chipVariant: "is-warning",
    category: "Antibiotics",
    stockUnits: 64,
    stockDisplay: "64 units",
    unitPrice: "$0.95",
    statusLabel: "Low Stock",
    statusBadgeClass: "badge-warning",
  },
  {
    id: "atorvastatin-20mg",
    name: "Atorvastatin 20mg",
    subtitle: "Tablet · 30/strip",
    iconClass: "icon-heart-pulse",
    chipVariant: "is-primary",
    category: "Cardiac",
    stockUnits: 1980,
    stockDisplay: "1,980 units",
    unitPrice: "$0.33",
    statusLabel: "In Stock",
    statusBadgeClass: "badge-success",
  },
  {
    id: "losartan-50mg",
    name: "Losartan 50mg",
    subtitle: "Tablet · 30/strip",
    iconClass: "icon-heart-pulse",
    chipVariant: "is-primary",
    category: "Cardiac",
    stockUnits: 2205,
    stockDisplay: "2,205 units",
    unitPrice: "$0.28",
    statusLabel: "In Stock",
    statusBadgeClass: "badge-success",
  },
  {
    id: "omeprazole-20mg",
    name: "Omeprazole 20mg",
    subtitle: "Capsule · 14/strip",
    iconClass: "icon-pill",
    chipVariant: "is-danger",
    category: "Gastrointestinal",
    stockUnits: 0,
    stockDisplay: "0 units",
    unitPrice: "$0.21",
    statusLabel: "Out of Stock",
    statusBadgeClass: "badge-danger",
  },
  {
    id: "salbutamol-inhaler",
    name: "Salbutamol Inhaler",
    subtitle: "Inhaler · 200 doses",
    iconClass: "icon-wind",
    chipVariant: "is-info",
    category: "Respiratory",
    stockUnits: 312,
    stockDisplay: "312 units",
    unitPrice: "$4.75",
    statusLabel: "In Stock",
    statusBadgeClass: "badge-success",
  },
  {
    id: "levothyroxine-100mcg",
    name: "Levothyroxine 100mcg",
    subtitle: "Tablet · 100/bottle",
    iconClass: "icon-droplet",
    chipVariant: "is-info",
    category: "Endocrine",
    stockUnits: 128,
    stockDisplay: "128 units",
    unitPrice: "$0.15",
    statusLabel: "Low Stock",
    statusBadgeClass: "badge-warning",
  },
];

export const MEDICINE_FILTERS: FilterDrawerConfig = {
  checks: {
    Status: { options: ["In Stock", "Low Stock", "Out of Stock"], initial: ["In Stock", "Low Stock"] },
  },
  selects: {
    category: { options: ["All Categories", ...MEDICINE_CATEGORIES] },
  },
};
