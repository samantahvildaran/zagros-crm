"use client";
import Button from "@/components/ui/Button";

import { useState } from "react";
import { useEffect } from "react";
import { Switch } from "rizzui";
import {
  ArrowRight,
  Shield,
  DollarSign,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Loader2,
  Upload,
  Save,
  Settings,
  Zap,
} from "lucide-react";
import Link from "next/link";
import Modal from "@/components/ui/Modal";
import CustomDropdown from "@/components/ui/CustomDropdown";

interface MaintenanceMode {
  enabled: boolean;
  message: string;
  image: File | null;
  imagePreview: string;
}

export default function SettingsPage() {
  const [salesEnabled, setSalesEnabled] = useState(true);
  const [maintenanceMode, setMaintenanceMode] = useState<MaintenanceMode>({
    enabled: false,
    message: "",
    image: null,
    imagePreview: "",
  });
  const [isSaving, setIsSaving] = useState(false);
  const [showMaintenanceModal, setShowMaintenanceModal] = useState(false);
  const [quoteApprovalMode, setQuoteApprovalMode] = useState<'pending_accounting' | 'financial_approved'>('pending_accounting');
  const [quoteApprovalSaved, setQuoteApprovalSaved] = useState(false);
  const [customerOtpTestMode, setCustomerOtpTestMode] = useState(false);
  useEffect(() => { fetch('/api/admin-dashboard-settings').then((r) => r.json()).then((v) => { setQuoteApprovalMode(v.quoteApprovalMode || 'pending_accounting'); setCustomerOtpTestMode(Boolean(v.customerPortalOtpTestMode)); }).catch(() => undefined); }, []);
  const saveQuoteApprovalMode = async (value: 'pending_accounting' | 'financial_approved') => { setQuoteApprovalMode(value); setQuoteApprovalSaved(false); await fetch('/api/admin-dashboard-settings', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ quoteApprovalMode: value, customerPortalOtpTestMode: customerOtpTestMode }) }); setQuoteApprovalSaved(true); };
  const saveCustomerOtpTestMode = async (enabled: boolean) => { setCustomerOtpTestMode(enabled); await fetch('/api/admin-dashboard-settings', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ customerPortalOtpTestMode: enabled, quoteApprovalMode }) }); };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setMaintenanceMode((prev) => ({
        ...prev,
        image: file,
        imagePreview: URL.createObjectURL(file),
      }));
    }
  };

  const handleSaveMaintenance = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setShowMaintenanceModal(false);
      alert("تنظیمات با موفقیت ذخیره شد!");
    }, 1000);
  };

  return (
    <main className="min-h-screen p-4 sm:p-6" dir="rtl">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="rounded-xl p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-[#3b82f6] dark:text-gray-400 dark:hover:bg-[#1e1e1e] dark:hover:text-[#3b82f6]"
            >
              <ArrowRight size={20} />
            </Link>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              تنظیمات سیستم
            </h1>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-4 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">روش تأیید فاکتور</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">مشخص کنید ثبت فاکتور توسط مدیر فروش نهایی شود یا برای تأیید مالی ارسال شود.</p>
            <CustomDropdown
              label="حالت تأیید"
              value={quoteApprovalMode}
              onChange={(value) =>
                void saveQuoteApprovalMode(
                  value as "pending_accounting" | "financial_approved",
                )
              }
              options={[
                { value: "pending_accounting", label: "ثبت و ارسال به مالی" },
                {
                  value: "financial_approved",
                  label: "ثبت نهایی توسط مدیر فروش",
                },
              ]}
            />
            {quoteApprovalSaved ? <p className="text-sm text-green-600">تنظیمات ذخیره شد.</p> : null}
            <div className="flex items-center justify-between rounded-xl border p-4"><div><p className="font-semibold">حالت تست پیامکی پنل مشتری</p><p className="text-xs text-gray-500">در حالت تست، کد OTP برابر 1111 است.</p></div><button type="button" role="switch" aria-checked={customerOtpTestMode} onClick={() => void saveCustomerOtpTestMode(!customerOtpTestMode)} className={`relative inline-flex h-8 w-16 shrink-0 items-center rounded-full p-1 transition-colors ${customerOtpTestMode ? "bg-emerald-500" : "bg-gray-400 dark:bg-gray-600"}`}><span className={`h-6 w-6 rounded-full bg-white shadow transition-transform ${customerOtpTestMode ? "-translate-x-8" : "translate-x-0"}`} /><span className="sr-only">{customerOtpTestMode ? "غیرفعال کردن حالت تست" : "فعال کردن حالت تست"}</span></button></div>
          </div>
          {/* غیرفعال کردن فروش */}
          <div className="space-y-6 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#3b82f6]/10 text-[#3b82f6]">
                <DollarSign size={24} />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  کنترل فروش
                </h2>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  فعال/غیرفعال کردن فروش پکیج‌ها
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-gray-200 bg-gray-50 p-6 dark:border-[#1e1e1e]/50 dark:bg-[#1e1e1e]/30">
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">
                  {salesEnabled ? "فروش فعال است" : "فروش غیرفعال است"}
                </p>
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                  {salesEnabled
                    ? "مشتریان می‌توانند پکیج‌ها را خریداری کنند"
                    : "صفحه پکیج‌ها موقتاً غیرفعال است"}
                </p>
              </div>
              <Switch
                checked={salesEnabled}
                onChange={(e) => setSalesEnabled(e.target.checked)}
                className="data-[state=checked]:bg-[#10b981]"
              />
            </div>

            <div className="pt-4">
              <Button onClick={() => setSalesEnabled(!salesEnabled)} className={`w-full rounded-xl py-3 font-semibold transition-all ${ salesEnabled ? "bg-red-500/10 text-red-700 hover:bg-red-500/20 dark:bg-red-900/20 dark:text-red-400" : "bg-green-500/10 text-green-700 hover:bg-green-500/20 dark:bg-green-900/20 dark:text-green-400" }`} variant="secondary" hideIcon>
                {salesEnabled ? "غیرفعال کردن فروش" : "فعال کردن فروش"}
              </Button>
            </div>
          </div>

          {/* حالت بروزرسانی */}
          <div className="space-y-6 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f59e0b]/10 text-[#f59e0b]">
                <Zap size={24} />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  حالت بروزرسانی
                </h2>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  نمایش پیام موقت برای کاربران در زمان نگهداری
                </p>
              </div>
            </div>

            <div className="space-y-4 rounded-xl border border-gray-200 bg-gray-50 p-6 dark:border-[#1e1e1e]/50 dark:bg-[#1e1e1e]/30">
              <div className="flex items-center justify-between">
                <p className="font-semibold text-gray-900 dark:text-white">
                  فعال‌سازی حالت بروزرسانی
                </p>
                <Switch
                  checked={maintenanceMode.enabled}
                  onChange={(e) =>
                    setMaintenanceMode((prev) => ({
                      ...prev,
                      enabled: e.target.checked,
                    }))
                  }
                  className="data-[state=checked]:bg-[#f59e0b]"
                />
              </div>

              {maintenanceMode.enabled && (
                <>
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                      متن پیام
                    </label>
                    <textarea
                      value={maintenanceMode.message}
                      onChange={(e) =>
                        setMaintenanceMode((prev) => ({
                          ...prev,
                          message: e.target.value,
                        }))
                      }
                      rows={3}
                      placeholder="ما در حال بروزرسانی سیستم هستیم. لطفاً چند ساعت دیگر مراجعه کنید."
                      className="w-full rounded-xl border border-gray-200 bg-white p-3 text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-[#f59e0b] focus:ring-4 focus:ring-[#f59e0b]/10 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:text-white dark:placeholder:text-gray-600 resize-none"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                      تصویر (اختیاری)
                    </label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="w-full rounded-xl border border-gray-200 bg-white p-3 text-sm file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-[#f59e0b]/90 file:text-white file:transition-all file:hover:bg-[#f59e0b] dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:file:bg-[#f59e0b]"
                    />
                    {maintenanceMode.imagePreview && (
                      <div className="mt-2 flex h-32 items-center justify-center rounded-xl border-2 border-dashed border-[#f59e0b]/30 bg-[#f59e0b]/5 p-4">
                        <img
                          src={maintenanceMode.imagePreview}
                          alt="پیش‌نمایش"
                          className="h-full max-w-full rounded-lg object-cover"
                        />
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>

            <Button onClick={() => setShowMaintenanceModal(true)} disabled={!maintenanceMode.enabled} variant="primary" size="lg" hideIcon className="w-full py-3">
              {maintenanceMode.enabled ? "ثبت تنظیمات" : "ابتدا فعال کنید"}
            </Button>
          </div>
        </div>

        {/* وضعیت فعلی */}
        <div className="mt-12 space-y-6 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            وضعیت فعلی سیستم
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-xl border p-6 text-center">
              <div
                className={`mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl ${
                  salesEnabled
                    ? "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400"
                    : "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400"
                }`}
              >
                {salesEnabled ? (
                  <CheckCircle2 size={24} />
                ) : (
                  <XCircle size={24} />
                )}
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white">
                وضعیت فروش
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {salesEnabled ? "فعال" : "غیرفعال"}
              </p>
            </div>

            <div className="rounded-xl border p-6 text-center">
              <div
                className={`mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl ${
                  maintenanceMode.enabled
                    ? "bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400"
                    : "bg-gray-100 text-gray-600 dark:bg-gray-900/30 dark:text-gray-400"
                }`}
              >
                <Zap size={24} />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white">
                حالت بروزرسانی
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {maintenanceMode.enabled ? "فعال" : "غیرفعال"}
              </p>
            </div>

            <div className="rounded-xl border p-6 text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
                <Settings size={24} />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white">
                آخرین بروزرسانی
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                2 دقیقه پیش
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Modal تنظیمات بروزرسانی */}
      <Modal
        isOpen={showMaintenanceModal}
        onClose={() => setShowMaintenanceModal(false)}
        title="تنظیمات حالت بروزرسانی"
        type="warning"
        size="lg"
      >
        <div className="space-y-4">
          <div>
            <p className="text-sm text-gray-700 dark:text-gray-300">
              متن: <strong>{maintenanceMode.message || "—"}</strong>
            </p>
            {maintenanceMode.imagePreview && (
              <p className="text-sm text-gray-700 dark:text-gray-300">
                تصویر: <strong>بارگذاری شده</strong>
              </p>
            )}
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <Button onClick={() => setShowMaintenanceModal(false)} variant="primary" size="lg" hideIcon className="border px-6 py-2 dark:border-[#1e1e1e]/50 dark:text-gray-400 dark:hover:bg-[#1e1e1e]">
              انصراف
            </Button>
            <Button onClick={handleSaveMaintenance} disabled={isSaving} variant="primary" size="lg" hideIcon className="flex items-center gap-2 px-6 py-2">
              {isSaving ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  در حال ذخیره...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  ذخیره تنظیمات
                </>
              )}
            </Button>
          </div>
        </div>
      </Modal>
    </main>
  );
}
