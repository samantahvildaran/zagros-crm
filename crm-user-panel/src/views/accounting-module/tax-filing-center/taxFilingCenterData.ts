import { all_routes } from "../../../routes/all_routes";

export interface TaxFilingCard {
  id: string;
  to?: string;
  borderClass: string;
  iconChipClass: string;
  iconClass: string;
  title: string;
  subtitle: string;
  badgeClass: string;
  badgeText: string;
  amount: string;
  amountLabel: string;
  progressLabel: string;
  progressPercent: string;
  progressBarClass: string;
}

export const TAX_FILING_CARDS: TaxFilingCard[] = [
  {
    id: "gst-summary",
    to: all_routes.gstSummary,
    borderClass: "u-border-inline-start-3px-solid-color-primary-500",
    iconChipClass: "icon-chip is-primary size-9 shrink-0",
    iconClass: "icon-percent text-[16px]",
    title: "GST Summary",
    subtitle: "India · Q2 2026",
    badgeClass: "badge-soft badge-warning !text-[10.5px]",
    badgeText: "Due in 8 days",
    amount: "$84,200",
    amountLabel: "collected",
    progressLabel: "Filing progress",
    progressPercent: "72%",
    progressBarClass: "h-full rounded-full u-width-72_background-color-primary-500",
  },
  {
    id: "vat-report",
    to: all_routes.vatReport,
    borderClass: "u-border-inline-start-3px-solid-color-info-500",
    iconChipClass: "icon-chip is-info size-9 shrink-0",
    iconClass: "icon-globe text-[16px]",
    title: "VAT Report",
    subtitle: "United Kingdom · Q2 2026",
    badgeClass: "badge-soft badge-info !text-[10.5px]",
    badgeText: "In Progress",
    amount: "£12,480",
    amountLabel: "due",
    progressLabel: "Filing progress",
    progressPercent: "45%",
    progressBarClass: "h-full rounded-full u-width-45_background-color-info-500",
  },
  {
    id: "filing-status",
    to: all_routes.filingStatus,
    borderClass: "u-border-inline-start-3px-solid-color-success-500",
    iconChipClass: "icon-chip is-success size-9 shrink-0",
    iconClass: "icon-circle-check-big text-[16px]",
    title: "Federal Income Tax",
    subtitle: "United States · FY 2025",
    badgeClass: "badge-soft badge-success !text-[10.5px]",
    badgeText: "Filed",
    amount: "$412,600",
    amountLabel: "liability",
    progressLabel: "Filing progress",
    progressPercent: "100%",
    progressBarClass: "h-full rounded-full u-width-100_background-color-success-500",
  },
  {
    id: "corporate-tax",
    to: all_routes.corporateTax,
    borderClass: "u-border-inline-start-3px-solid-color-accent-500",
    iconChipClass: "icon-chip is-accent size-9 shrink-0",
    iconClass: "icon-landmark text-[16px]",
    title: "Corporate Tax",
    subtitle: "Canada · FY 2025",
    badgeClass: "badge-soft badge-warning !text-[10.5px]",
    badgeText: "Due in 15 days",
    amount: "CA$68,900",
    amountLabel: "estimated",
    progressLabel: "Filing progress",
    progressPercent: "30%",
    progressBarClass: "h-full rounded-full w-[30%] bg-[var(--color-accent-500)]",
  },
  {
    id: "vat-report-germany",
    to: all_routes.vatReportGermany,
    borderClass: "u-border-inline-start-3px-solid-color-info-500",
    iconChipClass: "icon-chip is-info size-9 shrink-0",
    iconClass: "icon-globe text-[16px]",
    title: "VAT Report",
    subtitle: "Germany · Q2 2026",
    badgeClass: "badge-soft badge-success !text-[10.5px]",
    badgeText: "Filed",
    amount: "€9,240",
    amountLabel: "paid",
    progressLabel: "Filing progress",
    progressPercent: "100%",
    progressBarClass: "h-full rounded-full u-width-100_background-color-info-500",
  },
  {
    id: "withholding-tax",
    to: all_routes.withholdingTax,
    borderClass: "u-border-inline-start-3px-solid-color-accent-500",
    iconChipClass: "icon-chip is-accent size-9 shrink-0",
    iconClass: "icon-hand-coins text-[16px]",
    title: "Withholding Tax",
    subtitle: "Singapore · Q2 2026",
    badgeClass: "badge-soft badge-info !text-[10.5px]",
    badgeText: "In Progress",
    amount: "S$6,120",
    amountLabel: "due",
    progressLabel: "Filing progress",
    progressPercent: "55%",
    progressBarClass: "h-full rounded-full w-[55%] bg-[var(--color-accent-500)]",
  },
  {
    id: "property-tax",
    // No destination page/route exists yet, so this card renders without a link.
    borderClass: "u-border-inline-start-3px-solid-color-warning-500",
    iconChipClass: "icon-chip is-warning size-9 shrink-0",
    iconClass: "icon-building-2 text-[16px]",
    title: "Property Tax",
    subtitle: "Texas, US · FY 2026",
    badgeClass: "badge-soft badge-warning !text-[10.5px]",
    badgeText: "Due in 22 days",
    amount: "$16,240",
    amountLabel: "assessed",
    progressLabel: "Filing progress",
    progressPercent: "10%",
    progressBarClass: "h-full rounded-full w-[10%] bg-[var(--color-warning-500)]",
  },
  {
    id: "tax-exceptions",
    to: all_routes.taxExceptions,
    borderClass: "u-border-inline-start-3px-solid-color-danger-500",
    iconChipClass: "icon-chip is-danger size-9 shrink-0",
    iconClass: "icon-triangle-alert text-[16px]",
    title: "Tax Exceptions",
    subtitle: "Requires review before filing",
    badgeClass: "badge-soft badge-danger !text-[10.5px]",
    badgeText: "3 Issues",
    amount: "2 jurisdictions",
    amountLabel: "affected",
    progressLabel: "Resolved",
    progressPercent: "40%",
    progressBarClass: "h-full rounded-full w-[40%] bg-[var(--color-danger-500)]",
  },
  {
    id: "customs-duty",
    to: all_routes.customsDuty,
    borderClass: "u-border-inline-start-3px-solid-color-info-500",
    iconChipClass: "icon-chip is-info size-9 shrink-0",
    iconClass: "icon-ship text-[16px]",
    title: "Customs Duty",
    subtitle: "United Kingdom · Q2 2026",
    badgeClass: "badge-soft badge-info !text-[10.5px]",
    badgeText: "In Progress",
    amount: "£9,120",
    amountLabel: "assessed",
    progressLabel: "Filing progress",
    progressPercent: "65%",
    progressBarClass: "h-full rounded-full w-[65%] bg-[var(--color-info-500)]",
  },
];

