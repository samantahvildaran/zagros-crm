"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  DollarSign,
  Pencil,
  Save,
  Search,
  Target,
  Trash2,
  X,
} from "lucide-react";
import Button from "@/components/ui/Button";
import CustomDropdown from "@/components/ui/CustomDropdown";
import JalaliDatePicker, {
  gregorianToJalali,
  jalaliToGregorian,
  parseJalaliDate,
} from "@/components/ui/JalaliDatePicker";
import PriceInput from "@/components/ui/PriceInput";
import { toast } from "@/components/ui/Toast";

type SalesTargetRow = {
  id: number;
  teamName: string;
  targetAmount: number | string;
  deadline: string;
  updatedAt: string;
};

type SalesTeamRow = {
  id: number;
  name: string;
  active: boolean;
};

const records = <T,>(value: unknown): T[] =>
  Array.isArray(value) ? (value as T[]) : ((value as any)?.data || []);


const pad2 = (value: number) => String(value).padStart(2, "0");

function gregorianDateToJalali(value: string) {
  const match = String(value || "").match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return "";

  const converted = gregorianToJalali(
    Number(match[1]),
    Number(match[2]),
    Number(match[3]),
  );

  return `${converted.year}-${pad2(converted.month)}-${pad2(converted.day)}`;
}

function jalaliDateToGregorian(value: string) {
  const parsed = parseJalaliDate(value);
  if (!parsed) return "";

  const converted = jalaliToGregorian(
    parsed.year,
    parsed.month,
    parsed.day,
  );

  return `${converted.year}-${pad2(converted.month)}-${pad2(converted.day)}`;
}

const secondaryButtonClass =
  "!border-gray-300 !bg-white !text-gray-700 hover:!border-blue-300 hover:!bg-blue-50 hover:!text-blue-700 dark:!border-[#3a3a3a] dark:!bg-[#242424] dark:!text-gray-100 dark:hover:!border-[#4b5563] dark:hover:!bg-[#26364d] dark:hover:!text-blue-300";

