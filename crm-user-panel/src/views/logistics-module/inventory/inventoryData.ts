export type InventoryStatus = "In Stock" | "Low Stock" | "Out of Stock";

export type InventoryItem = {
  id: number;
  name: string;
  sku: string;
  warehouse: string;
  qty: number;
  reserved: number;
  reorder: number;
  // Per unit, so the row's value follows the quantity.
  unitCost: number;
  // Not shown; the category filter uses it.
  category: string;
};

const item = (
  id: number,
  name: string,
  sku: string,
  warehouse: string,
  qty: number,
  reserved: number,
  reorder: number,
  unitCost: number,
  category: string,
): InventoryItem => ({ id, name, sku, warehouse, qty, reserved, reorder, unitCost, category });

export const INVENTORY: InventoryItem[] = [
  item(1, "Smart Watch Ultra", "SKU-48120", "Warehouse A", 312, 48, 80, 200, "Electronics"),
  item(2, "Aurora Headset", "SKU-48121", "Warehouse A", 204, 22, 60, 141.67, "Electronics"),
  item(3, "Cascade Jacket", "SKU-32209", "Warehouse B", 18, 4, 25, 94.44, "Fashion"),
  item(4, "Flex Resistance Set", "SKU-77310", "Warehouse C", 0, 0, 40, 45, "Sports & Outdoors"),
  item(5, "Halo Smart Lamp", "SKU-55102", "Warehouse B", 9, 2, 20, 100, "Electronics"),
  item(6, "Trailblazer Backpack", "SKU-91847", "Warehouse D", 156, 12, 50, 60.26, "Fashion"),
  item(7, "Nimbus Bluetooth Speaker", "SKU-63321", "Warehouse A", 88, 6, 30, 59.09, "Electronics"),
  item(8, "Ridgeline Hiking Boots", "SKU-40218", "Warehouse C", 42, 8, 35, 161.9, "Fashion"),
  item(9, "Zenith Yoga Mat", "SKU-28850", "Warehouse D", 214, 15, 60, 14.49, "Sports & Outdoors"),
  item(10, "Ember Camping Stove", "SKU-70094", "Warehouse B", 0, 0, 20, 89, "Sports & Outdoors"),
];

export const WAREHOUSES = ["Warehouse A", "Warehouse B", "Warehouse C", "Warehouse D"];
export const HEADER_WAREHOUSES = ["All Warehouses", "Warehouse A", "Warehouse B"];
export const CATEGORIES = ["All Categories", "Electronics", "Fashion"];
export const STATUSES = ["All Statuses", "In Stock", "Low Stock", "Out of Stock"];

export const STATUS_BADGE: Record<InventoryStatus, string> = {
  "In Stock": "badge-success",
  "Low Stock": "badge-warning",
  "Out of Stock": "badge-danger",
};

export const available = (row: InventoryItem) => Math.max(0, row.qty - row.reserved);
// Out of stock when nothing is available; low once availability reaches the reorder level.
export const statusOf = (row: InventoryItem): InventoryStatus => {
  const free = available(row);
  if (free === 0) return "Out of Stock";
  return free <= row.reorder ? "Low Stock" : "In Stock";
};
export const formatValue = (row: InventoryItem) => {
  const value = row.qty * row.unitCost;
  return value === 0 ? "$0.00" : `$${(value / 1000).toFixed(1)}K`;
};

// Adjust Stock's types.
export const ADJUSTMENTS = ["Add stock (received)", "Remove stock (damaged/lost)", "Correction (recount)"];
export const applyAdjustment = (qty: number, type: string, amount: number) => {
  if (type === ADJUSTMENTS[0]) return qty + amount;
  if (type === ADJUSTMENTS[1]) return Math.max(0, qty - amount);
  return amount;
};
