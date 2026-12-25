export type CatalogUnitLike = string | null | undefined;

const UNIT_LABELS: Record<string, string> = {
  pallet: "پالت",
  carton: "کارتن",
  meter: "متراژ",
  ton: "تن",
  kg: "کیلوگرم",
  liter: "لیتر",
};

export const catalogUnitLabel = (
  unit: CatalogUnitLike,
  fallback = "مقدار",
) => {
  const normalized = String(unit || "").trim().toLowerCase();
  return UNIT_LABELS[normalized] || fallback;
};

export const resolveBackendStockUnit = <T extends { stockUnit?: CatalogUnitLike }>(
  rows: T[],
  fallback: CatalogUnitLike = "",
) => {
  const units = Array.from(
    new Set(
      rows
        .map((row) => String(row.stockUnit || "").trim().toLowerCase())
        .filter(Boolean),
    ),
  );

  if (units.length === 1) return units[0];
  return String(fallback || "").trim().toLowerCase();
};
