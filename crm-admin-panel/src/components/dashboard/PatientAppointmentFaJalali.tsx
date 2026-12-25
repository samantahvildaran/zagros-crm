"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Loader2 } from "lucide-react";

function cn(...inputs: Array<string | undefined | null | false>) {
  return inputs.filter(Boolean).join(" ");
}

function formatFa(n: number) {
  return new Intl.NumberFormat("fa-IR").format(n);
}

const COLORS = {
  primary: "#3b82f6",
  muted: "#94a3b8",
};

const PERSIAN_MONTHS = [
  "فروردین",
  "اردیبهشت",
  "خرداد",
  "تیر",
  "مرداد",
  "شهریور",
  "مهر",
  "آبان",
  "آذر",
  "دی",
  "بهمن",
  "اسفند",
];

function normalizeDigits(value: string) {
  const fa = "۰۱۲۳۴۵۶۷۸۹";
  const ar = "٠١٢٣٤٥٦٧٨٩";

  return value
    .replace(/[۰-۹]/g, (digit) => String(fa.indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String(ar.indexOf(digit)));
}

function persianYearMonth(value: Date) {
  const parts = new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
    year: "numeric",
    month: "numeric",
  }).formatToParts(value);

  const year = Number(
    normalizeDigits(parts.find((part) => part.type === "year")?.value || ""),
  );
  const month = Number(
    normalizeDigits(parts.find((part) => part.type === "month")?.value || ""),
  );

  return { year, month };
}

function normalizeCustomers(result: any): any[] {
  if (Array.isArray(result)) return result;
  if (Array.isArray(result?.data)) return result.data;
  return [];
}

function Card({
  children,
  className,
}: React.PropsWithChildren<{ className?: string }>) {
  return (
    <div
      className={cn(
        "rounded-xl border border-gray-200 bg-white p-4 dark:border-[#1e1e1e]/50 dark:bg-[#161616]",
        className,
      )}
    >
      {children}
    </div>
  );
}

function HeaderFa({
  total = 0,
  growth = 0,
}: {
  total?: number;
  growth?: number;
}) {
  const increased = growth >= 0;

  return (
    <div className="mb-3 flex items-center justify-between" dir="rtl">
      <div className="flex items-center gap-5 text-gray-600 dark:text-gray-400">
        <div className="flex items-center gap-1.5">
          <span
            className="h-3 w-3 rounded-full"
            style={{ backgroundColor: COLORS.muted }}
          />
          <span>ثبت‌نام‌ها</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span
            className="h-3 w-3 rounded-full"
            style={{ backgroundColor: COLORS.primary }}
          />
          <span>پرداخت‌شده</span>
        </div>
      </div>

      <div className="text-left">
        <div className="text-xs text-gray-500 dark:text-gray-500">
          مشتریان پرداخت‌شده امسال
        </div>
        <div className="mt-1 flex items-center justify-start gap-2">
          <span
            className={`text-sm font-semibold ${
              increased ? "text-[#10b981]" : "text-red-500"
            }`}
          >
            {increased ? "+" : ""}
            {growth.toLocaleString("fa-IR")}٪
          </span>
          <span className="text-2xl font-extrabold text-gray-900 dark:text-white">
            {formatFa(total)}
          </span>
        </div>
      </div>
    </div>
  );
}

