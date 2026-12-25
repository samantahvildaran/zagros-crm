"use client";

import Button from "@/components/ui/Button";
import { toast } from "@/components/ui/Toast";
import { adminUsersApi, type AdminPanelUser } from "@/lib/admin-users-api";
import { ArrowRight, CalendarDays, CreditCard, Loader2, Mail, Package, Phone, RefreshCw, ShieldCheck, UserRound, WalletCards } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

const statusLabel: Record<string, string> = { active: "فعال", inactive: "بدون دسترسی", banned: "مسدود" };

type TeamAwareUser = AdminPanelUser & {
  teamId?: number | null;
  teamName?: string | null;
  teamActive?: boolean | null;
  teamIds?: number[];
  teamNames?: string[];
  managedTeamNames?: string[];
  isTeamManager?: boolean;
};

function date(value: string | null) {
  if (!value) return "—";
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? "—" : parsed.toLocaleString("fa-IR", { dateStyle: "medium", timeStyle: "short" });
}

function money(value: number) {
  return `${Number(value || 0).toLocaleString("fa-IR")} ریال`;
}

export default function SalesEmployeeDetailsPage() {
  const params = useParams<{ id: string }>();
  const [user, setUser] = useState<TeamAwareUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [amount, setAmount] = useState("");
  const [charging, setCharging] = useState(false);

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setUser(await adminUsersApi.get(params.id));
    } catch (reason) {
      toast.error("دریافت اطلاعات کارمند انجام نشد", reason instanceof Error ? reason.message : undefined);
    } finally {
      setLoading(false);
    }
  }, [params.id]);

  useEffect(() => { void load(); }, [load]);

  const charge = async () => {
    const numericAmount = Number(amount);
    if (!Number.isFinite(numericAmount) || numericAmount <= 0) return toast.warning("مبلغ شارژ را صحیح وارد کنید");
    try {
      setCharging(true);
      await adminUsersApi.charge(params.id, { amount: numericAmount });
      toast.success("حساب کارمند با موفقیت شارژ شد");
      setAmount("");
      await load();
    } catch (reason) {
      toast.error("شارژ حساب انجام نشد", reason instanceof Error ? reason.message : undefined);
    } finally {
      setCharging(false);
    }
  };

  if (loading) return <div className="flex min-h-[60vh] items-center justify-center"><Loader2 className="h-7 w-7 animate-spin text-[#3b82f6]" /></div>;
  if (!user) return <div className="p-8 text-center text-gray-500">کارمند موردنظر یافت نشد</div>;

  const items = [
    { label: "شماره موبایل", value: user.mobile, icon: Phone, ltr: true },
    { label: "ایمیل", value: user.email || "—", icon: Mail, ltr: true },
    { label: "نام کاربری", value: user.username || "—", icon: UserRound, ltr: true },
    { label: "سمت", value: user.jobTitle || "—", icon: ShieldCheck },
    {
      label: "تیم‌های فروش",
      value:
        user.teamNames?.length
          ? user.teamNames.join("، ")
          : user.teamName || "بدون تیم",
      icon: UserRound,
    },
    {
      label: "نقش در تیم‌ها",
      value: user.managedTeamNames?.length
        ? `مدیر: ${user.managedTeamNames.join("، ")}`
        : user.teamNames?.length || user.teamId
          ? "کارمند فروش"
          : "—",
      icon: ShieldCheck,
    },
    { label: "پکیج انتخابی", value: user.plan?.name || "بدون پکیج", icon: Package },
    { label: "تاریخ ایجاد", value: date(user.createdAt), icon: CalendarDays },
    { label: "آخرین ورود", value: date(user.lastLoginAt), icon: CalendarDays },
  ];

  return <main className="min-h-screen p-4 sm:p-6"><div className="mx-auto max-w-[1100px] space-y-5">
    <div className="flex flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
      <div className="flex items-center gap-3"><Link href="/sales-employees/list" className="rounded-xl p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-[#222]"><ArrowRight size={20} /></Link><div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#3b82f6]/10 text-[#3b82f6]"><UserRound size={22} /></div><div><h1 className="text-xl font-bold text-gray-900 dark:text-white">{user.fullName}</h1><p className="mt-1 text-xs text-gray-500">جزئیات کارمند فروش</p></div></div>
      <div className="flex gap-2"><Button variant="secondary" icon={RefreshCw} onClick={() => void load()}>بروزرسانی</Button><Button href="/sales-employees/list" icon={ArrowRight}>بازگشت به لیست</Button></div>
    </div>

    <div className="grid gap-5 lg:grid-cols-[1fr_360px]">
      <section className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
        <div className="mb-5 flex items-center justify-between"><h2 className="font-bold text-gray-900 dark:text-white">اطلاعات حساب</h2><span className={`rounded-full border px-3 py-1 text-xs font-medium ${user.status === "active" ? "border-emerald-300/40 bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20" : "border-red-300/40 bg-red-50 text-red-600 dark:bg-red-900/20"}`}>{statusLabel[user.status] || user.status}</span></div>
        <div className="grid gap-3 sm:grid-cols-2">{items.map(({ label, value, icon: Icon, ltr }) => <div key={label} className="rounded-xl border border-gray-100 bg-gray-50/70 p-4 dark:border-[#252525] dark:bg-[#111]"><div className="mb-2 flex items-center gap-2 text-xs text-gray-500"><Icon size={15} className="text-[#3b82f6]" />{label}</div><div dir={ltr ? "ltr" : "rtl"} className={`text-sm font-medium text-gray-900 dark:text-white ${ltr ? "text-right" : ""}`}>{value}</div></div>)}</div>
        <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-6 text-amber-700 dark:border-amber-900/40 dark:bg-amber-900/10 dark:text-amber-300">پکیج صرفاً ثبت و نمایش داده می‌شود و فعلاً محدودیت دسترسی در پنل کاربر اعمال نمی‌کند.</div>
      </section>

      <aside className="space-y-5">
        <section className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-[#1e1e1e]/50 dark:bg-[#161616]"><h2 className="mb-4 flex items-center gap-2 font-bold text-gray-900 dark:text-white"><WalletCards size={18} className="text-[#3b82f6]" />موجودی حساب</h2><div className="space-y-3"><Balance label="کیف پول اصلی" value={money(user.walletBalance)} /><Balance label="اعتبار پیامک" value={money(user.smsBalance)} /><Balance label="اعتبار هوش مصنوعی" value={money(user.aiCreditBalance)} /></div></section>
        <section className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-[#1e1e1e]/50 dark:bg-[#161616]"><h2 className="mb-1 flex items-center gap-2 font-bold text-gray-900 dark:text-white"><CreditCard size={18} className="text-[#3b82f6]" />شارژ حساب</h2><p className="mb-4 text-xs text-gray-500">مبلغ به کیف پول اصلی کارمند افزوده می‌شود.</p><label className="mb-2 block text-xs font-medium text-gray-600 dark:text-gray-300">مبلغ شارژ (ریال)</label><input dir="ltr" inputMode="numeric" value={amount} onChange={(event) => setAmount(event.target.value.replace(/\D/g, ""))} placeholder="مثال: 500000" className="h-11 w-full rounded-xl border border-gray-200 bg-white px-3 text-right text-sm outline-none focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 dark:border-[#2a2a2a] dark:bg-[#0a0a0a] dark:text-white" /><Button className="mt-3 w-full" icon={WalletCards} loading={charging} onClick={() => void charge()}>تایید و شارژ حساب</Button></section>
      </aside>
    </div>
  </div></main>;
}

function Balance({ label, value }: { label: string; value: string }) {
  return <div className="flex items-center justify-between rounded-xl bg-gray-50 px-3 py-3 dark:bg-[#111]"><span className="text-xs text-gray-500">{label}</span><strong className="text-sm text-gray-900 dark:text-white">{value}</strong></div>;
}
