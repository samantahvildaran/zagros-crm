"use client";

import { FormEvent, useCallback, useEffect, useMemo, useState } from "react";
import { Pencil, Plus, Search, Target, Trash2 } from "lucide-react";
import Button from "@/components/ui/Button";
import Checkbox from "@/components/ui/Checkbox";
import InputField from "@/components/ui/InputField";
import Modal from "@/components/ui/Modal";
import { toast } from "@/components/ui/Toast";

type Grade = "A" | "B" | "C" | "D" | "E";

type CreditParameter = {
  id: string;
  name: string;
  unit: string | null;
  gradeA: number | string;
  gradeB: number | string;
  gradeC: number | string;
  gradeD: number | string;
  gradeE: number | string;
  isActive: boolean;
};

type ParameterForm = {
  name: string;
  unit: string;
  gradeA: string;
  gradeB: string;
  gradeC: string;
  gradeD: string;
  gradeE: string;
  isActive: boolean;
};

const emptyForm: ParameterForm = {
  name: "",
  unit: "",
  gradeA: "",
  gradeB: "",
  gradeC: "",
  gradeD: "",
  gradeE: "",
  isActive: true,
};

const grades: Array<{
  grade: Grade;
  key: keyof Pick<
    ParameterForm,
    "gradeA" | "gradeB" | "gradeC" | "gradeD" | "gradeE"
  >;
}> = [
    { grade: "A", key: "gradeA" },
    { grade: "B", key: "gradeB" },
    { grade: "C", key: "gradeC" },
    { grade: "D", key: "gradeD" },
    { grade: "E", key: "gradeE" },
  ];

const gradeClass: Record<Grade, string> = {
  A: "border-emerald-300/50 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-300",
  B: "border-blue-300/50 bg-blue-50 text-blue-700 dark:bg-blue-950/30 dark:text-blue-300",
  C: "border-amber-300/50 bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-300",
  D: "border-orange-300/50 bg-orange-50 text-orange-700 dark:bg-orange-950/30 dark:text-orange-300",
  E: "border-red-300/50 bg-red-50 text-red-700 dark:bg-red-950/30 dark:text-red-300",
};

const secondaryButtonClass =
  "!border-gray-300 !bg-white !text-gray-700 hover:!border-blue-300 hover:!bg-blue-50 hover:!text-blue-700 dark:!border-[#3a3a3a] dark:!bg-[#242424] dark:!text-gray-100 dark:hover:!border-[#4b5563] dark:hover:!bg-[#26364d] dark:hover:!text-blue-300";

async function parseResponse(response: Response) {
  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(
      data?.message || data?.error || "انجام عملیات با خطا مواجه شد",
    );
  }

  return data;
}

const toPersianNumber = (value: number | string) =>
  Number(value || 0).toLocaleString("fa-IR", {
    maximumFractionDigits: 3,
  });

