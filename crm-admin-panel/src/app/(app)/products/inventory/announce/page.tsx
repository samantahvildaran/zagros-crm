"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowRight, Megaphone, Save } from "lucide-react";
import Link from "next/link";
import Button from "@/components/ui/Button";
import CustomDropdown from "@/components/ui/CustomDropdown";
import InputField from "@/components/ui/InputField";
import InventoryList from "@/components/catalog/InventoryList";
import ProductSearchDropdown, {
  type ProductSearchOption,
} from "@/components/catalog/ProductSearchDropdown";
import { toast } from "@/components/ui/Toast";

type WarehouseRow = {
  id: number;
  name: string;
};

type FactoryRow = {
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

const STOCK_UNITS: InventoryStockUnit[] = [
  "pallet",
  "carton",
  "ton",
  "kg",
  "meter",
  "liter",
];

export default function AnnounceInventoryPage() {
  const [warehouses, setWarehouses] = useState<WarehouseRow[]>([]);
  const [factories, setFactories] = useState<FactoryRow[]>([]);
  const [selectedProductInfo, setSelectedProductInfo] =
    useState<ProductSearchOption | null>(null);
  const [saving, setSaving] = useState(false);
  const [listRefreshKey, setListRefreshKey] = useState(0);

  const [form, setForm] = useState({
    productId: "",
    warehouseId: "",
    quantity: "",
    stockUnit: "carton" as InventoryStockUnit,
  });

  const loadOptions = useCallback(async () => {
    const [warehousesResponse, factoriesResponse] = await Promise.all([
      fetch("/api/admin-catalog?resource=warehouses", {
        cache: "no-store",
      }),
      fetch("/api/admin-catalog?resource=factories", {
        cache: "no-store",
      }),
    ]);

    const [warehousesData, factoriesData] = await Promise.all([
      warehousesResponse.json(),
      factoriesResponse.json(),
    ]);

    if (!warehousesResponse.ok) {
      throw new Error(
        warehousesData?.message || "دریافت انبارها ناموفق بود",
      );
    }

    if (!factoriesResponse.ok) {
      throw new Error(
        factoriesData?.message || "دریافت کارخانه‌ها ناموفق بود",
      );
    }

    setWarehouses(records<WarehouseRow>(warehousesData));
    setFactories(records<FactoryRow>(factoriesData));
  }, []);

  useEffect(() => {
    void loadOptions().catch((error: any) =>
      toast.error(
        "خطا در دریافت اطلاعات پایه",
        error?.message || "اطلاعات دریافت نشد",
      ),
    );
  }, [loadOptions]);

  const selectedFactoryName = useMemo(() => {
    const factoryId = selectedProductInfo?.factoryId;
    if (!factoryId) return "";

    return factories.find((factory) => factory.id === factoryId)?.name || "";
  }, [selectedProductInfo, factories]);

  const reset = () => {
    setSelectedProductInfo(null);
    setForm({
      productId: "",
      warehouseId: "",
      quantity: "",
      stockUnit: "carton",
    });
  };

  const save = async () => {
    if (!form.productId) {
      return toast.warning("محصول را انتخاب کنید");
    }

    if (!form.warehouseId) {
      return toast.warning("انبار را انتخاب کنید");
    }

    const quantity = Number(form.quantity);

    if (!Number.isFinite(quantity) || quantity < 0) {
      return toast.warning("موجودی باید عددی و صفر یا بیشتر باشد");
    }

    if (quantity > 999_999_999_999_999.999) {
      return toast.warning("مقدار موجودی بیشتر از حد مجاز است");
    }

    if (!STOCK_UNITS.includes(form.stockUnit)) {
      return toast.warning("واحد موجودی را انتخاب کنید");
    }

    setSaving(true);

    try {
      const response = await fetch(
        "/api/admin-catalog?resource=inventory",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            productId: Number(form.productId),
            warehouseId: Number(form.warehouseId),
            quantity,
            stockUnit: form.stockUnit,
          }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.message || "اعلام موجودی ثبت نشد");
      }

      toast.success("اعلام موجودی با موفقیت ثبت شد");
      reset();
      setListRefreshKey((current) => current + 1);
    } catch (error: any) {
      toast.error("خطا", error?.message || "اعلام موجودی ثبت نشد");
    } finally {
      setSaving(false);
    }
  };

  return (
    <main
      className="min-h-full bg-gray-50 p-4 text-gray-900 dark:bg-[#0a0a0a] dark:text-gray-100 sm:p-6"
      dir="rtl"
    >
      <div className="mx-auto max-w-7xl space-y-5">
        <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-[#2b2b2b] dark:bg-[#151515]">
          <header className="flex items-center justify-between gap-4 border-b border-gray-200 p-5 dark:border-[#2b2b2b]">
            <div className="flex items-center gap-3">
              <span className="rounded-xl bg-blue-500/10 p-2 text-blue-500">
                <Megaphone size={20} />
              </span>

              <div>
                <h1 className="text-xl font-bold">اعلام موجودی</h1>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  موجودی یک محصول را برای انبار موردنظر اعلام کنید
                </p>
              </div>
            </div>

            <Link
              href="/products/inventory"
              className="inline-flex items-center gap-2 text-sm text-gray-500 transition hover:text-blue-600"
            >
              <ArrowRight size={17} />
              موجودی کالا
            </Link>
          </header>

          <div className="grid gap-5 p-5 md:grid-cols-2">
            <ProductSearchDropdown
              label="محصول"
              value={form.productId}
              onChange={(value) =>
                setForm((current) => ({
                  ...current,
                  productId: value,
                }))
              }
              onProductSelect={setSelectedProductInfo}
              selectedProduct={selectedProductInfo}
              required
              disabled={saving}
              placeholder="نام محصول را جستجو کنید"
            />

            <InputField
              label="کارخانه"
              value={selectedFactoryName}
              onChange={() => undefined}
              placeholder="پس از انتخاب محصول مشخص می‌شود"
              readOnly
              disabled={!selectedFactoryName}
            />

            <CustomDropdown
              label="انبار"
              value={form.warehouseId}
              onChange={(value) =>
                setForm((current) => ({
                  ...current,
                  warehouseId: value,
                }))
              }
              options={warehouses.map((warehouse) => ({
                value: String(warehouse.id),
                label: warehouse.name,
              }))}
              required
              disabled={saving}
              placeholder="انتخاب انبار"
              searchable
            />

            <CustomDropdown
              label="واحد موجودی"
              value={form.stockUnit}
              onChange={(value) =>
                setForm((current) => ({
                  ...current,
                  stockUnit: value as InventoryStockUnit,
                }))
              }
              options={stockUnitOptions}
              required
              disabled={saving}
              placeholder="انتخاب واحد موجودی"
              searchable={false}
            />

            <div className="md:col-span-2">
              <InputField
                label="مقدار موجودی"
                type="number"
                min="0"
                step="0.001"
                inputMode="decimal"
                value={form.quantity}
                onChange={(event) => {
                  const raw = event.target.value;

                  if (raw === "") {
                    setForm((current) => ({
                      ...current,
                      quantity: "",
                    }));
                    return;
                  }

                  const numeric = Number(raw);
                  if (!Number.isFinite(numeric) || numeric < 0) return;

                  setForm((current) => ({
                    ...current,
                    quantity: raw,
                  }));
                }}
                required
                disabled={saving}
                placeholder="مقدار را وارد کنید"
              />
            </div>
          </div>

          <div className="flex flex-wrap justify-end gap-3 border-t border-gray-200 px-5 py-4 dark:border-[#2b2b2b]">
            <Button
              type="button"
              variant="secondary"
              disabled={saving}
              onClick={reset}
            >
              پاک کردن
            </Button>

            <Button
              type="button"
              icon={Save}
              loading={saving}
              disabled={saving}
              onClick={() => void save()}
            >
              ثبت اعلام موجودی
            </Button>
          </div>
        </section>

        <InventoryList
          title="لیست موجودی"
          description="آخرین موجودی‌های ثبت‌شده؛ جدول بدون اسکرول افقی نمایش داده می‌شود"
          editable={false}
          refreshKey={listRefreshKey}
        />
      </div>
    </main>
  );
}
