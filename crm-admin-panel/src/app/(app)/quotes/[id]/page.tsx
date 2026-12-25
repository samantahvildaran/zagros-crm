"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  BadgeDollarSign,
  CalendarDays,
  FileText,
  Loader2,
  PackageSearch,
  ReceiptText,
  RefreshCw,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
import { toast } from "@/components/ui/Toast";

type ProductUnit = "ton" | "kg" | "meter" | "liter";
type SettlementMethod = "cash" | "check" | "credit";
type RemainderMethod = "cash" | "check" | null;

type QuoteItem = {
  productId: number;
  name: string;
  quantity: number;
  price: number;
  unit?: ProductUnit;
};

type AdminQuoteDetails = {
  id: number;
  ownerId: string;
  ownerName: string;
  ownerMobile?: string | null;
  ownerUsername?: string | null;
  ownerJobTitle?: string | null;
  ownerStatus?: string | null;
  customerId?: string | null;
  customerName: string;
  customerPhone?: string | null;
  quoteDate: string;
  description?: string | null;
  items: QuoteItem[];
  subtotal: number | string;
  discountType: "percent" | "amount";
  discountValue: number | string;
  discountAmount: number | string;
  total: number | string;
  settlementMethod: SettlementMethod;
  creditAmount?: number | string;
  remainderAmount?: number | string;
  remainderMethod?: RemainderMethod;
  status: "draft" | "submitted" | "financial_approved" | "manager_approved" | "awaiting_customer" | "customer_approved";
  createdAt: string;
  updatedAt?: string;
};

const UNIT_LABEL: Record<ProductUnit, string> = {
  ton: "تن",
  kg: "کیلوگرم",
  meter: "متر",
  liter: "لیتر",
};

const settlementLabel: Record<SettlementMethod, string> = {
  cash: "نقدی",
  check: "چکی",
  credit: "اعتباری",
};

const remainderLabel: Record<Exclude<RemainderMethod, null>, string> = {
  cash: "نقدی",
  check: "چکی",
};

const secondaryButtonClass =
  "!border-gray-300 !bg-white !text-gray-700 hover:!border-blue-300 hover:!bg-blue-50 hover:!text-blue-700 dark:!border-[#3a3a3a] dark:!bg-[#242424] dark:!text-gray-100 dark:hover:!border-[#4b5563] dark:hover:!bg-[#26364d] dark:hover:!text-blue-300";

const toPersianDigits = (value: unknown) =>
  String(value ?? "").replace(/\d/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)]);

const money = (value: number | string | null | undefined) =>
  `${Number(value || 0).toLocaleString("fa-IR")} ریال`;

const jalaliDate = (value?: string | null) => {
  if (!value) return "—";
  const date = new Date(`${String(value).slice(0, 10)}T00:00:00Z`);
  return Number.isNaN(date.getTime())
    ? toPersianDigits(String(value).replace(/-/g, "/"))
    : new Intl.DateTimeFormat("fa-IR-u-ca-persian", { timeZone: "UTC", year: "numeric", month: "2-digit", day: "2-digit" }).format(date);
};

const dateTime = (value?: string | null) => {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? toPersianDigits(value)
    : new Intl.DateTimeFormat("fa-IR-u-ca-persian", { dateStyle: "short", timeStyle: "short" }).format(date);
};

