// components/campaigns/CampaignsTable.tsx
"use client";

import Button from "@/components/ui/Button";
import Link from "next/link";
import { useMemo, useState, useEffect } from "react";
import {
  Eye,
  PauseCircle,
  Copy,
  FileBarChart,
  Loader2,
  Activity,
  Gift,
  Percent,
  Zap,
  Clock,
  CheckCircle2,
  XCircle,
  ListFilter,
} from "lucide-react";
import { campaignsApi } from "@/lib/api-client";
import CustomDropdown, { DropdownOption } from "@/components/ui/CustomDropdown";

const toFa = (n: number) => n.toLocaleString("fa-IR");
const fmtDate = (iso?: string) =>
  iso ? new Date(iso).toLocaleDateString("fa-IR") : "—";
const fmtRate = (r: number) => `${(r * 100).toFixed(1)}٪`;

interface CampaignRow {
  id: number | string;
  campaignId?: string;
  name: string;
  href?: string;
  type: string;
  status: string;
  startAt: string;
  endAt: string;
  participantsTotal: number;
  participantsToday: number;
  conversionRate: number;
}

type SortKey = keyof Pick<
  CampaignRow,
  | "name"
  | "type"
  | "status"
  | "startAt"
  | "endAt"
  | "participantsTotal"
  | "participantsToday"
  | "conversionRate"
>;

const typeOptions: DropdownOption[] = [
  { value: "همه", label: "نوع: همه", icon: ListFilter },
  { value: "تخفیف", label: "تخفیف", icon: Percent },
  { value: "امتیاز دوبل", label: "امتیاز دوبل", icon: Zap },
  { value: "هدیه", label: "هدیه", icon: Gift },
  { value: "چالش", label: "چالش", icon: Activity },
];

const statusOptions: DropdownOption[] = [
  { value: "همه", label: "وضعیت: همه", icon: ListFilter },
  { value: "فعال", label: "فعال", icon: CheckCircle2 },
  { value: "زمان‌بندی", label: "زمان‌بندی", icon: Clock },
  { value: "تمام‌شده", label: "تمام‌شده", icon: CheckCircle2 },
  { value: "متوقف", label: "متوقف", icon: XCircle },
];

