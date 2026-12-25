export interface FilingStatusRow {
  id: string;
  jurisdiction: string;
  filingType: string;
  period: string;
  amount: string;
  statusClass: string;
  statusText: string;
}

export const FILING_STATUS_ROWS: FilingStatusRow[] = [
  {
    id: "india",
    jurisdiction: "India",
    filingType: "GSTR-3B",
    period: "Q2 2026",
    amount: "₹61,560",
    statusClass: "badge-soft badge-warning",
    statusText: "Due in 8 days",
  },
  {
    id: "uk",
    jurisdiction: "United Kingdom",
    filingType: "VAT Return",
    period: "Q2 2026",
    amount: "£10,340",
    statusClass: "badge-soft badge-info",
    statusText: "In Progress",
  },
  {
    id: "us",
    jurisdiction: "United States",
    filingType: "Federal Income Tax",
    period: "FY 2025",
    amount: "$142,600",
    statusClass: "badge-soft badge-success",
    statusText: "Filed",
  },
  {
    id: "de",
    jurisdiction: "Germany",
    filingType: "VAT Return",
    period: "Q1 2026",
    amount: "€8,120",
    statusClass: "badge-soft badge-danger",
    statusText: "Rejected",
  },
];
