export const OPERATING_ACCOUNT = {
  name: "Operating Account",
  numberLabel: "···· 4821",
  numberDisplay: "····  ····  ····  4821",
  balanceVisible: "$842,600.00",
  balanceHidden: "•••••••••",
  bank: "Radasoft Bank",
};

export interface RecentActivityTxn {
  id: string;
  merchant: string;
  date: string;
  category: string;
  amountDisplay: string;
  isCredit: boolean;
  iconChipClass: string;
  iconClass: string;
}

export const RECENT_ACTIVITY: RecentActivityTxn[] = [
  {
    id: "aws",
    merchant: "AWS Web Services",
    date: "Jul 18, 2026",
    category: "Cloud Infrastructure",
    amountDisplay: "–$12,480.00",
    isCredit: false,
    iconChipClass: "icon-chip is-danger size-8 shrink-0",
    iconClass: "icon-arrow-up-right text-[13px]",
  },
  {
    id: "stripe",
    merchant: "Stripe Payout",
    date: "Jul 21, 2026",
    category: "Revenue",
    amountDisplay: "+$48,200.00",
    isCredit: true,
    iconChipClass: "icon-chip is-success size-8 shrink-0",
    iconClass: "icon-arrow-down-right text-[13px]",
  },
  {
    id: "payroll",
    merchant: "Payroll — July Run",
    date: "Jul 17, 2026",
    category: "Payroll",
    amountDisplay: "–$186,420.00",
    isCredit: false,
    iconChipClass: "icon-chip is-danger size-8 shrink-0",
    iconClass: "icon-arrow-up-right text-[13px]",
  },
  {
    id: "nova-retail",
    merchant: "Nova Retail Invoice #4471",
    date: "Jul 16, 2026",
    category: "Revenue",
    amountDisplay: "+$8,240.00",
    isCredit: true,
    iconChipClass: "icon-chip is-success size-8 shrink-0",
    iconClass: "icon-arrow-down-right text-[13px]",
  },
  {
    id: "meridian-lease",
    merchant: "Meridian Office Lease",
    date: "Jul 15, 2026",
    category: "Facilities",
    amountDisplay: "–$14,200.00",
    isCredit: false,
    iconChipClass: "icon-chip is-danger size-8 shrink-0",
    iconClass: "icon-arrow-up-right text-[13px]",
  },
];

export interface AccountOverviewRow {
  id: string;
  name: string;
  numberLabel: string;
  typeLabel: string;
  balanceDisplay: string;
  balanceColorClass?: string;
  iconChipClass: string;
  iconClass: string;
  // Omitted for accounts that don't offer a Freeze action (Equipment Loan).
  freeze?: { name: string; number: string };
}

export const ACCOUNTS_OVERVIEW: AccountOverviewRow[] = [
  {
    id: "operating",
    name: "Operating Account",
    numberLabel: "···· 4821 · Checking",
    typeLabel: "Checking",
    balanceDisplay: "$842,600.00",
    iconChipClass: "icon-chip is-primary size-9 shrink-0",
    iconClass: "icon-landmark text-[15px]",
    freeze: { name: "Operating Account", number: "···· 4821" },
  },
  {
    id: "reserve-savings",
    name: "Reserve Savings",
    numberLabel: "···· 1190 · Savings",
    typeLabel: "Savings",
    balanceDisplay: "$312,480.00",
    iconChipClass: "icon-chip is-success size-9 shrink-0",
    iconClass: "icon-piggy-bank text-[15px]",
    freeze: { name: "Reserve Savings", number: "···· 1190" },
  },
  {
    id: "eur-business",
    name: "EUR Business Account",
    numberLabel: "···· 7734 · Multi-currency",
    typeLabel: "Multi-currency",
    balanceDisplay: "€98,240.00",
    iconChipClass: "icon-chip is-info size-9 shrink-0",
    iconClass: "icon-globe text-[15px]",
    freeze: { name: "EUR Business Account", number: "···· 7734" },
  },
  {
    id: "equipment-loan",
    name: "Equipment Loan",
    numberLabel: "···· 2205 · Loan · 3.2yr remaining",
    typeLabel: "Loan",
    balanceDisplay: "–$64,120.00",
    balanceColorClass: "text-danger-600",
    iconChipClass: "icon-chip is-warning size-9 shrink-0",
    iconClass: "icon-scale text-[15px]",
  },
];

export interface SpendingCategory {
  label: string;
  amountDisplay: string;
  barClassName: string;
}

export const SPENDING_BY_CATEGORY: SpendingCategory[] = [
  { label: "Payroll", amountDisplay: "$186.4K", barClassName: "h-full rounded-full u-width-62_background-color-primary-500" },
  { label: "Infrastructure", amountDisplay: "$42.1K", barClassName: "h-full rounded-full u-width-24_background-color-info-500" },
  { label: "Facilities", amountDisplay: "$14.2K", barClassName: "h-full rounded-full u-width-12_background-color-warning-500" },
  { label: "Software & Tools", amountDisplay: "$6.8K", barClassName: "h-full rounded-full u-width-6_background-color-accent-500" },
];

export const SPENDING_TOTAL_DISPLAY = "$249,500.00";

export interface UpcomingPayment {
  id: string;
  badgeClassName: string;
  iconClass: string;
  label: string;
  dueLabel: string;
  daysBadgeClassName: string;
  daysLabel: string;
  amountDisplay: string;
}

export const UPCOMING_PAYMENTS: UpcomingPayment[] = [
  {
    id: "office-lease",
    badgeClassName: "relative z-10 grid place-items-center size-[30px] rounded-full shrink-0 badge-solid-warning",
    iconClass: "icon-building-2 text-[13px]",
    label: "Office Lease — August",
    dueLabel: "Due Jul 28",
    daysBadgeClassName: "badge-soft badge-warning !text-[9.5px] !py-0 !px-1.5",
    daysLabel: "3 days",
    amountDisplay: "$14,200.00",
  },
  {
    id: "equipment-loan-installment",
    badgeClassName: "relative z-10 grid place-items-center size-[30px] rounded-full shrink-0 badge-solid-neutral",
    iconClass: "icon-scale text-[13px]",
    label: "Equipment Loan Installment",
    dueLabel: "Due Jul 30",
    daysBadgeClassName: "badge-soft badge-neutral !text-[9.5px] !py-0 !px-1.5",
    daysLabel: "5 days",
    amountDisplay: "$2,840.00",
  },
  {
    id: "aws-monthly",
    badgeClassName: "relative z-10 grid place-items-center size-[30px] rounded-full shrink-0 badge-solid-neutral",
    iconClass: "icon-cloud text-[13px]",
    label: "AWS — Monthly Usage",
    dueLabel: "Due Aug 1",
    daysBadgeClassName: "badge-soft badge-neutral !text-[9.5px] !py-0 !px-1.5",
    daysLabel: "7 days",
    amountDisplay: "$12,480.00",
  },
];

export const UPCOMING_PAYMENTS_TOTAL_DISPLAY = "$29,520.00";

export const CASH_FLOW_SNAPSHOT = {
  runwayMonthsLabel: "15+",
  weeklyOutflowDisplay: "$203,000.00",
  reserveSavingsBalanceDisplay: "$312,480.00",
  runwayDisplay: "15+ months",
};
