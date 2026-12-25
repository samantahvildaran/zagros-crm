"use client";

import { useCallback, useEffect, useState } from "react";
import { ImageOff, Pencil, RefreshCw, Save, Search, Tags, Trash2 } from "lucide-react";
import Button from "@/components/ui/Button";
import CustomDropdown from "@/components/ui/CustomDropdown";
import PriceInput from "@/components/ui/PriceInput";
import Modal from "@/components/ui/Modal";
import { toast } from "@/components/ui/Toast";

type Factory = {
  id: number;
  name: string;
};

type ProductUnit = "ton" | "kg" | "meter" | "liter";

type Product = {
  id: number;
  name: string;
  factoryId: number;
  brandId: number | null;
  unit: ProductUnit;
  cashPrice: number | string;
  creditPrice: number | string;
  available: boolean;
  imageUrl?: string | null;
};

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api";
const BACKEND_ORIGIN = API_BASE.replace(/\/api\/?$/, "");
const productImage = (value?: string | null) => {
  const source = String(value || "").trim();
  if (!source) return "";
  if (/^https?:\/\//i.test(source)) return source;
  return `${BACKEND_ORIGIN}/${source.replace(/^\//, "")}`;
};

const records = <T,>(value: unknown): T[] =>
  Array.isArray(value) ? (value as T[]) : (value as any)?.data || [];

const unitLabel: Record<ProductUnit, string> = {
  ton: "تن",
  kg: "کیلوگرم",
  meter: "متر",
  liter: "لیتر",
};

const secondaryButtonClass =
  "!border-gray-300 !bg-white !text-gray-700 hover:!border-blue-300 hover:!bg-blue-50 hover:!text-blue-700 dark:!border-[#3a3a3a] dark:!bg-[#242424] dark:!text-gray-100 dark:hover:!border-[#4b5563] dark:hover:!bg-[#26364d] dark:hover:!text-blue-300";

export default function PricesPage() {
  const [factories, setFactories] = useState<Factory[]>([]);
  const [factoryId, setFactoryId] = useState("");
  const [products, setProducts] = useState<Product[]>([]);
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [priceEditingId, setPriceEditingId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadFactories = useCallback(async () => {
    const response = await fetch("/api/admin-catalog?resource=factories", {
      cache: "no-store",
    });
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data?.message || "دریافت کارخانه‌ها ناموفق بود");
    }

    setFactories(records<Factory>(data));
  }, []);

  const loadProducts = useCallback(
    async (silent = false) => {
      if (!silent) setLoading(true);

      try {
        const params = new URLSearchParams({
          resource: "products",
          page: String(page),
          limit: "20",
        });

        if (factoryId) {
          params.set("factoryId", factoryId);
        }

        if (debouncedQuery) {
          params.set("q", debouncedQuery);
        }

        const response = await fetch(
          `/api/admin-catalog?${params.toString()}`,
          { cache: "no-store" },
        );
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data?.message || "دریافت محصولات ناموفق بود");
        }

        const productRows = records<Product>(data);
        setProducts(productRows);
        setTotal(Number(data?.total ?? productRows.length));
      } finally {
        if (!silent) setLoading(false);
      }
    },
    [factoryId, debouncedQuery, page],
  );

  useEffect(() => {
    void loadFactories().catch((error: any) => {
      toast.error(
        "خطا در دریافت کارخانه‌ها",
        error?.message || "اطلاعات کارخانه‌ها دریافت نشد",
      );
    });
  }, [loadFactories]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedQuery(query.trim());
      setPage(1);
    }, 350);

    return () => window.clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    void loadProducts().catch((error: any) => {
      toast.error(
        "خطا در دریافت محصولات",
        error?.message || "محصولات دریافت نشدند",
      );
    });
  }, [loadProducts]);

  const refresh = async () => {
    setRefreshing(true);

    try {
      await Promise.all([loadFactories(), loadProducts(true)]);
      toast.success("لیست بروزرسانی شد");
    } catch (error: any) {
      toast.error(
        "بروزرسانی ناموفق بود",
        error?.message || "دریافت اطلاعات انجام نشد",
      );
    } finally {
      setRefreshing(false);
    }
  };

  const rows = products;
  const pages = Math.max(1, Math.ceil(total / 20));

  const updateLocalPrice = (
    id: number,
    field: "cashPrice" | "creditPrice",
    value: string,
  ) => {
    setProducts((current) =>
      current.map((product) =>
        product.id === id ? { ...product, [field]: value } : product,
      ),
    );
  };

  const priceError = (product: Product) => {
    const cash = Number(product.cashPrice || 0);
    const credit = Number(product.creditPrice || 0);

    if (!Number.isFinite(cash) || cash < 0) {
      return "قیمت نقدی نامعتبر است.";
    }

    if (!Number.isFinite(credit) || credit < 0) {
      return "قیمت اعتباری نامعتبر است.";
    }

    if (credit < cash) {
      return "قیمت اعتباری نمی‌تواند کمتر از قیمت نقدی باشد.";
    }

    return "";
  };

  const savePrices = async (product: Product) => {
    const validationError = priceError(product);

    if (validationError) {
      toast.warning("قیمت‌ها نامعتبر هستند", validationError);
      return;
    }

    setBusyId(product.id);

    try {
      const response = await fetch(
        `/api/admin-catalog?resource=products&id=${product.id}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            cashPrice: Number(product.cashPrice || 0),
            creditPrice: Number(product.creditPrice || 0),
          }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.message || "ذخیره قیمت انجام نشد");
      }

      setProducts((current) =>
        current.map((row) => (row.id === product.id ? data : row)),
      );
      setPriceEditingId(null);
      toast.success("قیمت‌ها ذخیره شدند");
    } catch (error: any) {
      toast.error(
        "ذخیره قیمت ناموفق بود",
        error?.message || "قیمت‌ها ذخیره نشدند",
      );
    } finally {
      setBusyId(null);
    }
  };

  const remove = async () => {
    if (!deleteTarget) return;

    setBusyId(deleteTarget.id);

    try {
      const response = await fetch(
        `/api/admin-catalog?resource=products&id=${deleteTarget.id}`,
        { method: "DELETE" },
      );
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.message || "حذف محصول انجام نشد");
      }

      setDeleteTarget(null);
      toast.success("محصول حذف شد");

      if (products.length === 1 && page > 1) {
        setPage((current) => Math.max(1, current - 1));
      } else {
        await loadProducts(true);
      }
    } catch (error: any) {
      toast.error("حذف ناموفق بود", error?.message || "محصول حذف نشد");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <main
      className="min-h-full bg-gray-50 p-4 text-gray-900 dark:bg-[#0a0a0a] dark:text-gray-100 sm:p-6"
      dir="rtl"
    >
      <div className="mx-auto max-w-6xl">
        <section className="relative overflow-visible rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-[#2b2b2b] dark:bg-[#151515]">
          <header className="flex flex-col gap-4 border-b border-gray-200 p-5 dark:border-[#2b2b2b] sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <span className="rounded-xl bg-blue-500/10 p-2 text-blue-500">
                <Tags />
              </span>

              <div>
                <h1 className="font-bold">لیست قیمت</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  مشاهده محصولات، ویرایش سریع قیمت و دسترسی به ویرایش کامل محصول
                </p>
              </div>
            </div>

            <Button
              type="button"
              variant="secondary"
              size="sm"
              className={secondaryButtonClass}
              icon={RefreshCw}
              loading={refreshing}
              onClick={() => void refresh()}
            >
              بروزرسانی
            </Button>
          </header>

          <div className="grid gap-4 border-b border-gray-200 p-5 dark:border-[#2b2b2b] md:grid-cols-2">
            <CustomDropdown
              label="کارخانه"
              value={factoryId}
              onChange={(value) => {
                setFactoryId(value);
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

            <div className="relative self-end">
              <Search
                size={17}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="جستجوی محصول..."
                className="w-full rounded-xl border border-gray-300 bg-white py-2.5 pl-3 pr-10 text-sm text-gray-900 outline-none focus:border-blue-500 dark:border-[#3a3a3a] dark:bg-[#0b0b0b] dark:text-white"
              />
            </div>
          </div>

          <div className="overflow-x-auto rounded-b-2xl">
            <table className="w-full min-w-[980px] table-fixed text-right text-sm">
              <thead className="bg-gray-100 text-gray-700 dark:bg-[#090909] dark:text-gray-300">
                <tr>
                  <th className="p-4">محصول</th>
                  <th className="w-36 p-4">واحد</th>
                  <th className="w-28 p-4">وضعیت</th>
                  <th className="w-48 p-4">قیمت نقدی</th>
                  <th className="w-48 p-4">قیمت اعتباری</th>
                  <th className="w-40 p-4">عملیات</th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="p-12 text-center text-gray-500 dark:text-gray-400"
                    >
                      در حال دریافت محصولات...
                    </td>
                  </tr>
                ) : rows.length ? (
                  rows.map((product) => (
                    <tr
                      key={product.id}
                      className="border-t border-gray-200 dark:border-[#2b2b2b]"
                    >
                      <td className="p-4 font-medium">
                        <div className="flex items-center gap-3">
                          {productImage(product.imageUrl) ? (
                            <img src={productImage(product.imageUrl)} alt={product.name} className="h-10 w-10 rounded-lg border border-gray-200 object-cover dark:border-[#3a3a3a]" />
                          ) : (
                            <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 text-gray-400 dark:border-[#3a3a3a]"><ImageOff size={16} /></span>
                          )}
                          <span>{product.name}</span>
                        </div>
                      </td>
                      <td className="p-4">{unitLabel[product.unit] || "—"}</td>
                      <td className="p-4">
                        <span
                          className={
                            product.available
                              ? "text-emerald-600 dark:text-emerald-400"
                              : "text-gray-500 dark:text-gray-400"
                          }
                        >
                          {product.available ? "موجود" : "ناموجود"}
                        </span>
                      </td>

                      <td className="p-3">
                        <PriceInput
                          value={String(product.cashPrice)}
                          disabled={priceEditingId !== product.id}
                          className={
                            priceEditingId !== product.id
                              ? "cursor-default opacity-80"
                              : ""
                          }
                          onChange={(value) =>
                            updateLocalPrice(product.id, "cashPrice", value)
                          }
                        />
                      </td>

                      <td className="p-3">
                        <PriceInput
                          value={String(product.creditPrice)}
                          disabled={priceEditingId !== product.id}
                          className={
                            priceEditingId !== product.id
                              ? "cursor-default opacity-80"
                              : ""
                          }
                          onChange={(value) =>
                            updateLocalPrice(product.id, "creditPrice", value)
                          }
                          error={
                            priceEditingId === product.id
                              ? priceError(product)
                              : undefined
                          }
                        />
                      </td>

                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          {priceEditingId === product.id ? (
                            <Button
                              type="button"
                              size="icon"
                              variant="primary"
                              icon={Save}
                              title="ذخیره قیمت"
                              aria-label="ذخیره قیمت"
                              loading={busyId === product.id}
                              onClick={() => void savePrices(product)}
                            />
                          ) : (
                            <Button
                              type="button"
                              size="icon"
                              variant="secondary"
                              className={secondaryButtonClass}
                              icon={Save}
                              title="ویرایش سریع قیمت"
                              aria-label="ویرایش سریع قیمت"
                              onClick={() => setPriceEditingId(product.id)}
                            />
                          )}

                          <Button
                            href={`/products/${product.id}/edit`}
                            size="icon"
                            variant="secondary"
                            className={secondaryButtonClass}
                            icon={Pencil}
                            title="ویرایش محصول"
                            aria-label="ویرایش محصول"
                          />

                          <Button
                            type="button"
                            size="icon"
                            variant="danger"
                            icon={Trash2}
                            title="حذف محصول"
                            aria-label="حذف محصول"
                            onClick={() => setDeleteTarget(product)}
                          />
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={6}
                      className="p-12 text-center text-gray-500 dark:text-gray-400"
                    >
                      محصولی یافت نشد.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <footer className="flex flex-col gap-3 border-t border-gray-200 p-4 dark:border-[#2b2b2b] sm:flex-row sm:items-center sm:justify-between">
            <span className="text-xs text-gray-500 dark:text-gray-400">
              {total} محصول · نمایش حداکثر ۲۰ مورد در هر صفحه
            </span>

            <div className="flex items-center gap-2">
              <Button
                type="button"
                size="sm"
                variant="secondary"
                className={secondaryButtonClass}
                disabled={page <= 1 || loading}
                onClick={() => setPage((current) => Math.max(1, current - 1))}
              >
                قبلی
              </Button>

              <span className="min-w-20 text-center text-xs text-gray-500 dark:text-gray-400">
                {page} از {pages}
              </span>

              <Button
                type="button"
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
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        title="حذف محصول"
        type="warning"
        confirmText="حذف"
        onConfirm={() => void remove()}
        isLoading={busyId !== null}
      >
        <p>از حذف «{deleteTarget?.name}» مطمئن هستید؟</p>
      </Modal>
    </main>
  );
}
