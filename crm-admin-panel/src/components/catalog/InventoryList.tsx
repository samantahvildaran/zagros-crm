"use client";

import { useCallback, useEffect, useState } from "react";
import {
  ImagePlus,
  Pencil,
  RefreshCw,
  Search,
  Trash2,
} from "lucide-react";
import Button from "@/components/ui/Button";
import CustomDropdown from "@/components/ui/CustomDropdown";
import InputField from "@/components/ui/InputField";
import Modal from "@/components/ui/Modal";
import { toast } from "@/components/ui/Toast";

type WarehouseRow = {
  id: number;
  name: string;
};

type InventoryStockUnit =
  | "pallet"
  | "carton"
  | "ton"
  | "kg"
  | "meter"
  | "liter";

export type InventoryRow = {
  id: number;
  productId: number;
  warehouseId: number;
  quantity: number | string;
  stockUnit: InventoryStockUnit;
  productName: string;
  productUnit?: string;
  productSize?: string;
  productImageUrl?: string | null;
  productCashPrice?: number | string;
  factoryId?: number | null;
  factoryName?: string;
  warehouseName: string;
  updatedAt: string;
};

type Props = {
  title?: string;
  description?: string;
  editable?: boolean;
  refreshKey?: number;
};

const records = <T,>(value: unknown): T[] =>
  Array.isArray(value) ? (value as T[]) : ((value as any)?.data || []);

const stockUnitOptions = [
  { value: "carton", label: "کارتن" },
  { value: "pallet", label: "پالت" },
  { value: "ton", label: "تن" },
  { value: "kg", label: "کیلوگرم" },
  { value: "meter", label: "متر" },
  { value: "liter", label: "لیتر" },
];

const stockUnitLabel: Record<InventoryStockUnit, string> = {
  carton: "کارتن",
  pallet: "پالت",
  ton: "تن",
  kg: "کیلوگرم",
  meter: "متر",
  liter: "لیتر",
};

const secondaryButtonClass =
  "!border-gray-300 !bg-white !text-gray-700 hover:!border-blue-300 hover:!bg-blue-50 hover:!text-blue-700 dark:!border-[#3a3a3a] dark:!bg-[#242424] dark:!text-gray-100 dark:hover:!border-[#4b5563] dark:hover:!bg-[#26364d] dark:hover:!text-blue-300";

const productImageSource = (imageUrl?: string | null) =>
  imageUrl
    ? `/api/admin-catalog/logo?path=${encodeURIComponent(imageUrl)}`
    : null;

const formatUpdatedAt = (value?: string) =>
  value ? new Date(value).toLocaleString("fa-IR") : "—";

