/** Unit-aware quantities for all sales-document views.
 * A number of product rows is NOT a physical quantity. Never add values with
 * different units, or assume a missing unit means metres.
 */
export type ProductQuantityRow = {
  quantity?: number | string | null;
  stockUnit?: string | null;
  unit?: string | null;
};

type Group = { unit: string; amount: number; heading: string };

const normalizeUnit = (raw?: string | null): { unit: string; heading: string } => {
  const unit = String(raw ?? "").trim().toLowerCase();
  switch (unit) {
    case "meter": case "متر": case "متراژ": case "metre": case "meters":
      return { unit: "متر", heading: "متراژ" };
    case "carton": case "cartons": case "کارتن":
      return { unit: "کارتن", heading: "کارتن" };
    case "pallet": case "pallets": case "پالت":
      return { unit: "پالت", heading: "پالت" };
    case "ton": case "تن": return { unit: "تن", heading: "تناژ" };
    case "kg": case "کیلوگرم": return { unit: "کیلوگرم", heading: "وزن" };
    case "liter": case "لیتر": return { unit: "لیتر", heading: "حجم" };
    case "number": case "piece": case "عدد": return { unit: "عدد", heading: "تعداد" };
    default: return { unit: unit || "واحد نامشخص", heading: "مقدار کالا" };
  }
};

export const productUnitText = (unit?: string | null): string => normalizeUnit(unit).unit;

export function summarizeProductQuantities(rows?: readonly ProductQuantityRow[] | null): {
  heading: string;
  value: string;
  groups: readonly Group[];
} {
  const sums = new Map<string, Group>();
  for (const row of rows ?? []) {
    const amount = Number(row.quantity);
    if (row.quantity === null || row.quantity === undefined || row.quantity === "" || !Number.isFinite(amount)) continue;
    const { unit, heading } = normalizeUnit(row.stockUnit || row.unit);
    const existing = sums.get(unit);
    if (existing) existing.amount += amount;
    else sums.set(unit, { unit, amount, heading });
  }
  const groups = [...sums.values()];
  const heading = groups.length === 1 ? groups[0].heading : "مقدار کالاها";
  const value = groups.length
    ? groups.map(({ amount, unit }) => `${amount.toLocaleString("fa-IR", { maximumFractionDigits: 5 })} ${unit}`).join("، ")
    : "—";
  return { heading, value, groups };
}
