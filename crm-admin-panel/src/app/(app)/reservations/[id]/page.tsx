"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  Eye,
  Loader2,
  PackagePlus,
  RefreshCw,
  ShieldCheck,
  UserRound,
  Warehouse,
  XCircle,
} from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
import { toast } from "@/components/ui/Toast";

type ProductUnit = "ton" | "kg" | "meter" | "liter";
type InventoryStockUnit =
  | "pallet"
  | "carton"
  | "ton"
  | "kg"
  | "meter"
  | "liter";
type ReservationStatus =
  | "draft"
  | "pending_accounting"
  | "approved"
  | "rejected"
  | "converted";

type ReservationItem = {
  productId: number;
  name: string;
  quantity: number;
  price: number;
  unit?: ProductUnit;
  warehouseId: number;
  warehouseName: string;
  inventoryQuantity: number;
  stockUnit: InventoryStockUnit;
};

type AdminReservationDetails = {
  id: number;
  ownerId: string;
  ownerName?: string;
  ownerMobile?: string | null;
  ownerUsername?: string | null;
  ownerJobTitle?: string | null;
  ownerStatus?: string | null;
  customerId?: string | null;
  customerName: string;
  customerPhone?: string | null;
  reservationDate: string;
  description?: string | null;
  items: ReservationItem[];
  subtotal: number;
  discountType: "percent" | "amount";
  discountValue: number;
  discountAmount: number;
  total: number;
  settlementMethod: "cash" | "check" | "credit";
  remainderMethod?: "cash" | "check" | null;
  status: ReservationStatus;
  accountingNote?: string | null;
  approvedAt?: string | null;
  quoteId?: number | null;
  createdAt: string;
  updatedAt?: string;
};

const UNIT_LABEL: Record<ProductUnit, string> = {
  ton: "تن",
  kg: "کیلوگرم",
  meter: "متر",
  liter: "لیتر",
};

const STOCK_LABEL: Record<InventoryStockUnit, string> = {
  pallet: "پالت",
  carton: "کارتن",
  ton: "تن",
  kg: "کیلوگرم",
  meter: "متر",
  liter: "لیتر",
};

const STATUS_LABEL: Record<ReservationStatus, string> = {
  draft: "ثبت موقت",
  pending_accounting: "در انتظار حسابداری",
  approved: "تایید حسابداری",
  rejected: "رد حسابداری",
  converted: "تبدیل‌شده به پیش‌فاکتور",
};

const settlementLabel = {
  cash: "نقدی",
  check: "چکی",
  credit: "اعتباری",
} as const;

const secondaryButtonClass =
  "!border-gray-300 !bg-white !text-gray-700 hover:!border-blue-300 hover:!bg-blue-50 hover:!text-blue-700 dark:!border-[#3a3a3a] dark:!bg-[#242424] dark:!text-gray-100 dark:hover:!border-[#4b5563] dark:hover:!bg-[#26364d] dark:hover:!text-blue-300";

const toPersianDigits = (value: unknown) =>
  String(value ?? "").replace(/\d/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)]);

const money = (value: number | string | null | undefined) =>
  `${Number(value || 0).toLocaleString("fa-IR")} ریال`;

const jalaliDate = (value?: string | null) =>
  value ? toPersianDigits(String(value).replace(/-/g, "/")) : "—";

const dateTime = (value?: string | null) => {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? toPersianDigits(value)
    : date.toLocaleString("fa-IR");
};

