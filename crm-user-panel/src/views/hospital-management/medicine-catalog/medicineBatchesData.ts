export interface MedicineBatch {
  batchNumber: string;
  medicine: string;
  quantity: string;
  received: string;
  expiry: string;
  expiryVariant: "default" | "warning" | "danger";
}

export const MEDICINE_BATCHES: MedicineBatch[] = [
  { batchNumber: "B4821", medicine: "Insulin Glargine", quantity: "240 units", received: "Jan 20, 2026", expiry: "Jul 28, 2026", expiryVariant: "danger" },
  { batchNumber: "B4790", medicine: "Amoxicillin 500mg", quantity: "86 units", received: "Feb 5, 2026", expiry: "Aug 12, 2026", expiryVariant: "warning" },
  { batchNumber: "B4650", medicine: "Metoprolol 50mg", quantity: "2,840 units", received: "Mar 12, 2026", expiry: "Mar 2028", expiryVariant: "default" },
  { batchNumber: "B4712", medicine: "Paracetamol 650mg", quantity: "5,120 units", received: "Apr 2, 2026", expiry: "Apr 2028", expiryVariant: "default" },
  { batchNumber: "B4699", medicine: "Azithromycin 250mg", quantity: "64 units", received: "Apr 18, 2026", expiry: "Sep 5, 2026", expiryVariant: "warning" },
  { batchNumber: "B4680", medicine: "Atorvastatin 20mg", quantity: "1,980 units", received: "May 1, 2026", expiry: "May 2028", expiryVariant: "default" },
  { batchNumber: "B4661", medicine: "Losartan 50mg", quantity: "2,205 units", received: "May 14, 2026", expiry: "May 2028", expiryVariant: "default" },
  { batchNumber: "B4633", medicine: "Omeprazole 20mg", quantity: "0 units", received: "Jun 3, 2026", expiry: "Aug 1, 2026", expiryVariant: "danger" },
  { batchNumber: "B4610", medicine: "Salbutamol Inhaler", quantity: "312 units", received: "Jun 20, 2026", expiry: "Jun 2027", expiryVariant: "default" },
  { batchNumber: "B4592", medicine: "Levothyroxine 100mcg", quantity: "128 units", received: "Jul 1, 2026", expiry: "Oct 15, 2026", expiryVariant: "warning" },
];

export const BATCH_EXPIRY_CLASS: Record<MedicineBatch["expiryVariant"], string> = {
  default: "u-color-text-tertiary",
  warning: "u-color-color-warning-600",
  danger: "u-color-color-danger-600",
};
