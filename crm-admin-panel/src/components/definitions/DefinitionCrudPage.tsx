"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import Button from "@/components/ui/Button";
import Checkbox from "@/components/ui/Checkbox";
import InputField from "@/components/ui/InputField";
import Modal from "@/components/ui/Modal";
import IconPicker from "@/components/ui/IconPicker";
import {
  DynamicLucideIcon,
  resolveLucideIconName,
} from "@/components/ui/DynamicLucideIcon";
import { toast } from "@/components/ui/Toast";

export type DefinitionType =
  | "customer_type"
  | "purchase_power"
  | "industry"
  | "referral_source"
  | "lead_status"
  | "sales_stage"
  | "activity_type"
  | "activity_status"
  | "follow_up_method"
  | "campaign_type"
  | "campaign_status"
  | "target_audience"
  | "customer_need"
  | "price_decision"
  | "follow_up_priority"
  | "follow_up_result"
  | "customer_history";
  
  

type DefinitionItem = {
  id: string;
  type: DefinitionType;
  name: string;
  isActive: boolean;
  sortOrder: number;
  color: string | null;
  icon: string | null;
};
const COLORS = [
  "#2563EB",
  "#7C3AED",
  "#DB2777",
  "#DC2626",
  "#EA580C",
  "#CA8A04",
  "#16A34A",
  "#0891B2",
  "#475569",
  "#D4A017",
];
const DEFAULT_ICON = "user-round";

type Props = { type: DefinitionType; title: string; description: string };

async function parseResponse(response: Response) {
  const data = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(
      data?.message || data?.error || "انجام عملیات با خطا مواجه شد",
    );
  }
  return data;
}

