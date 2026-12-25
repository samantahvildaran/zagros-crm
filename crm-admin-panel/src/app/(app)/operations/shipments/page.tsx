"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Eye,
  RefreshCw,
  Search,
  Truck,
  User,
  X,
} from "lucide-react";
import Button from "@/components/ui/Button";
import CustomDropdown, {
  type DropdownOption,
} from "@/components/ui/CustomDropdown";
import JalaliDatePicker from "@/components/ui/JalaliDatePicker";
import { toast } from "@/components/ui/Toast";

type ShipmentStatus = "draft" | "announced" | "finalized";

type Announcement = {
  companyId: string;
  companyName: string;
  phone: string | null;
  responsiblePerson: string | null;
  comment: string;
  announcedAt: string | null;
};

type Shipment = {
  id: number;
  quoteId: number;
  destination: string | null;
  vehicleType: string | null;
  weight: number | null;
  weightUnit: "kg" | "ton";
  freightAmount: number;
  shippingCompanyId: string | null;
  shippingCompanyName: string | null;
  announcements: Announcement[];
  adminComment: string | null;
  status: ShipmentStatus;
  smsSent: boolean;
  smsMeta?: Record<string, unknown> | null;
  finalizedAt?: string | null;
  createdAt?: string | null;
  updatedAt?: string | null;
};

type QuoteRow = {
  id: number;
  ownerId: string;
  ownerName: string;
  customerId?: string | null;
  customerName: string;
  customerPhone?: string | null;
  quoteDate: string;
  itemCount: number;
  total: number;
  shipment: Shipment | null;
};

type ManagerOption = {
  id: string;
  name: string;
};

type ListResponse = {
  data?: QuoteRow[];
  total?: number;
  page?: number;
  limit?: number;
  managers?: ManagerOption[];
  message?: string;
};

const PERSIAN_DIGITS = "۰۱۲۳۴۵۶۷۸۹";

const toFa = (value: string | number) =>
  String(value).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)]);

const money = (value: number) => Number(value || 0).toLocaleString("fa-IR");

async function readApiJson(response: Response) {
  const raw = await response.text();

  if (!raw) return {} as any;

  try {
    return JSON.parse(raw);
  } catch {
    throw new Error(
      response.status === 404
        ? "مسیر API بارگیری پیدا نشد. فایل crm-admin-panel/src/app/api/admin-shipments/route.ts را بررسی کنید."
        : `سرور بارگیری پاسخ غیر JSON برگرداند (HTTP ${response.status})`,
    );
  }
}

const statusLabel = (shipment: Shipment | null) => {
  if (!shipment) return "—";
  if (shipment.status === "draft") return "ثبت موقت";
  if (shipment.status === "announced") return "اعلام بار شده";
  return "ارسال شد / پایان فروش";
};

const statusClass = (shipment: Shipment | null) => {
  if (shipment?.status === "draft")
    return "border-amber-300/40 bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-300";
  if (shipment?.status === "announced")
    return "border-violet-300/40 bg-violet-50 text-violet-700 dark:bg-violet-900/20 dark:text-violet-300";
  return "border-emerald-300/40 bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-300";
};

const formatDateTime = (value?: string | null) => {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleString("fa-IR");
};

