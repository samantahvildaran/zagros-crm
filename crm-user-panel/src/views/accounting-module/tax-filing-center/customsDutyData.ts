export interface DutyLineItem {
  id: string;
  label: string;
  value: string;
  highlighted?: boolean;
}

export const DUTY_LINE_ITEMS: DutyLineItem[] = [
  { id: "line-1", label: "Import Duty — Standard rate", value: "£7,340.00" },
  { id: "line-2", label: "Import Duty — Preferential rate", value: "£1,780.00" },
  { id: "line-3", label: "Import VAT (postponed)", value: "£12,280.00" },
  { id: "line-4", label: "Total Duty Due", value: "£9,120.00", highlighted: true },
];

export interface CustomsFilingHistoryRow {
  id: string;
  period: string;
  importValue: string;
  dutyAssessed: string;
  shipments: number;
  statusClass: string;
  statusText: string;
}

export const CUSTOMS_FILING_HISTORY: CustomsFilingHistoryRow[] = [
  { id: "q1-2024", period: "Q1 2024", importValue: "£42,110.00", dutyAssessed: "£6,272.00", shipments: 21, statusClass: "badge-soft badge-success", statusText: "Filed" },
  { id: "q2-2024", period: "Q2 2024", importValue: "£44,820.00", dutyAssessed: "£6,680.00", shipments: 22, statusClass: "badge-soft badge-success", statusText: "Filed" },
  { id: "q3-2024", period: "Q3 2024", importValue: "£47,360.00", dutyAssessed: "£7,058.00", shipments: 24, statusClass: "badge-soft badge-success", statusText: "Filed" },
  { id: "q4-2024", period: "Q4 2024", importValue: "£49,970.00", dutyAssessed: "£7,450.00", shipments: 25, statusClass: "badge-soft badge-success", statusText: "Filed" },
  { id: "q1-2025", period: "Q1 2025", importValue: "£52,140.00", dutyAssessed: "£7,769.00", shipments: 26, statusClass: "badge-soft badge-success", statusText: "Filed" },
  { id: "q2-2025", period: "Q2 2025", importValue: "£53,900.00", dutyAssessed: "£8,031.00", shipments: 27, statusClass: "badge-soft badge-success", statusText: "Filed" },
  { id: "q3-2025", period: "Q3 2025", importValue: "£55,610.00", dutyAssessed: "£8,286.00", shipments: 28, statusClass: "badge-soft badge-success", statusText: "Filed" },
  { id: "q4-2025", period: "Q4 2025", importValue: "£56,730.00", dutyAssessed: "£8,453.00", shipments: 29, statusClass: "badge-soft badge-success", statusText: "Filed" },
  { id: "q1-2026", period: "Q1 2026", importValue: "£57,880.00", dutyAssessed: "£8,625.00", shipments: 29, statusClass: "badge-soft badge-success", statusText: "Filed" },
  { id: "q2-2026", period: "Q2 2026", importValue: "£61,400.00", dutyAssessed: "£9,120.00", shipments: 30, statusClass: "badge-soft badge-info", statusText: "In Progress" },
];
