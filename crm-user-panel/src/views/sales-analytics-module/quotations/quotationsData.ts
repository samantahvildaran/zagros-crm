export type QuoteStatus = "Pending" | "Approved" | "Rejected" | "Expired";

export type Quote = {
  no: string;
  customer: string;
  items: number;
  amount: number;
  // Percent off; null for "No discount".
  discount: number | null;
  status: QuoteStatus;
  // "2026-07-28"; null when not set.
  expiry: string | null;
  created: string;
  owner: string;
  probability: number;
  terms: string;
};

export const QUOTES: Quote[] = [
  {
    no: "QT-3481",
    customer: "Northwind Corp",
    items: 6,
    amount: 18400,
    discount: 5,
    status: "Pending",
    expiry: "2026-07-28",
    created: "2026-07-14",
    owner: "Maya Ross",
    probability: 60,
    terms: "Net 30",
  },
  {
    no: "QT-3480",
    customer: "Vantage Retail",
    items: 12,
    amount: 42000,
    discount: 10,
    status: "Approved",
    expiry: "2026-08-04",
    created: "2026-07-09",
    owner: "Daniel Cho",
    probability: 100,
    terms: "Net 15",
  },
  {
    no: "QT-3479",
    customer: "Orbit Logistics",
    items: 3,
    amount: 9600,
    discount: null,
    status: "Rejected",
    expiry: "2026-07-22",
    created: "2026-07-05",
    owner: "Priya Nair",
    probability: 0,
    terms: "Net 30",
  },
  {
    no: "QT-3478",
    customer: "BrightPath Inc",
    items: 8,
    amount: 27800,
    discount: 7.5,
    status: "Expired",
    expiry: "2026-07-10",
    created: "2026-06-20",
    owner: "Maya Ross",
    probability: 0,
    terms: "Net 45",
  },
  {
    no: "QT-3477",
    customer: "Cascade Manufacturing",
    items: 14,
    amount: 61200,
    discount: 12,
    status: "Approved",
    expiry: "2026-08-08",
    created: "2026-07-12",
    owner: "Leo Fischer",
    probability: 100,
    terms: "Net 60",
  },
  {
    no: "QT-3476",
    customer: "Northwind Corp",
    items: 2,
    amount: 5400,
    discount: null,
    status: "Pending",
    expiry: "2026-07-30",
    created: "2026-07-18",
    owner: "Daniel Cho",
    probability: 45,
    terms: "Net 30",
  },
  {
    no: "QT-3475",
    customer: "Silverline Retail Group",
    items: 9,
    amount: 33150,
    discount: 8,
    status: "Approved",
    expiry: "2026-08-02",
    created: "2026-07-08",
    owner: "Priya Nair",
    probability: 100,
    terms: "Net 15",
  },
  {
    no: "QT-3474",
    customer: "Vantage Retail",
    items: 5,
    amount: 14720,
    discount: null,
    status: "Rejected",
    expiry: "2026-07-18",
    created: "2026-07-02",
    owner: "Leo Fischer",
    probability: 0,
    terms: "Net 30",
  },
  {
    no: "QT-3473",
    customer: "Orbit Logistics",
    items: 20,
    amount: 88400,
    discount: 15,
    status: "Approved",
    expiry: "2026-08-12",
    created: "2026-07-15",
    owner: "Maya Ross",
    probability: 100,
    terms: "Net 60",
  },
  {
    no: "QT-3472",
    customer: "BrightPath Inc",
    items: 7,
    amount: 21900,
    discount: 6,
    status: "Pending",
    expiry: "2026-07-26",
    created: "2026-07-16",
    owner: "Daniel Cho",
    probability: 70,
    terms: "Net 30",
  },
  {
    no: "QT-3471",
    customer: "Cascade Manufacturing",
    items: 4,
    amount: 12300,
    discount: null,
    status: "Approved",
    expiry: "2026-08-06",
    created: "2026-07-11",
    owner: "Priya Nair",
    probability: 100,
    terms: "Net 45",
  },
  {
    no: "QT-3470",
    customer: "Silverline Retail Group",
    items: 11,
    amount: 47650,
    discount: 9,
    status: "Expired",
    expiry: "2026-07-08",
    created: "2026-06-18",
    owner: "Leo Fischer",
    probability: 0,
    terms: "Net 30",
  },
];

export const AVATAR: Record<string, string> = {
  "Northwind Corp": "avatar-20",
  "Vantage Retail": "avatar-21",
  "Orbit Logistics": "avatar-02",
  "BrightPath Inc": "avatar-12",
  "Cascade Manufacturing": "avatar-25",
  "Silverline Retail Group": "avatar-10",
  "Maya Ross": "avatar-18",
  "Daniel Cho": "avatar-09",
  "Priya Nair": "avatar-03",
  "Leo Fischer": "avatar-25",
  "Amelia Hart": "avatar-18",
};

export const STATUS_STYLE: Record<QuoteStatus, { badge: string; icon: string }> = {
  Pending: { badge: "badge-neutral", icon: "icon-clock-4" },
  Approved: { badge: "badge-success", icon: "icon-check-check" },
  Rejected: { badge: "badge-danger", icon: "icon-x-circle" },
  Expired: { badge: "badge-warning", icon: "icon-hourglass" },
};

export const FILTER_CHIPS: { status: "All" | QuoteStatus; count: number; icon?: string }[] = [
  { status: "All", count: 248 },
  { status: "Pending", count: 42, icon: "icon-clock-4 text-[12px]" },
  { status: "Approved", count: 168, icon: "icon-check-check text-[12px] u-color-color-success-600" },
  { status: "Rejected", count: 21, icon: "icon-x-circle text-[12px] u-color-color-danger-600" },
  { status: "Expired", count: 17, icon: "icon-hourglass text-[12px] u-color-color-warning-600" },
];

export const CUSTOMERS = [
  "Northwind Corp",
  "Vantage Retail",
  "Orbit Logistics",
  "BrightPath Inc",
  "Cascade Manufacturing",
];

const TODAY = Date.UTC(2026, 6, 21);
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// "Jul 28, 2026".
export const formatQuoteDate = (iso: string | null) => {
  if (!iso) return "—";
  const [year, month, day] = iso.split("-").map(Number);
  return `${MONTHS[month - 1]} ${day}, ${year}`;
};
export const TODAY_ISO = "2026-07-21";

export const daysLeft = (quote: Quote): { label: string; tone: string } => {
  if (quote.status !== "Pending" && quote.status !== "Approved") {
    return { label: quote.status === "Rejected" ? "Closed lost" : "Closed", tone: "u-color-text-tertiary" };
  }
  if (!quote.expiry) return { label: "—", tone: "u-color-text-tertiary" };
  const [year, month, day] = quote.expiry.split("-").map(Number);
  const left = Math.ceil((Date.UTC(year, month - 1, day) - TODAY) / 86400000);
  if (left < 0) return { label: "Overdue", tone: "u-color-color-danger-600" };
  return { label: `${left}d left`, tone: left <= 3 ? "u-color-color-warning-600" : "u-color-text-tertiary" };
};

export const formatAmount = (value: number) => `$${Math.round(value).toLocaleString("en-US")}`;
export const itemsLabel = (count: number) => `${count} ${count === 1 ? "item" : "items"}`;