function TooltipFa({
  active,
  label,
  payload,
}: {
  active?: boolean;
  label?: string;
  payload?: any[];
}) {
  if (!active) return null;

  return (
    <div
      className="rounded-xl border border-gray-200 bg-white/98 text-gray-900 shadow-xl shadow-blue-500/10 backdrop-blur-2xl dark:border-[#1e1e1e]/50 dark:bg-[#0f0f0f]/98 dark:text-white"
      dir="rtl"
    >
      <div className="bg-gray-50 px-2.5 py-2 text-center text-xs font-semibold text-gray-600 dark:bg-[#1e1e1e]/50 dark:text-gray-400">
        {label}
      </div>
      <div className="px-3 py-2 text-xs">
        {payload?.map((item: any, index: number) => (
          <div key={index} className="flex items-center gap-2 py-1.5">
            <span
              className="inline-block h-2 w-2 rounded-full"
              style={{ background: item.stroke }}
            />
            <span className="text-gray-900 dark:text-white">
              {item.dataKey === "paid" ? "پرداخت‌شده" : "ثبت‌نام‌ها"}:{" "}
              <span className="font-medium">
                {formatFa(Number(item.value))}
              </span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Dot({ cx, cy, color }: any) {
  return (
    <svg
      x={cx - 7}
      y={cy - 9}
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
    >
      <circle cx="8" cy="8" r="6" fill={color} stroke="white" strokeWidth="3" />
    </svg>
  );
}

interface ChartData {
  month: string;
  registered: number;
  paid: number;
}

export default function PatientAppointmentFaJalali({
  className,
}: {
  className?: string;
}) {
  const [data, setData] = useState<ChartData[]>([]);
  const [total, setTotal] = useState(0);
  const [growth, setGrowth] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function fetchChartData() {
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
        const currentPersianYear = persianYearMonth(new Date()).year;

        const chartData: ChartData[] = PERSIAN_MONTHS.map((month) => ({
          month,
          registered: 0,
          paid: 0,
        }));

        for (const customer of customers) {
          if (!customer?.createdAt) continue;

          const createdAt = new Date(customer.createdAt);
          if (Number.isNaN(createdAt.getTime())) continue;

          const { year, month } = persianYearMonth(createdAt);

          if (year !== currentPersianYear || month < 1 || month > 12) {
            continue;
          }

          chartData[month - 1].registered += 1;

          if (customer?.paymentStatus === "paid") {
            chartData[month - 1].paid += 1;
          }
        }

        const paidTotal = chartData.reduce((sum, item) => sum + item.paid, 0);

        const currentMonth = persianYearMonth(new Date()).month;
        const currentPaid =
          currentMonth >= 1 && currentMonth <= 12
            ? chartData[currentMonth - 1].paid
            : 0;
        const previousPaid =
          currentMonth > 1 ? chartData[currentMonth - 2].paid : 0;

        const monthlyGrowth =
          previousPaid > 0
            ? Number(
                (((currentPaid - previousPaid) / previousPaid) * 100).toFixed(
                  1,
                ),
              )
            : currentPaid > 0
              ? 100
              : 0;

        if (!cancelled) {
          setData(chartData);
          setTotal(paidTotal);
          setGrowth(monthlyGrowth);
        }
      } catch (error) {
        console.error("Failed to fetch customer trend:", error);

        if (!cancelled) {
          setData(
            PERSIAN_MONTHS.map((month) => ({
              month,
              registered: 0,
              paid: 0,
            })),
          );
          setTotal(0);
          setGrowth(0);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void fetchChartData();

    return () => {
      cancelled = true;
    };
  }, []);

  const hasData = useMemo(
    () => data.some((item) => item.registered > 0 || item.paid > 0),
    [data],
  );

  if (loading) {
    return (
      <Card className={cn("lg:h-100", className)}>
        <div className="flex h-[19rem] items-center justify-center">
          <Loader2 className="h-10 w-10 animate-spin text-[#3b82f6]" />
        </div>
      </Card>
    );
  }

  return (
    <Card className={cn("lg:h-100", className)}>
      <HeaderFa total={total} growth={growth} />

      {!hasData ? (
        <div className="flex h-[19rem] items-center justify-center text-sm text-gray-500 dark:text-gray-400">
          برای سال جاری داده‌ای ثبت نشده است.
        </div>
      ) : (
        <div className="custom-scrollbar -mb-2 overflow-x-auto pb-2">
          <div className="h-[19rem] w-full min-w-[700px] pe-1 pt-6" dir="rtl">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={data}
                margin={{ top: 10, right: 10, left: 0, bottom: 20 }}
                className="[&_.recharts-cartesian-axis-tick-value]:fill-gray-500 dark:[&_.recharts-cartesian-axis-tick-value]:fill-gray-400"
              >
                <defs>
                  <linearGradient id="gradPrimary" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="0%"
                      stopColor={COLORS.primary}
                      stopOpacity={0.18}
                    />
                    <stop
                      offset="100%"
                      stopColor={COLORS.primary}
                      stopOpacity={0.03}
                    />
                  </linearGradient>
                  <linearGradient id="gradMuted" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="0%"
                      stopColor={COLORS.muted}
                      stopOpacity={0.16}
                    />
                    <stop
                      offset="100%"
                      stopColor={COLORS.muted}
                      stopOpacity={0.02}
                    />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  strokeDasharray="8 10"
                  strokeOpacity={0.38}
                  className="stroke-gray-200 dark:stroke-[#1e1e1e]/50"
                />

                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tickMargin={16}
                />

                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tickMargin={16}
                  allowDecimals={false}
                  tickFormatter={(value) => formatFa(Number(value))}
                />

                <Tooltip content={<TooltipFa />} />

                <Area
                  dataKey="paid"
                  stroke={COLORS.primary}
                  strokeWidth={3.5}
                  fill="url(#gradPrimary)"
                  dot={<Dot color={COLORS.primary} />}
                  activeDot={<Dot color={COLORS.primary} />}
                />

                <Area
                  dataKey="registered"
                  stroke={COLORS.muted}
                  strokeWidth={3}
                  fill="url(#gradMuted)"
                  dot={<Dot color={COLORS.muted} />}
                  activeDot={<Dot color={COLORS.muted} />}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </Card>
  );
}
