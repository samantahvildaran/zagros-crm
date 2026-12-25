"use client";

import { useCallback, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowRight,
  Ban,
  CheckCircle2,
  FileText,
  ImageDown,
  Package,
} from "lucide-react";
import Button from "@/components/ui/Button";
import { toast } from "@/components/ui/Toast";
import { exportProductRequest } from "@/utils/product-request-export";

type Item = {
  product: string;
  unit: string;
  quantity?: number | string;
};

type ProductRequest = {
  id: number;
  userId?: string;
  factory?: string;
  purchaseType?: string;
  province?: string;
  city?: string;
  vehicleType?: string;
  status: "pending" | "approved" | "proforma" | "rejected";
  proformaId?: number | null;
  createdAt?: string;
  items?: Item[];
};

const UNIT_LABELS: Record<string, string> = {
  kg: "کیلوگرم",
  ton: "تن",
  meter: "متر",
  liter: "لیتر",
  pallet: "پالت",
  piece: "عدد",
  branch: "شاخه",
};

const unitLabel = (unit?: string) =>
  unit ? UNIT_LABELS[unit] || unit : "—";

const statusText = (status: ProductRequest["status"]) =>
  status === "approved"
    ? "تایید شده"
    : status === "proforma"
      ? "تبدیل به پیش‌فاکتور شده"
      : status === "rejected"
        ? "رد شده"
        : "در انتظار بررسی";

const statusBadgeClass = (status: ProductRequest["status"]) =>
  status === "approved"
    ? "border-green-300/40 bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-400"
    : status === "proforma"
      ? "border-blue-300/40 bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400"
      : status === "rejected"
        ? "border-red-300/40 bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400"
        : "border-amber-300/40 bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400";

export default function ProductRequestAdminDetailsPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [data, setData] = useState<ProductRequest | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [exporting, setExporting] = useState<"pdf" | "jpg" | null>(null);

  const load = useCallback(async () => {
    try {
      const res = await fetch("/api/admin-product-requests", {
        cache: "no-store",
      });
      if (!res.ok) throw new Error();
      const result = await res.json();
      const rows: ProductRequest[] = Array.isArray(result)
        ? result
        : Array.isArray(result?.data)
          ? result.data
          : Array.isArray(result?.items)
            ? result.items
            : [];
      const item = rows.find(
        (row) => String(row.id) === String(params.id),
      );
      if (!item) throw new Error();
      setData(item);
    } catch {
      toast.error("دریافت اطلاعات درخواست ناموفق بود");
    } finally {
      setLoading(false);
    }
  }, [params.id]);

  useEffect(() => {
    void load();
  }, [load]);

  const approve = async () => {
    try {
      setBusy(true);
      const res = await fetch(`/api/admin-product-requests?id=${params.id}`, {
        method: "PATCH",
      });
      if (!res.ok) throw new Error();
      toast.success("درخواست تایید شد");
      await load();
    } catch {
      toast.error("تایید درخواست انجام نشد");
    } finally {
      setBusy(false);
    }
  };

  const reject = async () => {
    try {
      setBusy(true);
      const res = await fetch(
        `/api/admin-product-requests?id=${params.id}&action=reject`,
        { method: "PATCH" },
      );
      if (!res.ok) throw new Error();
      toast.success("درخواست رد شد");
      await load();
    } catch {
      toast.error("رد درخواست انجام نشد");
    } finally {
      setBusy(false);
    }
  };

  const runExport = async (kind: "pdf" | "jpg") => {
    if (!data || exporting) return;
    setExporting(kind);
    try {
      await exportProductRequest(data, kind);
    } catch {
      toast.error("دریافت خروجی ناموفق بود");
    } finally {
      setExporting(null);
    }
  };

  if (loading) {
    return (
      <div className="flex h-72 items-center justify-center text-gray-500 dark:text-gray-400">
        در حال دریافت اطلاعات...
      </div>
    );
  }

  if (!data) {
    return (
      <div className="p-6 text-center text-gray-500 dark:text-gray-400">
        درخواست پیدا نشد
      </div>
    );
  }

  return (
    <main className="min-h-screen p-4 sm:p-6">
      <div className="mx-auto max-w-[1200px]">
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 px-6 py-5 dark:border-[#1e1e1e]/50">
            <div className="flex items-center gap-3">
              <Button
                size="icon"
                variant="secondary"
                icon={ArrowRight}
                title="بازگشت"
                onClick={() => router.push("/sales/product-requests")}
              />
              <div>
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                  درخواست کالا #{data.id}
                </h1>
                <span
                  className={`mt-2 inline-flex rounded-full border px-3 py-1 text-xs ${statusBadgeClass(data.status)}`}
                >
                  {statusText(data.status)}
                </span>
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                variant="secondary"
                icon={FileText}
                loading={exporting === "pdf"}
                onClick={() => void runExport("pdf")}
              >
                PDF
              </Button>
              <Button
                variant="secondary"
                icon={ImageDown}
                loading={exporting === "jpg"}
                onClick={() => void runExport("jpg")}
              >
                JPG
              </Button>
            </div>
          </div>

          <div className="space-y-5 p-6">
            <div className="grid gap-4 md:grid-cols-3">
              <Info title="کارخانه" value={data.factory || "—"} />
              <Info title="نوع خرید" value={data.purchaseType || "—"} />
              <Info
                title="مقصد"
                value={`${data.province || "—"} - ${data.city || "—"}`}
              />
              <Info title="نوع ماشین" value={data.vehicleType || "—"} />
              <Info
                title="تاریخ ثبت"
                value={
                  data.createdAt
                    ? new Date(data.createdAt).toLocaleDateString("fa-IR")
                    : "—"
                }
              />
            </div>

            <section className="overflow-hidden rounded-2xl border border-gray-200 dark:border-[#1e1e1e]/50">
              <div className="flex items-center gap-2 border-b border-gray-200 px-5 py-4 dark:border-[#1e1e1e]/50">
                <Package size={18} />
                <h2 className="font-bold text-gray-900 dark:text-white">
                  کالاهای درخواست شده
                </h2>
              </div>
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50 dark:border-[#1e1e1e]/50 dark:bg-[#1e1e1e]/30">
                    <th className="px-4 py-3 text-right">ردیف</th>
                    <th className="px-4 py-3 text-right">کالا</th>
                    <th className="px-4 py-3 text-right">واحد</th>
                    <th className="px-4 py-3 text-right">مقدار</th>
                  </tr>
                </thead>
                <tbody>
                  {data.items?.map((item, index) => (
                    <tr
                      key={index}
                      className="border-b border-gray-100 last:border-0 dark:border-[#1e1e1e]/50"
                    >
                      <td className="px-4 py-3">{index + 1}</td>
                      <td className="px-4 py-3 font-medium">{item.product}</td>
                      <td className="px-4 py-3">{unitLabel(item.unit)}</td>
                      <td className="px-4 py-3">{item.quantity ?? "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>

            {data.status === "pending" && (
              <div className="flex justify-end gap-2">
                <Button
                  variant="secondary"
                  icon={Ban}
                  loading={busy}
                  onClick={() => void reject()}
                >
                  رد درخواست
                </Button>
                <Button
                  icon={CheckCircle2}
                  loading={busy}
                  onClick={() => void approve()}
                >
                  تایید درخواست
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

function Info({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-xl border border-gray-200 p-4 dark:border-[#1e1e1e]/50 dark:bg-[#0f0f0f]">
      <div className="text-xs text-gray-500 dark:text-gray-400">{title}</div>
      <div className="mt-2 font-bold text-gray-900 dark:text-white">
        {value}
      </div>
    </div>
  );
}