export interface ComplianceCalendarItem {
  id: string;
  month: string;
  day: string;
  iconBoxClass: string;
  title: string;
  subtitle: string;
  badgeClass: string;
  badgeText: string;
}

export const COMPLIANCE_CALENDAR: ComplianceCalendarItem[] = [
  {
    id: "cal-1",
    month: "Aug",
    day: "05",
    iconBoxClass: "bg-danger-50 text-danger-600",
    title: "IRS Notice Response — CP2000",
    subtitle: "US Holdings Inc. · income discrepancy for FY2025",
    badgeClass: "badge-soft badge-danger",
    badgeText: "9 days",
  },
  {
    id: "cal-2",
    month: "Aug",
    day: "15",
    iconBoxClass: "bg-warning-50 text-warning-600",
    title: "Q3 Estimated Tax Payment",
    subtitle: "US Holdings Inc. · Form 1120-W",
    badgeClass: "badge-soft badge-warning",
    badgeText: "19 days",
  },
  {
    id: "cal-3",
    month: "Aug",
    day: "31",
    iconBoxClass: "bg-info-50 text-info-600",
    title: "UK VAT Return — Q2",
    subtitle: "Meridian UK Ltd. · MTD submission",
    badgeClass: "badge-soft badge-neutral",
    badgeText: "1 month",
  },
  {
    id: "cal-4",
    month: "Sep",
    day: "15",
    iconBoxClass: "bg-info-50 text-info-600",
    title: "Extended Federal Return — Form 1120",
    subtitle: "Meridian Canada Ltd. · final filing deadline",
    badgeClass: "badge-soft badge-neutral",
    badgeText: "6 weeks",
  },
  {
    id: "cal-5",
    month: "Sep",
    day: "30",
    iconBoxClass: "bg-info-50 text-info-600",
    title: "Transfer Pricing Documentation",
    subtitle: "All entities · annual local file refresh",
    badgeClass: "badge-soft badge-neutral",
    badgeText: "8 weeks",
  },
];

export interface EntityTaxPosition {
  id: string;
  name: string;
  value: string;
  barColorClass: string;
  widthClass: string;
  detail: string;
}

export const ENTITY_TAX_POSITIONS: EntityTaxPosition[] = [
  {
    id: "entity-us",
    name: "US Holdings Inc.",
    value: "$842,300",
    barColorClass: "bg-primary-600",
    widthClass: "u-width-46",
    detail: "United States · ETR 26.1%",
  },
  {
    id: "entity-uk",
    name: "Meridian UK Ltd.",
    value: "$398,900",
    barColorClass: "bg-info-500",
    widthClass: "u-width-22",
    detail: "United Kingdom · ETR 25.0%",
  },
  {
    id: "entity-ca",
    name: "Meridian Canada Ltd.",
    value: "$226,400",
    barColorClass: "bg-accent-500",
    widthClass: "u-width-12",
    detail: "Canada · ETR 27.3%",
  },
  {
    id: "entity-apac",
    name: "Meridian APAC Pte.",
    value: "$184,700",
    barColorClass: "bg-warning-500",
    widthClass: "u-width-10-3",
    detail: "Singapore · ETR 17.0%",
  },
  {
    id: "entity-de",
    name: "Meridian DE GmbH",
    value: "$121,200",
    barColorClass: "bg-success-500",
    widthClass: "u-width-7",
    detail: "Germany · ETR 29.8%",
  },
  {
    id: "entity-anz",
    name: "Meridian ANZ Pty.",
    value: "$69,100",
    barColorClass: "bg-danger-500",
    widthClass: "u-width-3",
    detail: "Australia · ETR 30.0%",
  },
];

export interface RecentFiling {
  id: string;
  filing: string;
  entity: string;
  jurisdiction: string;
  period: string;
  liability: string;
  statusClass: string;
  statusText: string;
  filed: string;
}

export const RECENT_FILINGS: RecentFiling[] = [
  {
    id: "filing-1",
    filing: "Form 1120 — Federal Income Tax",
    entity: "US Holdings Inc.",
    jurisdiction: "United States",
    period: "FY 2025",
    liability: "$842,300.00",
    statusClass: "badge-soft badge-success",
    statusText: "Filed",
    filed: "Mar 14, 2026",
  },
  {
    id: "filing-2",
    filing: "VAT Return — Q1",
    entity: "Meridian UK Ltd.",
    jurisdiction: "United Kingdom",
    period: "Q1 2026",
    liability: "£96,400.00",
    statusClass: "badge-soft badge-success",
    statusText: "Filed",
    filed: "Apr 30, 2026",
  },
  {
    id: "filing-3",
    filing: "T2 Corporation Income Tax",
    entity: "Meridian Canada Ltd.",
    jurisdiction: "Canada",
    period: "FY 2025",
    liability: "CA$226,400.00",
    statusClass: "badge-soft badge-warning",
    statusText: "Extension Filed",
    filed: "Jun 15, 2026",
  },
  {
    id: "filing-4",
    filing: "GST Return",
    entity: "Meridian APAC Pte.",
    jurisdiction: "Singapore",
    period: "Q2 2026",
    liability: "S$41,200.00",
    statusClass: "badge-soft badge-neutral",
    statusText: "In Preparation",
    filed: "—",
  },
  {
    id: "filing-5",
    filing: "Corporate Income Tax Return",
    entity: "Meridian DE GmbH",
    jurisdiction: "Germany",
    period: "FY 2025",
    liability: "€108,900.00",
    statusClass: "badge-soft badge-danger",
    statusText: "Notice Received",
    filed: "Feb 28, 2026",
  },
];
