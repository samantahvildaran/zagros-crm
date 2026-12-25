"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Ban,
  CheckCircle2,
  Eye,
  FileText,
  ImageDown,
  PackageSearch,
  RefreshCw,
  Search,
  User,
} from "lucide-react";
import Button from "@/components/ui/Button";
import CustomDropdown, {
  type DropdownOption,
} from "@/components/ui/CustomDropdown";
import JalaliDatePicker from "@/components/ui/JalaliDatePicker";
import { gregorianToJalali } from "@/lib/jalali";
import { toast } from "@/components/ui/Toast";
import { exportProductRequest } from "@/utils/product-request-export";

type RequestItem = {
  product?: string;
  unit?: string;
  quantity?: number | string;
};

type ProductRequest = {
  id: number;
  userId?: string;
  customerName?: string;
  factory?: string;
  purchaseType?: string;
  province?: string;
  city?: string;
  vehicleType?: string;
  status: "pending" | "approved" | "proforma" | "rejected";
  items?: RequestItem[];
  createdAt?: string;
};

const PERSIAN_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
const toFa = (value: string | number) =>
  String(value).replace(/\d/g, (d) => PERSIAN_DIGITS[Number(d)]);
const totalMeterage = (items: RequestItem[] | undefined) =>
  (items || []).reduce((sum, item) => sum + Number(item.quantity || 0), 0);

const statusText = (status: ProductRequest["status"]) =>
  status === "approved"
    ? "تایید شده"
    : status === "proforma"
      ? "پیش‌فاکتور شده"
      : status === "rejected"
        ? "رد شده"
        : "در انتظار بررسی";

const StatusBadge = ({ status }: { status: ProductRequest["status"] }) => {
  const styles =
    status === "approved"
      ? "border-green-300/40 bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-400"
      : status === "proforma"
        ? "border-blue-300/40 bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400"
        : status === "rejected"
          ? "border-red-300/40 bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400"
          : "border-amber-300/40 bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400";
  return (
    <span
      className={`inline-flex rounded-full border px-3 py-1 text-xs ${styles}`}
    >
      {statusText(status)}
    </span>
  );
};

const rowJalali = (r: ProductRequest) =>
  r.createdAt ? gregorianToJalali(r.createdAt) : "";

const jalaliDisplay = (j: string) =>
  j ? toFa(j.replace(/-/g, "/")) : "—";

