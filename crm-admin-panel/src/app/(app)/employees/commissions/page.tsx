"use client";

import { useCallback, useEffect, useState } from "react";
import { DollarSign, Pencil, Plus, Search, Trash2 } from "lucide-react";
import Button from "@/components/ui/Button";
import CustomDropdown from "@/components/ui/CustomDropdown";
import InputField from "@/components/ui/InputField";
import Modal from "@/components/ui/Modal";
import { toast } from "@/components/ui/Toast";

type Entry = {
  id: number;
  name: string;
};

type CommissionRule = {
  id: number;
  productCategoryId: number;
  manufacturerId: number;
  commissionRate: number | string;
  categoryName: string;
  factoryName: string;
};

const records = <T,>(value: unknown): T[] =>
  Array.isArray(value) ? (value as T[]) : ((value as any)?.data || []);

const secondaryButtonClass =
  "!border-gray-300 !bg-white !text-gray-700 hover:!border-blue-300 hover:!bg-blue-50 hover:!text-blue-700 dark:!border-[#3a3a3a] dark:!bg-[#242424] dark:!text-gray-100 dark:hover:!border-[#4b5563] dark:hover:!bg-[#26364d] dark:hover:!text-blue-300";

export default function CommissionsPage() {
  const [factories, setFactories] = useState<Entry[]>([]);
  const [categories, setCategories] = useState<Entry[]>([]);
  const [rules, setRules] = useState<CommissionRule[]>([]);
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [factoryFilter, setFactoryFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [edit, setEdit] = useState<CommissionRule | null>(null);
  const [del, setDel] = useState<CommissionRule | null>(null);
  const [form, setForm] = useState({
    productCategoryId: "",
    manufacturerId: "",
    commissionRate: "",
  });

  const loadOptions = useCallback(async () => {
    const [factoriesRes, categoriesRes] = await Promise.all([
      fetch("/api/admin-catalog?resource=factories", { cache: "no-store" }),
      fetch("/api/admin-catalog?resource=categories", { cache: "no-store" }),
    ]);

    const [factoriesData, categoriesData] = await Promise.all([
      factoriesRes.json(),
      categoriesRes.json(),
    ]);

    if (!factoriesRes.ok) {
      throw new Error(factoriesData?.message || "دریافت کارخانه‌ها ناموفق بود");
    }

    if (!categoriesRes.ok) {
      throw new Error(
        categoriesData?.message || "دریافت دسته‌بندی‌ها ناموفق بود",
      );
    }

    setFactories(records<Entry>(factoriesData));
    setCategories(records<Entry>(categoriesData));
  }, []);

  const loadRules = useCallback(async () => {
    setLoading(true);

    try {
      const params = new URLSearchParams({
        resource: "commission-rules",
        page: String(page),
        limit: "20",
      });

      if (debouncedQuery) params.set("q", debouncedQuery);
      if (factoryFilter) params.set("manufacturerId", factoryFilter);
      if (categoryFilter) params.set("productCategoryId", categoryFilter);

      const response = await fetch(
        `/api/admin-catalog?${params.toString()}`,
        { cache: "no-store" },
      );
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.message || "دریافت قوانین پورسانت ناموفق بود");
      }

      setRules(records<CommissionRule>(data));
      setTotal(Number(data?.total || 0));
    } finally {
      setLoading(false);
    }
  }, [page, debouncedQuery, factoryFilter, categoryFilter]);

  useEffect(() => {
    void loadOptions().catch((error: any) =>
      toast.error(
        "خطا در دریافت اطلاعات",
        error?.message || "اطلاعات پایه دریافت نشد",
      ),
    );
  }, [loadOptions]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedQuery(query.trim());
      setPage(1);
    }, 350);

    return () => window.clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    void loadRules().catch((error: any) =>
      toast.error(
        "خطا در دریافت پورسانت",
        error?.message || "قوانین پورسانت دریافت نشد",
      ),
    );
  }, [loadRules]);

  const pages = Math.max(1, Math.ceil(total / 20));

  const openCreate = () => {
    setEdit(null);
    setForm({
      productCategoryId: "",
      manufacturerId: "",
      commissionRate: "",
    });
    setModalOpen(true);
  };

  const openEdit = (row: CommissionRule) => {
    setEdit(row);
    setForm({
      productCategoryId: String(row.productCategoryId),
      manufacturerId: String(row.manufacturerId),
      commissionRate: String(row.commissionRate),
    });
    setModalOpen(true);
  };

  const save = async () => {
    if (!form.productCategoryId) {
      return toast.warning("دسته‌بندی محصول را انتخاب کنید");
    }
    if (!form.manufacturerId) {
      return toast.warning("کارخانه را انتخاب کنید");
    }

    const commissionRate = Number(form.commissionRate);
    if (
      !Number.isFinite(commissionRate) ||
      commissionRate < 0 ||
      commissionRate > 100
    ) {
      return toast.warning("درصد پورسانت باید بین ۰ تا ۱۰۰ باشد");
    }

    setSaving(true);

    try {
      const response = await fetch(
        edit
          ? `/api/admin-catalog?resource=commission-rules&id=${edit.id}`
          : "/api/admin-catalog?resource=commission-rules",
        {
          method: edit ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            productCategoryId: Number(form.productCategoryId),
            manufacturerId: Number(form.manufacturerId),
            commissionRate,
          }),
        },
      );
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.message || "ذخیره پورسانت انجام نشد");
      }

      setModalOpen(false);
      setEdit(null);
      toast.success(edit ? "پورسانت ویرایش شد" : "پورسانت ثبت شد");
      await loadRules();
    } catch (error: any) {
      toast.error("خطا", error?.message || "ذخیره پورسانت انجام نشد");
    } finally {
      setSaving(false);
    }
  };

  const remove = async () => {
    if (!del) return;
    setSaving(true);

    try {
      const response = await fetch(
        `/api/admin-catalog?resource=commission-rules&id=${del.id}`,
        { method: "DELETE" },
      );
      const data = await response.json();

      if (!response.ok) throw new Error(data?.message || "حذف انجام نشد");

      setDel(null);
      toast.success("قانون پورسانت حذف شد");

      if (rules.length === 1 && page > 1) {
        setPage((current) => Math.max(1, current - 1));
      } else {
        await loadRules();
      }
    } catch (error: any) {
      toast.error("خطا در حذف", error?.message || "حذف انجام نشد");
    } finally {
      setSaving(false);
    }
  };

  return (
    <main
      className="min-h-full bg-gray-50 p-4 text-gray-900 dark:bg-[#0a0a0a] dark:text-gray-100 sm:p-6"
      dir="rtl"
    >
      <div className="mx-auto max-w-6xl">
        <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-[#2b2b2b] dark:bg-[#151515]">
          <header className="flex flex-col gap-4 border-b border-gray-200 p-5 dark:border-[#2b2b2b] sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <span className="rounded-xl bg-blue-500/10 p-2 text-blue-500">
                <DollarSign size={20} />
              </span>
              <div>
                <h1 className="text-xl font-bold">تعیین پورسانت</h1>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  درصد پورسانت بر اساس ترکیب کارخانه و دسته‌بندی محصول
                </p>
              </div>
            </div>

            <Button size="md" icon={Plus} onClick={openCreate}>
              تعریف پورسانت
            </Button>
          </header>

          <div className="grid gap-4 border-b border-gray-200 p-5 dark:border-[#2b2b2b] lg:grid-cols-3">
            <CustomDropdown
              label="کارخانه"
              value={factoryFilter}
              onChange={(value) => {
                setFactoryFilter(value);
                setPage(1);
              }}
              options={[
                { value: "", label: "همه کارخانه‌ها" },
                ...factories.map((factory) => ({
                  value: String(factory.id),
                  label: factory.name,
                })),
              ]}
              placeholder="همه کارخانه‌ها"
              searchable
            />

            <CustomDropdown
              label="دسته‌بندی محصول"
              value={categoryFilter}
              onChange={(value) => {
                setCategoryFilter(value);
                setPage(1);
              }}
              options={[
                { value: "", label: "همه دسته‌بندی‌ها" },
                ...categories.map((category) => ({
                  value: String(category.id),
                  label: category.name,
                })),
              ]}
              placeholder="همه دسته‌بندی‌ها"
              searchable
            />

            <div className="relative self-end">
              <Search
                size={17}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="جستجوی کارخانه یا دسته‌بندی..."
                className="w-full rounded-xl border border-gray-300 bg-white py-2.5 pl-3 pr-10 text-sm outline-none focus:border-blue-500 dark:border-[#3a3a3a] dark:bg-[#0b0b0b]"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-right text-sm">
              <thead className="bg-gray-100 text-gray-700 dark:bg-[#090909] dark:text-gray-300">
                <tr>
                  <th className="p-4">کارخانه</th>
                  <th className="p-4">دسته‌بندی محصول</th>
                  <th className="w-40 p-4">درصد پورسانت</th>
                  <th className="w-52 p-4">عملیات</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={4} className="p-12 text-center text-gray-500">
                      در حال دریافت قوانین پورسانت...
                    </td>
                  </tr>
                ) : rules.length ? (
                  rules.map((rule) => (
                    <tr
                      key={rule.id}
                      className="border-t border-gray-200 dark:border-[#2b2b2b]"
                    >
                      <td className="p-4 font-medium">{rule.factoryName}</td>
                      <td className="p-4">{rule.categoryName}</td>
                      <td className="p-4">
                        {Number(rule.commissionRate).toLocaleString("fa-IR", {
                          maximumFractionDigits: 2,
                        })}
                        ٪
                      </td>
                      <td className="p-4">
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="secondary"
                            className={secondaryButtonClass}
                            customIcon={Pencil}
                            hideIcon
                            onClick={() => openEdit(rule)}
                          >
                            ویرایش
                          </Button>
                          <Button
                            size="sm"
                            variant="danger"
                            customIcon={Trash2}
                            hideIcon
                            onClick={() => setDel(rule)}
                          >
                            حذف
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="p-12 text-center text-gray-500">
                      قانون پورسانتی تعریف نشده است.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <footer className="flex flex-col gap-3 border-t border-gray-200 p-4 dark:border-[#2b2b2b] sm:flex-row sm:items-center sm:justify-between">
            <span className="text-xs text-gray-500">
              {total} قانون · حداکثر ۲۰ مورد در هر صفحه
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

      <Modal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEdit(null);
        }}
        title={edit ? "ویرایش پورسانت" : "تعریف پورسانت"}
        confirmText="ذخیره"
        onConfirm={() => void save()}
        isLoading={saving}
      >
        <div className="space-y-4">
          <CustomDropdown
            label="کارخانه"
            value={form.manufacturerId}
            onChange={(value) => setForm({ ...form, manufacturerId: value })}
            options={factories.map((factory) => ({
              value: String(factory.id),
              label: factory.name,
            }))}
            required
            disabled={saving}
            placeholder="انتخاب کارخانه"
            searchable
          />

          <CustomDropdown
            label="دسته‌بندی محصول"
            value={form.productCategoryId}
            onChange={(value) =>
              setForm({ ...form, productCategoryId: value })
            }
            options={categories.map((category) => ({
              value: String(category.id),
              label: category.name,
            }))}
            required
            disabled={saving}
            placeholder="انتخاب دسته‌بندی"
            searchable
          />

          <InputField
            label="درصد پورسانت"
            type="number"
            value={form.commissionRate}
            onChange={(event) =>
              setForm({ ...form, commissionRate: event.target.value })
            }
            disabled={saving}
          />
        </div>
      </Modal>

      <Modal
        isOpen={!!del}
        onClose={() => setDel(null)}
        title="حذف قانون پورسانت"
        type="warning"
        confirmText="حذف"
        onConfirm={() => void remove()}
        isLoading={saving}
      >
        <p>
          قانون پورسانت «{del?.factoryName} / {del?.categoryName}» حذف شود؟
        </p>
      </Modal>
    </main>
  );
}
