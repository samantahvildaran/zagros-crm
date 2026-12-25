export interface VatReturnBox {
  id: string;
  label: string;
  value: string;
  highlighted?: boolean;
}

export const VAT_RETURN_BOXES: VatReturnBox[] = [
  { id: "box-1", label: "Box 1 — VAT due on sales", value: "£12,480.00" },
  { id: "box-2", label: "Box 2 — VAT due on EC acquisitions", value: "£0.00" },
  { id: "box-4", label: "Box 4 — VAT reclaimed", value: "£2,140.00" },
  { id: "box-6", label: "Box 6 — Total sales excl. VAT", value: "£62,400.00" },
  { id: "box-7", label: "Box 7 — Total purchases excl. VAT", value: "£10,700.00" },
  { id: "box-5", label: "Box 5 — Net VAT due", value: "£10,340.00", highlighted: true },
];

export interface VatRateBand {
  id: string;
  label: string;
  badgeClass: string;
  badgeText: string;
  amount: string;
  vatCharged: string;
}

export const VAT_RATE_BANDS: VatRateBand[] = [
  {
    id: "standard",
    label: "Standard Rate (20%)",
    badgeClass: "badge-soft badge-primary text-[10px]",
    badgeText: "Box 1",
    amount: "£58,100",
    vatCharged: "£11,620.00 VAT charged",
  },
  {
    id: "reduced",
    label: "Reduced Rate (5%)",
    badgeClass: "badge-soft badge-info text-[10px]",
    badgeText: "Box 1",
    amount: "£3,400",
    vatCharged: "£170.00 VAT charged",
  },
  {
    id: "zero",
    label: "Zero Rate (0%)",
    badgeClass: "badge-soft badge-neutral text-[10px]",
    badgeText: "Box 1",
    amount: "£900",
    vatCharged: "£0.00 VAT charged",
  },
];

export interface VatFilingHistoryRow {
  id: string;
  period: string;
  vatDueOnSales: string;
  vatReclaimed: string;
  netVatDue: string;
  statusClass: string;
  statusText: string;
}

export const VAT_FILING_HISTORY: VatFilingHistoryRow[] = [
  { id: "q1-2024", period: "Q1 2024", vatDueOnSales: "£8,240.00", vatReclaimed: "£1,420.00", netVatDue: "£6,820.00", statusClass: "badge-soft badge-success", statusText: "Filed" },
  { id: "q2-2024", period: "Q2 2024", vatDueOnSales: "£8,760.00", vatReclaimed: "£1,510.00", netVatDue: "£7,250.00", statusClass: "badge-soft badge-success", statusText: "Filed" },
  { id: "q3-2024", period: "Q3 2024", vatDueOnSales: "£9,380.00", vatReclaimed: "£1,640.00", netVatDue: "£7,740.00", statusClass: "badge-soft badge-success", statusText: "Filed" },
  { id: "q4-2024", period: "Q4 2024", vatDueOnSales: "£9,920.00", vatReclaimed: "£1,710.00", netVatDue: "£8,210.00", statusClass: "badge-soft badge-success", statusText: "Filed" },
  { id: "q1-2025", period: "Q1 2025", vatDueOnSales: "£10,340.00", vatReclaimed: "£1,780.00", netVatDue: "£8,560.00", statusClass: "badge-soft badge-success", statusText: "Filed" },
  { id: "q2-2025", period: "Q2 2025", vatDueOnSales: "£10,600.00", vatReclaimed: "£1,820.00", netVatDue: "£8,780.00", statusClass: "badge-soft badge-success", statusText: "Filed" },
  { id: "q3-2025", period: "Q3 2025", vatDueOnSales: "£10,820.00", vatReclaimed: "£1,860.00", netVatDue: "£8,960.00", statusClass: "badge-soft badge-success", statusText: "Filed" },
  { id: "q4-2025", period: "Q4 2025", vatDueOnSales: "£11,640.00", vatReclaimed: "£1,980.00", netVatDue: "£9,660.00", statusClass: "badge-soft badge-success", statusText: "Filed" },
  { id: "q1-2026", period: "Q1 2026", vatDueOnSales: "£12,100.00", vatReclaimed: "£2,020.00", netVatDue: "£10,080.00", statusClass: "badge-soft badge-success", statusText: "Filed" },
  { id: "q2-2026", period: "Q2 2026", vatDueOnSales: "£12,480.00", vatReclaimed: "£2,140.00", netVatDue: "£10,340.00", statusClass: "badge-soft badge-info", statusText: "In Progress" },
];
