// app/(app)/packages/[id]/page.tsx
"use client";

import Button from "@/components/ui/Button";
import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import Modal from "@/components/ui/Modal";
import { formatToman, formatNumber } from "@/lib/utils";
import {
  ArrowRight,
  Package,
  Sparkles,
  Award,
  Zap,
  Users,
  DollarSign,
  Edit,
  Trash2,
  CheckCircle2,
  XCircle,
  Calendar,
  Check,
  Loader2,
  AlertCircle,
} from "lucide-react";

interface PackageData {
  id: string | number;
  name: string;
  slug: string;
  price: number;
  duration: number;
  description: string;
  features: string[];
  color: string;
  icon: string;
  status: string;
  customersCount: number;
  totalRevenue: number;
  isPopular: boolean;
  createdAt?: string;
  updatedAt?: string;
}

const fmtDate = (iso?: string) => {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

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

export default function PackageDetailPage() {
  const router = useRouter();
  const params = useParams();
  const packageId = params?.id as string;

  const [pkg, setPackage] = useState<PackageData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>("");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const loadPackage = async () => {
      try {
        setLoading(true);
        setError("");
        const res = await fetch(`/api/admin-plans/${packageId}`, {
          cache: "no-store",
        });
        const data = await res.json();

        if (res.ok && data) {
          setPackage({
            id: data.id,
            name: data.name || "",
            slug: data.slug || "",
            price: Math.floor(data.monthlyPrice || 0),
            duration: data.durationDays || 0,
            description: data.description || "",
            features: Array.isArray(data.features)
              ? data.features
              : typeof data.features === "string"
                ? JSON.parse(data.features)
                : [],
            color: data.color || "#6366F1",
            icon: data.icon || "package",
            status: data.status === "active" ? "فعال" : "غیرفعال",
            customersCount: data.userCount ?? 0,
            totalRevenue: 0,
            isPopular: false,
            createdAt: data.createdAt,
            updatedAt: data.updatedAt,
          });
        } else {
          setError(data?.message || "پکیج یافت نشد");
        }
      } catch (err: any) {
        setError(err.message || "خطا در دریافت اطلاعات");
      } finally {
        setLoading(false);
      }
    };
    if (packageId) loadPackage();
  }, [packageId]);

  const handleDelete = async () => {
    try {
      setIsDeleting(true);
      const res = await fetch(`/api/admin-plans/${packageId}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (res.ok) {
        setShowDeleteModal(false);
        router.push("/packages/list");
      } else {
        alert(data?.message || "خطا در حذف پکیج");
        setIsDeleting(false);
      }
    } catch (err: any) {
      alert(err.message || "مشکلی پیش آمد");
      setIsDeleting(false);
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen p-4 sm:p-6">
        <div className="flex h-96 items-center justify-center">
          <div className="text-center">
            <Loader2 className="mx-auto h-12 w-12 animate-spin text-[#3b82f6]" />
            <p className="mt-4 text-sm text-gray-500">در حال بارگذاری...</p>
          </div>
        </div>
      </main>
    );
  }

  if (error || !pkg) {
    return (
      <main className="min-h-screen p-4 sm:p-6">
        <div className="flex h-96 flex-col items-center justify-center gap-4">
          <AlertCircle size={64} className="text-gray-400" />
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            {error || "پکیج یافت نشد"}
          </h2>
          <Link
            href="/packages/list"
            className="rounded-xl bg-[#3b82f6] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#2563eb]"
          >
            بازگشت به لیست
          </Link>
        </div>
      </main>
    );
  }

  const IconComponent = getPackageIcon(pkg.icon);

  return (
    <>
      <main className="min-h-screen p-4 sm:p-6">
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Link
                href="/packages/list"
                className="rounded-xl p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-[#3b82f6] dark:text-gray-400 dark:hover:bg-[#1e1e1e] dark:hover:text-[#3b82f6]"
              >
                <ArrowRight size={20} />
              </Link>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                جزئیات پکیج
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <Link
                href={`/packages/${pkg.id}/edit`}
                className="flex items-center gap-2 rounded-xl border border-[#3b82f6] bg-[#3b82f6]/10 px-4 py-2.5 text-sm font-medium text-[#3b82f6] transition-all hover:bg-[#3b82f6] hover:text-white"
              >
                <Edit size={16} />
                ویرایش
              </Link>
              <Button onClick={() => setShowDeleteModal(true)} variant="danger" hideIcon className="flex items-center gap-2 border px-4 py-2.5">
                <Trash2 size={16} />
                حذف
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="space-y-6 lg:col-span-2">
              {/* Hero Card */}
              <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
                <div className="flex items-start gap-4">
                  <div
                    className="flex h-20 w-20 items-center justify-center rounded-2xl shadow-lg"
                    style={{ backgroundColor: pkg.color }}
                  >
                    <IconComponent className="text-white" size={40} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                        {pkg.name}
                      </h2>
                      {pkg.isPopular && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#f59e0b] px-2 py-0.5 text-xs font-bold text-white">
                          محبوب
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                      شناسه: #{pkg.id}
                    </p>
                    <p
                      className="mt-2 text-2xl font-bold"
                      style={{ color: pkg.color }}
                    >
                      {formatToman(pkg.price)}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
                <h3 className="mb-4 text-lg font-bold text-gray-900 dark:text-white">
                  توضیحات
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {pkg.description}
                </p>
              </div>

              <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
                <h3 className="mb-4 text-lg font-bold text-gray-900 dark:text-white">
                  ویژگی‌ها ({formatNumber(pkg.features.length)})
                </h3>
                <ul className="space-y-2">
                  {pkg.features.map((feature, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400"
                    >
                      <Check
                        size={16}
                        className="mt-0.5 flex-shrink-0 text-[#10b981]"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
                <h3 className="mb-4 text-lg font-bold text-gray-900 dark:text-white">
                  وضعیت
                </h3>
                <div className="flex items-center gap-2">
                  {pkg.status === "فعال" ? (
                    <CheckCircle2 size={18} className="text-[#10b981]" />
                  ) : (
                    <XCircle size={18} className="text-[#ef4444]" />
                  )}
                  <span
                    className={`text-sm font-bold ${pkg.status === "فعال" ? "text-[#10b981]" : "text-[#ef4444]"}`}
                  >
                    {pkg.status}
                  </span>
                </div>
              </div>

              <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
                <h3 className="mb-4 text-lg font-bold text-gray-900 dark:text-white">
                  اطلاعات کلی
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      تعداد مشتریان:
                    </span>
                    <span className="text-sm font-bold text-gray-900 dark:text-white">
                      {formatNumber(pkg.customersCount)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      درآمد کل:
                    </span>
                    <span className="text-sm font-bold text-gray-900 dark:text-white">
                      {formatToman(pkg.totalRevenue)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      مدت زمان:
                    </span>
                    <span className="text-sm font-bold text-gray-900 dark:text-white">
                      {formatNumber(pkg.duration)} روز
                    </span>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
                <h3 className="mb-4 text-lg font-bold text-gray-900 dark:text-white">
                  تاریخ‌ها
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      ایجاد شده:
                    </span>
                    <span className="text-sm font-bold text-gray-900 dark:text-white">
                      {fmtDate(pkg.createdAt)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      به‌روزرسانی:
                    </span>
                    <span className="text-sm font-bold text-gray-900 dark:text-white">
                      {fmtDate(pkg.updatedAt)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Modal
        isOpen={showDeleteModal}
        onClose={() => !isDeleting && setShowDeleteModal(false)}
        title="تایید حذف"
        type="warning"
        confirmText={isDeleting ? "در حال حذف..." : "حذف"}
        cancelText="انصراف"
        onConfirm={handleDelete}
        disabled={isDeleting}
      >
        <p className="text-sm text-gray-700 dark:text-gray-300">
          آیا از حذف پکیج <strong>{pkg?.name}</strong> اطمینان دارید؟ این عمل
          قابل بازگشت نیست.
        </p>
        {pkg && pkg.customersCount > 0 && (
          <div className="mt-3 rounded-lg bg-yellow-50 p-3 dark:bg-yellow-900/10">
            <p className="text-xs text-yellow-700 dark:text-yellow-400">
              ⚠️ این پکیج دارای {formatNumber(pkg.customersCount)} مشتری است.
            </p>
          </div>
        )}
      </Modal>
    </>
  );
}
