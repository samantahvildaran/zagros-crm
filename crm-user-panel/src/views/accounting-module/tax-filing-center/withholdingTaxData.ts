export interface PayeeBreakdownRow {
  id: string;
  payee: string;
  category: string;
  country: string;
  grossPayment: string;
  grossPaymentClass: string;
  rate: string;
  taxWithheld: string;
  statusClass: string;
  statusText: string;
}

export const PAYEE_BREAKDOWN: PayeeBreakdownRow[] = [
  {
    id: "nakamura",
    payee: "David Nakamura (Director Fee)",
    category: "Director's Remuneration",
    country: "Japan",
    grossPayment: "S$18,000.00",
    grossPaymentClass: "text-right font-semibold",
    rate: "22%",
    taxWithheld: "S$3,960.00",
    statusClass: "badge-soft badge-success",
    statusText: "Remitted",
  },
  {
    id: "quantum",
    payee: "Quantum Consulting Pte. Ltd.",
    category: "Technical Services",
    country: "Singapore → India",
    grossPayment: "S$64,000.00",
    grossPaymentClass: "text-right font-semibold",
    rate: "17%",
    taxWithheld: "S$10,880.00",
    statusClass: "badge-soft badge-success",
    statusText: "Remitted",
  },
  {
    id: "horizon",
    payee: "Horizon IP Holdings LLC",
    category: "Royalties",
    country: "United States",
    grossPayment: "$52,400.00",
    grossPaymentClass: "text-tertiary",
    rate: "10%",
    taxWithheld: "S$5,240.00",
    statusClass: "badge-soft badge-warning",
    statusText: "Pending Remittance",
  },
  {
    id: "tan",
    payee: "Rachel Tan (Director Fee)",
    category: "Director's Remuneration",
    country: "Singapore (Non-resident)",
    grossPayment: "S$22,500.00",
    grossPaymentClass: "text-right font-semibold",
    rate: "22%",
    taxWithheld: "S$4,950.00",
    statusClass: "badge-soft badge-success",
    statusText: "Remitted",
  },
  {
    id: "vantage",
    payee: "Vantage Engineering GmbH",
    category: "Technical Services",
    country: "Germany",
    grossPayment: "S$38,200.00",
    grossPaymentClass: "text-right font-semibold",
    rate: "17%",
    taxWithheld: "S$6,494.00",
    statusClass: "badge-soft badge-warning",
    statusText: "Pending Remittance",
  },
  {
    id: "orbit",
    payee: "Orbit Media Licensing Inc.",
    category: "Royalties",
    country: "United States",
    grossPayment: "S$16,800.00",
    grossPaymentClass: "text-right font-semibold",
    rate: "10%",
    taxWithheld: "S$1,680.00",
    statusClass: "badge-soft badge-danger",
    statusText: "Missing COR",
  },
  {
    id: "northline",
    payee: "Northline Interest Facility",
    category: "Interest",
    country: "Singapore → Hong Kong",
    grossPayment: "S$29,300.00",
    grossPaymentClass: "text-right font-semibold",
    rate: "15%",
    taxWithheld: "S$4,395.00",
    statusClass: "badge-soft badge-success",
    statusText: "Remitted",
  },
];

export interface FilingTimelineStep {
  id: string;
  title: string;
  detail: string;
  status: "done" | "active" | "pending";
}

export const FILING_TIMELINE: FilingTimelineStep[] = [
  { id: "step-1", title: "Payments reconciled", detail: "Jul 3, 2026", status: "done" },
  { id: "step-2", title: "WHT rates validated by treaty", detail: "Jul 9, 2026", status: "done" },
  { id: "step-3", title: "S45 form preparation", detail: "In progress · due Jul 28, 2026", status: "active" },
  { id: "step-4", title: "Submit to IRAS via myTax Portal", detail: "Not started", status: "pending" },
  { id: "step-5", title: "Remit tax due", detail: "Due Aug 15, 2026", status: "pending" },
];

export interface WhtRateReference {
  id: string;
  title: string;
  detail: string;
  rate: string;
}

export const WHT_RATE_REFERENCE: WhtRateReference[] = [
  {
    id: "interest",
    title: "Interest, Commission, Fees",
    detail: "Section 12(6) payments to non-residents",
    rate: "15%",
  },
  {
    id: "royalties",
    title: "Royalties",
    detail: "Use of intellectual property, patents & trademarks",
    rate: "10%",
  },
  {
    id: "technical",
    title: "Technical Assistance & Service Fees",
    detail: "Management & technical services rendered by non-residents",
    rate: "17%",
  },
  {
    id: "director",
    title: "Non-Resident Director's Remuneration",
    detail: "Director fees paid to non-resident board members",
    rate: "22%",
  },
];