export default function AdminQuoteDetailsPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [quote, setQuote] = useState<AdminQuoteDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [approving, setApproving] = useState(false);
  const [itemQuery, setItemQuery] = useState("");

  const load = useCallback(async () => {
    const id = Number(params.id);

    if (!Number.isInteger(id) || id <= 0) {
      router.replace("/quotes");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `/api/admin-quotes?id=${encodeURIComponent(String(id))}`,
        { cache: "no-store" },
      );
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.message || "پیش‌فاکتور یافت نشد");
      }

      setQuote(data);
    } catch (error) {
      toast.error(
        "خطا در دریافت جزئیات پیش‌فاکتور",
        error instanceof Error ? error.message : undefined,
      );
      router.replace("/quotes");
    } finally {
      setLoading(false);
    }
  }, [params.id, router]);

  useEffect(() => {
    void load();
  }, [load]);

  const approveFinancial = async () => {
    if (!quote || quote.status !== "submitted" || approving) return;

    setApproving(true);

    try {
      const response = await fetch(
        `/api/admin-quotes?id=${encodeURIComponent(
          String(quote.id),
        )}&action=financial-approve`,
        {
          method: "PATCH",
          cache: "no-store",
        },
      );

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(data?.message || "تأیید مالی انجام نشد");
      }

      setQuote(data);
      toast.success(
        "تأیید مالی انجام شد",
        "پیش‌فاکتور اکنون در لیست بارگیری کارشناس فروش قابل مشاهده است.",
      );
    } catch (error) {
      toast.error(
        "تأیید مالی انجام نشد",
        error instanceof Error ? error.message : undefined,
      );
    } finally {
      setApproving(false);
    }
  };

  const visibleItems = useMemo(() => {
    if (!quote) return [];

    const q = itemQuery.trim().toLocaleLowerCase("fa-IR");
    if (!q) return quote.items || [];

    return (quote.items || []).filter((item) =>
      [item.name, item.productId, item.unit ? UNIT_LABEL[item.unit] : ""]
        .join(" ")
        .toLocaleLowerCase("fa-IR")
        .includes(q),
    );
  }, [quote, itemQuery]);

  if (loading || !quote) {
    return (
      <main className="min-h-full bg-gray-50 p-4 dark:bg-[#0a0a0a] sm:p-6" dir="rtl">
        <div className="mx-auto flex min-h-72 max-w-7xl items-center justify-center rounded-2xl border border-gray-200 bg-white dark:border-[#2b2b2b] dark:bg-[#151515]">
          <Loader2 className="h-7 w-7 animate-spin text-blue-500" />
        </div>
      </main>
    );
  }

  return (
    <main
      className="min-h-full bg-gray-50 p-4 text-gray-900 dark:bg-[#0a0a0a] dark:text-gray-100 sm:p-6"
      dir="rtl"
    >
      <div className="mx-auto max-w-7xl space-y-5">
        <section className="rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-[#2b2b2b] dark:bg-[#151515]">
          <header className="flex flex-col gap-4 border-b border-gray-200 p-5 sm:flex-row sm:items-center sm:justify-between dark:border-[#2b2b2b]">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => router.push("/quotes")}
                className="grid h-10 w-10 place-items-center rounded-xl text-gray-500 transition hover:bg-gray-100 hover:text-blue-600 dark:hover:bg-[#222]"
                aria-label="بازگشت"
              >
                <ArrowRight size={20} />
              </button>

              <span className="rounded-xl bg-blue-500/10 p-2 text-blue-500">
                <FileText size={21} />
              </span>

              <div>
                <h1 className="text-xl font-bold">جزئیات پیش‌فاکتور</h1>
                <p className="mt-1 text-xs text-gray-500">
                  اطلاعات کامل مشتری، کارشناس فروش، تسویه و کالاها
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${quote.status === "financial_approved"
                    ? "border-emerald-300/40 bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-300"
                    : quote.status === "submitted"
                      ? "border-blue-300/40 bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-300"
                      : "border-amber-300/40 bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-300"
                  }`}
              >
                {quote.status === "financial_approved"
                  ? "تأیید مالی شده"
                  : quote.status === "submitted"
                    ? "در انتظار تأیید مالی"
                    : "پیش‌نویس"}
              </span>

              {quote.status === "submitted" ? (
                <Button
                  type="button"
                  size="sm"
                  icon={ShieldCheck}
                  loading={approving}
                  disabled={approving}
                  onClick={() => void approveFinancial()}
                >
                  تأیید مالی
                </Button>
              ) : null}

              <Button
                type="button"
                size="sm"
                variant="secondary"
                className={secondaryButtonClass}
                icon={RefreshCw}
                onClick={() => void load()}
              >
                بروزرسانی
              </Button>
            </div>
          </header>

          <div className="space-y-5 p-5">
            <SectionTitle icon={UserRound} title="اطلاعات کارشناس فروش" />

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <InfoCard label="نام کارشناس" value={quote.ownerName || "—"} />
              <InfoCard
                label="شماره موبایل"
                value={quote.ownerMobile || "—"}
                dir="ltr"
              />
              <InfoCard
                label="نام کاربری"
                value={quote.ownerUsername || "—"}
                dir="ltr"
              />
              <InfoCard label="سمت" value={quote.ownerJobTitle || "—"} />
            </div>

            <div className="border-t border-gray-200 pt-5 dark:border-[#2b2b2b]">
              <SectionTitle icon={UserRound} title="اطلاعات مشتری و پیش‌فاکتور" />
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <InfoCard label="نام مشتری" value={quote.customerName || "—"} />
              <InfoCard
                label="شماره مشتری"
                value={quote.customerPhone || "—"}
                dir="ltr"
              />
              <InfoCard label="تاریخ پیش‌فاکتور" value={jalaliDate(quote.quoteDate)} />
              <InfoCard label="تاریخ ثبت" value={dateTime(quote.createdAt)} />
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <InfoCard
                label="نحوه تسویه"
                value={settlementLabel[quote.settlementMethod] || quote.settlementMethod}
              />
              <InfoCard
                label="جمع کالاها"
                value={money(quote.subtotal)}
                numeric
              />
              <InfoCard
                label="تخفیف"
                value={
                  quote.discountType === "percent"
                    ? `${Number(quote.discountValue || 0).toLocaleString("fa-IR")}٪ — ${money(
                      quote.discountAmount,
                    )}`
                    : money(quote.discountAmount)
                }
                numeric
              />
              <InfoCard
                label="مبلغ نهایی"
                value={money(quote.total)}
                numeric
                emphasize
              />
            </div>

            {quote.settlementMethod === "credit" ? (
              <section className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4 dark:border-emerald-900/40 dark:bg-emerald-900/10">
                <div className="mb-3 flex items-center gap-2 text-sm font-bold text-emerald-700 dark:text-emerald-300">
                  <BadgeDollarSign size={18} />
                  جزئیات تسویه اعتباری
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  <InfoCard
                    label="استفاده از اعتبار"
                    value={money(quote.creditAmount)}
                    numeric
                  />
                  <InfoCard
                    label="مانده پرداخت"
                    value={money(quote.remainderAmount)}
                    numeric
                  />
                  <InfoCard
                    label="روش پرداخت مانده"
                    value={
                      quote.remainderMethod
                        ? remainderLabel[quote.remainderMethod]
                        : Number(quote.remainderAmount || 0) > 0
                          ? "—"
                          : "بدون مانده"
                    }
                  />
                </div>
              </section>
            ) : null}

            <section className="overflow-hidden rounded-2xl border border-gray-200 dark:border-[#2b2b2b]">
              <div className="flex flex-col gap-3 border-b border-gray-200 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-[#2b2b2b]">
                <div>
                  <div className="flex items-center gap-2 font-bold">
                    <PackageSearch size={18} className="text-blue-500" />
                    اقلام پیش‌فاکتور
                  </div>
                  <p className="mt-1 text-xs text-gray-500">
                    تعداد، واحد، قیمت واحد و جمع هر کالا
                  </p>
                </div>

                <input
                  value={itemQuery}
                  onChange={(event) => setItemQuery(event.target.value)}
                  placeholder="جستجو در کالاها..."
                  className="h-10 w-full rounded-xl border border-gray-300 bg-white px-3 text-sm outline-none focus:border-blue-500 sm:w-72 dark:border-[#3a3a3a] dark:bg-[#0b0b0b]"
                />
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[850px] text-right text-sm">
                  <thead className="bg-gray-100 text-gray-700 dark:bg-[#090909] dark:text-gray-300">
                    <tr>
                      <th className="w-16 p-4">ردیف</th>
                      <th className="p-4">کالا</th>
                      <th className="w-28 p-4">واحد</th>
                      <th className="w-32 p-4">تعداد</th>
                      <th className="w-44 p-4">قیمت واحد</th>
                      <th className="w-44 p-4">جمع</th>
                    </tr>
                  </thead>
                  <tbody>
                    {visibleItems.length ? (
                      visibleItems.map((item, index) => (
                        <tr
                          key={`${item.productId}-${index}`}
                          className="border-t border-gray-200 dark:border-[#2b2b2b]"
                        >
                          <td className="p-4 text-gray-500">
                            {(index + 1).toLocaleString("fa-IR")}
                          </td>
                          <td className="p-4">
                            <div className="font-medium">{item.name || "—"}</div>
                            <div className="mt-1 text-[11px] text-gray-400">
                              کد کالا {Number(item.productId).toLocaleString("fa-IR")}
                            </div>
                          </td>
                          <td className="p-4">
                            {item.unit ? UNIT_LABEL[item.unit] : "—"}
                          </td>
                          <td className="p-4 tabular-nums">
                            {Number(item.quantity || 0).toLocaleString("fa-IR", {
                              maximumFractionDigits: 3,
                            })}
                          </td>
                          <td className="p-4 tabular-nums">{money(item.price)}</td>
                          <td className="p-4 font-bold tabular-nums">
                            {money(Number(item.price || 0) * Number(item.quantity || 0))}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={6} className="p-10 text-center text-gray-500">
                          کالایی یافت نشد.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>

            {quote.description ? (
              <section className="rounded-2xl border border-gray-200 p-4 dark:border-[#2b2b2b]">
                <div className="mb-2 flex items-center gap-2 font-bold">
                  <ReceiptText size={18} className="text-blue-500" />
                  توضیحات
                </div>
                <p className="whitespace-pre-wrap text-sm leading-7 text-gray-600 dark:text-gray-300">
                  {quote.description}
                </p>
              </section>
            ) : null}

            <div className="grid gap-3 sm:grid-cols-2">
              <InfoCard label="آخرین بروزرسانی" value={dateTime(quote.updatedAt)} />
              <InfoCard
                label="وضعیت دسترسی کارشناس"
                value={
                  quote.ownerStatus === "active"
                    ? "فعال"
                    : quote.ownerStatus === "inactive"
                      ? "غیرفعال"
                      : quote.ownerStatus === "banned"
                        ? "مسدود"
                        : quote.ownerStatus || "—"
                }
              />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

function SectionTitle({
  icon: Icon,
  title,
}: {
  icon: typeof UserRound;
  title: string;
}) {
  return (
    <div className="flex items-center gap-2 text-base font-bold">
      <Icon size={18} className="text-blue-500" />
      {title}
    </div>
  );
}

function InfoCard({
  label,
  value,
  dir = "rtl",
  numeric = false,
  emphasize = false,
}: {
  label: string;
  value: string;
  dir?: "rtl" | "ltr";
  numeric?: boolean;
  emphasize?: boolean;
}) {
  return (
    <div
      className={`rounded-xl border p-4 ${emphasize
        ? "border-emerald-200 bg-emerald-50/60 dark:border-emerald-900/40 dark:bg-emerald-900/10"
        : "border-gray-200 bg-gray-50/70 dark:border-[#252525] dark:bg-[#101010]"
        }`}
    >
      <div className="text-xs text-gray-500">{label}</div>
      <div
        dir={dir}
        className={`mt-2 break-words text-sm font-bold ${numeric ? "tabular-nums" : ""
          } ${emphasize ? "text-emerald-700 dark:text-emerald-300" : ""}`}
      >
        {value}
      </div>
    </div>
  );
}
