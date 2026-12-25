export interface ElsterLine {
  id: string;
  label: string;
  value: string;
  highlighted?: boolean;
}

export const ELSTER_LINES: ElsterLine[] = [
  { id: "kz-81", label: "KZ 81 — Umsatzsteuer 19%", value: "€10,393.00" },
  { id: "kz-66", label: "KZ 66 — Vorsteuerbeträge", value: "€1,153.00" },
  { id: "kz-51", label: "KZ 51 — Umsatz (netto)", value: "€54,700.00" },
  { id: "zahllast", label: "Zahllast — Net VAT due", value: "€9,240.00", highlighted: true },
];

export interface VatGermanyFilingHistoryRow {
  id: string;
  period: string;
  vatDueOnSales: string;
  vorsteuerReclaimed: string;
  zahllast: string;
  statusClass: string;
  statusText: string;
}

export const VAT_GERMANY_FILING_HISTORY: VatGermanyFilingHistoryRow[] = [
  { id: "q1-2024", period: "Q1 2024", vatDueOnSales: "€7,562.00", vorsteuerReclaimed: "€840.00", zahllast: "€6,722.00", statusClass: "badge-soft badge-success", statusText: "Filed" },
  { id: "q2-2024", period: "Q2 2024", vatDueOnSales: "€7,828.00", vorsteuerReclaimed: "€880.00", zahllast: "€6,948.00", statusClass: "badge-soft badge-success", statusText: "Filed" },
  { id: "q3-2024", period: "Q3 2024", vatDueOnSales: "€8,284.00", vorsteuerReclaimed: "€920.00", zahllast: "€7,364.00", statusClass: "badge-soft badge-success", statusText: "Filed" },
  { id: "q4-2024", period: "Q4 2024", vatDueOnSales: "€8,721.00", vorsteuerReclaimed: "€960.00", zahllast: "€7,761.00", statusClass: "badge-soft badge-success", statusText: "Filed" },
  { id: "q1-2025", period: "Q1 2025", vatDueOnSales: "€9,082.00", vorsteuerReclaimed: "€1,000.00", zahllast: "€8,082.00", statusClass: "badge-soft badge-success", statusText: "Filed" },
  { id: "q2-2025", period: "Q2 2025", vatDueOnSales: "€9,367.00", vorsteuerReclaimed: "€1,040.00", zahllast: "€8,327.00", statusClass: "badge-soft badge-success", statusText: "Filed" },
  { id: "q3-2025", period: "Q3 2025", vatDueOnSales: "€9,671.00", vorsteuerReclaimed: "€1,070.00", zahllast: "€8,601.00", statusClass: "badge-soft badge-success", statusText: "Filed" },
  { id: "q4-2025", period: "Q4 2025", vatDueOnSales: "€9,994.00", vorsteuerReclaimed: "€1,100.00", zahllast: "€8,894.00", statusClass: "badge-soft badge-success", statusText: "Filed" },
  { id: "q1-2026", period: "Q1 2026", vatDueOnSales: "€10,165.00", vorsteuerReclaimed: "€1,120.00", zahllast: "€9,045.00", statusClass: "badge-soft badge-success", statusText: "Filed" },
  { id: "q2-2026", period: "Q2 2026", vatDueOnSales: "€10,393.00", vorsteuerReclaimed: "€1,153.00", zahllast: "€9,240.00", statusClass: "badge-soft badge-success", statusText: "Filed" },
];