export default function AdminProductRequestsPage() {
  const router = useRouter();
  const [rows, setRows] = useState<ProductRequest[]>([]);
  const [userNames, setUserNames] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [fManager, setFManager] = useState("");
  const [fFrom, setFFrom] = useState("");
  const [fTo, setFTo] = useState("");
  const [approvingId, setApprovingId] = useState<number | null>(null);
  const [rejectingId, setRejectingId] = useState<number | null>(null);

  const load = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/admin-product-requests", {
        cache: "no-store",
      });
      if (!res.ok) throw new Error();
      const result = await res.json();
      const data: ProductRequest[] = Array.isArray(result)
        ? result
        : Array.isArray(result?.data)
          ? result.data
          : Array.isArray(result?.items)
            ? result.items
            : [];
      setRows(
        data.sort((a, b) => {
          const dateDiff =
            new Date(b.createdAt || 0).getTime() -
            new Date(a.createdAt || 0).getTime();
          return dateDiff || b.id - a.id;
        }),
      );

      try {
        const usersRes = await fetch("/api/admin-users");
        if (usersRes.ok) {
          const users = await usersRes.json();
          const list = Array.isArray(users) ? users : users?.data || [];
          const map: Record<string, string> = {};
          list.forEach((u: any) => {
            if (u?.id) {
              map[String(u.id)] =
                u.fullName || u.name || u.companyName || u.phone || "";
            }
          });
          setUserNames(map);
        }
      } catch { }
    } catch {
      toast.error("دریافت لیست درخواست‌ها ناموفق بود");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const managerOptions = useMemo<DropdownOption[]>(() => {
    const ids = Array.from(
      new Set(rows.map((r) => r.userId).filter(Boolean) as string[]),
    );
    return [
      { value: "", label: "همه مدیران فروش", icon: User },
      ...ids.map((id) => ({
        value: id,
        label: userNames[id] || `کاربر ${id.slice(0, 8)}`,
        icon: User,
      })),
    ];
  }, [rows, userNames]);

  const filtered = useMemo(() => {
    return rows.filter((r) => {
      if (fManager && r.userId !== fManager) return false;
      if (fFrom || fTo) {
        const j = rowJalali(r);
        if (!j) return false;
        if (fFrom && j < fFrom) return false;
        if (fTo && j > fTo) return false;
      }
      if (search.trim()) {
        const s = search.trim().toLowerCase();
        const manager = userNames[String(r.userId)] || "";
        const haystack = [
          String(r.id),
          r.factory || "",
          r.province || "",
          r.city || "",
          r.vehicleType || "",
          manager,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(s)) return false;
      }
      return true;
    });
  }, [rows, search, fManager, fFrom, fTo, userNames]);

  const approve = async (id: number) => {
    try {
      setApprovingId(id);
      const res = await fetch(`/api/admin-product-requests?id=${id}`, {
        method: "PATCH",
      });
      if (!res.ok) throw new Error();
      toast.success("درخواست تایید شد");
      await load();
    } catch {
      toast.error("تایید درخواست انجام نشد");
    } finally {
      setApprovingId(null);
    }
  };

  const reject = async (id: number) => {
    try {
      setRejectingId(id);
      const res = await fetch(
        `/api/admin-product-requests?id=${id}&action=reject`,
        { method: "PATCH" },
      );
      if (!res.ok) throw new Error();
      toast.success("درخواست رد شد");
      await load();
    } catch {
      toast.error("رد درخواست انجام نشد");
    } finally {
      setRejectingId(null);
    }
  };

  return (
    <main className="min-h-screen p-4 sm:p-6">
      <div className="mx-auto max-w-[1400px] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">
              درخواست‌های کالا
            </h1>
            <span className="rounded-full border border-gray-200 bg-white px-3 py-1 text-xs text-gray-500 dark:border-[#1e1e1e]/50 dark:bg-[#161616] dark:text-gray-400">
              {toFa(filtered.length)} از {toFa(rows.length)} درخواست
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
          <div className="grid grid-cols-1 gap-3 p-5 md:grid-cols-2 xl:grid-cols-4">
            <div className="relative md:col-span-2 xl:col-span-1">
              <Search
                size={16}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 pr-9 text-sm text-gray-900 outline-none transition focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 dark:border-[#2a2a2a] dark:bg-[#0f0f0f] dark:text-white"
                placeholder="جستجو: شماره، کارخانه، شهر، مدیر فروش..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <CustomDropdown
              placeholder="همه مدیران فروش"
              options={managerOptions}
              value={fManager}
              onChange={setFManager}
            />

            <JalaliDatePicker
              placeholder="از تاریخ"
              value={fFrom}
              onChange={setFFrom}
              clearable
            />

            <JalaliDatePicker
              placeholder="تا تاریخ"
              value={fTo}
              onChange={setFTo}
              clearable
            />
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1000px] text-sm">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50 dark:border-[#1e1e1e]/50 dark:bg-[#1e1e1e]/30">
                  <th className="px-4 py-3 text-right">ردیف</th>
                  <th className="px-4 py-3 text-right">شماره</th>
                  <th className="px-4 py-3 text-right">مدیر فروش</th>
                  <th className="px-4 py-3 text-right">کارخانه</th>
                  <th className="px-4 py-3 text-right">مشتری</th>
                  <th className="px-4 py-3 text-right">مقصد</th>
                  <th className="px-4 py-3 text-right">متراژ</th>
                  <th className="px-4 py-3 text-right">وضعیت</th>
                  <th className="px-4 py-3 text-right">تاریخ ثبت</th>
                  <th className="px-4 py-3 text-right">عملیات</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td
                      colSpan={10}
                      className="px-4 py-10 text-center text-gray-500 dark:text-gray-400"
                    >
                      در حال دریافت اطلاعات...
                    </td>
                  </tr>
                ) : filtered.length === 0 ? (
                  <tr>
                    <td colSpan={10} className="px-4 py-10">
                      <div className="flex flex-col items-center gap-2 text-gray-400">
                        <PackageSearch size={32} />
                        <span>درخواستی یافت نشد</span>
                      </div>
                    </td>
                  </tr>
                ) : (
                  filtered.map((r, index) => (
                    <tr
                      key={r.id}
                      className="border-b border-gray-100 last:border-0 dark:border-[#1e1e1e]/50"
                    >
                      <td className="px-4 py-3">{toFa(index + 1)}</td>
                      <td className="px-4 py-3 font-bold">#{toFa(r.id)}</td>
                      <td className="px-4 py-3">
                        {userNames[String(r.userId)] || "—"}
                      </td>
                      <td className="px-4 py-3">{r.factory || "—"}</td>
                      <td className="px-4 py-3">{r.customerName || "—"}</td>
                      <td className="px-4 py-3">
                        {r.province || r.city
                          ? `${r.province || ""}${r.city ? ` - ${r.city}` : ""}`
                          : "—"}
                      </td>
                      <td className="px-4 py-3">
                        {toFa(totalMeterage(r.items))}
                      </td>
                      <td className="px-4 py-3">
                        <StatusBadge status={r.status} />
                      </td>
                      <td className="px-4 py-3">
                        {jalaliDisplay(rowJalali(r))}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <Button
                            size="icon"
                            variant="secondary"
                            icon={Eye}
                            title="مشاهده"
                            onClick={() =>
                              router.push(
                                `/sales/product-requests/${r.id}`,
                              )
                            }
                          />
                          <Button
                            size="icon"
                            variant="secondary"
                            icon={FileText}
                            title="خروجی PDF"
                            onClick={() =>
                              void exportProductRequest(r, "pdf")
                            }
                          />
                          <Button
                            size="icon"
                            variant="secondary"
                            icon={ImageDown}
                            title="خروجی JPG"
                            onClick={() =>
                              void exportProductRequest(r, "jpg")
                            }
                          />
                          {r.status === "pending" && (
                            <>
                              <Button
                                size="icon"
                                variant="secondary"
                                icon={CheckCircle2}
                                title="تایید درخواست"
                                loading={approvingId === r.id}
                                onClick={() => void approve(r.id)}
                              />
                              <Button
                                size="icon"
                                variant="secondary"
                                icon={Ban}
                                title="رد درخواست"
                                loading={rejectingId === r.id}
                                onClick={() => void reject(r.id)}
                              />
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}
