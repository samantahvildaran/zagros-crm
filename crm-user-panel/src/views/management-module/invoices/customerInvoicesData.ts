import { settlementMethodLabel } from "../../../utils/settlementMethodLabel";
import type { FilterDrawerConfig } from "../../../components/filter-drawer/useFilterDrawer";

export const STATUS_LABELS: Record<string, string> = {
  draft: "پیش‌نویس",
  submitted: "ارسال‌شده",
  financial_approved: "تأیید مالی",
  manager_approved: "تأیید مدیر",
  awaiting_customer: "در انتظار مشتری",
  customer_approved: "تأیید مشتری",
  customer_rejected: "رد شده",
};

export const STATUS_BADGES: Record<string, string> = {
  draft: "badge-neutral",
  submitted: "badge-info",
  financial_approved: "badge-success",
  manager_approved: "badge-success",
  awaiting_customer: "badge-warning",
  customer_approved: "badge-success",
  customer_rejected: "badge-danger",
};



export const INVOICE_FILTERS = {
  checks: {
    Status: {
      options: [
        "پیش‌نویس",
        "ارسال‌شده",
        "تأیید مالی",
        "تأیید مدیر",
        "در انتظار مشتری",
        "تأیید مشتری",
        "رد شده",
      ],
      initial: [],
    },
    Payment: {
      options: ["نقدی", "چک", "اعتباری"],
      initial: [],
    },
  },
  ranges: {
    amount: {
      min: 0,
      max: 1_000_000_000,
      prefix: "ریال ",
      initial: [0, 1_000_000_000] as [number, number],
    },
  },
} satisfies FilterDrawerConfig;

export interface ApiSalesQuote {
  id: number;
  archivedAt?: string | null;
  canArchive?: boolean;
  ownerId: string;
  customerId: string | null;
  customerName: string;
  customerPhone: string | null;
  quoteDate: string;
  description: string | null;
  items: Array<{
    productId: number;
    name: string;
    quantity: number;
    price: number;
    unit?: string;
  }>;
  subtotal: number | string;
  discountType: string;
  discountValue: number | string;
  discountAmount: number | string;
  total: number | string;
  settlementMethod: string;
  creditAmount: number | string;
  remainderAmount: number | string;
  remainderMethod: string | null;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export interface CustomerInvoiceRow {
  id: string;
  rawId: number;
  archivedAt?: string | null;
  canArchive: boolean;
  customerId: string | null;
  customer: string;
  customerPhone: string;
  quoteDate: string;
  amount: string;
  amountValue: number;
  payment: string;
  status: string;
  statusKey: string;
  badge: string;
  items: string;
  itemCount: number;
}

export const COLUMNS = [
  "پیش‌فاکتور",
  "تاریخ",
  "مشتری",
  "مبلغ",
  "نحوه تسویه",
  "وضعیت",
  "متراژ",
] as const;

const faNumber = (value: number) => value.toLocaleString("fa-IR");

const faDate = (value: string) => {
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) return value || "—";
  return new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(date);
};

export const mapQuoteToInvoiceRow = (quote: ApiSalesQuote, settlementOptions: readonly { value: string; label: string }[] = []): CustomerInvoiceRow => {
  const total = Number(quote.total || 0);
  const itemCount = Array.isArray(quote.items)
    ? quote.items.reduce((sum, item) => sum + Number(item.quantity || 0), 0)
    : 0;

  return {
    id: `PF-${faNumber(Number(quote.id || 0))}`,
    rawId: Number(quote.id || 0),
    archivedAt: quote.archivedAt,
    canArchive: quote.canArchive === true,
    customerId: quote.customerId || null,
    customer: quote.customerName || "بدون نام",
    customerPhone: quote.customerPhone || "—",
    quoteDate: faDate(quote.quoteDate),
    amount: `${faNumber(total)} ریال`,
    amountValue: total,
    payment: settlementMethodLabel(quote.settlementMethod, settlementOptions),
    status: STATUS_LABELS[quote.status] || quote.status || "—",
    statusKey: quote.status || "",
    badge: STATUS_BADGES[quote.status] || "badge-neutral",
    items: `${faNumber(itemCount)} متر`,
    itemCount,
  };
};

export const invoiceCellText = (invoice: CustomerInvoiceRow, column: number) =>
  [
    invoice.id,
    invoice.quoteDate,
    invoice.customer,
    invoice.amount,
    invoice.payment,
    invoice.status,
    invoice.items,
  ][column - 2] ?? "";
