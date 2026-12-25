"use client";

import Button from "@/components/ui/Button";
import ConfirmModal from "@/components/ui/ConfirmModal";
import Checkbox from "@/components/ui/Checkbox";
import CustomDropdown, {
  type DropdownOption,
} from "@/components/ui/CustomDropdown";
import { toast } from "@/components/ui/Toast";
import { adminUsersApi, type AdminPanelUser, type AdminUserPlan } from "@/lib/admin-users-api";
import { ALL_SALES_PANEL_PATHS, SALES_PANEL_PERMISSIONS } from "@/lib/sales-panel-permissions";
import {
  Loader2,
  RefreshCw,
  Search,
  UserRound,
  UserRoundPlus,
  X,
  Pencil,
  Trash2,
  UserX,
  UserCheck,
  Eye,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

const statusOptions: DropdownOption[] = [
  { value: "", label: "وضعیت: همه" },
  { value: "active", label: "فعال" },
  { value: "inactive", label: "غیرفعال" },
  { value: "banned", label: "مسدود" },
];

const statusLabel: Record<string, string> = {
  active: "فعال",
  inactive: "غیرفعال",
  banned: "مسدود",
};


type TeamAwareUser = AdminPanelUser & {
  teamId?: number | null;
  teamName?: string | null;
  teamActive?: boolean | null;
  teamIds?: number[];
  teamNames?: string[];
  managedTeamNames?: string[];
  isTeamManager?: boolean;
};

function formatDate(value?: string | null) {
  if (!value) return "—";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleString("fa-IR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function SalesEmployeesListPage() {
  const [rows, setRows] = useState<TeamAwareUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("");
  const [plans, setPlans] = useState<AdminUserPlan[]>([]);
  const [editTarget, setEditTarget] = useState<TeamAwareUser | null>(null);
  const [editForm, setEditForm] = useState({
    firstName: "",
    familyName: "",
    username: "",
    mobile: "",
    email: "",
    jobTitle: "",
    password: "",
    planId: "",
    allowedMenus: [] as string[],
  });
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<AdminPanelUser | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [statusChangingId, setStatusChangingId] = useState<string | null>(null);

  const load = async (soft = false) => {
    try {
      if (soft) setRefreshing(true);
      else setLoading(true);
      const data = await adminUsersApi.list();
      setRows(data);
    } catch (reason) {
      setRows([]);
      toast.error(
        "خطا در دریافت کارمندان فروش",
        reason instanceof Error ? reason.message : undefined,
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    void load();
    adminUsersApi.plans().then(setPlans).catch(() => setPlans([]));
  }, []);

  const filtered = useMemo(() => {
    const query = q.trim().toLocaleLowerCase("fa-IR");

    return rows.filter((employee) => {
      if (status && employee.status !== status) return false;

      if (!query) return true;

      return [
        employee.fullName,
        employee.username || "",
        employee.mobile,
        employee.email || "",
        employee.jobTitle || "",
        employee.plan?.name || "",
        employee.teamNames?.join(" ") || employee.teamName || "",
      ].some((value) =>
        String(value).toLocaleLowerCase("fa-IR").includes(query),
      );
    });
  }, [rows, q, status]);

  const openEdit = (employee: TeamAwareUser) => {
    setEditTarget(employee);
    setEditForm({
      firstName: employee.firstName,
      familyName: employee.familyName,
      username: employee.username || "",
      mobile: employee.mobile,
      email: employee.email || "",
      jobTitle: employee.jobTitle || "",
      password: "",
      planId: employee.plan?.id ? String(employee.plan.id) : "",
      allowedMenus: employee.allowedMenus ?? ALL_SALES_PANEL_PATHS,
    });
  };

  const submitEdit = async () => {
    if (!editTarget || editForm.firstName.trim().length < 2 || editForm.familyName.trim().length < 2) {
      toast.warning("نام و نام خانوادگی را کامل وارد کنید");
      return;
    }
    if (!/^09\d{9}$/.test(editForm.mobile)) {
      toast.warning("شماره موبایل باید ۱۱ رقم و با ۰۹ شروع شود");
      return;
    }
    if (editForm.username.trim() && editForm.username.trim().length < 3) {
      toast.warning("نام کاربری باید حداقل ۳ کاراکتر باشد یا خالی بماند");
      return;
    }
    if (editForm.password && editForm.password.length < 6) {
      toast.warning("رمز عبور جدید باید حداقل ۶ کاراکتر باشد");
      return;
    }
    try {
      setSaving(true);
      await adminUsersApi.update(editTarget.id, {
        firstName: editForm.firstName,
        familyName: editForm.familyName,
        username: editForm.username,
        mobile: editForm.mobile,
        email: editForm.email,
        jobTitle: editForm.jobTitle,
        ...(editForm.password ? { password: editForm.password } : {}),
        allowedMenus: editForm.allowedMenus,
        ...(editForm.planId ? { planId: Number(editForm.planId) } : {}),
      });
      toast.success("اطلاعات کارمند ویرایش شد");
      setEditTarget(null);
      await load(true);
    } catch (reason) {
      toast.error("ویرایش انجام نشد", reason instanceof Error ? reason.message : undefined);
    } finally {
      setSaving(false);
    }
  };

  const toggleAccess = async (employee: AdminPanelUser) => {
    try {
      setStatusChangingId(employee.id);
      const nextStatus = employee.status === "active" ? "inactive" : "active";
      await adminUsersApi.update(employee.id, { status: nextStatus });
      toast.success(nextStatus === "active" ? "دسترسی کارمند فعال شد" : "دسترسی کارمند قطع شد");
      await load(true);
    } catch (reason) {
      toast.error("تغییر دسترسی انجام نشد", reason instanceof Error ? reason.message : undefined);
    } finally {
      setStatusChangingId(null);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      setDeleting(true);
      await adminUsersApi.remove(deleteTarget.id);
      toast.success("کارمند فروش حذف شد");
      setDeleteTarget(null);
      await load(true);
    } catch (reason) {
      toast.error("حذف انجام نشد", reason instanceof Error ? reason.message : undefined);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <main className="min-h-screen p-4 sm:p-6">
      <div className="mx-auto max-w-[1200px]">
        <div className="overflow-visible rounded-2xl border border-gray-200 bg-white dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
          <div className="flex flex-col gap-4 border-b border-gray-200 px-6 py-5 sm:flex-row sm:items-center sm:justify-between dark:border-[#1e1e1e]/50">
            <div>
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                مدیریت کارمندان فروش
              </h1>
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                ساخت حساب، مشاهده پکیج و مدیریت دسترسی کارمندان فروش
              </p>
            </div>

            <Button href="/sales-employees/new" icon={UserRoundPlus}>
              افزودن کارمند فروش
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-3 border-b border-gray-200 px-6 py-4 dark:border-[#1e1e1e]/50">
            <div className="relative min-w-[280px] flex-1">
              <input
                value={q}
                onChange={(event) => setQ(event.target.value)}
                placeholder="جستجو در کارمندان فروش..."
                className="h-[42px] w-full rounded-xl border border-gray-200 bg-white px-3 pr-10 text-[13px] text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:text-white"
              />
              <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            </div>

            <div className="w-44">
              <CustomDropdown
                value={status}
                onChange={setStatus}
                options={statusOptions}
                searchable={false}
              />
            </div>

            <Button
              variant="secondary"
              icon={RefreshCw}
              loading={refreshing}
              onClick={() => void load(true)}
            >
              بروزرسانی
            </Button>
          </div>

          {loading ? (
            <div className="flex min-h-72 items-center justify-center">
              <Loader2 className="h-7 w-7 animate-spin text-[#3b82f6]" />
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1000px] border-collapse">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50 text-[13px] dark:border-[#1e1e1e]/50 dark:bg-[#1e1e1e]/30">
                    <th className="px-4 py-3 text-right font-medium text-gray-600 dark:text-gray-400">
                      کارمند فروش
                    </th>
                    <th className="px-4 py-3 text-right font-medium text-gray-600 dark:text-gray-400">
                      نام کاربری
                    </th>
                    <th className="px-4 py-3 text-right font-medium text-gray-600 dark:text-gray-400">
                      موبایل
                    </th>
                    <th className="px-4 py-3 text-right font-medium text-gray-600 dark:text-gray-400">
                      ایمیل
                    </th>
                    <th className="px-4 py-3 text-right font-medium text-gray-600 dark:text-gray-400">
                      پکیج انتخابی
                    </th>
                    <th className="px-4 py-3 text-right font-medium text-gray-600 dark:text-gray-400">
                      تیم فروش
                    </th>
                    <th className="px-4 py-3 text-right font-medium text-gray-600 dark:text-gray-400">
                      موجودی کیف پول
                    </th>
                    <th className="px-4 py-3 text-right font-medium text-gray-600 dark:text-gray-400">
                      وضعیت
                    </th>
                    <th className="px-4 py-3 text-right font-medium text-gray-600 dark:text-gray-400">
                      آخرین ورود
                    </th>
                    <th className="px-4 py-3 text-right font-medium text-gray-600 dark:text-gray-400">
                      عملیات
                    </th>
                  </tr>
                </thead>

                <tbody className="text-[13px]">
                  {filtered.length === 0 ? (
                    <tr>
                      <td
                        colSpan={10}
                        className="px-6 py-12 text-center text-gray-500"
                      >
                        هیچ کارمند فروشی یافت نشد
                      </td>
                    </tr>
                  ) : (
                    filtered.map((employee) => (
                      <tr
                        key={employee.id}
                        className="border-b border-gray-100 transition-colors hover:bg-gray-50 dark:border-[#1e1e1e]/50 dark:hover:bg-[#1e1e1e]/30"
                      >
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#3b82f6]/10">
                              <UserRound size={16} className="text-[#3b82f6]" />
                            </div>
                            <span className="font-medium text-gray-900 dark:text-white">
                              {employee.fullName}
                            </span>
                          </div>
                        </td>

                        <td
                          dir="ltr"
                          className="px-4 py-3 text-right text-xs text-gray-600 dark:text-gray-400"
                        >
                          {employee.username || "—"}
                        </td>

                        <td
                          dir="ltr"
                          className="px-4 py-3 text-right text-xs text-gray-600 dark:text-gray-400"
                        >
                          {employee.mobile}
                        </td>

                        <td
                          dir="ltr"
                          className="px-4 py-3 text-right text-xs text-gray-600 dark:text-gray-400"
                        >
                          {employee.email || "—"}
                        </td>

                        <td className="px-4 py-3">
                          <span className="inline-flex rounded-full border border-[#3b82f6]/30 bg-[#3b82f6]/10 px-2 py-0.5 text-[11px] font-medium text-[#3b82f6]">
                            {employee.plan?.name || "—"}
                          </span>
                        </td>

                        <td className="px-4 py-3">
                          {employee.teamNames?.length ? (
                            <div className="flex max-w-56 flex-wrap gap-1.5">
                              {employee.teamNames.map((teamName) => (
                                <span
                                  key={teamName}
                                  className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-2 py-0.5 text-[10px] font-medium text-blue-700 dark:border-blue-900/40 dark:bg-blue-950/20 dark:text-blue-300"
                                >
                                  {teamName}
                                </span>
                              ))}
                            </div>
                          ) : (
                            <span className="text-xs text-gray-500">بدون تیم</span>
                          )}
                          {employee.managedTeamNames?.length ? (
                            <span className="mt-1.5 inline-flex rounded-full border border-violet-300/40 bg-violet-50 px-2 py-0.5 text-[10px] text-violet-700 dark:bg-violet-900/20 dark:text-violet-300">
                              مدیر: {employee.managedTeamNames.join("، ")}
                            </span>
                          ) : null}
                        </td>

                        <td className="px-4 py-3 text-xs text-gray-600 dark:text-gray-400">
                          {Number(employee.walletBalance || 0).toLocaleString("fa-IR")} ریال
                        </td>

                        <td className="px-4 py-3">
                          <span
                            className={`inline-flex rounded-full border px-2 py-0.5 text-[11px] font-medium ${employee.status === "active"
                              ? "border-emerald-300/40 bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400"
                              : employee.status === "banned"
                                ? "border-red-300/40 bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400"
                                : "border-amber-300/40 bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400"
                              }`}
                          >
                            {statusLabel[employee.status] || employee.status}
                          </span>
                        </td>

                        <td className="px-4 py-3 text-xs text-gray-600 dark:text-gray-400">
                          {formatDate(employee.lastLoginAt)}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-1.5">
                            <Link href={`/sales-employees/${employee.id}`} title="مشاهده جزئیات" className="rounded-lg p-2 text-[#3b82f6] transition hover:bg-blue-50 dark:hover:bg-blue-900/20"><Eye size={16} /></Link>
                            <button type="button" onClick={() => openEdit(employee)} title="ویرایش" className="rounded-lg p-2 text-gray-500 transition hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-blue-900/20"><Pencil size={16} /></button>
                            <button type="button" disabled={statusChangingId === employee.id} onClick={() => void toggleAccess(employee)} title={employee.status === "active" ? "قطع دسترسی" : "فعال‌سازی دسترسی"} className={`rounded-lg p-2 transition ${employee.status === "active" ? "text-amber-600 hover:bg-amber-50 dark:hover:bg-amber-900/20" : "text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-900/20"}`}>{employee.status === "active" ? <UserX size={16} /> : <UserCheck size={16} />}</button>
                            <button type="button" onClick={() => setDeleteTarget(employee)} title="حذف" className="rounded-lg p-2 text-red-500 transition hover:bg-red-50 dark:hover:bg-red-900/20"><Trash2 size={16} /></button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}

          <div className="border-t border-gray-200 px-6 py-3 text-center text-xs text-gray-500 dark:border-[#1e1e1e]/50 dark:text-gray-400">
            {filtered.length.toLocaleString("fa-IR")} کارمند فروش
          </div>
        </div>
      </div>

      {editTarget && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm" onMouseDown={() => !saving && setEditTarget(null)}>
          <div className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-gray-200 bg-white p-6 shadow-2xl dark:border-[#2a2a2a] dark:bg-[#161616]" onMouseDown={(event) => event.stopPropagation()}>
            <div className="mb-5 flex items-start justify-between"><div><h2 className="text-lg font-bold text-gray-900 dark:text-white">ویرایش کارمند فروش</h2><p className="mt-1 text-xs text-gray-500" dir="ltr">{editTarget.mobile}</p></div><button type="button" onClick={() => setEditTarget(null)} className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 dark:hover:bg-[#222]"><X size={18} /></button></div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[{ key: "firstName", label: "نام" }, { key: "familyName", label: "نام خانوادگی" }, { key: "username", label: "نام کاربری (اختیاری)" }, { key: "mobile", label: "شماره موبایل" }, { key: "email", label: "ایمیل" }, { key: "jobTitle", label: "سمت" }, { key: "password", label: "رمز عبور جدید (اختیاری)", type: "password" }].map((field) => <label key={field.key} className="text-sm text-gray-700 dark:text-gray-300">{field.label}<input type={field.type || "text"} dir={["username", "mobile", "email", "password"].includes(field.key) ? "ltr" : undefined} value={String(editForm[field.key as keyof typeof editForm])} onChange={(event) => setEditForm((current) => ({ ...current, [field.key]: field.key === "mobile" ? event.target.value.replace(/\D/g, "").slice(0, 11) : event.target.value }))} className="mt-2 h-11 w-full rounded-xl border border-gray-200 bg-white px-3 text-sm outline-none focus:border-[#3b82f6] dark:border-[#2a2a2a] dark:bg-[#0a0a0a] dark:text-white" /></label>)}
              <div className="sm:col-span-2"><CustomDropdown label="پکیج" value={editForm.planId} onChange={(value) => setEditForm((current) => ({ ...current, planId: value }))} options={plans.map((plan) => ({ value: String(plan.id), label: plan.name }))} placeholder="انتخاب پکیج" /></div>
              <div className="sm:col-span-2 rounded-xl border border-blue-100 bg-blue-50 p-3 text-xs leading-6 text-blue-700 dark:border-blue-900/30 dark:bg-blue-950/20 dark:text-blue-300">
                عضویت این کارمند در تیم‌ها از صفحه{" "}
                <Link href="/employees/teams" className="font-bold underline">
                  تیم‌های فروش
                </Link>{" "}
                مدیریت می‌شود و می‌تواند هم‌زمان عضو چند تیم باشد.
              </div>
              <div className="space-y-4 sm:col-span-2"><div className="flex items-center justify-between"><strong className="text-sm dark:text-white">سطح دسترسی منوهای پنل فروش</strong><div className="flex gap-2 text-xs"><button type="button" className="text-blue-600" onClick={() => setEditForm((c) => ({ ...c, allowedMenus: ALL_SALES_PANEL_PATHS }))}>انتخاب همه</button><button type="button" className="text-gray-500" onClick={() => setEditForm((c) => ({ ...c, allowedMenus: [] }))}>لغو همه</button></div></div><div className="grid gap-3 md:grid-cols-2">{SALES_PANEL_PERMISSIONS.map((group) => <div key={group.group} className="rounded-xl border border-gray-200 bg-white p-3 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a]"><div className="mb-1 px-3 text-sm font-bold text-gray-900 dark:text-white">{group.group}</div><div className="grid sm:grid-cols-2">{group.items.map((item) => <Checkbox key={item.path} checked={editForm.allowedMenus.includes(item.path)} onChange={() => setEditForm((current) => ({ ...current, allowedMenus: current.allowedMenus.includes(item.path) ? current.allowedMenus.filter((path) => path !== item.path) : [...current.allowedMenus, item.path] }))} label={item.label} description={item.path} size="sm" disabled={saving} />)}</div></div>)}</div><div className="rounded-xl border border-blue-100 bg-blue-50 p-3 text-sm font-medium text-blue-700 dark:border-[#3b82f6]/30 dark:bg-[#3b82f6]/10 dark:text-[#3b82f6]">{editForm.allowedMenus.length.toLocaleString("fa-IR")} منو انتخاب شده است</div></div>
            </div>
            <div className="mt-6 flex justify-end gap-3"><Button variant="secondary" disabled={saving} onClick={() => setEditTarget(null)}>انصراف</Button><Button loading={saving} icon={Pencil} onClick={() => void submitEdit()}>ذخیره تغییرات</Button></div>
          </div>
        </div>
      )}

      <ConfirmModal open={Boolean(deleteTarget)} title="حذف کارمند فروش" description={`آیا از حذف «${deleteTarget?.fullName || "این کارمند"}» مطمئن هستید؟ اطلاعات وابسته ممکن است مانع حذف شود.`} confirmText="حذف کارمند" loading={deleting} onClose={() => setDeleteTarget(null)} onConfirm={() => void confirmDelete()} />
    </main>
  );
}
