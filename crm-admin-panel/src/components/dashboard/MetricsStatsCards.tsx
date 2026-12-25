"use client";

import { useEffect, useState } from "react";

function cn(...inputs: Array<string | undefined | null | false>) {
  return inputs.filter(Boolean).join(" ");
}

interface PackageStat {
  name: string;
  count: number;
  percent: number;
  color: string;
}

const COLORS = [
  "#f59e0b",
  "#3b82f6",
  "#10b981",
  "#8b5cf6",
  "#06b6d4",
  "#ec4899",
];

function normalizeCustomers(result: any): any[] {
  if (Array.isArray(result)) return result;
  if (Array.isArray(result?.data)) return result.data;
  return [];
}

export default function MetricsStatsCards({
  className,
}: {
  className?: string;
}) {
  const [stats, setStats] = useState<PackageStat[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function fetchStats() {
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
        const counts = new Map<string, number>();

        for (const customer of customers) {
          const planName =
            String(customer?.plan?.name || "").trim() || "بدون پکیج";
          counts.set(planName, (counts.get(planName) || 0) + 1);
        }

        const total = customers.length;

        const items = Array.from(counts.entries())
          .map(([name, count], index) => ({
            name,
            count,
            percent: total > 0 ? Math.round((count / total) * 100) : 0,
            color: COLORS[index % COLORS.length],
          }))
          .sort((a, b) => {
            if (a.name === "بدون پکیج") return 1;
            if (b.name === "بدون پکیج") return -1;
            return b.count - a.count;
          });

        if (!cancelled) {
          setStats(items);
        }
      } catch (error) {
        console.error("Failed to fetch package statistics:", error);
        if (!cancelled) {
          setStats([]);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void fetchStats();

    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) {
    return (
      <div
        className={cn(
          "grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4",
          className,
        )}
      >
        {[...Array(4)].map((_, index) => (
          <div
            key={index}
            className="h-[140px] animate-pulse rounded-xl bg-gray-100 dark:bg-[#1e1e1e]"
          />
        ))}
      </div>
    );
  }

  if (stats.length === 0) {
    return (
      <div
        className={cn(
          "rounded-xl border border-gray-200 bg-white p-6 text-center text-sm text-gray-500 dark:border-[#1e1e1e]/50 dark:bg-[#161616] dark:text-gray-400",
          className,
        )}
      >
        اطلاعاتی برای نمایش وجود ندارد.
      </div>
    );
  }

  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4",
        className,
      )}
    >
      {stats.map((stat) => (
        <div
          key={stat.name}
          className="min-w-0 rounded-xl border border-gray-200 bg-white p-5 transition-all hover:shadow-lg hover:shadow-blue-500/5 dark:border-[#1e1e1e]/50 dark:bg-[#161616]"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-sm font-normal text-gray-500 dark:text-gray-400">
                {stat.name}
              </h3>
              <p className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">
                {stat.count.toLocaleString("fa-IR")}
              </p>
            </div>

            <span
              className="mt-1 inline-flex min-w-14 items-center justify-center rounded-full px-2.5 py-1 text-xs font-bold"
              style={{
                color: stat.color,
                backgroundColor: `${stat.color}18`,
              }}
            >
              {stat.percent.toLocaleString("fa-IR")}٪
            </span>
          </div>

          <div className="mt-5 h-2 overflow-hidden rounded-full bg-gray-100 dark:bg-[#242424]">
            <div
              className="h-full rounded-full transition-all"
              style={{
                width: `${Math.max(0, Math.min(100, stat.percent))}%`,
                backgroundColor: stat.color,
              }}
            />
          </div>

          <p className="mt-2 text-xs text-gray-400 dark:text-gray-500">
            {stat.percent.toLocaleString("fa-IR")}٪ از کل مشتریان
          </p>
        </div>
      ))}
    </div>
  );
}
