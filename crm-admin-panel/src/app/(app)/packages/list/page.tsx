// app/(app)/packages/list/page.tsx
"use client";

import Button from "@/components/ui/Button";
import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { formatToman, formatNumber } from "@/lib/utils";
import {
  Plus,
  Package,
  Sparkles,
  Award,
  Zap,
  Users,
  Edit,
  Eye,
  TrendingUp,
  CheckCircle2,
  XCircle,
  Search,
  Loader2,
  AlertCircle,
} from "lucide-react";

interface PackageData {
  id: string | number;
  name: string;
  slug: string;
  price: number;
  yearlyPrice: number;
  discountPrice: number;
  description: string;
  features: string[];
  color: string;
  icon: string;
  status: string;
  customersCount: number;
  isPopular: boolean;
  createdAt?: string;
  updatedAt?: string;
}

const getPackageIcon = (icon: string) => {
  switch (icon) {
    case "sparkles":
      return Sparkles;
    case "award":
      return Award;
    case "zap":
      return Zap;
    default:
      return Package;
  }
};

export default function PackagesListPage() {
  const [packages, setPackages] = useState<PackageData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>("");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "فعال" | "غیرفعال">(
    "all",
  );

  const fetchPackages = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await fetch("/api/admin-plans", { cache: "no-store" });
      const data = await res.json();

      if (!res.ok) {
        setError(data?.message || "خطا");
        return;
      }

      let mapped: PackageData[] = (Array.isArray(data) ? data : []).map(
        (item: any) => ({
          id: item.id,
          name: item.name || "",
          slug: item.slug || "",
          price: Number(item.monthlyPrice || 0),
          yearlyPrice: Number(item.yearlyPrice || 0),
          discountPrice: Number(item.discountPrice || 0),
          description: item.description || "",
          features: Array.isArray(item.features)
            ? item.features
            : typeof item.features === "string"
              ? JSON.parse(item.features)
              : [],
          color: item.color || "#6366F1",
          icon: item.icon || "package",
          status: item.status === "active" ? "فعال" : "غیرفعال",
          customersCount: item.userCount ?? 0,
          isPopular: false,
          createdAt: item.createdAt,
          updatedAt: item.updatedAt,
        }),
      );

      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        mapped = mapped.filter((p) => p.name.toLowerCase().includes(q));
      }
      if (statusFilter !== "all") {
        mapped = mapped.filter((p) => p.status === statusFilter);
      }

      setPackages(mapped);
    } catch (err: any) {
      setError(err.message || "خطا");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPackages();
  }, [searchQuery, statusFilter]);

  const stats = useMemo(() => {
    const totalPackages = packages.length;
    const activePackages = packages.filter((p) => p.status === "فعال").length;
    const demoCustomers =
      packages.find((p) => p.name.includes("دمو"))?.customersCount || 0;
    return { totalPackages, activePackages, demoCustomers };
  }, [packages]);

  if (loading && packages.length === 0) {
    return (
      <main className="min-h-screen p-4 sm:p-6">
        <div className="flex h-96 items-center justify-center">
          <Loader2 className="mx-auto h-12 w-12 animate-spin text-[#3b82f6]" />
          <p className="mt-4 text-sm text-gray-500">در حال بارگذاری...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen p-4 sm:p-6">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              مدیریت پکیج‌ها
            </h1>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              مشاهده و مدیریت پکیج‌های سرویس
            </p>
          </div>
          <Link
            href="/packages/new"
            className="flex items-center gap-2 rounded-xl bg-[#3b82f6] px-4 py-2.5 text-sm font-medium text-white shadow-lg shadow-[#3b82f6]/25 transition-all hover:bg-[#2563eb] hover:shadow-[#3b82f6]/40"
          >
            <Plus size={18} />
            افزودن پکیج جدید
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-gray-200 bg-white p-5 dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  کل پکیج‌ها
                </p>
                <p className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">
                  {formatNumber(stats.totalPackages)}
                </p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#3b82f6]/10">
                <Package className="text-[#3b82f6]" size={24} />
              </div>
            </div>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-5 dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  پکیج‌های فعال
                </p>
                <p className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">
                  {formatNumber(stats.activePackages)}
                </p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#10b981]/10">
                <CheckCircle2 className="text-[#10b981]" size={24} />
              </div>
            </div>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-5 dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  مشتریان رایگان
                </p>
                <p className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">
                  {formatNumber(stats.demoCustomers)}
                </p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#8b5cf6]/10">
                <Users className="text-[#8b5cf6]" size={24} />
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-6 flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-4 dark:border-[#1e1e1e]/50 dark:bg-[#161616] sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
              size={18}
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="جستجوی پکیج..."
              className="w-full rounded-xl border border-gray-200 bg-white py-2.5 pl-4 pr-10 text-sm outline-none transition-all placeholder:text-gray-400 focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:text-white"
            />
          </div>
          <div className="flex gap-2">
            {(["all", "فعال", "غیرفعال"] as const).map((s) => (
              <Button key={s} onClick={() => setStatusFilter(s)} className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${statusFilter === s ? (s === "all" ? "bg-[#3b82f6] text-white" : s === "فعال" ? "bg-[#10b981] text-white" : "bg-[#ef4444] text-white") : "bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-[#1e1e1e] dark:text-gray-400"}`} variant="secondary" hideIcon>
                {s === "all" ? "همه" : s}
              </Button>
            ))}
          </div>
        </div>

        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 dark:border-red-900/50 dark:bg-red-900/10">
            <div className="flex items-center gap-2">
              <AlertCircle
                size={18}
                className="text-red-600 dark:text-red-400"
              />
              <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
            </div>
          </div>
        )}
        {loading && packages.length > 0 && (
          <div className="mb-6 flex items-center justify-center rounded-xl border border-gray-200 bg-white/50 p-4 backdrop-blur-sm dark:border-[#1e1e1e]/50 dark:bg-[#161616]/50">
            <Loader2 className="h-6 w-6 animate-spin text-[#3b82f6]" />
          </div>
        )}

        {/* Package Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {packages.map((pkg) => {
            const IconComponent = getPackageIcon(pkg.icon);
            return (
              <div
                key={pkg.id}
                className="group relative overflow-hidden rounded-xl border border-gray-200 bg-white transition-all hover:shadow-lg dark:border-[#1e1e1e]/50 dark:bg-[#161616]"
              >
                {pkg.isPopular && (
                  <div className="absolute left-4 top-4 z-10 flex items-center gap-1 rounded-full bg-[#f59e0b] px-2.5 py-1 text-xs font-bold text-white">
                    <TrendingUp size={12} />
                    محبوب
                  </div>
                )}
                <div
                  className="h-32 p-6"
                  style={{
                    background: `linear-gradient(135deg, ${pkg.color}15 0%, ${pkg.color}05 100%)`,
                  }}
                >
                  <div
                    className="flex h-14 w-14 items-center justify-center rounded-2xl shadow-lg"
                    style={{ backgroundColor: pkg.color }}
                  >
                    <IconComponent className="text-white" size={28} />
                  </div>
                </div>
                <div className="p-6">
                  <div className="mb-4 flex items-start justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                        {pkg.name}
                      </h3>
                      <p
                        className="mt-1 text-2xl font-bold"
                        style={{ color: pkg.color }}
                      >
                        {pkg.price <= 0
                          ? "رایگان"
                          : formatToman(
                              pkg.discountPrice > 0
                                ? pkg.discountPrice
                                : pkg.price,
                            )}
                        <span className="mr-1 text-sm font-normal text-gray-500">
                          / ماهانه
                        </span>
                      </p>
                      {pkg.discountPrice > 0 && pkg.price > pkg.discountPrice && (
                        <p className="text-xs text-gray-400 line-through">
                          {formatToman(pkg.price)} ماهانه
                        </p>
                      )}
                      {pkg.yearlyPrice > 0 && (
                        <p className="mt-0.5 text-xs text-gray-500">
                          سالانه: {formatToman(pkg.yearlyPrice)}
                        </p>
                      )}
                    </div>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${pkg.status === "فعال" ? "border-[#10b981]/30 bg-[#10b981]/10 text-[#10b981]" : "border-gray-400/30 bg-gray-400/10 text-gray-600"}`}
                    >
                      {pkg.status === "فعال" ? (
                        <CheckCircle2 size={12} />
                      ) : (
                        <XCircle size={12} />
                      )}
                      {pkg.status}
                    </span>
                  </div>
                  <p className="mb-4 text-sm text-gray-600 dark:text-gray-400">
                    {pkg.description}
                  </p>
                  <div className="mb-4 space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                        <Users size={14} />
                        مشتریان
                      </span>
                      <span className="font-bold text-gray-900 dark:text-white">
                        {formatNumber(pkg.customersCount)}
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Link
                      href={`/packages/${pkg.id}/edit`}
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-white transition-all"
                      style={{ backgroundColor: pkg.color }}
                    >
                      <Edit size={16} />
                      ویرایش
                    </Link>
                    <Link
                      href={`/packages/${pkg.id}`}
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 transition-all hover:bg-gray-50 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:text-gray-400 dark:hover:bg-[#1e1e1e]"
                    >
                      <Eye size={16} />
                      جزئیات
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {packages.length === 0 && !loading && (
          <div className="flex h-64 flex-col items-center justify-center rounded-xl border border-gray-200 bg-white dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
            <Package size={64} className="text-gray-400" />
            <p className="mt-4 text-lg font-medium text-gray-900 dark:text-white">
              پکیجی یافت نشد
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