export default function AdminReservationDetailsPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [reservation, setReservation] =
    useState<AdminReservationDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState<"approve" | "reject" | null>(null);
  const [itemQuery, setItemQuery] = useState("");

  const load = useCallback(async () => {
    const id = Number(params.id);

    if (!Number.isInteger(id) || id <= 0) {
      router.replace("/reservations");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `/api/admin-reservations?id=${encodeURIComponent(String(id))}`,
        { cache: "no-store" },
      );
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.message || "رزرو کالا یافت نشد");
      }

      setReservation(data);
    } catch (error) {
      toast.error(
        "خطا در دریافت جزئیات رزرو",
        error instanceof Error ? error.message : undefined,
      );
      router.replace("/reservations");
    } finally {
      setLoading(false);
    }
  }, [params.id, router]);

  useEffect(() => {
    void load();
  }, [load]);

  const visibleItems = useMemo(() => {
    if (!reservation) return [];

    const q = itemQuery.trim().toLocaleLowerCase("fa-IR");
    if (!q) return reservation.items || [];

    return (reservation.items || []).filter((item) =>
      [
        item.name,
        item.productId,
        item.warehouseName,
        item.unit ? UNIT_LABEL[item.unit] : "",
        STOCK_LABEL[item.stockUnit],
      ]
        .join(" ")
        .toLocaleLowerCase("fa-IR")
        .includes(q),
    );
  }, [reservation, itemQuery]);

  const accountingAction = async (action: "approve" | "reject") => {
    if (!reservation || reservation.status !== "pending_accounting" || busy) {
      return;
    }

    setBusy(action);

    try {
      const response = await fetch(
        `/api/admin-reservations?id=${reservation.id}&action=${action}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body:
            action === "reject"
              ? JSON.stringify({ note: "رد توسط حسابداری" })
              : JSON.stringify({}),
        },
      );
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.message || "عملیات انجام نشد");
      }

      toast.success(
        action === "approve"
          ? "رزرو تایید شد و موجودی انبار کسر شد"
          : "رزرو توسط حسابداری رد شد",
      );
      await load();
    } catch (error) {
      toast.error(
        "عملیات ناموفق بود",
        error instanceof Error ? error.message : undefined,
      );
    } finally {
      setBusy(null);
    }
  };

  if (loading || !reservation) {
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
                onClick={() => router.push("/reservations")}
                className="grid h-10 w-10 place-items-center rounded-xl text-gray-500 transition hover:bg-gray-100 hover:text-blue-600 dark:hover:bg-[#222]"
                aria-label="بازگشت"
              >
                <ArrowRight size={20} />
              </button>

              <span className="rounded-xl bg-blue-500/10 p-2 text-blue-500">
                <PackagePlus size={21} />
              </span>

              <div>
                <h1 className="text-xl font-bold">جزئیات رزرو کالا</h1>
                <p className="mt-1 text-xs text-gray-500">
                  اطلاعات کامل رزرو، انبار، کارشناس فروش و حسابداری
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <StatusPill status={reservation.status} />

              {reservation.status === "pending_accounting" ? (
                <>
                  <Button
                    type="button"
                    size="sm"
                    icon={CheckCircle2}
                    loading={busy === "approve"}
                    disabled={busy !== null}
                    onClick={() => void accountingAction("approve")}
                  >
                    تایید حسابداری
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="danger"
                    icon={XCircle}
                    loading={busy === "reject"}
                    disabled={busy !== null}
                    onClick={() => void accountingAction("reject")}
                  >
                    رد
                  </Button>
                </>
              ) : null}

              {reservation.quoteId ? (
                <Button
                  href={`/quotes/${reservation.quoteId}`}
                  type="button"
                  size="sm"
                  variant="secondary"
                  className={secondaryButtonClass}
                  icon={Eye}
                >
                  مشاهده پیش‌فاکتور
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
            <section
              className={`rounded-2xl border p-4 ${reservation.status === "rejected"
                  ? "border-red-200 bg-red-50 dark:border-red-900/40 dark:bg-red-900/10"
                  : reservation.status === "approved" ||
                    reservation.status === "converted"
                    ? "border-emerald-200 bg-emerald-50 dark:border-emerald-900/40 dark:bg-emerald-900/10"
                    : reservation.status === "pending_accounting"
                      ? "border-blue-200 bg-blue-50 dark:border-blue-900/40 dark:bg-blue-900/10"
                      : "border-amber-200 bg-amber-50 dark:border-amber-900/40 dark:bg-amber-900/10"
                }`}
            >
              <div className="flex items-start gap-3">
                {reservation.status === "rejected" ? (
                  <XCircle className="mt-0.5 text-red-500" size={19} />
                ) : reservation.status === "approved" ||
                  reservation.status === "converted" ? (
                  <ShieldCheck className="mt-0.5 text-emerald-600" size={19} />
                ) : reservation.status === "pending_accounting" ? (
                  <Clock3 className="mt-0.5 text-blue-600" size={19} />
                ) : (
                  <PackagePlus className="mt-0.5 text-amber-600" size={19} />
                )}

                <div>
                  <div className="text-sm font-bold">
                    {STATUS_LABEL[reservation.status]}
                  </div>
                  {reservation.accountingNote ? (
                    <p className="mt-2 text-xs leading-6 text-red-600 dark:text-red-300">
                      توضیح حسابداری: {reservation.accountingNote}
                    </p>
                  ) : (
                    <p className="mt-1 text-xs text-gray-500">
                      وضعیت فعلی رزرو و فرآیند حسابداری در این بخش نمایش داده می‌شود.
                    </p>
                  )}
                </div>
              </div>
            </section>

            <SectionTitle icon={UserRound} title="اطلاعات کارشناس فروش" />

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <InfoCard label="نام کارشناس" value={reservation.ownerName || "—"} />
              <InfoCard
                label="شماره موبایل"
                value={reservation.ownerMobile || "—"}
                dir="ltr"
              />
              <InfoCard
                label="نام کاربری"
                value={reservation.ownerUsername || "—"}
                dir="ltr"
              />
              <InfoCard label="سمت" value={reservation.ownerJobTitle || "—"} />
            </div>

            <div className="border-t border-gray-200 pt-5 dark:border-[#2b2b2b]">
              <SectionTitle icon={UserRound} title="اطلاعات مشتری و رزرو" />
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <InfoCard label="نام مشتری" value={reservation.customerName || "—"} />
              <InfoCard
                label="شماره مشتری"
                value={reservation.customerPhone || "—"}
                dir="ltr"
              />
              <InfoCard
                label="تاریخ رزرو"
                value={jalaliDate(reservation.reservationDate)}
              />
              <InfoCard label="تاریخ ثبت" value={dateTime(reservation.createdAt)} />
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <InfoCard
                label="نحوه تسویه"
                value={settlementLabel[reservation.settlementMethod]}
              />
              <InfoCard
                label="جمع کالاها"
                value={money(reservation.subtotal)}
                numeric
              />
              <InfoCard
                label="تخفیف"
                value={
                  reservation.discountType === "percent"
                    ? `${Number(reservation.discountValue || 0).toLocaleString("fa-IR")}٪ — ${money(
                      reservation.discountAmount,
                    )}`
                    : money(reservation.discountAmount)
                }
                numeric
              />
              <InfoCard
                label="مبلغ نهایی"
                value={money(reservation.total)}
                numeric
                emphasize
              />
            </div>

            {reservation.approvedAt ? (
              <div className="grid gap-3 sm:grid-cols-2">
                <InfoCard
                  label="زمان تایید حسابداری"
                  value={dateTime(reservation.approvedAt)}
                />
                <InfoCard
                  label="آخرین بروزرسانی"
                  value={dateTime(reservation.updatedAt)}
                />
              </div>
            ) : null}

            <section className="overflow-hidden rounded-2xl border border-gray-200 dark:border-[#2b2b2b]">
              <div className="flex flex-col gap-3 border-b border-gray-200 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-[#2b2b2b]">
                <div>
                  <div className="flex items-center gap-2 font-bold">
                    <Warehouse size={18} className="text-blue-500" />
                    اقلام و انبار رزرو
                  </div>
                  <p className="mt-1 text-xs text-gray-500">
                    مقدار فروش، انبار انتخابی و مقدار کسر از موجودی
                  </p>
                </div>

                <input
                  value={itemQuery}
                  onChange={(event) => setItemQuery(event.target.value)}
                  placeholder="جستجوی کالا یا انبار..."
                  className="h-10 w-full rounded-xl border border-gray-300 bg-white px-3 text-sm outline-none focus:border-blue-500 sm:w-72 dark:border-[#3a3a3a] dark:bg-[#0b0b0b]"
                />
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[1100px] text-right text-sm">
                  <thead className="bg-gray-100 text-gray-700 dark:bg-[#090909] dark:text-gray-300">
                    <tr>
                      <th className="w-16 p-4">ردیف</th>
                      <th className="p-4">کالا</th>
                      <th className="w-28 p-4">واحد فروش</th>
                      <th className="w-28 p-4">مقدار فروش</th>
                      <th className="w-48 p-4">انبار</th>
                      <th className="w-44 p-4">رزرو موجودی</th>
                      <th className="w-44 p-4">قیمت واحد</th>
                      <th className="w-44 p-4">جمع</th>
                    </tr>
                  </thead>
                  <tbody>
                    {visibleItems.length ? (
                      visibleItems.map((item, index) => (
                        <tr
                          key={`${item.productId}-${item.warehouseId}-${index}`}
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
                          <td className="p-4 font-medium">
                            {item.warehouseName || "—"}
                          </td>
                          <td className="p-4">
                            <span className="inline-flex rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-700 dark:border-blue-900/40 dark:bg-blue-900/20 dark:text-blue-300">
                              {Number(item.inventoryQuantity || 0).toLocaleString(
                                "fa-IR",
                                { maximumFractionDigits: 3 },
                              )}{" "}
                              {STOCK_LABEL[item.stockUnit]}
                            </span>
                          </td>
                          <td className="p-4 tabular-nums">{money(item.price)}</td>
                          <td className="p-4 font-bold tabular-nums">
                            {money(Number(item.price || 0) * Number(item.quantity || 0))}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={8} className="p-10 text-center text-gray-500">
                          قلمی یافت نشد.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>

            {reservation.description ? (
              <section className="rounded-2xl border border-gray-200 p-4 dark:border-[#2b2b2b]">
                <div className="mb-2 font-bold">توضیحات رزرو</div>
                <p className="whitespace-pre-wrap text-sm leading-7 text-gray-600 dark:text-gray-300">
                  {reservation.description}
                </p>
              </section>
            ) : null}

            <div className="grid gap-3 sm:grid-cols-2">
              <InfoCard
                label="روش پرداخت مانده خرید اعتباری"
                value={
                  reservation.settlementMethod === "credit"
                    ? reservation.remainderMethod === "cash"
                      ? "نقدی"
                      : reservation.remainderMethod === "check"
                        ? "چکی"
                        : "—"
                    : "—"
                }
              />
              <InfoCard
                label="وضعیت دسترسی کارشناس"
                value={
                  reservation.ownerStatus === "active"
                    ? "فعال"
                    : reservation.ownerStatus === "inactive"
                      ? "غیرفعال"
                      : reservation.ownerStatus === "banned"
                        ? "مسدود"
                        : reservation.ownerStatus || "—"
                }
              />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

function StatusPill({ status }: { status: ReservationStatus }) {
  const classes =
    status === "approved" || status === "converted"
      ? "border-emerald-300/40 bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-300"
      : status === "rejected"
        ? "border-red-300/40 bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-300"
        : status === "pending_accounting"
          ? "border-blue-300/40 bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-300"
          : "border-amber-300/40 bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-300";

  return (
    <span className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${classes}`}>
      {STATUS_LABEL[status]}
    </span>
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