export default function CampaignsTable() {
  const [campaigns, setCampaigns] = useState<CampaignRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const [debouncedQ, setDebouncedQ] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [type, setType] = useState<string>("همه");
  const [status, setStatus] = useState<string>("همه");
  const [sortKey, setSortKey] = useState<SortKey>("startAt");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");

  // 🔥 Fetch campaigns from Laravel API
  useEffect(() => {
    async function fetchCampaigns() {
      try {
        setLoading(true);
        const data = await campaignsApi.getAll();
        // Map API response to CampaignRow format
        const mapped: CampaignRow[] = (data.data || data || []).map(
          (item: any) => ({
            id: item.id,
            campaignId: item.campaign_id || item.campaignId,
            name: item.name,
            href: item.href || `/campaigns/${item.id}`,
            type: item.type,
            status: item.status,
            startAt: item.start_at || item.startAt,
            endAt: item.end_at || item.endAt,
            participantsTotal:
              item.participants_total || item.participantsTotal || 0,
            participantsToday:
              item.participants_today || item.participantsToday || 0,
            conversionRate: item.conversion_rate || item.conversionRate || 0,
          }),
        );
        setCampaigns(mapped);
      } catch (err) {
        console.error("Failed to fetch campaigns:", err);
        // Fallback to static data
        try {
          const { campaigns: staticData } = await import("@/data/campaigns");
          setCampaigns(staticData as any);
        } catch {
          setCampaigns([]);
        }
      } finally {
        setLoading(false);
      }
    }
    fetchCampaigns();
  }, []);

  // Debounce search
  useEffect(() => {
    setIsSearching(true);
    const timer = setTimeout(() => {
      setDebouncedQ(q);
      setIsSearching(false);
    }, 500);
    return () => clearTimeout(timer);
  }, [q]);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir(sortDir === "asc" ? "desc" : "asc");
    else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  const displayData = useMemo(() => {
    const qn = debouncedQ.trim().toLowerCase();
    let result = campaigns.filter((r) => {
      const okType = type === "همه" ? true : r.type === type;
      const okStatus = status === "همه" ? true : r.status === status;
      const hay =
        `${r.campaignId || r.id} ${r.name} ${r.type} ${r.status}`.toLowerCase();
      const okQ = qn ? hay.includes(qn) : true;
      return okType && okStatus && okQ;
    });

    result.sort((a, b) => {
      const va = a[sortKey] as any;
      const vb = b[sortKey] as any;
      let res = 0;
      if (typeof va === "number" && typeof vb === "number") res = va - vb;
      else res = String(va ?? "").localeCompare(String(vb ?? ""), "fa");
      return sortDir === "asc" ? res : -res;
    });

    return result.slice(0, 30);
  }, [debouncedQ, type, status, sortKey, sortDir, campaigns]);

  const totalMatching = useMemo(() => {
    const qn = debouncedQ.trim().toLowerCase();
    return campaigns.filter((r) => {
      const okType = type === "همه" ? true : r.type === type;
      const okStatus = status === "همه" ? true : r.status === status;
      const hay =
        `${r.campaignId || r.id} ${r.name} ${r.type} ${r.status}`.toLowerCase();
      const okQ = qn ? hay.includes(qn) : true;
      return okType && okStatus && okQ;
    }).length;
  }, [debouncedQ, type, status, campaigns]);

  if (loading) {
    return (
      <section className="flex flex-col rounded-xl border border-gray-200 bg-white shadow-sm dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
        <div className="p-8 text-center">
          <Loader2 className="mx-auto h-8 w-8 animate-spin text-[#3b82f6]" />
          <p className="mt-3 text-sm text-gray-500">
            در حال بارگذاری کمپین‌ها...
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="flex flex-col rounded-xl border border-gray-200 bg-white shadow-sm dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
      <div className="flex flex-col gap-4 border-b border-gray-200 px-5 py-5 dark:border-[#1e1e1e]/50 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <div className="w-44">
            <CustomDropdown
              options={typeOptions}
              value={type}
              onChange={(val) => setType(val as any)}
              placeholder="انتخاب نوع"
            />
          </div>
          <div className="w-44">
            <CustomDropdown
              options={statusOptions}
              value={status}
              onChange={(val) => setStatus(val as any)}
              placeholder="انتخاب وضعیت"
            />
          </div>

          <div className="relative h-[42px]">
            <input
              dir="rtl"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="جستجو در نام/نوع/وضعیت…"
              className="h-full w-64 rounded-xl border border-gray-200 bg-white px-3 pr-10 text-[13px] outline-none transition-all placeholder:text-gray-400 focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:text-white dark:placeholder:text-gray-600"
            />
            {isSearching && (
              <Loader2 className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 animate-spin text-[#3b82f6]" />
            )}
          </div>
        </div>
      </div>

      {totalMatching > 30 && (
        <div className="border-b border-gray-200 bg-[#f59e0b]/10 px-5 py-3 text-[13px] text-[#f59e0b] dark:border-[#1e1e1e]/50">
          نمایش 30 نتیجه از {toFa(totalMatching)} مورد منطبق. برای دیدن موارد
          بیشتر، جستجو را محدودتر کنید.
        </div>
      )}

      <div className="relative w-full">
        {isSearching && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/50 backdrop-blur-sm dark:bg-[#161616]/50">
            <div className="flex flex-col items-center gap-3">
              <Loader2 className="h-8 w-8 animate-spin text-[#3b82f6]" />
            </div>
          </div>
        )}

        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50 text-[13px] dark:border-[#1e1e1e]/50 dark:bg-[#1e1e1e]/30">
              {[
                { key: "name", label: "نام کمپین" },
                { key: "type", label: "نوع" },
                { key: "status", label: "وضعیت" },
                { key: "startAt", label: "تاریخ شروع" },
                { key: "endAt", label: "تاریخ پایان" },
                { key: "participantsTotal", label: "شرکت‌کننده" },
                { key: "conversionRate", label: "نرخ تبدیل" },
              ].map((col) => (
                <th
                  key={col.key}
                  onClick={() => handleSort(col.key as SortKey)}
                  className="cursor-pointer select-none px-6 py-4 text-right font-medium text-gray-600 transition-colors hover:text-[#3b82f6] dark:text-gray-400 dark:hover:text-[#3b82f6]"
                >
                  <span className="inline-flex items-center gap-1">
                    {col.label}
                    {sortKey === col.key && (
                      <span className="text-[11px]">
                        {sortDir === "asc" ? "▲" : "▼"}
                      </span>
                    )}
                  </span>
                </th>
              ))}
              <th className="px-6 py-4 text-right font-medium text-gray-600 dark:text-gray-400">
                عملیات
              </th>
            </tr>
          </thead>

          <tbody className="text-[14px]">
            {displayData.map((row) => (
              <tr
                key={row.campaignId || row.id}
                className="border-b border-gray-100 transition-colors hover:bg-gray-50 dark:border-[#1e1e1e]/50 dark:hover:bg-[#1e1e1e]/30"
              >
                <td className="px-6 py-4">
                  <Link
                    href={row.href || `/campaigns/${row.id}`}
                    className="font-medium text-gray-900 hover:text-[#3b82f6] dark:text-white dark:hover:text-[#3b82f6]"
                  >
                    {row.name}
                  </Link>
                </td>
                <td className="px-6 py-4">
                  <span
                    className={[
                      "inline-flex rounded-full border px-2.5 py-1 text-[12px] font-medium",
                      row.type === "تخفیف"
                        ? "border-blue-500/30 bg-blue-500/10 text-blue-600 dark:text-blue-400"
                        : row.type === "امتیاز دوبل"
                          ? "border-[#8b5cf6]/30 bg-[#8b5cf6]/10 text-[#8b5cf6]"
                          : row.type === "هدیه"
                            ? "border-[#10b981]/30 bg-[#10b981]/10 text-[#10b981]"
                            : "border-[#f59e0b]/30 bg-[#f59e0b]/10 text-[#f59e0b]",
                    ].join(" ")}
                  >
                    {row.type}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span
                    className={[
                      "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[12px] font-medium",
                      row.status === "فعال"
                        ? "border-[#10b981]/30 bg-[#10b981]/10 text-[#10b981]"
                        : row.status === "زمان‌بندی"
                          ? "border-[#f59e0b]/30 bg-[#f59e0b]/10 text-[#f59e0b]"
                          : row.status === "تمام‌شده"
                            ? "border-[#3b82f6]/30 bg-[#3b82f6]/10 text-[#3b82f6]"
                            : "border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-400",
                    ].join(" ")}
                  >
                    <span
                      className={[
                        "h-1.5 w-1.5 rounded-full",
                        row.status === "فعال"
                          ? "bg-[#10b981]"
                          : row.status === "زمان‌بندی"
                            ? "bg-[#f59e0b]"
                            : row.status === "تمام‌شده"
                              ? "bg-[#3b82f6]"
                              : "bg-red-500",
                      ].join(" ")}
                    />
                    {row.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-[13px] text-gray-600 dark:text-gray-400">
                  {fmtDate(row.startAt)}
                </td>
                <td className="px-6 py-4 text-[13px] text-gray-600 dark:text-gray-400">
                  {fmtDate(row.endAt)}
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                    <span className="font-medium text-gray-900 dark:text-white">
                      {toFa(row.participantsTotal)}
                    </span>
                    <span className="text-[12px] text-gray-500 dark:text-gray-500">
                      {toFa(row.participantsToday)} امروز
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                  {fmtRate(row.conversionRate)}
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      href={row.href || `/campaigns/${row.id}`}
                      title="مشاهده جزئیات"
                      className="group inline-flex h-9 w-9 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-500 transition-all hover:border-[#3b82f6] hover:bg-[#3b82f6] hover:text-white hover:shadow-md hover:shadow-blue-500/20 dark:border-[#1e1e1e]/50 dark:bg-[#161616] dark:text-gray-400 dark:hover:border-[#3b82f6] dark:hover:bg-[#3b82f6] dark:hover:text-white"
                    >
                      <Eye
                        size={16}
                        className="transition-transform group-hover:scale-110"
                      />
                    </Link>
                    <Button title="توقف کمپین" variant="danger" size="icon" hideIcon className="group inline-flex h-9 w-9 items-center justify-center border dark:border-[#1e1e1e]/50 dark:bg-[#161616] dark:text-gray-400 dark:hover:border-[#ef4444] dark:hover:bg-[#ef4444] dark:hover:text-white">
                      <PauseCircle
                        size={16}
                        className="transition-transform group-hover:scale-110"
                      />
                    </Button>
                    <Button title="کپی کردن" variant="primary" size="icon" hideIcon className="group inline-flex h-9 w-9 items-center justify-center border dark:border-[#1e1e1e]/50 dark:bg-[#161616] dark:text-gray-400 dark:hover:border-[#f59e0b] dark:hover:bg-[#f59e0b] dark:hover:text-white">
                      <Copy
                        size={16}
                        className="transition-transform group-hover:scale-110"
                      />
                    </Button>
                    <Button title="گزارش کامل" variant="success" size="icon" hideIcon className="group inline-flex h-9 w-9 items-center justify-center border dark:border-[#1e1e1e]/50 dark:bg-[#161616] dark:text-gray-400 dark:hover:border-[#10b981] dark:hover:bg-[#10b981] dark:hover:text-white">
                      <FileBarChart
                        size={16}
                        className="transition-transform group-hover:scale-110"
                      />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
            {displayData.length === 0 && !isSearching && (
              <tr>
                <td
                  colSpan={8}
                  className="px-6 py-12 text-center text-[14px] text-gray-500"
                >
                  نتیجه‌ای یافت نشد
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="border-t border-gray-200 px-5 py-4 text-center text-[13px] text-gray-500 dark:border-[#1e1e1e]/50 dark:text-gray-400">
        نمایش {toFa(displayData.length)} رکورد
        {totalMatching > 30 && (
          <span className="mr-1 text-gray-400">
            (از مجموع {toFa(totalMatching)} رکورد یافت شده)
          </span>
        )}
      </div>
    </section>
  );
}
