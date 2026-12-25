"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { Loader2 } from "lucide-react";

const GaugeComponent = dynamic(() => import("react-gauge-component"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[300px] items-center justify-center text-sm text-gray-500">
      در حال بارگذاری...
    </div>
  ),
});

function normalizeCustomers(result: any): any[] {
  if (Array.isArray(result)) return result;
  if (Array.isArray(result?.data)) return result.data;
  return [];
}

export default function PlatformsGauge() {
  const [value, setValue] = useState(0);
  const [paidCustomers, setPaidCustomers] = useState(0);
  const [totalCustomers, setTotalCustomers] = useState(0);
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function fetchConversionRate() {
      try {
        setLoading(true);

        const response = await fetch("/api/admin-customers", {
          cache: "no-store",
        });
        const result = await response.json().catch(() => null);

        if (!response.ok) {
          throw new Error(
            result?.message || "دریافت اطلاعات مشتریان ناموفق بود",
          );
        }

        const customers = normalizeCustomers(result);
        const paid = customers.filter(
          (customer) => customer?.paymentStatus === "paid",
        ).length;
        const total = customers.length;
        const conversion =
          total > 0 ? Number(((paid / total) * 100).toFixed(1)) : 0;

        if (!cancelled) {
          setValue(conversion);
          setPaidCustomers(paid);
          setTotalCustomers(total);
        }
      } catch (error) {
        console.error("Failed to fetch customer conversion rate:", error);

        if (!cancelled) {
          setValue(0);
          setPaidCustomers(0);
          setTotalCustomers(0);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void fetchConversionRate();

    return () => {
      cancelled = true;
    };
  }, []);

  const getStatus = (val: number): string => {
    if (val < 20) return "ضعیف";
    if (val < 40) return "متوسط";
    if (val < 60) return "خوب";
    if (val < 80) return "خیلی خوب";
    return "عالی";
  };

  if (!mounted) {
    return (
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
        <div className="mb-6 text-center text-sm font-bold text-gray-900 dark:text-white">
          نرخ تبدیل به مشتری پرداخت‌شده
        </div>
        <div className="flex h-[280px] items-center justify-center text-sm text-gray-500">
          در حال بارگذاری...
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
      <div className="mb-4 text-center text-sm font-bold text-gray-900 dark:text-white">
        نرخ تبدیل به مشتری پرداخت‌شده
      </div>

      {loading ? (
        <div className="flex flex-1 items-center justify-center">
          <Loader2 className="h-10 w-10 animate-spin text-[#3b82f6]" />
        </div>
      ) : (
        <>
          <div className="relative flex flex-1 items-center justify-center">
            <div className="relative w-full max-w-[350px]">
              <GaugeComponent
                id="paid-customer-conversion-gauge"
                type="semicircle"
                arc={{
                  width: 0.15,
                  padding: 0.02,
                  cornerRadius: 1,
                  subArcs: [
                    { limit: 20, color: "#ef4444", showTick: false },
                    { limit: 40, color: "#f59e0b", showTick: false },
                    { limit: 60, color: "#fbbf24", showTick: false },
                    { limit: 80, color: "#84cc16", showTick: false },
                    { color: "#10b981", showTick: false },
                  ],
                }}
                pointer={{
                  color: "transparent",
                  length: 0,
                  width: 0,
                  elastic: false,
                }}
                labels={{
                  valueLabel: {
                    formatTextValue: (val: string) => val + "%",
                    style: {
                      fontSize: "32px",
                      fontWeight: "bold",
                      fill: "currentColor",
                      textShadow: "none",
                    },
                  },
                  tickLabels: { type: "outer", hideMinMax: true },
                }}
                value={value}
                minValue={0}
                maxValue={100}
              />

              <div className="pointer-events-none absolute inset-0 select-none">
                <span className="absolute left-[10%] top-[65%] -translate-x-1/2 -translate-y-1/2 text-[10px] font-medium text-gray-500 dark:text-gray-400">
                  ضعیف
                </span>
                <span className="absolute left-[24%] top-[25%] -translate-x-1/2 -translate-y-1/2 text-[10px] font-medium text-gray-500 dark:text-gray-400">
                  متوسط
                </span>
                <span className="absolute left-1/2 top-[5%] -translate-x-1/2 -translate-y-1/2 text-[10px] font-medium text-gray-500 dark:text-gray-400">
                  خوب
                </span>
                <span className="absolute right-[24%] top-[25%] translate-x-1/2 -translate-y-1/2 text-[10px] font-medium text-gray-500 dark:text-gray-400">
                  خیلی خوب
                </span>
                <span className="absolute right-[10%] top-[65%] translate-x-1/2 -translate-y-1/2 text-[10px] font-medium text-gray-500 dark:text-gray-400">
                  عالی
                </span>
              </div>
            </div>
          </div>

          <div className="mt-4 space-y-2 text-center">
            <div className="flex justify-center gap-2 text-xs text-gray-600 dark:text-gray-400">
              <span className="font-medium">وضعیت کلی:</span>
              <span
                className={`font-bold ${
                  value < 40
                    ? "text-red-500"
                    : value < 60
                      ? "text-yellow-500"
                      : "text-emerald-500"
                }`}
              >
                {getStatus(value)}
              </span>
            </div>

            <p className="text-xs text-gray-500 dark:text-gray-500">
              {paidCustomers.toLocaleString("fa-IR")} مشتری پرداخت‌شده از{" "}
              {totalCustomers.toLocaleString("fa-IR")} مشتری
            </p>
          </div>
        </>
      )}
    </div>
  );
}