export default function SalesTargetsPage() {
  const [rows, setRows] = useState<SalesTargetRow[]>([]);
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [teams, setTeams] = useState<SalesTeamRow[]>([]);
  const [teamsLoading, setTeamsLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState<SalesTargetRow | null>(null);

  const [form, setForm] = useState({
    teamName: "",
    targetAmount: "",
    deadline: "",
  });

  const resetForm = () => {
    setEditing(null);
    setForm({
      teamName: "",
      targetAmount: "",
      deadline: "",
    });
  };

  const load = useCallback(async () => {
    setLoading(true);

    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: "20",
      });

      if (debouncedQuery) params.set("q", debouncedQuery);

      const response = await fetch(
        `/api/admin-sales-targets?${params.toString()}`,
        { cache: "no-store" },
      );
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.message || "دریافت تارگت‌های فروش ناموفق بود");
      }

      setRows(records<SalesTargetRow>(data));
      setTotal(Number(data?.total || 0));
    } finally {
      setLoading(false);
    }
  }, [page, debouncedQuery]);

  const loadTeams = useCallback(async () => {
    setTeamsLoading(true);

    try {
      const response = await fetch("/api/admin-sales-teams", {
        cache: "no-store",
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.message || "دریافت تیم‌های فروش ناموفق بود");
      }

      setTeams(Array.isArray(data?.data) ? data.data : []);
    } finally {
      setTeamsLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedQuery(query.trim());
      setPage(1);
    }, 350);

    return () => window.clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    void load().catch((error: any) =>
      toast.error(
        "خطا در دریافت تارگت‌ها",
        error?.message || "اطلاعات دریافت نشد",
      ),
    );
  }, [load]);

  useEffect(() => {
    void loadTeams().catch((error: any) =>
      toast.error(
        "خطا در دریافت تیم‌ها",
        error?.message || "لیست تیم‌های فروش دریافت نشد",
      ),
    );
  }, [loadTeams]);

  const teamOptions = useMemo(() => {
    const options = teams.map((team) => ({
      value: team.name,
      label: team.name,
      additionalInfo: team.active ? undefined : "غیرفعال",
    }));

    const currentName = form.teamName.trim();
    if (
      currentName &&
      !options.some((option) => option.value === currentName)
    ) {
      options.push({
        value: currentName,
        label: currentName,
        additionalInfo: "تیم ثبت‌شده قبلی",
      });
    }

    return options;
  }, [form.teamName, teams]);

  const pages = Math.max(1, Math.ceil(total / 20));

  const validate = () => {
    const teamName = form.teamName.replace(/\s+/g, " ").trim();

    if (!teamName) {
      toast.warning("نام تیم الزامی است");
      return null;
    }

    if (teamName.length > 150) {
      toast.warning("نام تیم حداکثر ۱۵۰ کاراکتر است");
      return null;
    }

    const targetAmount = Number(form.targetAmount);

    if (!Number.isFinite(targetAmount) || targetAmount <= 0) {
      toast.warning("تارگت فروش باید عددی و بیشتر از صفر باشد");
      return null;
    }

    if (targetAmount > 999_999_999_999_999) {
      toast.warning("مبلغ تارگت فروش بیشتر از حد مجاز است");
      return null;
    }

    const deadline = jalaliDateToGregorian(form.deadline);

    if (!deadline) {
      toast.warning("تاریخ پایان تارگت را انتخاب کنید");
      return null;
    }

    return {
      teamName,
      targetAmount: Math.round(targetAmount),
      deadline,
    };
  };

  const save = async () => {
    const payload = validate();
    if (!payload || saving) return;

    setSaving(true);

    try {
      const response = await fetch(
        editing
          ? `/api/admin-sales-targets?id=${editing.id}`
          : "/api/admin-sales-targets",
        {
          method: editing ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.message || "ذخیره تارگت فروش انجام نشد");
      }

      toast.success(editing ? "تارگت فروش ویرایش شد" : "تارگت فروش ثبت شد");
      resetForm();
      await load();
    } catch (error: any) {
      toast.error("خطا", error?.message || "ذخیره تارگت فروش انجام نشد");
    } finally {
      setSaving(false);
    }
  };

  const editRow = (row: SalesTargetRow) => {
    setEditing(row);
    setForm({
      teamName: row.teamName,
      targetAmount: String(row.targetAmount ?? ""),
      deadline: gregorianDateToJalali(row.deadline || ""),
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const remove = async (row: SalesTargetRow) => {
    if (
      !window.confirm(`تارگت فروش تیم «${row.teamName}» حذف شود؟`)
    ) {
      return;
    }

    setSaving(true);

    try {
      const response = await fetch(
        `/api/admin-sales-targets?id=${row.id}`,
        { method: "DELETE" },
      );
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.message || "حذف تارگت انجام نشد");
      }

      toast.success("تارگت فروش حذف شد");

      if (rows.length === 1 && page > 1) {
        setPage((current) => Math.max(1, current - 1));
      } else {
        await load();
      }
    } catch (error: any) {
      toast.error("خطا در حذف", error?.message || "حذف تارگت انجام نشد");
    } finally {
      setSaving(false);
    }
  };

  return (
    <main
      className="min-h-full bg-gray-50 p-4 text-gray-900 dark:bg-[#0a0a0a] dark:text-gray-100 sm:p-6"
      dir="rtl"
    >
      <div className="mx-auto max-w-6xl space-y-5">
        <section className="overflow-visible rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-[#2b2b2b] dark:bg-[#151515]">
          <header className="flex items-center gap-3 border-b border-gray-200 p-5 dark:border-[#2b2b2b]">
            <span className="rounded-xl bg-blue-500/10 p-2 text-blue-500">
              <Target size={20} />
            </span>

            <div>
              <h1 className="text-xl font-bold">تارگت فروش</h1>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                تعریف تارگت فروش تیم‌ها تا تاریخ مشخص
              </p>
            </div>
          </header>

          <div className="grid gap-4 p-5 md:grid-cols-3">
            <CustomDropdown
              label="تیم فروش"
              required
              searchable
              value={form.teamName}
              onChange={(value) =>
                setForm((current) => ({
                  ...current,
                  teamName: value,
                }))
              }
              options={teamOptions}
              placeholder={
                teamsLoading
                  ? "در حال دریافت تیم‌ها..."
                  : teams.length
                    ? "انتخاب تیم فروش"
                    : "تیم فروشی تعریف نشده است"
              }
              disabled={
                saving || teamsLoading || (!teams.length && !form.teamName)
              }
            />

            <PriceInput
              label="تارگت فروش"
              value={form.targetAmount}
              onChange={(value) =>
                setForm((current) => ({
                  ...current,
                  targetAmount: value,
                }))
              }
              disabled={saving}
              hint="مبلغ به ریال"
            />

            <JalaliDatePicker
              label="تا تاریخ"
              required
              value={form.deadline}
              onChange={(value) =>
                setForm((current) => ({
                  ...current,
                  deadline: value,
                }))
              }
              placeholder="انتخاب تاریخ پایان"
              disabled={saving}
              clearable
            />
          </div>

          <div className="flex flex-wrap justify-end gap-3 border-t border-gray-200 px-5 py-4 dark:border-[#2b2b2b]">
            {editing ? (
              <Button
                type="button"
                variant="secondary"
                className={secondaryButtonClass}
                customIcon={X}
                disabled={saving}
                onClick={resetForm}
              >
                انصراف از ویرایش
              </Button>
            ) : null}

            <Button
              type="button"
              customIcon={editing ? Save : DollarSign}
              loading={saving}
              onClick={() => void save()}
            >
              {editing ? "ذخیره تغییرات" : "ثبت تارگت فروش"}
            </Button>
          </div>
        </section>

        <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-[#2b2b2b] dark:bg-[#151515]">
          <header className="flex flex-col gap-4 border-b border-gray-200 p-5 dark:border-[#2b2b2b] sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-bold">لیست تارگت‌های فروش</h2>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                حداکثر ۲۰ رکورد در هر صفحه
              </p>
            </div>

            <div className="relative w-full sm:w-80">
              <Search
                size={17}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="جستجوی نام تیم..."
                className="w-full rounded-xl border border-gray-300 bg-white py-2.5 pl-3 pr-10 text-sm outline-none focus:border-blue-500 dark:border-[#3a3a3a] dark:bg-[#0b0b0b]"
              />
            </div>
          </header>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-right text-sm">
              <thead className="bg-gray-100 text-gray-700 dark:bg-[#090909] dark:text-gray-300">
                <tr>
                  <th className="p-4">نام تیم</th>
                  <th className="w-56 p-4">تارگت فروش</th>
                  <th className="w-44 p-4">تا تاریخ</th>
                  <th className="w-48 p-4">آخرین بروزرسانی</th>
                  <th className="w-52 p-4">عملیات</th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={5} className="p-12 text-center text-gray-500">
                      در حال دریافت تارگت‌ها...
                    </td>
                  </tr>
                ) : rows.length ? (
                  rows.map((row) => (
                    <tr
                      key={row.id}
                      className="border-t border-gray-200 dark:border-[#2b2b2b]"
                    >
                      <td className="p-4 font-medium">{row.teamName}</td>

                      <td className="p-4 font-semibold tabular-nums">
                        {Number(row.targetAmount || 0).toLocaleString("fa-IR")}{" "}
                        ریال
                      </td>

                      <td className="p-4">
                        {row.deadline
                          ? new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
                            year: "numeric",
                            month: "2-digit",
                            day: "2-digit",
                          }).format(
                            new Date(`${row.deadline}T00:00:00`),
                          )
                          : "—"}
                      </td>

                      <td className="p-4 text-gray-600 dark:text-gray-300">
                        {row.updatedAt
                          ? new Date(row.updatedAt).toLocaleString("fa-IR")
                          : "—"}
                      </td>

                      <td className="p-4">
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="secondary"
                            className={secondaryButtonClass}
                            customIcon={Pencil}
                            hideIcon
                            disabled={saving}
                            onClick={() => editRow(row)}
                          >
                            ویرایش
                          </Button>

                          <Button
                            size="sm"
                            variant="danger"
                            customIcon={Trash2}
                            hideIcon
                            disabled={saving}
                            onClick={() => void remove(row)}
                          >
                            حذف
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="p-12 text-center text-gray-500">
                      تارگتی ثبت نشده است.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <footer className="flex flex-col gap-3 border-t border-gray-200 p-4 dark:border-[#2b2b2b] sm:flex-row sm:items-center sm:justify-between">
            <span className="text-xs text-gray-500">
              {total} تارگت
            </span>

            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant="secondary"
                className={secondaryButtonClass}
                disabled={page <= 1 || loading}
                onClick={() => setPage((current) => Math.max(1, current - 1))}
              >
                قبلی
              </Button>

              <span className="min-w-20 text-center text-xs text-gray-500">
                {page} از {pages}
              </span>

              <Button
                size="sm"
                variant="secondary"
                className={secondaryButtonClass}
                disabled={page >= pages || loading}
                onClick={() => setPage((current) => current + 1)}
              >
                بعدی
              </Button>
            </div>
          </footer>
        </section>
      </div>
    </main>
  );
}