export default function CustomerCreditParametersPage() {
  const [items, setItems] = useState<CreditParameter[]>([]);
  const [form, setForm] = useState<ParameterForm>(emptyForm);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState<CreditParameter | null>(null);
  const [editForm, setEditForm] = useState<ParameterForm>(emptyForm);
  const [deleteTarget, setDeleteTarget] =
    useState<CreditParameter | null>(null);

  const load = useCallback(async () => {
    setLoading(true);

    try {
      const response = await fetch(
        "/api/admin-definitions?resource=credit-parameters&includeInactive=true",
        { cache: "no-store" },
      );

      const data = await parseResponse(response);
      setItems(Array.isArray(data) ? data : []);
    } catch (error) {
      toast.error(
        "خطا در دریافت پارامترها",
        error instanceof Error ? error.message : undefined,
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const filteredItems = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase("fa-IR");

    if (!normalized) return items;

    return items.filter((item) =>
      `${item.name} ${item.unit || ""}`
        .toLocaleLowerCase("fa-IR")
        .includes(normalized),
    );
  }, [items, query]);

  const validate = (value: ParameterForm) => {
    const name = value.name.replace(/\s+/g, " ").trim();
    const unit = value.unit.replace(/\s+/g, " ").trim();

    if (!name) return "نام پارامتر را وارد کنید";
    if (name.length > 100) return "نام پارامتر حداکثر ۱۰۰ کاراکتر است";
    if (unit.length > 40) return "واحد حداکثر ۴۰ کاراکتر است";

    for (const { grade, key } of grades) {
      if (value[key] === "") return `مقدار رتبه ${grade} را وارد کنید`;

      const numeric = Number(value[key]);

      if (!Number.isFinite(numeric) || numeric < 0) {
        return `مقدار رتبه ${grade} باید عددی و صفر یا بیشتر باشد`;
      }

      if (numeric > 999_999_999_999_999.999) {
        return `مقدار رتبه ${grade} بیشتر از حد مجاز است`;
      }
    }

    const a = Number(value.gradeA);
    const b = Number(value.gradeB);
    const c = Number(value.gradeC);
    const d = Number(value.gradeD);
    const e = Number(value.gradeE);

    if (!(a >= b && b >= c && c >= d && d >= e)) {
      return "مقادیر رتبه‌بندی باید به ترتیب A ≥ B ≥ C ≥ D ≥ E باشند";
    }

    return "";
  };

  const payload = (value: ParameterForm) => ({
    name: value.name.replace(/\s+/g, " ").trim(),
    unit: value.unit.replace(/\s+/g, " ").trim() || null,
    gradeA: Number(value.gradeA),
    gradeB: Number(value.gradeB),
    gradeC: Number(value.gradeC),
    gradeD: Number(value.gradeD),
    gradeE: Number(value.gradeE),
    isActive: value.isActive,
  });

  const submit = async (event: FormEvent) => {
    event.preventDefault();

    const error = validate(form);
    if (error) return toast.warning(error);

    setSaving(true);

    try {
      await parseResponse(
        await fetch("/api/admin-definitions?resource=credit-parameters", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload(form)),
        }),
      );

      setForm(emptyForm);
      toast.success("پارامتر تعیین اعتبار ثبت شد");
      await load();
    } catch (error) {
      toast.error(
        "خطا در ثبت",
        error instanceof Error ? error.message : undefined,
      );
    } finally {
      setSaving(false);
    }
  };

  const openEdit = (item: CreditParameter) => {
    setEditing(item);
    setEditForm({
      name: item.name,
      unit: item.unit || "",
      gradeA: String(item.gradeA ?? ""),
      gradeB: String(item.gradeB ?? ""),
      gradeC: String(item.gradeC ?? ""),
      gradeD: String(item.gradeD ?? ""),
      gradeE: String(item.gradeE ?? ""),
      isActive: item.isActive,
    });
  };

  const update = async () => {
    if (!editing) return;

    const error = validate(editForm);
    if (error) return toast.warning(error);

    setSaving(true);

    try {
      await parseResponse(
        await fetch(
          `/api/admin-definitions?resource=credit-parameters&id=${encodeURIComponent(
            editing.id,
          )}`,
          {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload(editForm)),
          },
        ),
      );

      setEditing(null);
      toast.success("پارامتر تعیین اعتبار ویرایش شد");
      await load();
    } catch (error) {
      toast.error(
        "خطا در ویرایش",
        error instanceof Error ? error.message : undefined,
      );
    } finally {
      setSaving(false);
    }
  };

  const remove = async () => {
    if (!deleteTarget) return;

    setSaving(true);

    try {
      await parseResponse(
        await fetch(
          `/api/admin-definitions?resource=credit-parameters&id=${encodeURIComponent(
            deleteTarget.id,
          )}`,
          { method: "DELETE" },
        ),
      );

      setDeleteTarget(null);
      toast.success("پارامتر حذف شد");
      await load();
    } catch (error) {
      toast.error(
        "خطا در حذف",
        error instanceof Error ? error.message : undefined,
      );
    } finally {
      setSaving(false);
    }
  };

  const gradeInputs = (
    value: ParameterForm,
    setValue: (next: ParameterForm) => void,
    disabled = false,
  ) => (
    <div>
      <div className="mb-2 text-sm font-semibold text-gray-700 dark:text-gray-200">
        مقادیر رتبه‌بندی A تا E
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        {grades.map(({ grade, key }) => (
          <div
            key={grade}
            className={`rounded-xl border p-3 ${gradeClass[grade]}`}
          >
            <div className="mb-2 text-center text-lg font-black">{grade}</div>

            <input
              type="number"
              min="0"
              step="0.001"
              inputMode="decimal"
              value={value[key]}
              onChange={(event) => {
                const raw = event.target.value;

                if (raw !== "") {
                  const numeric = Number(raw);
                  if (!Number.isFinite(numeric) || numeric < 0) return;
                }

                setValue({
                  ...value,
                  [key]: raw,
                });
              }}
              placeholder="مقدار"
              disabled={disabled}
              className="w-full rounded-lg border border-current/20 bg-white/80 px-2 py-2 text-center text-sm text-gray-900 outline-none focus:ring-2 focus:ring-blue-500/20 disabled:opacity-60 dark:bg-[#101010] dark:text-white"
            />
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <main
      dir="rtl"
      className="min-h-full bg-gray-50 p-4 text-gray-900 dark:bg-[#0a0a0a] dark:text-gray-100 sm:p-6"
    >
      <div className="mx-auto max-w-6xl space-y-5">
        <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-[#2b2b2b] dark:bg-[#151515]">
          <header className="flex flex-col gap-4 border-b border-gray-200 p-5 dark:border-[#2b2b2b] sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <span className="rounded-xl bg-blue-500/10 p-2 text-blue-500">
                <Target size={20} />
              </span>

              <div>
                <h1 className="text-xl font-bold">
                  پارامتر تعیین اعتبار مشتری
                </h1>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  پارامتر دلخواه تعریف کنید و آستانه رتبه‌های A تا E را به
                  ترتیب نزولی مشخص کنید.
                </p>
              </div>
            </div>

            <div className="relative w-full sm:w-72">
              <Search
                size={17}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="جستجوی پارامتر..."
                className="w-full rounded-xl border border-gray-300 bg-white py-2.5 pl-3 pr-10 text-sm outline-none focus:border-blue-500 dark:border-[#3a3a3a] dark:bg-[#0b0b0b]"
              />
            </div>
          </header>

          <form
            onSubmit={submit}
            className="space-y-5 border-b border-gray-200 p-5 dark:border-[#2b2b2b]"
          >
            <div className="grid gap-4 md:grid-cols-2">
              <InputField
                label="نام پارامتر"
                required
                maxLength={100}
                value={form.name}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    name: event.target.value,
                  }))
                }
                placeholder="مثلاً مبلغ خرید، تعداد سفارش، سابقه همکاری"
                disabled={saving}
              />

              <InputField
                label="واحد"
                maxLength={40}
                value={form.unit}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    unit: event.target.value,
                  }))
                }
                placeholder="مثلاً ریال، عدد، ماه"
                disabled={saving}
              />
            </div>

            {gradeInputs(form, setForm, saving)}

            <div className="flex flex-wrap items-center justify-between gap-3">
              <Checkbox
                checked={form.isActive}
                onChange={(checked) =>
                  setForm((current) => ({
                    ...current,
                    isActive: checked,
                  }))
                }
                label="پارامتر فعال باشد"
                description="پارامتر غیرفعال در ارزیابی‌های جدید استفاده نخواهد شد."
                disabled={saving}
              />

              <Button
                type="submit"
                size="md"
                icon={Plus}
                loading={saving}
                disabled={saving}
              >
                ثبت پارامتر
              </Button>
            </div>
          </form>

          <div className="p-5">
            {loading ? (
              <div className="p-12 text-center text-sm text-gray-500">
                در حال دریافت پارامترها...
              </div>
            ) : filteredItems.length ? (
              <div className="space-y-3">
                {filteredItems.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-2xl border border-gray-200 p-4 dark:border-[#2b2b2b]"
                  >
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                      <div className="min-w-0 lg:w-56">
                        <div className="flex items-center gap-2">
                          <strong className="truncate">{item.name}</strong>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[11px] ${item.isActive
                              ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-300"
                              : "bg-gray-100 text-gray-500 dark:bg-[#222] dark:text-gray-400"
                              }`}
                          >
                            {item.isActive ? "فعال" : "غیرفعال"}
                          </span>
                        </div>

                        <div className="mt-1 text-xs text-gray-500">
                          واحد: {item.unit || "بدون واحد"}
                        </div>
                      </div>

                      <div className="grid flex-1 grid-cols-5 gap-2">
                        {grades.map(({ grade, key }) => (
                          <div
                            key={grade}
                            className={`rounded-xl border px-2 py-2 text-center ${gradeClass[grade]}`}
                          >
                            <div className="text-xs font-bold">{grade}</div>
                            <div className="mt-1 truncate text-sm font-black">
                              {toPersianNumber(item[key])}
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="flex shrink-0 gap-2">
                        <Button
                          type="button"
                          size="sm"
                          variant="secondary"
                          className={secondaryButtonClass}
                          customIcon={Pencil}
                          hideIcon
                          onClick={() => openEdit(item)}
                        >
                          ویرایش
                        </Button>

                        <Button
                          type="button"
                          size="sm"
                          variant="danger"
                          customIcon={Trash2}
                          hideIcon
                          onClick={() => setDeleteTarget(item)}
                        >
                          حذف
                        </Button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="p-12 text-center text-sm text-gray-500">
                هنوز پارامتری ثبت نشده است.
              </div>
            )}
          </div>
        </section>
      </div>

      <Modal
        isOpen={!!editing}
        onClose={() => setEditing(null)}
        title="ویرایش پارامتر تعیین اعتبار"
        confirmText="ذخیره"
        onConfirm={() => void update()}
        isLoading={saving}
      >
        {editing ? (
          <div className="space-y-5" dir="rtl">
            <div className="grid gap-4 sm:grid-cols-2">
              <InputField
                label="نام پارامتر"
                required
                maxLength={100}
                value={editForm.name}
                onChange={(event) =>
                  setEditForm((current) => ({
                    ...current,
                    name: event.target.value,
                  }))
                }
                disabled={saving}
              />

              <InputField
                label="واحد"
                maxLength={40}
                value={editForm.unit}
                onChange={(event) =>
                  setEditForm((current) => ({
                    ...current,
                    unit: event.target.value,
                  }))
                }
                disabled={saving}
              />
            </div>

            {gradeInputs(editForm, setEditForm, saving)}

            <Checkbox
              checked={editForm.isActive}
              onChange={(checked) =>
                setEditForm((current) => ({
                  ...current,
                  isActive: checked,
                }))
              }
              label="پارامتر فعال باشد"
              disabled={saving}
            />
          </div>
        ) : null}
      </Modal>

      <Modal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        title="حذف پارامتر تعیین اعتبار"
        type="warning"
        confirmText="حذف"
        onConfirm={() => void remove()}
        isLoading={saving}
      >
        <p>
          از حذف پارامتر «{deleteTarget?.name}» مطمئن هستید؟
        </p>
      </Modal>
    </main>
  );
}