export interface TaxCalendarDeadline {
  id: string;
  month: string;
  day: string;
  monthColorClass: string;
  connectorBorderClass: string;
  title: string;
  detail: string;
  to?: string;
  linkSurfaceClass?: string;
}

export const TAX_CALENDAR_DEADLINES: TaxCalendarDeadline[] = [
  {
    id: "gst-deadline",
    month: "Jul",
    day: "29",
    monthColorClass: "u-color-color-danger-600",
    connectorBorderClass: "[border-inline-start:2px_solid_var(--color-danger-300)]",
    title: "GST Filing — India (GSTR-3B)",
    detail: "8 days remaining · ₹61,560 due",
    to: all_routes.gstSummary,
    linkSurfaceClass: "u-background-color-danger-50",
  },
  {
    id: "vat-deadline",
    month: "Jul",
    day: "31",
    monthColorClass: "u-color-color-warning-600",
    connectorBorderClass: "[border-inline-start:2px_solid_var(--color-warning-300)]",
    title: "VAT Return — United Kingdom",
    detail: "10 days remaining · £10,340 due",
    to: all_routes.vatReport,
    linkSurfaceClass: "u-background-color-warning-50",
  },
  {
    id: "estimated-quarterly-tax",
    month: "Sep",
    day: "15",
    monthColorClass: "u-color-text-tertiary",
    connectorBorderClass: "u-border-inline-start-2px-solid-transparent",
    title: "Estimated Quarterly Tax — US",
    detail: "Q3 2026 estimate",
  },
];

export interface TaxDocument {
  id: string;
  iconChipClass: string;
  iconClass: string;
  badgeClass: string;
  badgeText: string;
  name: string;
  detail: string;
}

export const TAX_DOCUMENTS: TaxDocument[] = [
  {
    id: "federal-return",
    iconChipClass: "icon-chip is-danger size-10",
    iconClass: "icon-file-text text-[17px]",
    badgeClass: "badge-soft badge-success",
    badgeText: "Filed",
    name: "Federal_Return_FY2025.pdf",
    detail: "United States · Apr 12, 2026",
  },
  {
    id: "gstr3b-draft",
    iconChipClass: "icon-chip is-warning size-10",
    iconClass: "icon-file-text text-[17px]",
    badgeClass: "badge-soft badge-info",
    badgeText: "Draft",
    name: "GSTR3B_Q2_2026_Draft.pdf",
    detail: "India · Jul 21, 2026",
  },
  {
    id: "vat-reconciliation",
    iconChipClass: "icon-chip is-success size-10",
    iconClass: "icon-file-spreadsheet text-[17px]",
    badgeClass: "badge-soft badge-neutral",
    badgeText: "Working Paper",
    name: "VAT_Reconciliation_Q2.xlsx",
    detail: "United Kingdom · Jul 18, 2026",
  },
];
