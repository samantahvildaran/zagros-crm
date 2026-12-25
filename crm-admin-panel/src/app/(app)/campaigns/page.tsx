"use client";

import { FormEvent, useEffect, useState } from "react";
import { Megaphone, Pencil, Plus, Target, Trash2 } from "lucide-react";
import Button from "@/components/ui/Button";
import InputField from "@/components/ui/InputField";
import CustomDropdown from "@/components/ui/CustomDropdown";
import JalaliDatePicker from "@/components/ui/JalaliDatePicker";
import Modal from "@/components/ui/Modal";
import ConfirmModal from "@/components/ui/ConfirmModal";
import { toast } from "@/components/ui/Toast";
import { gregorianToJalali, jalaliToGregorian } from "@/lib/jalali";
import { api, C, O } from "@/lib/campaigns-api";

type CampaignForm = {
  title: string;
  campaignTypeDefinitionId: string;
  campaignStatusDefinitionId: string;
  targetAudienceDefinitionId: string;
  startAt: string;
  endAt: string;
  budget: string;
};

const empty: CampaignForm = {
  title: "",
  campaignTypeDefinitionId: "",
  campaignStatusDefinitionId: "",
  targetAudienceDefinitionId: "",
  startAt: "",
  endAt: "",
  budget: "",
};

function toForm(campaign: C): CampaignForm {
  return {
    title: campaign.title || "",
    campaignTypeDefinitionId: campaign.campaignTypeDefinitionId || "",
    campaignStatusDefinitionId: campaign.campaignStatusDefinitionId || "",
    targetAudienceDefinitionId: campaign.targetAudienceDefinitionId || "",
    startAt: gregorianToJalali(campaign.startAt),
    endAt: gregorianToJalali(campaign.endAt),
    budget: campaign.budget == null ? "" : String(campaign.budget),
  };
}

