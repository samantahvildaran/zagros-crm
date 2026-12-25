export interface SupplierRow {
  name: string;
  leadTime: string;
  iconClass: string;
  chipVariant: "is-primary" | "is-info" | "is-success" | "is-warning" | "is-danger";
  tier: "Preferred" | "Standard" | "Under Review";
  tierBadgeClass: "badge-success" | "badge-neutral" | "badge-warning";
}

export const SUPPLIER_ROWS: SupplierRow[] = [
  { name: "MedSource Distributors", leadTime: "12-day avg lead time", iconClass: "icon-truck", chipVariant: "is-primary", tier: "Preferred", tierBadgeClass: "badge-success" },
  { name: "Pharma Direct Inc.", leadTime: "5-day avg lead time", iconClass: "icon-truck", chipVariant: "is-info", tier: "Standard", tierBadgeClass: "badge-neutral" },
  { name: "Global Meds Co.", leadTime: "8-day avg lead time", iconClass: "icon-truck", chipVariant: "is-success", tier: "Preferred", tierBadgeClass: "badge-success" },
  { name: "Vitalis Pharma Supply", leadTime: "15-day avg lead time", iconClass: "icon-truck", chipVariant: "is-warning", tier: "Standard", tierBadgeClass: "badge-neutral" },
  { name: "Northgate Biologics", leadTime: "10-day avg lead time", iconClass: "icon-truck", chipVariant: "is-primary", tier: "Preferred", tierBadgeClass: "badge-success" },
  { name: "Summit Rx Wholesale", leadTime: "6-day avg lead time", iconClass: "icon-truck", chipVariant: "is-info", tier: "Standard", tierBadgeClass: "badge-neutral" },
  { name: "Coastal Health Supply", leadTime: "18-day avg lead time", iconClass: "icon-truck", chipVariant: "is-danger", tier: "Under Review", tierBadgeClass: "badge-warning" },
  { name: "Meridian Pharma Group", leadTime: "9-day avg lead time", iconClass: "icon-truck", chipVariant: "is-success", tier: "Preferred", tierBadgeClass: "badge-success" },
  { name: "Apex Medical Distribution", leadTime: "7-day avg lead time", iconClass: "icon-truck", chipVariant: "is-primary", tier: "Standard", tierBadgeClass: "badge-neutral" },
];
