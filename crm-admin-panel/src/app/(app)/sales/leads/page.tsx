"use client";
import { FormEvent, useCallback, useEffect, useState } from "react";
import {
  Search,
  Target,
  Phone,
  UserRound,
  PenLine,
  UserX,
  Inbox,
  Eye,
  CalendarClock,
  UserCheck,
} from "lucide-react";
import Button from "@/components/ui/Button";
import InputField from "@/components/ui/InputField";
import CustomDropdown from "@/components/ui/CustomDropdown";
import Modal from "@/components/ui/Modal";
import ConfirmModal from "@/components/ui/ConfirmModal";
import JalaliDateTimePicker from "@/components/ui/JalaliDateTimePicker";
import { toast } from "@/components/ui/Toast";
import { adminLeadsApi, Lead, Option } from "@/lib/leads-api";
const empty = {
  title: "",
  firstName: "",
  lastName: "",
  phone: "",
  email: "",
  sourceDefinitionId: "",
  statusDefinitionId: "",
  salesStageDefinitionId: "",
  industryDefinitionId: "",
  assignedUserId: "",
  estimatedValue: "",
  nextFollowUpAt: "",
  notes: "",
};
type LeadFormState = typeof empty;
export default function Page() {
  const [rows, setRows] = useState<Lead[]>([]),
    [options, setOptions] = useState<{
      definitions: Option[];
      users: Option[];
    }>({ definitions: [], users: [] }),
    [q, setQ] = useState(""),
    [loading, setLoading] = useState(true),
    [open, setOpen] = useState(false),
    [edit, setEdit] = useState<Lead | null>(null),
    [details, setDetails] = useState<Lead | null>(null),
    [target, setTarget] = useState<Lead | null>(null),
    [deleting, setDeleting] = useState(false),
    [f, setF] = useState<LeadFormState>(empty);
  const load = useCallback(() => {
    setLoading(true);
    return adminLeadsApi
      .list(`includeInactive=true${q ? `&q=${encodeURIComponent(q)}` : ""}`)
      .then(setRows)
      .catch((e) => toast.error("خطا", e.message))
      .finally(() => setLoading(false));
  }, [q]);
  useEffect(() => {
    void load();
  }, [load]);
  useEffect(() => {
    adminLeadsApi
      .options()
      .then(setOptions)
      .catch((e) => toast.error("خطا", e.message));
  }, []);
  const defs = (t: string) =>
      options.definitions
        .filter((x) => x.type === t)
        .map((x) => ({ value: x.id, label: x.name || "" })),
    users = options.users.map((x) => ({
      value: x.id,
      label:
        `${x.firstName || ""} ${x.familyName || ""} ${x.mobile ? `— ${x.mobile}` : ""}`.trim(),
    }));
  function show(x?: Lead) {
    setEdit(x || null);
    setF(x ? {
      title: x.title, firstName: x.firstName || "", lastName: x.lastName || "", phone: x.phone,
      email: x.email || "", sourceDefinitionId: x.sourceDefinitionId || "", statusDefinitionId: x.statusDefinitionId || "",
      salesStageDefinitionId: x.salesStageDefinitionId || "", industryDefinitionId: x.industryDefinitionId || "",
      assignedUserId: x.assignedUserId || "", estimatedValue: x.estimatedValue == null ? "" : String(x.estimatedValue),
      nextFollowUpAt: x.nextFollowUpAt || "", notes: x.notes || "",
    } : empty);
    setOpen(true);
  }
  const date = (value?: string | null) => value ? new Intl.DateTimeFormat("fa-IR", { dateStyle: "long", timeStyle: "short" }).format(new Date(value)) : "ثبت نشده";
  async function save(e: FormEvent) {
    e.preventDefault();
    try {
      if (edit) await adminLeadsApi.update(edit.id, f);
      else await adminLeadsApi.create(f);
      setOpen(false);
      await load();
      toast.success(edit ? "تغییرات ذخیره شد" : "سرنخ ثبت شد");
    } catch (e) {
      toast.error("خطا", e instanceof Error ? e.message : "");
    }
  }
  async function remove() {
    if (!target) return;
    setDeleting(true);
    try {
      await adminLeadsApi.remove(target.id);
      setTarget(null);
      await load();
      toast.success("سرنخ غیرفعال شد");
    } catch (e) {
      toast.error("خطا", e instanceof Error ? e.message : "");
    } finally {
      setDeleting(false);
    }
  }
  async function activate(lead: Lead) {
    try {
      await adminLeadsApi.update(lead.id, { isActive: true });
      await load();
      toast.success("سرنخ دوباره فعال شد");
    } catch (e) {
      toast.error("خطا", e instanceof Error ? e.message : "");
    }
  }
  return (
    <main dir="rtl" className="p-4 sm:p-6">
      <div className="mx-auto max-w-7xl space-y-5">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-blue-500">
                <Target size={22} />
              </span>
              <div>
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                  مدیریت سرنخ‌های فروش
                </h1>
                <p className="mt-1 text-sm text-gray-500">
                  ثبت، پیگیری و ارجاع سرنخ‌ها به کارشناسان فروش
                </p>
              </div>
            </div>
          </div>
          <Button onClick={() => show()}>ثبت سرنخ جدید</Button>
        </header>
        <section className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm dark:border-[#292929] dark:bg-[#161616]">
          <div className="relative">
            <Search
              size={18}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="جستجو در عنوان، نام یا شماره موبایل..."
              className="h-11 w-full rounded-xl border border-gray-200 bg-gray-50 pr-11 pl-4 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-[#363636] dark:bg-[#101010] dark:text-white"
            />
          </div>
        </section>
        <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-[#292929] dark:bg-[#161616]">
          <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4 dark:border-[#292929]">
            <div>
              <h2 className="font-bold text-gray-900 dark:text-white">
                فهرست سرنخ‌ها
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                {rows.length.toLocaleString("fa-IR")} مورد
              </p>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-right text-sm">
              <thead className="bg-gray-50 text-xs text-gray-500 dark:bg-[#202020]">
                <tr>
                  <th className="px-5 py-4 font-semibold">سرنخ</th>
                  <th className="px-4 py-4 font-semibold">شماره تماس</th>
                  <th className="px-4 py-4 font-semibold">وضعیت</th>
                  <th className="px-4 py-4 font-semibold">کارشناس مسئول</th>
                  <th className="px-5 py-4 text-left font-semibold">عملیات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-[#292929]">
                {loading ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-5 py-16 text-center text-gray-500"
                    >
                      در حال دریافت سرنخ‌ها...
                    </td>
                  </tr>
                ) : rows.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-5 py-16">
                      <div className="flex flex-col items-center text-gray-500">
                        <Inbox size={36} className="mb-3 opacity-50" />
                        <b className="text-sm">سرنخی پیدا نشد</b>
                        <span className="mt-1 text-xs">
                          عبارت جستجو را تغییر دهید یا سرنخ جدید ثبت کنید.
                        </span>
                      </div>
                    </td>
                  </tr>
                ) : (
                  rows.map((x) => (
                    <tr
                      key={x.id}
                      className={`transition hover:bg-gray-50/70 dark:hover:bg-[#1d1d1d] ${!x.isActive ? "bg-gray-50/70 opacity-65 dark:bg-[#121212]" : ""}`}
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-500">
                            <Target size={17} />
                          </span>
                          <div>
                            <b className="block text-gray-900 dark:text-white">
                              {x.title}
                            </b>
                            {!x.isActive && <span className="mt-1 inline-flex rounded-full bg-gray-500/10 px-2 py-0.5 text-[10px] font-medium text-gray-500">غیرفعال</span>}
                            <span className="mt-1 block text-xs text-gray-500">
                              {`${x.firstName || ""} ${x.lastName || ""}`.trim() ||
                                "بدون نام"}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <span
                          dir="ltr"
                          className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-300"
                        >
                          <Phone size={15} />
                          {x.phone}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        {x.status?.name ? (
                          <span className="inline-flex rounded-full bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-500">
                            {x.status.name}
                          </span>
                        ) : (
                          <span className="text-gray-400">تعیین نشده</span>
                        )}
                      </td>
                      <td className="px-4 py-4">
                        <span className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-300">
                          <UserRound size={15} />
                          {x.assignedUser
                            ? `${x.assignedUser.firstName || ""} ${x.assignedUser.familyName || ""}`
                            : "ارجاع نشده"}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex justify-end gap-2">
                          <Button size="sm" variant="secondary" onClick={() => setDetails(x)}>
                            <Eye size={14} />
                            جزئیات
                          </Button>
                          <Button
                            size="sm"
                            variant="secondary"
                            onClick={() => show(x)}
                          >
                            <PenLine size={14} />
                            ویرایش
                          </Button>
                          {x.isActive ? <Button size="sm" variant="danger" onClick={() => setTarget(x)}><UserX size={14} />غیرفعال</Button> : <Button size="sm" variant="secondary" onClick={() => void activate(x)}><UserCheck size={14} />فعال‌سازی</Button>}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
      <Modal
        isOpen={open}
        onClose={() => setOpen(false)}
        title={edit ? "ویرایش سرنخ" : "ثبت سرنخ جدید"}
        showButtons={false}
        size="lg"
      >
        <form onSubmit={save} className="grid gap-3 sm:grid-cols-2">
          <InputField
            label="عنوان سرنخ"
            required
            value={f.title}
            maxLength={200}
            onChange={(e) => setF({ ...f, title: e.target.value })}
          />
          <InputField
            label="موبایل"
            required
            value={f.phone}
            type="tel"
            maxLength={11}
            onChange={(e) => setF({ ...f, phone: e.target.value })}
          />
          <InputField
            label="نام"
            value={f.firstName || ""}
            maxLength={100}
            onChange={(e) => setF({ ...f, firstName: e.target.value })}
          />
          <InputField
            label="نام خانوادگی"
            value={f.lastName || ""}
            maxLength={100}
            onChange={(e) => setF({ ...f, lastName: e.target.value })}
          />
          <CustomDropdown
            label="منبع سرنخ"
            value={f.sourceDefinitionId || ""}
            onChange={(v) => setF({ ...f, sourceDefinitionId: v })}
            options={defs("referral_source")}
          />
          <CustomDropdown
            label="وضعیت"
            value={f.statusDefinitionId || ""}
            onChange={(v) => setF({ ...f, statusDefinitionId: v })}
            options={defs("lead_status")}
          />
          <CustomDropdown
            label="مرحله فروش"
            value={f.salesStageDefinitionId || ""}
            onChange={(v) => setF({ ...f, salesStageDefinitionId: v })}
            options={defs("sales_stage")}
          />
          <CustomDropdown
            label="صنعت"
            value={f.industryDefinitionId || ""}
            onChange={(v) => setF({ ...f, industryDefinitionId: v })}
            options={defs("industry")}
          />
          <CustomDropdown
            className="sm:col-span-2"
            label="ارجاع به کارشناس"
            value={f.assignedUserId || ""}
            onChange={(v) => setF({ ...f, assignedUserId: v })}
            options={users}
          />
          <InputField
            className="sm:col-span-2"
            label="ارزش تخمینی"
            value={String(f.estimatedValue || "")}
            onChange={(e) => setF({ ...f, estimatedValue: e.target.value })}
          />
          <div className="sm:col-span-2"><JalaliDateTimePicker label="تاریخ و ساعت پیگیری بعدی" value={f.nextFollowUpAt || ""} onChange={(value) => setF({ ...f, nextFollowUpAt: value })} /></div>
          <div className="sm:col-span-2">
            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">یادداشت‌ها</label>
            <textarea value={f.notes || ""} maxLength={5000} rows={3} onChange={(e) => setF({ ...f, notes: e.target.value })} className="w-full resize-y rounded-xl border border-gray-200 bg-gray-50 p-3 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-[#363636] dark:bg-[#101010] dark:text-white" />
          </div>
          <div className="sm:col-span-2 flex justify-end gap-2 border-t border-gray-200 pt-4 dark:border-[#292929]">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setOpen(false)}
            >
              انصراف
            </Button>
            <Button type="submit">{edit ? "ذخیره تغییرات" : "ثبت سرنخ"}</Button>
          </div>
        </form>
      </Modal>
      <Modal isOpen={!!details} onClose={() => setDetails(null)} title="جزئیات سرنخ فروش" showButtons={false} size="lg">
        {details && <div className="min-w-0 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 pb-4 dark:border-[#292929]"><div className="min-w-0"><h3 className="break-words text-lg font-bold text-gray-900 dark:text-white">{details.title}</h3><p className="mt-1 text-sm text-gray-500">{`${details.firstName || ""} ${details.lastName || ""}`.trim() || "بدون نام"}</p></div><span className={`rounded-full px-3 py-1 text-xs ${details.isActive ? "bg-emerald-500/10 text-emerald-600" : "bg-gray-500/10 text-gray-500"}`}>{details.isActive ? "فعال" : "غیرفعال"}</span></div>
          <div className="grid min-w-0 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[["موبایل", details.phone], ["ایمیل", details.email || "ثبت نشده"], ["وضعیت", details.status?.name || "تعیین نشده"], ["مرحله فروش", details.salesStage?.name || "تعیین نشده"], ["منبع سرنخ", details.source?.name || "تعیین نشده"], ["صنعت", details.industry?.name || "تعیین نشده"], ["ارزش تخمینی", details.estimatedValue == null ? "ثبت نشده" : `${Number(details.estimatedValue).toLocaleString("fa-IR")} ریال`], ["کارشناس مسئول", details.assignedUser ? `${details.assignedUser.firstName || ""} ${details.assignedUser.familyName || ""}` : "ارجاع نشده"]].map(([label, value]) => <div key={String(label)} className="min-w-0 rounded-xl border border-gray-200 bg-gray-50 p-3 dark:border-[#292929] dark:bg-[#101010]"><span className="text-xs text-gray-500">{label}</span><p className="mt-2 break-words text-sm font-semibold text-gray-900 dark:text-white">{value}</p></div>)}
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-3 dark:border-[#292929] dark:bg-[#101010]"><span className="flex items-center gap-1 text-xs text-gray-500"><CalendarClock size={14}/>تاریخ ایجاد</span><p className="mt-2 text-sm font-semibold dark:text-white">{date(details.createdAt)}</p></div>
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-3 dark:border-[#292929] dark:bg-[#101010]"><span className="flex items-center gap-1 text-xs text-gray-500"><CalendarClock size={14}/>آخرین ویرایش</span><p className="mt-2 text-sm font-semibold dark:text-white">{date(details.updatedAt)}</p></div>
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-3 dark:border-[#292929] dark:bg-[#101010]"><span className="flex items-center gap-1 text-xs text-gray-500"><CalendarClock size={14}/>پیگیری بعدی</span><p className="mt-2 text-sm font-semibold dark:text-white">{date(details.nextFollowUpAt)}</p></div>
          </div>
          <div className="rounded-xl bg-gray-50 p-4 dark:bg-[#101010]"><h4 className="mb-2 text-sm font-bold dark:text-white">یادداشت‌ها</h4><p className="whitespace-pre-wrap break-words text-sm leading-7 text-gray-600 dark:text-gray-300">{details.notes || "یادداشتی ثبت نشده است."}</p></div>
          <div className="flex justify-end"><Button onClick={() => { const selected = details; setDetails(null); show(selected); }}><PenLine size={15}/>ویرایش سرنخ</Button></div>
        </div>}
      </Modal>
      <ConfirmModal
        open={!!target}
        title="غیرفعال‌کردن سرنخ"
        description={`آیا از غیرفعال‌کردن «${target?.title || "این سرنخ"}» مطمئن هستید؟`}
        confirmText="غیرفعال شود"
        loading={deleting}
        onConfirm={() => void remove()}
        onClose={() => setTarget(null)}
      />
    </main>
  );
}