export default function Page() {
  const [rows, setRows] = useState<C[]>([]);
  const [options, setOptions] = useState<O[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [open, setOpen] = useState(false);
  const [edit, setEdit] = useState<C | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<C | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [form, setForm] = useState<CampaignForm>(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function load() {
    try {
      setLoading(true);
      const [campaigns, definitions] = await Promise.all([api.list(), api.options()]);
      setRows(campaigns);
      setOptions(definitions);
    } catch (error) {
      toast.error("بارگذاری کمپین‌ها انجام نشد", error instanceof Error ? error.message : "دوباره تلاش کنید");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { void load(); }, []);

  const opts = (type: string) => options
    .filter((item) => item.type === type)
    .map((item) => ({ value: item.id, label: item.name }));

  function show(campaign?: C) {
    setEdit(campaign || null);
    setForm(campaign ? toForm(campaign) : { ...empty });
    setErrors({});
    setOpen(true);
  }

  function validate() {
    const next: Record<string, string> = {};
    if (!form.title.trim()) next.title = "عنوان کمپین را وارد کنید.";
    if (!form.campaignTypeDefinitionId) next.type = "نوع کمپین را انتخاب کنید.";
    if (!form.campaignStatusDefinitionId) next.status = "وضعیت کمپین را انتخاب کنید.";
    if (!form.targetAudienceDefinitionId) next.audience = "جامعه هدف را انتخاب کنید.";
    if (!form.startAt) next.startAt = "تاریخ شروع را انتخاب کنید.";
    if (!form.endAt) next.endAt = "تاریخ پایان را انتخاب کنید.";
    if (form.startAt && form.endAt && form.endAt < form.startAt) next.endAt = "تاریخ پایان نمی‌تواند قبل از تاریخ شروع باشد.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function save(event: FormEvent) {
    event.preventDefault();
    if (!validate()) {
      toast.warning("اطلاعات فرم کامل نیست", "موارد مشخص‌شده را اصلاح کنید.");
      return;
    }
    const start = jalaliToGregorian(form.startAt);
    const end = jalaliToGregorian(form.endAt);
    if (!start || !end) {
      setErrors((current) => ({ ...current, endAt: "بازه زمانی انتخاب‌شده معتبر نیست." }));
      toast.error("بازه زمانی نامعتبر است", "تاریخ شروع و پایان را دوباره انتخاب کنید.");
      return;
    }
    const payload = {
      ...form,
      title: form.title.trim(),
      startAt: `${start}T00:00:00.000Z`,
      endAt: `${end}T23:59:59.999Z`,
      budget: form.budget === "" ? null : Number(form.budget),
    };
    try {
      setSaving(true);
      if (edit) await api.update(edit.id, payload);
      else await api.create(payload);
      toast.success(edit ? "کمپین ویرایش شد" : "کمپین جدید ثبت شد");
      setOpen(false);
      await load();
    } catch (error) {
      toast.error("ذخیره کمپین انجام نشد", error instanceof Error ? error.message : "دوباره تلاش کنید");
    } finally {
      setSaving(false);
    }
  }

  async function removeCampaign() {
    if (!deleteTarget) return;
    try {
      setDeleting(true);
      await api.remove(deleteTarget.id);
      toast.success("کمپین حذف شد", `کمپین «${deleteTarget.title}» با موفقیت حذف شد.`);
      setDeleteTarget(null);
      await load();
    } catch (error) {
      toast.error("حذف کمپین انجام نشد", error instanceof Error ? error.message : "دوباره تلاش کنید");
    } finally {
      setDeleting(false);
    }
  }

  const fieldError = (key: string) => errors[key] ? <p className="mt-1.5 text-xs text-red-500">{errors[key]}</p> : null;

  return (
    <main dir="rtl" className="p-4 sm:p-6">
      <div className="mx-auto max-w-7xl space-y-5">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-xl bg-blue-500/10 text-blue-500"><Megaphone size={22} /></span>
            <div><h1 className="text-xl font-bold text-gray-900 dark:text-white">مدیریت کمپین‌ها</h1><p className="mt-1 text-sm text-gray-500">ساخت، زمان‌بندی و پیگیری کمپین‌های فروش</p></div>
          </div>
          <Button onClick={() => show()} icon={Plus}>کمپین جدید</Button>
        </header>

        <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-[#292929] dark:bg-[#161616]">
          <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4 dark:border-[#292929]">
            <div><h2 className="font-bold text-gray-900 dark:text-white">فهرست کمپین‌ها</h2><p className="mt-1 text-xs text-gray-500">{rows.length.toLocaleString("fa-IR")} مورد</p></div>
          </div>
          {!loading && rows.length === 0 ? (
            <div className="relative overflow-hidden bg-white px-6 py-16 text-center dark:bg-[#161616]">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(59,130,246,0.13),transparent_48%)]" />
              <div className="relative mx-auto flex max-w-lg flex-col items-center">
                <span className="mb-5 flex size-16 items-center justify-center rounded-2xl border border-blue-500/25 bg-blue-500/10 text-blue-500"><Target size={30} /></span>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">هنوز کمپینی ثبت نشده است</h3>
                <p className="mt-2 text-sm leading-7 text-gray-500">اولین کمپین را بسازید و نوع، وضعیت، جامعه هدف و بازه اجرای آن را مدیریت کنید.</p>
                <Button className="mt-6" onClick={() => show()} icon={Plus}>ساخت اولین کمپین</Button>
              </div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-right text-sm">
                <thead className="bg-gray-50 text-xs text-gray-500 dark:bg-[#202020]"><tr><th className="px-5 py-4 font-semibold">عنوان</th><th className="px-4 py-4 font-semibold">نوع</th><th className="px-4 py-4 font-semibold">وضعیت</th><th className="px-4 py-4 font-semibold">جامعه هدف</th><th className="px-5 py-4 text-left font-semibold">عملیات</th></tr></thead>
                <tbody className="divide-y divide-gray-100 dark:divide-[#292929]">
                  {loading ? <tr><td colSpan={5} className="px-5 py-16 text-center text-gray-500">در حال دریافت کمپین‌ها...</td></tr> : rows.map((campaign) => (
                    <tr key={campaign.id} className="transition hover:bg-gray-50/70 dark:hover:bg-[#1d1d1d]">
                      <td className="px-5 py-4 font-semibold text-gray-900 dark:text-white">{campaign.title}</td>
                      <td className="px-4 py-4 text-gray-600 dark:text-gray-300">{campaign.campaignType?.name || "—"}</td>
                      <td className="px-4 py-4"><span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs text-blue-500">{campaign.campaignStatus?.name || "تعیین نشده"}</span></td>
                      <td className="px-4 py-4 text-gray-600 dark:text-gray-300">{campaign.targetAudience?.name || "—"}</td>
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <Button size="sm" variant="secondary" icon={Pencil} onClick={() => show(campaign)}>ویرایش</Button>
                          <Button size="sm" variant="danger" icon={Trash2} onClick={() => setDeleteTarget(campaign)}>حذف</Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>

      <Modal isOpen={open} onClose={() => !saving && setOpen(false)} title={edit ? "ویرایش کمپین" : "کمپین جدید"} showButtons={false} size="lg">
        <form onSubmit={save} className="grid gap-4 sm:grid-cols-2" noValidate>
          <div><InputField label="عنوان" required maxLength={200} value={form.title} onChange={(e) => { setForm({ ...form, title: e.target.value }); setErrors({ ...errors, title: "" }); }} className={errors.title ? "!border-red-500" : ""} />{fieldError("title")}</div>
          <div><CustomDropdown label="نوع" required value={form.campaignTypeDefinitionId} onChange={(value) => { setForm({ ...form, campaignTypeDefinitionId: value }); setErrors({ ...errors, type: "" }); }} options={opts("campaign_type")} className={errors.type ? "[&_button]:!border-red-500" : ""} />{fieldError("type")}</div>
          <div><CustomDropdown label="وضعیت" required value={form.campaignStatusDefinitionId} onChange={(value) => { setForm({ ...form, campaignStatusDefinitionId: value }); setErrors({ ...errors, status: "" }); }} options={opts("campaign_status")} className={errors.status ? "[&_button]:!border-red-500" : ""} />{fieldError("status")}</div>
          <div><CustomDropdown label="جامعه هدف" required value={form.targetAudienceDefinitionId} onChange={(value) => { setForm({ ...form, targetAudienceDefinitionId: value }); setErrors({ ...errors, audience: "" }); }} options={opts("target_audience")} className={errors.audience ? "[&_button]:!border-red-500" : ""} />{fieldError("audience")}</div>
          <div className={errors.startAt ? "[&_input]:!border-red-500" : ""}><JalaliDatePicker label="تاریخ شروع" required value={form.startAt} onChange={(value) => { setForm({ ...form, startAt: value }); setErrors({ ...errors, startAt: "", endAt: "" }); }} />{fieldError("startAt")}</div>
          <div className={errors.endAt ? "[&_input]:!border-red-500" : ""}><JalaliDatePicker label="تاریخ پایان" required value={form.endAt} onChange={(value) => { setForm({ ...form, endAt: value }); setErrors({ ...errors, endAt: "" }); }} />{fieldError("endAt")}</div>
          <InputField label="بودجه (اختیاری)" type="number" dir="ltr" value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })} />
          <div className="flex justify-end gap-2 border-t border-gray-200 pt-4 dark:border-[#292929] sm:col-span-2"><Button type="button" variant="secondary" onClick={() => setOpen(false)} disabled={saving}>انصراف</Button><Button type="submit" loading={saving}>ذخیره کمپین</Button></div>
        </form>
      </Modal>
      <ConfirmModal
        open={deleteTarget !== null}
        title="حذف کمپین"
        description={deleteTarget ? `آیا از حذف کمپین «${deleteTarget.title}» مطمئن هستید؟ اطلاعات این کمپین پس از حذف قابل بازیابی نیست.` : ""}
        confirmText="حذف کمپین"
        loading={deleting}
        onConfirm={() => void removeCampaign()}
        onClose={() => setDeleteTarget(null)}
      />
    </main>
  );
}
