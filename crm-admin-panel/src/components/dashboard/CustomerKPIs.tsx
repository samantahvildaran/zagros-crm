// components/customers/CustomerKPIs.tsx
"use client";

import { useState, useEffect } from "react";
import { analyticsApi } from "@/lib/api-client";
import {
  TrendingUp,
  TrendingDown,
  Users,
  UserPlus,
  Globe,
  Loader2,
} from "lucide-react";

interface KPIItem {
  title: string;
  value: string;
  delta: string;
  ok: boolean;
  note?: string;
}

const getIcon = (title: string) => {
  switch (title) {
    case "کل مشتریان":
      return Users;
    case "اعضا جدید":
      return UserPlus;
    case "وب‌سایت‌های آنلاین":
      return Globe;
    case "کاربران فعال":
      return TrendingUp;
    default:
      return Users;
  }
};

export default function CustomerKPIs() {
  const [kpiData, setKpiData] = useState<KPIItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchKPIs() {
      try {
        setLoading(true);
        const result = await analyticsApi.getLatest();

        if (result.success && result.data) {
          const data = result.data;
          setKpiData([
            {
              title: "کل مشتریان",
              value: (
                data.total_customers ||
                data.totalCustomers ||
                0
              ).toLocaleString("fa-IR"),
              delta: `${data.total_customers > 0 ? "+" : ""}${data.new_members || data.newMembers || 0}`,
              ok: (data.new_members || data.newMembers || 0) > 0,
              note: `از ${(data.total_customers || 0).toLocaleString("fa-IR")} مشتری`,
            },
            {
              title: "اعضا جدید",
              value: (data.new_members || data.newMembers || 0).toLocaleString(
                "fa-IR",
              ),
              delta: `${data.new_members > 0 ? "+" : ""}${data.new_member_orders || data.newMemberOrders || 0}`,
              ok: (data.new_member_orders || 0) > 0,
              note: `${(data.new_member_orders || 0).toLocaleString("fa-IR")} سفارش`,
            },
            {
              title: "وب‌سایت‌های آنلاین",
              value: (
                data.online_websites ||
                data.onlineWebsites ||
                0
              ).toLocaleString("fa-IR"),
              delta: `+${data.online_websites || data.onlineWebsites || 0}`,
              ok: true,
              note: "وب‌سایت فعال",
            },
            {
              title: "کاربران فعال",
              value: (
                data.active_users ||
                data.activeUsers ||
                0
              ).toLocaleString("fa-IR"),
              delta: `+${data.active_users || data.activeUsers || 0}`,
              ok: true,
              note: "کاربر مؤثر",
            },
          ]);
        }
      } catch {
        try {
          const { customerKPI } = await import("@/data/customers");
          setKpiData(customerKPI);
        } catch {
          setKpiData([]);
        }
      } finally {
        setLoading(false);
      }
    }
    fetchKPIs();
  }, []);

  if (loading) {
    return (
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="h-[140px] animate-pulse rounded-xl bg-gray-100 dark:bg-[#1e1e1e]"
          />
        ))}
      </div>
    );
  }

  if (kpiData.length === 0) return null;

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {kpiData.map((c, index) => {
        const IconComponent = getIcon(c.title);
        const rawDelta = c.delta?.trim() || "";
        const signChar = rawDelta.charAt(0);
        const isIncrease = signChar === "+" || c.ok === true;
        const numericPart = rawDelta
          .slice(1)
          .replace("٪", "")
          .replace("%", "")
          .trim();
        const percentageToDisplay = numericPart || "0";
        const isFirstCard = index === 0;

        return (
          <div
            key={c.title}
            className={`group rounded-xl border px-6 py-7 transition-all ${
              isFirstCard
                ? "border-[#3b82f6]/30 bg-gradient-to-br from-[#3b82f6] to-[#2563eb] shadow-lg shadow-blue-500/20"
                : "border-gray-200 bg-white hover:shadow-lg hover:shadow-blue-500/5 dark:border-[#1e1e1e]/50 dark:bg-[#161616]"
            }`}
          >
            <div className="mb-4 flex items-center gap-5">
              <span
                className={`flex rounded-xl p-2.5 transition-all ${isFirstCard ? "bg-white/95 text-[#3b82f6] shadow-sm" : "bg-[#3b82f6]/10 text-[#3b82f6]"}`}
              >
                <IconComponent className="h-[30px] w-[30px]" />
              </span>
              <div className="space-y-1.5 text-right">
                <p
                  className={`text-sm font-medium ${isFirstCard ? "text-white/90" : "text-gray-500 dark:text-gray-500"}`}
                >
                  {c.title}
                </p>
                <p
                  className={`text-[20px] font-bold 3xl:text-3xl ${isFirstCard ? "text-white" : "text-gray-900 dark:text-white"}`}
                >
                  {c.value}
                </p>
                {c.note && (
                  <p
                    className={`text-xs ${isFirstCard ? "text-white/80" : "text-gray-400 dark:text-gray-500"}`}
                  >
                    {c.note}
                  </p>
                )}
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="flex items-center gap-1">
                <span
                  className={`flex rounded-full px-2.5 py-1.5 ${
                    isFirstCard
                      ? "bg-white/95 text-[#10b981] shadow-sm"
                      : isIncrease
                        ? "border border-[#10b981]/30 bg-[#10b981]/10 text-[#10b981]"
                        : "border border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-400"
                  }`}
                >
                  {isIncrease ? (
                    <TrendingUp className="h-4 w-4" />
                  ) : (
                    <TrendingDown className="h-4 w-4" />
                  )}
                </span>
                <span
                  className={`font-semibold leading-none ${isFirstCard ? "text-white" : isIncrease ? "text-[#10b981]" : "text-red-600 dark:text-red-400"}`}
                >
                  {signChar}
                  {percentageToDisplay}٪
                </span>
              </div>
              <span
                className={`truncate text-sm leading-none ${isFirstCard ? "text-white/90" : "text-gray-500 dark:text-gray-500"}`}
              >
                نسبت به ماه گذشته
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