export default function DefinitionCrudPage({
  type,
  title,
  description,
}: Props) {
  const [items, setItems] = useState<DefinitionItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<DefinitionItem | null>(null);
  const [name, setName] = useState("");
  const [isActive, setIsActive] = useState(true);
  const [color, setColor] = useState(COLORS[0]);
  const [icon, setIcon] = useState(DEFAULT_ICON);
  const [deleteTarget, setDeleteTarget] = useState<DefinitionItem | null>(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch(
        `/api/admin-definitions?resource=items&type=${encodeURIComponent(type)}&includeInactive=true`,
        { cache: "no-store" },
      );
      const data = await parseResponse(response);
      setItems(Array.isArray(data) ? data : []);
    } catch (error) {
      toast.error(
        "خطا در دریافت اطلاعات",
        error instanceof Error ? error.message : undefined,
      );
    } finally {
      setLoading(false);
    }
  }, [type]);

  useEffect(() => void loadData(), [loadData]);

  function openCreate() {
    setEditing(null);
    setName("");
    setIsActive(true);
    setColor(COLORS[0]);
    setIcon(DEFAULT_ICON);
    setModalOpen(true);
  }

  function openEdit(item: DefinitionItem) {
    setEditing(item);
    setName(item.name);
    setIsActive(item.isActive);
    setColor(item.color || COLORS[0]);
    setIcon(resolveLucideIconName(item.icon, DEFAULT_ICON));
    setModalOpen(true);
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    const normalizedName = name.trim();
    if (!normalizedName) {
      toast.warning("فیلد الزامی", "عنوان را وارد کنید");
      return;
    }
    if (!/^#[0-9A-Fa-f]{6}$/.test(color)) {
      toast.warning("رنگ نامعتبر", "کد رنگ را به‌شکل #2563EB وارد کنید");
      return;
    }
    setSaving(true);
    try {
      const query = new URLSearchParams({ resource: "items" });
      if (editing) query.set("id", editing.id);
      await parseResponse(
        await fetch(`/api/admin-definitions?${query}`, {
          method: editing ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type,
            name: normalizedName,
            isActive,
            color,
            icon: resolveLucideIconName(icon, DEFAULT_ICON),
          }),
        }),
      );
      setModalOpen(false);
      toast.success(editing ? "تعریف ویرایش شد" : "تعریف ثبت شد");
      await loadData();
    } catch (error) {
      toast.error(
        "ذخیره انجام نشد",
        error instanceof Error ? error.message : undefined,
      );
    } finally {
      setSaving(false);
    }
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const query = new URLSearchParams({
        resource: "items",
        id: deleteTarget.id,
      });
      await parseResponse(
        await fetch(`/api/admin-definitions?${query}`, { method: "DELETE" }),
      );
      toast.success("تعریف حذف شد");
      setDeleteTarget(null);
      await loadData();
    } catch (error) {
      toast.error(
        "حذف انجام نشد",
        error instanceof Error ? error.message : undefined,
      );
    } finally {
      setDeleting(false);
    }
  }

  return (
    <main dir="rtl" className="min-h-screen p-4 sm:p-6">
      <div className="mx-auto max-w-[1180px] space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-[#3b82f6]">تعاریف</p>
            <h1 className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">
              {title}
            </h1>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              {description}
            </p>
          </div>
          <Button
            type="button"
            variant="primary"
            size="lg"
            icon={Plus}
            onClick={openCreate}
          >
            افزودن {title}
          </Button>
        </div>

        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
          {loading ? (
            <div className="flex min-h-64 items-center justify-center">
              <Button loading variant="ghost" disabled>
                در حال دریافت اطلاعات
              </Button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[650px] text-right text-sm">
                <thead className="bg-gray-50 text-gray-500 dark:bg-[#111] dark:text-gray-400">
                  <tr>
                    <th className="px-5 py-3 font-medium">عنوان</th>
                    <th className="px-5 py-3 font-medium">وضعیت</th>
                    <th className="px-5 py-3 font-medium">عملیات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-[#1e1e1e]">
                  {items.length === 0 ? (
                    <tr>
                      <td
                        colSpan={3}
                        className="px-5 py-12 text-center text-gray-500"
                      >
                        هنوز مقداری ثبت نشده است.
                      </td>
                    </tr>
                  ) : (
                    items.map((item) => (
                      <tr key={item.id}>
                        <td className="px-5 py-4">
                          <DefinitionPreview item={item} />
                        </td>
                        <td className="px-5 py-4">
                          <StatusBadge active={item.isActive} />
                        </td>
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2">
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              hideIcon
                              onClick={() => openEdit(item)}
                              aria-label="ویرایش"
                            >
                              <Pencil size={17} />
                            </Button>
                            <Button
                              type="button"
                              variant="danger"
                              size="icon"
                              hideIcon
                              onClick={() => setDeleteTarget(item)}
                              aria-label="حذف"
                            >
                              <Trash2 size={17} />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? `ویرایش ${title}` : `افزودن ${title}`}
        type="info"
        showButtons={false}
        disabled={saving}
        isLoading={saving}
      >
        <form onSubmit={submit} className="space-y-4" dir="rtl">
          <InputField
            label="عنوان"
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder={`عنوان ${title}`}
            disabled={saving}
          />
          <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-3 dark:border-[#2a2a2a] dark:bg-[#101010]">
            <p className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-200">
              رنگ نمایش
            </p>
            <div className="flex flex-wrap gap-2">
              {COLORS.map((value) => (
                <button
                  key={value}
                  type="button"
                  aria-label={`رنگ ${value}`}
                  onClick={() => setColor(value)}
                  className={`h-9 w-9 rounded-xl border-2 transition-transform hover:scale-105 ${color === value ? "border-gray-900 ring-2 ring-blue-200 dark:border-white" : "border-transparent"}`}
                  style={{ backgroundColor: value }}
                />
              ))}
            </div>
            <div className="mt-3 flex items-end gap-3">
              <div
                className="h-11 w-11 shrink-0 rounded-xl border border-black/10 dark:border-white/20"
                style={{
                  backgroundColor: /^#[0-9A-Fa-f]{6}$/.test(color)
                    ? color
                    : "transparent",
                }}
              />
              <div className="min-w-0 flex-1">
                <InputField
                  label="کد رنگ دلخواه"
                  dir="ltr"
                  value={color}
                  onChange={(event) =>
                    setColor(event.target.value.toUpperCase().slice(0, 7))
                  }
                  placeholder="#2563EB"
                  disabled={saving}
                />
              </div>
            </div>
          </div>
          <IconPicker value={icon} onChange={setIcon} disabled={saving} />
          <Checkbox
            checked={isActive}
            onChange={setIsActive}
            label="فعال باشد"
            description="آیتم‌های غیرفعال در انتخاب‌های جدید نمایش داده نمی‌شوند."
            disabled={saving}
          />
          <div className="flex justify-end gap-3 border-t border-gray-200 pt-4 dark:border-[#1e1e1e]/50">
            <Button
              type="submit"
              variant="primary"
              loading={saving}
              disabled={saving}
            >
              ذخیره
            </Button>
            <Button
              type="button"
              variant="secondary"
              disabled={saving}
              onClick={() => setModalOpen(false)}
            >
              انصراف
            </Button>
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={deleteTarget !== null}
        onClose={() => setDeleteTarget(null)}
        title="تأیید حذف"
        type="error"
        confirmText="حذف"
        cancelText="انصراف"
        onConfirm={() => void confirmDelete()}
        onCancel={() => setDeleteTarget(null)}
        isLoading={deleting}
        disabled={deleting}
      >
        <p
          className="text-sm leading-7 text-gray-700 dark:text-gray-300"
          dir="rtl"
        >
          {deleteTarget
            ? `آیا از حذف «${deleteTarget.name}» اطمینان دارید؟`
            : ""}
        </p>
      </Modal>
    </main>
  );
}

function StatusBadge({ active }: { active: boolean }) {
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${active ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-300" : "bg-gray-100 text-gray-600 dark:bg-[#222] dark:text-gray-400"}`}
    >
      {active ? "فعال" : "غیرفعال"}
    </span>
  );
}
function DefinitionPreview({ item }: { item: DefinitionItem }) {
  const color = item.color || "#64748B";

  return (
    <div
      className="inline-flex items-center gap-2 rounded-xl border px-3 py-2 font-semibold"
      style={{
        borderColor: `${color}55`,
        backgroundColor: `${color}12`,
        color,
      }}
    >
      <DynamicLucideIcon name={item.icon} fallback={DEFAULT_ICON} size={18} />
      <span>{item.name}</span>
    </div>
  );
}