export default function ShipmentsListPage() {
  const [rows, setRows] = useState<QuoteRow[]>([]);
  const [managers, setManagers] = useState<ManagerOption[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [ownerId, setOwnerId] = useState("");
  const [status, setStatus] = useState("registered");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [selected, setSelected] = useState<QuoteRow | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedSearch(search.trim());
      setPage(1);
    }, 350);

    return () => window.clearTimeout(timer);
  }, [search]);

  const load = useCallback(async () => {
    setLoading(true);

    try {
      const params = new URLSearchParams({
        page: String(page),
        status,
      });

      if (debouncedSearch) params.set("q", debouncedSearch);
      if (ownerId) params.set("ownerId", ownerId);
      if (dateFrom) params.set("dateFrom", dateFrom);
      if (dateTo) params.set("dateTo", dateTo);

      const response = await fetch(
        `/api/admin-shipments?${params.toString()}`,
        { cache: "no-store" },
      );

      const data = (await readApiJson(response)) as ListResponse;

      if (!response.ok) {
        throw new Error(data?.message || "دریافت لیست بارگیری‌ها ناموفق بود");
      }

      setRows(Array.isArray(data.data) ? data.data : []);
      setManagers(Array.isArray(data.managers) ? data.managers : []);
      setTotal(Number(data.total || 0));
    } catch (error) {
      setRows([]);
      toast.error(
        "خطا در دریافت بارگیری‌ها",
        error instanceof Error ? error.message : undefined,
      );
    } finally {
      setLoading(false);
    }
  }, [page, debouncedSearch, ownerId, status, dateFrom, dateTo]);

  useEffect(() => {
    void load();
  }, [load]);

  const managerOptions = useMemo<DropdownOption[]>(
    () => [
      { value: "", label: "همه مدیران فروش", icon: User },
      ...managers.map((manager) => ({
        value: manager.id,
        label: manager.name,
        icon: User,
      })),
    ],
    [managers],
  );

  const pages = Math.max(1, Math.ceil(total / 20));

  return (
    <main className="min-h-screen p-4 sm:p-6" dir="rtl">
      <div className="mx-auto max-w-[1400px] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="rounded-xl bg-[#3b82f6]/10 p-2 text-[#3b82f6]">
              <Truck size={20} />
            </span>
            <div>
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                لیست بارگیری‌ها
              </h1>
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                مشاهده و پیگیری بارگیری‌های ثبت‌شده توسط کارشناسان فروش
              </p>
            </div>
            <span className="rounded-full border border-gray-200 bg-white px-3 py-1 text-xs text-gray-500 dark:border-[#1e1e1e]/50 dark:bg-[#161616] dark:text-gray-400">
              {toFa(total)} بارگیری
            </span>
          </div>

          <Button
            variant="secondary"
            icon={RefreshCw}
            loading={loading}
            onClick={() => void load()}
          >
            بروزرسانی
          </Button>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
          <div className="grid grid-cols-1 gap-3 p-5 md:grid-cols-2 xl:grid-cols-5">
            <div className="relative md:col-span-2 xl:col-span-1">
              <Search
                size={16}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="جستجو: پیش‌فاکتور، مشتری، مدیر فروش..."
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 pr-9 text-sm text-gray-900 outline-none transition focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 dark:border-[#2a2a2a] dark:bg-[#0f0f0f] dark:text-white"
              />
            </div>

            <CustomDropdown
              value={ownerId}
              onChange={(value) => {
                setOwnerId(value);
                setPage(1);
              }}
              options={managerOptions}
              placeholder="همه مدیران فروش"
            />

            <CustomDropdown
              value={status}
              onChange={(value) => {
                setStatus(value || "registered");
                setPage(1);
              }}
              options={[
                { value: "registered", label: "همه بارگیری‌ها" },
                { value: "draft", label: "ثبت موقت" },
                { value: "announced", label: "اعلام بار شده" },
                { value: "finalized", label: "ارسال شد / پایان فروش" },
              ]}
              placeholder="همه بارگیری‌ها"
            />

            <JalaliDatePicker
              placeholder="از تاریخ"
              value={dateFrom}
              onChange={(value) => {
                setDateFrom(value);
                setPage(1);
              }}
              clearable
            />

            <JalaliDatePicker
              placeholder="تا تاریخ"
              value={dateTo}
              onChange={(value) => {
                setDateTo(value);
                setPage(1);
              }}
              clearable
            />
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1050px] text-sm">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50 dark:border-[#1e1e1e]/50 dark:bg-[#1e1e1e]/30">
                  <th className="px-4 py-3 text-right">ردیف</th>
                  <th className="px-4 py-3 text-right">پیش‌فاکتور</th>
                  <th className="px-4 py-3 text-right">مدیر فروش</th>
                  <th className="px-4 py-3 text-right">نام مشتری</th>
                  <th className="px-4 py-3 text-right">مقصد</th>
                  <th className="px-4 py-3 text-right">نوع ماشین</th>
                  <th className="px-4 py-3 text-right">وزن</th>
                  <th className="px-4 py-3 text-right">وضعیت</th>
                  <th className="px-4 py-3 text-center">جزئیات</th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={9} className="px-4 py-12 text-center text-gray-500">
                      در حال دریافت لیست بارگیری‌ها...
                    </td>
                  </tr>
                ) : rows.length ? (
                  rows.map((row, index) => (
                    <tr
                      key={row.id}
                      className="border-b border-gray-100 last:border-0 dark:border-[#1e1e1e]/50"
                    >
                      <td className="px-4 py-3">
                        {toFa((page - 1) * 20 + index + 1)}
                      </td>
                      <td className="px-4 py-3 font-bold">#{toFa(row.id)}</td>
                      <td className="px-4 py-3">{row.ownerName || "—"}</td>
                      <td className="px-4 py-3">{row.customerName || "—"}</td>
                      <td className="px-4 py-3">{row.shipment?.destination || "—"}</td>
                      <td className="px-4 py-3">{row.shipment?.vehicleType || "—"}</td>
                      <td className="px-4 py-3">
                        {row.shipment?.weight
                          ? `${toFa(row.shipment.weight)} ${row.shipment.weightUnit === "kg" ? "کیلوگرم" : "تن"
                          }`
                          : "—"}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex rounded-full border px-2.5 py-1 text-xs ${statusClass(
                            row.shipment,
                          )}`}
                        >
                          {statusLabel(row.shipment)}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <Button
                          size="icon"
                          variant="secondary"
                          icon={Eye}
                          title="مشاهده جزئیات"
                          onClick={() => setSelected(row)}
                        />
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={9} className="px-4 py-12 text-center text-gray-500">
                      بارگیری ثبت‌شده‌ای با این فیلترها یافت نشد.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col gap-3 border-t border-gray-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between dark:border-[#1e1e1e]/50">
            <span className="text-xs text-gray-500">
              حداکثر ۲۰ بارگیری در هر صفحه
            </span>

            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant="secondary"
                disabled={page <= 1 || loading}
                onClick={() => setPage((current) => Math.max(1, current - 1))}
              >
                قبلی
              </Button>

              <span className="min-w-20 text-center text-xs text-gray-500">
                {toFa(page)} از {toFa(pages)}
              </span>

              <Button
                size="sm"
                variant="secondary"
                disabled={page >= pages || loading}
                onClick={() => setPage((current) => current + 1)}
              >
                بعدی
              </Button>
            </div>
          </div>
        </div>
      </div>

      {selected?.shipment ? (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
          onMouseDown={() => setSelected(null)}
        >
          <div
            className="max-h-[94vh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-gray-200 bg-white shadow-2xl dark:border-[#2a2a2a] dark:bg-[#161616]"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-start justify-between border-b border-gray-200 bg-white px-6 py-5 dark:border-[#2a2a2a] dark:bg-[#161616]">
              <div>
                <div className="flex items-center gap-2">
                  <Truck size={20} className="text-[#3b82f6]" />
                  <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                    جزئیات بارگیری پیش‌فاکتور #{toFa(selected.id)}
                  </h2>
                </div>
                <p className="mt-1 text-xs text-gray-500">
                  مشتری: {selected.customerName} · مدیر فروش: {selected.ownerName}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 dark:hover:bg-[#222]"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-6 p-6">
              <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <InfoCard label="نام مشتری" value={selected.customerName} />
                <InfoCard label="مدیر فروش" value={selected.ownerName} />
                <InfoCard
                  label="شماره پیش‌فاکتور"
                  value={`#${toFa(selected.id)}`}
                />
                <InfoCard
                  label="وضعیت"
                  value={statusLabel(selected.shipment)}
                />
              </section>

              <section className="grid gap-4 border-t border-gray-200 pt-5 md:grid-cols-2 lg:grid-cols-4 dark:border-[#2a2a2a]">
                <InfoCard
                  label="مقصد"
                  value={selected.shipment.destination || "—"}
                />
                <InfoCard
                  label="نوع ماشین"
                  value={selected.shipment.vehicleType || "—"}
                />
                <InfoCard
                  label="وزن"
                  value={
                    selected.shipment.weight
                      ? `${toFa(selected.shipment.weight)} ${selected.shipment.weightUnit === "kg"
                        ? "کیلوگرم"
                        : "تن"
                      }`
                      : "—"
                  }
                />
                <InfoCard
                  label="کرایه"
                  value={`${money(selected.shipment.freightAmount)} ریال`}
                />
                <InfoCard
                  label="باربری نهایی"
                  value={selected.shipment.shippingCompanyName || "—"}
                />
                <InfoCard
                  label="پیامک مشتری"
                  value={selected.shipment.smsSent ? "ارسال شده" : "ارسال نشده"}
                />
                <InfoCard
                  label="تاریخ نهایی‌سازی"
                  value={formatDateTime(selected.shipment.finalizedAt)}
                />
                <InfoCard
                  label="آخرین بروزرسانی"
                  value={formatDateTime(selected.shipment.updatedAt)}
                />
              </section>

              <section className="space-y-3 border-t border-gray-200 pt-5 dark:border-[#2a2a2a]">
                <h3 className="font-bold text-gray-900 dark:text-white">
                  توضیحات بارگیری
                </h3>
                <div className="rounded-xl border border-gray-200 bg-gray-50 p-4 text-sm leading-7 text-gray-700 dark:border-[#2a2a2a] dark:bg-[#111] dark:text-gray-300">
                  {selected.shipment.adminComment || "توضیحی ثبت نشده است."}
                </div>
              </section>

              <section className="space-y-3 border-t border-gray-200 pt-5 dark:border-[#2a2a2a]">
                <h3 className="font-bold text-gray-900 dark:text-white">
                  شرکت‌های اعلام بار
                </h3>

                {selected.shipment.announcements.length ? (
                  <div className="grid gap-3 md:grid-cols-2">
                    {selected.shipment.announcements.map((announcement) => (
                      <div
                        key={announcement.companyId}
                        className="rounded-xl border border-gray-200 p-4 dark:border-[#2a2a2a]"
                      >
                        <div className="font-semibold text-gray-900 dark:text-white">
                          {announcement.companyName}
                        </div>
                        <div className="mt-1 text-xs text-gray-500">
                          {announcement.responsiblePerson || "بدون مسئول"}
                          {announcement.phone ? ` · ${announcement.phone}` : ""}
                        </div>
                        <div className="mt-3 rounded-lg bg-gray-50 p-3 text-xs leading-6 text-gray-700 dark:bg-[#111] dark:text-gray-300">
                          {announcement.comment || "بدون کامنت"}
                        </div>
                        <div className="mt-2 text-[11px] text-gray-400">
                          اعلام بار: {formatDateTime(announcement.announcedAt)}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="rounded-xl border border-dashed border-gray-300 p-5 text-center text-sm text-gray-500 dark:border-[#333]">
                    شرکتی برای اعلام بار ثبت نشده است.
                  </div>
                )}
              </section>
            </div>

            <div className="sticky bottom-0 flex justify-end border-t border-gray-200 bg-white px-6 py-4 dark:border-[#2a2a2a] dark:bg-[#161616]">
              <Button variant="secondary" onClick={() => setSelected(null)}>
                بستن
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </main>
  );
}

function InfoCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-gray-100 bg-gray-50 p-4 dark:border-[#252525] dark:bg-[#111]">
      <div className="text-xs text-gray-500">{label}</div>
      <div className="mt-1.5 font-semibold text-gray-900 dark:text-white">
        {value}
      </div>
    </div>
  );
}
