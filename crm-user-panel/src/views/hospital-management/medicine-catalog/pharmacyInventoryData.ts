export interface InventoryRow {
  medicine: string;
  currentStock: string;
  reorderLevel: string;
  status: "Below Threshold" | "Healthy";
}

export const INVENTORY_ROWS: InventoryRow[] = [
  { medicine: "Amoxicillin 500mg", currentStock: "86 units", reorderLevel: "200 units", status: "Below Threshold" },
  { medicine: "Metoprolol 50mg", currentStock: "2,840 units", reorderLevel: "500 units", status: "Healthy" },
  { medicine: "Insulin Glargine", currentStock: "412 units", reorderLevel: "150 units", status: "Healthy" },
  { medicine: "Paracetamol 650mg", currentStock: "5,120 units", reorderLevel: "1,000 units", status: "Healthy" },
  { medicine: "Azithromycin 250mg", currentStock: "64 units", reorderLevel: "150 units", status: "Below Threshold" },
  { medicine: "Atorvastatin 20mg", currentStock: "1,980 units", reorderLevel: "400 units", status: "Healthy" },
  { medicine: "Losartan 50mg", currentStock: "2,205 units", reorderLevel: "400 units", status: "Healthy" },
  { medicine: "Omeprazole 20mg", currentStock: "0 units", reorderLevel: "250 units", status: "Below Threshold" },
  { medicine: "Salbutamol Inhaler", currentStock: "312 units", reorderLevel: "100 units", status: "Healthy" },
  { medicine: "Levothyroxine 100mcg", currentStock: "128 units", reorderLevel: "200 units", status: "Below Threshold" },
];
