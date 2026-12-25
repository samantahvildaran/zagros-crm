export type AccountCategory = "Assets" | "Liabilities" | "Equity" | "Revenue" | "Expenses";
export type AccountCategoryKey = "assets" | "liabilities" | "equity" | "revenue" | "expenses";

export interface AccountRow {
  number: string;
  name: string;
  searchKey: string;
  balanceDisplay: string;
  balanceInput: string;
  status: "Active" | "Archived";
}

export interface AccountGroup {
  key: AccountCategoryKey;
  code: string;
  category: AccountCategory;
  icon: string;
  totalDisplay: string;
  defaultExpanded: boolean;
  rows: AccountRow[];
}

export const ACCOUNTS_SUMMARY_LABEL = "86 accounts across 5 categories";

export interface CategorySummaryCard {
  category: AccountCategory;
  icon: string;
  amount: string;
  countLabel: string;
}

export const CATEGORY_SUMMARY: CategorySummaryCard[] = [
  { category: "Assets", icon: "icon-folder-open text-[11px] u-color-color-primary-500", amount: "$1,029,020", countLabel: "14 accounts" },
  { category: "Liabilities", icon: "icon-folder-open text-[11px] text-danger-500", amount: "$94,180", countLabel: "6 accounts" },
  { category: "Equity", icon: "icon-folder text-[11px] text-tertiary", amount: "$420,000", countLabel: "3 accounts" },
  { category: "Revenue", icon: "icon-folder-open text-[11px] text-success-500", amount: "$612,400", countLabel: "8 accounts" },
  { category: "Expenses", icon: "icon-folder-open text-[11px] text-warning-500", amount: "$96,761", countLabel: "55 accounts" },
];

export interface CategoryShare {
  category: AccountCategory;
  dotClass: string;
  percent: string;
}

export const CATEGORY_SHARE: CategoryShare[] = [
  { category: "Assets", dotClass: "bg-primary-500", percent: "46%" },
  { category: "Liabilities", dotClass: "bg-danger-500", percent: "4%" },
  { category: "Equity", dotClass: "u-background-text-tertiary", percent: "19%" },
  { category: "Revenue", dotClass: "bg-success-500", percent: "27%" },
  { category: "Expenses", dotClass: "bg-warning-500", percent: "4%" },
];

export const ACCOUNT_GROUPS: AccountGroup[] = [
  {
    key: "assets",
    code: "1000",
    category: "Assets",
    icon: "icon-folder-open text-[13px] u-color-color-primary-500",
    totalDisplay: "$1,029,020.00",
    defaultExpanded: true,
    rows: [
      {
        number: "1010",
        name: "Operating Cash",
        searchKey: "1010 operating cash",
        balanceDisplay: "$842,600.00",
        balanceInput: "842600",
        status: "Active",
      },
      {
        number: "1200",
        name: "Accounts Receivable",
        searchKey: "1200 accounts receivable",
        balanceDisplay: "$186,420.00",
        balanceInput: "186420",
        status: "Active",
      },
      {
        number: "1400",
        name: "Inventory Asset",
        searchKey: "1400 inventory asset",
        balanceDisplay: "$0.00",
        balanceInput: "0",
        status: "Archived",
      },
    ],
  },
  {
    key: "liabilities",
    code: "2000",
    category: "Liabilities",
    icon: "icon-folder-open text-[13px] text-danger-500",
    totalDisplay: "$94,180.00",
    defaultExpanded: true,
    rows: [
      {
        number: "2010",
        name: "Accounts Payable",
        searchKey: "2010 accounts payable",
        balanceDisplay: "$94,180.00",
        balanceInput: "94180",
        status: "Active",
      },
    ],
  },
  {
    key: "equity",
    code: "3000",
    category: "Equity",
    icon: "icon-folder text-[13px] text-tertiary",
    totalDisplay: "$420,000.00",
    defaultExpanded: false,
    rows: [
      {
        number: "3010",
        name: "Owner’s Equity",
        searchKey: "3010 owners equity",
        balanceDisplay: "$420,000.00",
        balanceInput: "420000",
        status: "Active",
      },
    ],
  },
  {
    key: "revenue",
    code: "4000",
    category: "Revenue",
    icon: "icon-folder-open text-[13px] text-success-500",
    totalDisplay: "$612,400.00",
    defaultExpanded: true,
    rows: [
      {
        number: "4010",
        name: "Sales Revenue",
        searchKey: "4010 sales revenue",
        balanceDisplay: "$586,200.00",
        balanceInput: "586200",
        status: "Active",
      },
      {
        number: "4020",
        name: "Service Revenue",
        searchKey: "4020 service revenue",
        balanceDisplay: "$26,200.00",
        balanceInput: "26200",
        status: "Active",
      },
    ],
  },
  {
    key: "expenses",
    code: "6000",
    category: "Expenses",
    icon: "icon-folder-open text-[13px] text-warning-500",
    totalDisplay: "$96,760.80",
    defaultExpanded: true,
    rows: [
      {
        number: "6210",
        name: "Cloud Infrastructure",
        searchKey: "6210 cloud infrastructure",
        balanceDisplay: "$96,760.00",
        balanceInput: "96760",
        status: "Active",
      },
      {
        number: "6410",
        name: "Payroll Expense",
        searchKey: "6410 payroll expense",
        balanceDisplay: "$0.80",
        balanceInput: "0.80",
        status: "Active",
      },
    ],
  },
];

export interface RecentAccountActivity {
  id: string;
  iconClass: string;
  iconWrapClass: string;
  label: string;
  dateLabel: string;
}

export const RECENT_ACCOUNT_ACTIVITY: RecentAccountActivity[] = [
  {
    id: "4020",
    iconClass: "icon-plus text-[12px]",
    iconWrapClass: "grid place-items-center size-7 rounded-lg shrink-0 u-background-color-success-100_color-color-success-700",
    label: "4020 · Service Revenue",
    dateLabel: "Added Jul 14, 2026",
  },
  {
    id: "6410",
    iconClass: "icon-plus text-[12px]",
    iconWrapClass: "grid place-items-center size-7 rounded-lg shrink-0 u-background-color-success-100_color-color-success-700",
    label: "6410 · Payroll Expense",
    dateLabel: "Added Jun 30, 2026",
  },
  {
    id: "1400",
    iconClass: "icon-archive text-[12px]",
    iconWrapClass: "grid place-items-center size-7 rounded-lg shrink-0 bg-sunken-text-tertiary",
    label: "1400 · Inventory Asset",
    dateLabel: "Archived Jun 22, 2026",
  },
];

export const ACCOUNT_TYPE_OPTIONS: AccountCategory[] = ["Assets", "Liabilities", "Equity", "Revenue", "Expenses"];

export const CATEGORY_KEY_BY_LABEL: Record<AccountCategory, AccountCategoryKey> = {
  Assets: "assets",
  Liabilities: "liabilities",
  Equity: "equity",
  Revenue: "revenue",
  Expenses: "expenses",
};

export const TYPE_FILTER_OPTIONS: { value: "all" | AccountCategoryKey; label: string }[] = [
  { value: "all", label: "All Types" },
  { value: "assets", label: "Assets" },
  { value: "liabilities", label: "Liabilities" },
  { value: "equity", label: "Equity" },
  { value: "revenue", label: "Revenue" },
  { value: "expenses", label: "Expenses" },
];

export const MAPPING_STATUS = {
  mappedLabel: "78 of 86 accounts mapped",
  percentLabel: "91%",
  barClassName: "h-full rounded-full u-width-91_background-color-primary-500",
};