export default function InventoryList({
  title = "لیست موجودی",
  description = "موجودی ثبت‌شده به تفکیک محصول و انبار",
  editable = false,
  refreshKey = 0,
}: Props) {
  const [warehouses, setWarehouses] = useState<WarehouseRow[]>([]);
  const [rows, setRows] = useState<InventoryRow[]>([]);
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [warehouseFilter, setWarehouseFilter] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [edit, setEdit] = useState<InventoryRow | null>(null);
  const [del, setDel] = useState<InventoryRow | null>(null);
  const [editForm, setEditForm] = useState({
    quantity: "",
    stockUnit: "carton" as InventoryStockUnit,
  });

  const loadWarehouses = useCallback(async () => {
    const response = await fetch("/api/admin-catalog?resource=warehouses", {
      cache: "no-store",
    });
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data?.message || "دریافت انبارها ناموفق بود");
    }

    setWarehouses(records<WarehouseRow>(data));
  }, []);

  const loadInventory = useCallback(async () => {
    setLoading(true);

    try {
      const params = new URLSearchParams({
        resource: "inventory",
        page: String(page),
        limit: "20",
      });

      if (debouncedQuery) params.set("q", debouncedQuery);
      if (warehouseFilter) params.set("warehouseId", warehouseFilter);

      const response = await fetch(
        `/api/admin-catalog?${params.toString()}`,
        { cache: "no-store" },
      );
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.message || "دریافت موجودی ناموفق بود");
      }

      setRows(records<InventoryRow>(data));
      setTotal(Number(data?.total || 0));
    } finally {
      setLoading(false);
    }
  }, [page, debouncedQuery, warehouseFilter]);

  useEffect(() => {
    void loadWarehouses().catch((error: any) =>
      toast.error(
        "خطا در دریافت انبارها",
        error?.message || "اطلاعات دریافت نشد",
      ),
    );
  }, [loadWarehouses]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedQuery(query.trim());
      setPage(1);
    }, 350);

    return () => window.clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    void loadInventory().catch((error: any) =>
      toast.error(
        "خطا در دریافت موجودی",
        error?.message || "اطلاعات دریافت نشد",
      ),
    );
  }, [loadInventory, refreshKey]);

  const pages = Math.max(1, Math.ceil(total / 20));

  const openEdit = (row: InventoryRow) => {
    setEdit(row);
    setEditForm({
      quantity: String(row.quantity ?? ""),
      stockUnit: row.stockUnit || "carton",
    });
  };

  const saveEdit = async () => {
    if (!edit) return;

    const quantity = Number(editForm.quantity);

    if (!Number.isFinite(quantity) || quantity < 0) {
      return toast.warning("موجودی باید عددی و صفر یا بیشتر باشد");
    }

    if (quantity > 999_999_999_999_999.999) {
      return toast.warning("مقدار موجودی بیشتر از حد مجاز است");
    }

    setSaving(true);

    try {
      const response = await fetch(
        `/api/admin-catalog?resource=inventory&id=${edit.id}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            quantity,
            stockUnit: editForm.stockUnit,
          }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.message || "ویرایش موجودی انجام نشد");
      }

      setEdit(null);
      toast.success("موجودی ویرایش شد");
      await loadInventory();
    } catch (error: any) {
      toast.error("خطا", error?.message || "ویرایش موجودی انجام نشد");
    } finally {
      setSaving(false);
    }
  };

  const remove = async () => {
    if (!del) return;

    setSaving(true);

    try {
      const response = await fetch(
        `/api/admin-catalog?resource=inventory&id=${del.id}`,
        { method: "DELETE" },
      );
      const data = await response.json();

      if (!response.ok) throw new Error(data?.message || "حذف انجام نشد");

      setDel(null);
      toast.success("رکورد موجودی حذف شد");

      if (rows.length === 1 && page > 1) {
        setPage((current) => Math.max(1, current - 1));
      } else {
        await loadInventory();
      }
    } catch (error: any) {
      toast.error("خطا در حذف", error?.message || "حذف انجام نشد");
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-[#2b2b2b] dark:bg-[#151515]">
        <header className="flex flex-col gap-4 border-b border-gray-200 p-5 dark:border-[#2b2b2b] sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-bold">{title}</h2>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              {description}
            </p>
          </div>

          <Button
            type="button"
            size="sm"
            variant="secondary"
            className={secondaryButtonClass}
            customIcon={RefreshCw}
            disabled={loading}
            onClick={() => void loadInventory()}
          >
            بروزرسانی
          </Button>
        </header>

        <div className="grid gap-4 border-b border-gray-200 p-5 dark:border-[#2b2b2b] md:grid-cols-2">
          <CustomDropdown
            label="انبار"
            value={warehouseFilter}
            onChange={(value) => {
              setWarehouseFilter(value);
              setPage(1);
            }}
            options={[
              { value: "", label: "همه انبارها" },
              ...warehouses.map((warehouse) => ({
                value: String(warehouse.id),
                label: warehouse.name,
              })),
            ]}
            placeholder="همه انبارها"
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
              placeholder="جستجوی محصول، کارخانه یا انبار..."
              className="w-full rounded-xl border border-gray-300 bg-white py-2.5 pl-3 pr-10 text-sm outline-none focus:border-blue-500 dark:border-[#3a3a3a] dark:bg-[#0b0b0b]"
            />
          </div>
        </div>

        {/* Desktop list - intentionally no horizontal overflow */}
        <div className="hidden lg:block">
          <div
            className={`grid ${editable
              ? "grid-cols-[minmax(230px,2fr)_minmax(150px,1.1fr)_minmax(120px,0.9fr)_minmax(135px,1fr)_minmax(150px,1.1fr)_150px]"
              : "grid-cols-[minmax(250px,2fr)_minmax(170px,1.1fr)_minmax(130px,0.9fr)_minmax(150px,1fr)_minmax(165px,1.1fr)]"
              } items-center gap-3 bg-gray-100 px-5 py-3 text-xs font-bold text-gray-700 dark:bg-[#090909] dark:text-gray-300`}
          >
            <div>محصول</div>
            <div>موقعیت</div>
            <div>موجودی</div>
            <div>قیمت نقدی</div>
            <div>آخرین بروزرسانی</div>
            {editable ? <div>عملیات</div> : null}
          </div>

          {loading ? (
            <div className="p-12 text-center text-sm text-gray-500">
              در حال دریافت لیست موجودی...
            </div>
          ) : rows.length ? (
            rows.map((row) => {
              const image = productImageSource(row.productImageUrl);

              return (
                <div
                  key={row.id}
                  className={`grid ${editable
                    ? "grid-cols-[minmax(230px,2fr)_minmax(150px,1.1fr)_minmax(120px,0.9fr)_minmax(135px,1fr)_minmax(150px,1.1fr)_150px]"
                    : "grid-cols-[minmax(250px,2fr)_minmax(170px,1.1fr)_minmax(130px,0.9fr)_minmax(150px,1fr)_minmax(165px,1.1fr)]"
                    } items-center gap-3 border-t border-gray-200 px-5 py-4 text-sm dark:border-[#2b2b2b]`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    {image ? (
                      <img
                        src={image}
                        alt={row.productName}
                        className="h-11 w-11 shrink-0 rounded-lg border border-gray-200 object-cover dark:border-[#3a3a3a]"
                      />
                    ) : (
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-400 dark:bg-[#222]">
                        <ImagePlus size={18} />
                      </span>
                    )}

                    <div className="min-w-0">
                      <div className="truncate font-semibold">
                        {row.productName}
                      </div>
                      <div className="mt-1 text-xs text-gray-500">
                        سایز: {row.productSize || "—"}
                      </div>
                    </div>
                  </div>

                  <div className="min-w-0">
                    <div className="truncate font-medium">
                      {row.factoryName || "—"}
                    </div>
                    <div className="mt-1 truncate text-xs text-gray-500">
                      انبار: {row.warehouseName}
                    </div>
                  </div>

                  <div className="font-semibold">
                    {Number(row.quantity).toLocaleString("fa-IR", {
                      maximumFractionDigits: 3,
                    })}{" "}
                    {stockUnitLabel[row.stockUnit || "carton"]}
                  </div>

                  <div className="font-medium tabular-nums">
                    {Number(row.productCashPrice || 0).toLocaleString(
                      "fa-IR",
                    )}{" "}
                    ریال
                  </div>

                  <div className="text-xs leading-6 text-gray-600 dark:text-gray-300">
                    {formatUpdatedAt(row.updatedAt)}
                  </div>

                  {editable ? (
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="secondary"
                        className={secondaryButtonClass}
                        customIcon={Pencil}
                        hideIcon
                        onClick={() => openEdit(row)}
                      >
                        ویرایش
                      </Button>

                      <Button
                        size="sm"
                        variant="danger"
                        customIcon={Trash2}
                        hideIcon
                        onClick={() => setDel(row)}
                      >
                        حذف
                      </Button>
                    </div>
                  ) : null}
                </div>
              );
            })
          ) : (
            <div className="p-12 text-center text-sm text-gray-500">
              موجودی‌ای ثبت نشده است.
            </div>
          )}
        </div>

        {/* Mobile/tablet list - cards instead of a horizontally scrollable table */}
        <div className="space-y-3 p-4 lg:hidden">
          {loading ? (
            <div className="p-8 text-center text-sm text-gray-500">
              در حال دریافت لیست موجودی...
            </div>
          ) : rows.length ? (
            rows.map((row) => {
              const image = productImageSource(row.productImageUrl);

              return (
                <article
                  key={row.id}
                  className="rounded-xl border border-gray-200 p-4 dark:border-[#2b2b2b]"
                >
                  <div className="flex items-start gap-3">
                    {image ? (
                      <img
                        src={image}
                        alt={row.productName}
                        className="h-12 w-12 shrink-0 rounded-lg border border-gray-200 object-cover dark:border-[#3a3a3a]"
                      />
                    ) : (
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-400 dark:bg-[#222]">
                        <ImagePlus size={18} />
                      </span>
                    )}

                    <div className="min-w-0 flex-1">
                      <div className="font-bold">{row.productName}</div>
                      <div className="mt-1 text-xs text-gray-500">
                        سایز: {row.productSize || "—"}
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                    <div className="rounded-lg bg-gray-50 p-3 dark:bg-[#101010]">
                      <div className="text-xs text-gray-500">کارخانه</div>
                      <div className="mt-1 font-medium">
                        {row.factoryName || "—"}
                      </div>
                    </div>

                    <div className="rounded-lg bg-gray-50 p-3 dark:bg-[#101010]">
                      <div className="text-xs text-gray-500">انبار</div>
                      <div className="mt-1 font-medium">
                        {row.warehouseName}
                      </div>
                    </div>

                    <div className="rounded-lg bg-gray-50 p-3 dark:bg-[#101010]">
                      <div className="text-xs text-gray-500">موجودی</div>
                      <div className="mt-1 font-semibold">
                        {Number(row.quantity).toLocaleString("fa-IR", {
                          maximumFractionDigits: 3,
                        })}{" "}
                        {stockUnitLabel[row.stockUnit || "carton"]}
                      </div>
                    </div>

                    <div className="rounded-lg bg-gray-50 p-3 dark:bg-[#101010]">
                      <div className="text-xs text-gray-500">قیمت نقدی</div>
                      <div className="mt-1 font-semibold">
                        {Number(row.productCashPrice || 0).toLocaleString(
                          "fa-IR",
                        )}{" "}
                        ریال
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 text-xs text-gray-500">
                    آخرین بروزرسانی: {formatUpdatedAt(row.updatedAt)}
                  </div>

                  {editable ? (
                    <div className="mt-4 flex gap-2 border-t border-gray-200 pt-4 dark:border-[#2b2b2b]">
                      <Button
                        size="sm"
                        variant="secondary"
                        className={secondaryButtonClass}
                        customIcon={Pencil}
                        onClick={() => openEdit(row)}
                      >
                        ویرایش
                      </Button>

                      <Button
                        size="sm"
                        variant="danger"
                        customIcon={Trash2}
                        onClick={() => setDel(row)}
                      >
                        حذف
                      </Button>
                    </div>
                  ) : null}
                </article>
              );
            })
          ) : (
            <div className="p-8 text-center text-sm text-gray-500">
              موجودی‌ای ثبت نشده است.
            </div>
          )}
        </div>

        <footer className="flex flex-col gap-3 border-t border-gray-200 p-4 dark:border-[#2b2b2b] sm:flex-row sm:items-center sm:justify-between">
          <span className="text-xs text-gray-500">
            {total} رکورد · حداکثر ۲۰ مورد در هر صفحه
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

      {editable ? (
        <>
          <Modal
            isOpen={!!edit}
            onClose={() => setEdit(null)}
            title="ویرایش موجودی"
            confirmText="ذخیره"
            onConfirm={() => void saveEdit()}
            isLoading={saving}
          >
            {edit ? (
              <div className="space-y-4" dir="rtl">
                <div className="rounded-xl border border-gray-200 bg-gray-50 p-3 text-sm dark:border-[#2b2b2b] dark:bg-[#101010]">
                  <div className="font-semibold">{edit.productName}</div>
                  <div className="mt-1 text-xs text-gray-500">
                    {edit.factoryName || "—"} · {edit.warehouseName}
                  </div>
                </div>

                <CustomDropdown
                  label="واحد موجودی"
                  value={editForm.stockUnit}
                  onChange={(value) =>
                    setEditForm((current) => ({
                      ...current,
                      stockUnit: value as InventoryStockUnit,
                    }))
                  }
                  options={stockUnitOptions}
                  required
                  disabled={saving}
                />

                <InputField
                  label="مقدار موجودی"
                  required
                  type="number"
                  min="0"
                  step="0.001"
                  inputMode="decimal"
                  value={editForm.quantity}
                  onChange={(event) => {
                    const raw = event.target.value;

                    if (raw === "") {
                      setEditForm((current) => ({
                        ...current,
                        quantity: "",
                      }));
                      return;
                    }

                    const numeric = Number(raw);
                    if (!Number.isFinite(numeric) || numeric < 0) return;

                    setEditForm((current) => ({
                      ...current,
                      quantity: raw,
                    }));
                  }}
                  disabled={saving}
                />
              </div>
            ) : null}
          </Modal>

          <Modal
            isOpen={!!del}
            onClose={() => setDel(null)}
            title="حذف موجودی"
            type="warning"
            confirmText="حذف"
            onConfirm={() => void remove()}
            isLoading={saving}
          >
            <p>
              رکورد موجودی «{del?.productName}» در انبار «
              {del?.warehouseName}» حذف شود؟
            </p>
          </Modal>
        </>
      ) : null}
    </>
  );
}
