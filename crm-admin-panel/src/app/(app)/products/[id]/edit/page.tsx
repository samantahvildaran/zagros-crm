"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowRight, CheckCircle2, PackageSearch } from "lucide-react";
import Button from "@/components/ui/Button";
import Checkbox from "@/components/ui/Checkbox";
import CustomDropdown from "@/components/ui/CustomDropdown";
import InputField from "@/components/ui/InputField";
import PriceInput from "@/components/ui/PriceInput";
import ProductImageUpload from "@/components/catalog/ProductImageUpload";
import { toast } from "@/components/ui/Toast";

type Entry = {
  id: number;
  name: string;
  inputType?: "select" | "number" | "range" | "text";
  values?: string[];
};

type ProductUnit = "ton" | "kg" | "meter" | "liter";

type Product = {
  id: number;
  name: string;
  factoryId: number;
  categoryId: number | null;
  brandId: number | null;
  unit: ProductUnit;
  imageUrl: string | null;
  available: boolean;
  cashPrice: number | string;
  creditPrice: number | string;
  specifications: Record<string, string>;
};

const records = (value: unknown): Entry[] =>
  Array.isArray(value) ? value : (value as { data?: Entry[] })?.data || [];

const unitOptions: Array<{ value: ProductUnit; label: string }> = [
  { value: "ton", label: "تن" },
  { value: "kg", label: "کیلوگرم" },
  { value: "meter", label: "متر" },
  { value: "liter", label: "لیتر" },
];

const productImageSource = (imageUrl?: string | null) =>
  imageUrl
    ? `/api/admin-catalog/logo?path=${encodeURIComponent(imageUrl)}`
    : null;

const secondaryButtonClass =
  "!border-gray-300 !bg-white !text-gray-700 hover:!border-blue-300 hover:!bg-blue-50 hover:!text-blue-700 dark:!border-[#3a3a3a] dark:!bg-[#242424] dark:!text-gray-100 dark:hover:!border-[#4b5563] dark:hover:!bg-[#26364d] dark:hover:!text-blue-300";

export default function EditProductPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const productId = params.id;

  const [factories, setFactories] = useState<Entry[]>([]);
  const [categories, setCategories] = useState<Entry[]>([]);
  const [brands, setBrands] = useState<Entry[]>([]);
  const [specs, setSpecs] = useState<Entry[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [removeImage, setRemoveImage] = useState(false);

  const [form, setForm] = useState({
    name: "",
    factoryId: "",
    categoryId: "",
    brandId: "",
    unit: "kg" as ProductUnit,
    imageUrl: "",
    available: true,
    cashPrice: "",
    creditPrice: "",
    specifications: {} as Record<string, string>,
  });

  useEffect(() => {
    if (!productId) return;

    let cancelled = false;

    const load = async () => {
      setLoading(true);

      try {
        const [factoriesRes, categoriesRes, brandsRes, specsRes, productRes] =
          await Promise.all([
            fetch("/api/admin-catalog?resource=factories", {
              cache: "no-store",
            }),
            fetch("/api/admin-catalog?resource=categories", {
              cache: "no-store",
            }),
            fetch("/api/admin-catalog?resource=brands", {
              cache: "no-store",
            }),
            fetch("/api/admin-catalog?resource=specifications", {
              cache: "no-store",
            }),
            fetch(
              `/api/admin-catalog?resource=products&id=${encodeURIComponent(
                productId,
              )}`,
              {
                cache: "no-store",
              },
            ),
          ]);

        const [
          factoriesData,
          categoriesData,
          brandsData,
          specsData,
          productData,
        ] = await Promise.all([
          factoriesRes.json(),
          categoriesRes.json(),
          brandsRes.json(),
          specsRes.json(),
          productRes.json(),
        ]);

        if (!factoriesRes.ok) {
          throw new Error(
            factoriesData?.message || "دریافت کارخانه‌ها ناموفق بود",
          );
        }

        if (!categoriesRes.ok) {
          throw new Error(
            categoriesData?.message || "دریافت دسته‌بندی‌ها ناموفق بود",
          );
        }

        if (!brandsRes.ok) {
          throw new Error(brandsData?.message || "دریافت برندها ناموفق بود");
        }

        if (!specsRes.ok) {
          throw new Error(specsData?.message || "دریافت مشخصات ناموفق بود");
        }

        if (!productRes.ok) {
          throw new Error(productData?.message || "دریافت محصولات ناموفق بود");
        }

        if (cancelled) return;

        const product = productData as Product;

        if (!product?.id) {
          throw new Error("محصول موردنظر یافت نشد");
        }

        setFactories(records(factoriesData));
        setCategories(records(categoriesData));
        setBrands(records(brandsData));
        setSpecs(records(specsData));

        setForm({
          name: product.name || "",
          factoryId: String(product.factoryId || ""),
          categoryId: product.categoryId ? String(product.categoryId) : "",
          brandId: product.brandId ? String(product.brandId) : "",
          unit: product.unit || "kg",
          imageUrl: product.imageUrl || "",
          available: product.available !== false,
          cashPrice: String(product.cashPrice ?? ""),
          creditPrice: String(product.creditPrice ?? ""),
          specifications: product.specifications || {},
        });
      } catch (error: any) {
        toast.error(
          "خطا در دریافت محصول",
          error?.message || "اطلاعات محصول دریافت نشد",
        );
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    void load();

    return () => {
      cancelled = true;
    };
  }, [productId]);

  const cashPrice = Number(form.cashPrice || 0);
  const creditPrice = Number(form.creditPrice || 0);
  const creditPriceError =
    Number.isFinite(cashPrice) &&
      Number.isFinite(creditPrice) &&
      creditPrice < cashPrice
      ? "قیمت اعتباری نمی‌تواند کمتر از قیمت نقدی باشد."
      : "";

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!form.name.trim()) {
      return toast.warning("نام محصول الزامی است", "نام محصول را وارد کنید");
    }

    if (!form.factoryId) {
      return toast.warning(
        "کارخانه الزامی است",
        "یک کارخانه برای محصول انتخاب کنید",
      );
    }

    if (!unitOptions.some((option) => option.value === form.unit)) {
      return toast.warning(
        "واحد اندازه‌گیری نامعتبر است",
        "یک واحد معتبر انتخاب کنید",
      );
    }

    if (
      !Number.isFinite(cashPrice) ||
      cashPrice < 0 ||
      !Number.isFinite(creditPrice) ||
      creditPrice < 0
    ) {
      return toast.warning(
        "قیمت نامعتبر است",
        "قیمت نقدی و اعتباری باید عددی و صفر یا بیشتر باشند.",
      );
    }

    if (creditPrice < cashPrice) {
      return toast.warning(
        "قیمت اعتباری نامعتبر است",
        "قیمت اعتباری نمی‌تواند کمتر از قیمت نقدی باشد.",
      );
    }

    setSaving(true);

    try {
      const payload = new FormData();
      payload.set("name", form.name.trim());
      payload.set("factoryId", String(Number(form.factoryId)));
      payload.set(
        "categoryId",
        form.categoryId ? String(Number(form.categoryId)) : "",
      );
      payload.set("brandId", form.brandId ? String(Number(form.brandId)) : "");
      payload.set("unit", form.unit);
      payload.set("available", String(form.available));
      payload.set("cashPrice", String(cashPrice));
      payload.set("creditPrice", String(creditPrice));
      payload.set("specifications", JSON.stringify(form.specifications));
      if (imageFile) payload.set("image", imageFile);
      if (removeImage && !imageFile) payload.set("removeImage", "true");

      const response = await fetch(
        `/api/admin-catalog?resource=products&id=${encodeURIComponent(
          productId,
        )}`,
        {
          method: "PATCH",
          body: payload,
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.message || "ویرایش محصول انجام نشد");
      }

      toast.success("محصول بروزرسانی شد", "تغییرات محصول با موفقیت ذخیره شد");

      router.push("/products/prices");
      router.refresh();
    } catch (error: any) {
      toast.error(
        "خطا در ویرایش محصول",
        error?.message || "ذخیره تغییرات ممکن نشد",
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <main
        className="min-h-full bg-gray-50 p-4 text-gray-900 dark:bg-[#0a0a0a] dark:text-gray-100 sm:p-6"
        dir="rtl"
      >
        <div className="mx-auto max-w-[1080px] py-20 text-center text-sm text-gray-500 dark:text-gray-400">
          در حال دریافت اطلاعات محصول...
        </div>
      </main>
    );
  }

  return (
    <main
      className="min-h-full bg-gray-50 p-4 text-gray-900 dark:bg-[#0a0a0a] dark:text-gray-100 sm:p-6"
      dir="rtl"
    >
      <div className="mx-auto max-w-[1080px]">
        <section className="rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
          <header className="flex flex-col gap-4 border-b border-gray-200 px-6 py-5 dark:border-[#1e1e1e]/50 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <span className="rounded-xl bg-blue-500/10 p-2 text-[#3b82f6]">
                <PackageSearch size={21} />
              </span>

              <div>
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                  ویرایش محصول
                </h1>
                <p className="mt-1 text-sm text-gray-500">
                  اطلاعات، مشخصات، وضعیت و قیمت محصول را ویرایش کنید.
                </p>
              </div>
            </div>

            <Button
              type="button"
              variant="secondary"
              size="sm"
              className={secondaryButtonClass}
              icon={ArrowRight}
              onClick={() => router.push("/products/prices")}
            >
              بازگشت به لیست قیمت
            </Button>
          </header>

          <form onSubmit={submit} className="space-y-6 p-6">
            <div className="grid gap-4 md:grid-cols-2">
              <InputField
                label="نام محصول"
                required
                value={form.name}
                onChange={(event) =>
                  setForm({ ...form, name: event.target.value })
                }
                disabled={saving}
              />

              <CustomDropdown
                label="کارخانه"
                required
                value={form.factoryId}
                onChange={(value) => setForm({ ...form, factoryId: value })}
                options={factories.map((factory) => ({
                  value: String(factory.id),
                  label: factory.name,
                }))}
                placeholder="انتخاب کارخانه"
                disabled={saving}
              />

              <CustomDropdown
                label="دسته‌بندی محصول"
                value={form.categoryId}
                onChange={(value) => setForm({ ...form, categoryId: value })}
                options={[
                  { value: "", label: "بدون دسته‌بندی" },
                  ...categories.map((category) => ({
                    value: String(category.id),
                    label: category.name,
                  })),
                ]}
                placeholder="انتخاب دسته‌بندی"
                disabled={saving}
              />

              <CustomDropdown
                label="برند"
                value={form.brandId}
                onChange={(value) => setForm({ ...form, brandId: value })}
                options={[
                  { value: "", label: "بدون برند" },
                  ...brands.map((brand) => ({
                    value: String(brand.id),
                    label: brand.name,
                  })),
                ]}
                placeholder="بدون برند"
                disabled={saving}
              />

              <CustomDropdown
                label="واحد اندازه‌گیری"
                required
                value={form.unit}
                onChange={(value) =>
                  setForm({
                    ...form,
                    unit: value as ProductUnit,
                  })
                }
                options={unitOptions}
                placeholder="انتخاب واحد اندازه‌گیری"
                disabled={saving}
              />

              <ProductImageUpload
                value={imageFile}
                existingUrl={
                  !removeImage ? productImageSource(form.imageUrl) : null
                }
                onChange={(file) => {
                  setImageFile(file);
                  if (file) setRemoveImage(false);
                }}
                onRemoveExisting={() => {
                  setImageFile(null);
                  setRemoveImage(true);
                }}
                disabled={saving}
              />
            </div>

            <div className="rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-[#303030] dark:bg-[#0d0d0d]">
              <h2 className="mb-4 font-bold">مشخصات کالا</h2>

              <div className="grid gap-4 md:grid-cols-2">
                {specs.map((spec) =>
                  spec.inputType === "select" ? (
                    <CustomDropdown
                      key={spec.id}
                      label={spec.name}
                      value={form.specifications[spec.name] || ""}
                      onChange={(value) =>
                        setForm({
                          ...form,
                          specifications: {
                            ...form.specifications,
                            [spec.name]: value,
                          },
                        })
                      }
                      options={[
                        { value: "", label: "بدون انتخاب" },
                        ...(spec.values || []).map((value) => ({
                          value,
                          label: value,
                        })),
                      ]}
                      placeholder={`انتخاب ${spec.name}`}
                      disabled={saving}
                      searchable
                    />
                  ) : (
                    <InputField
                      key={spec.id}
                      label={spec.name}
                      type={
                        spec.inputType === "number" ||
                          spec.inputType === "range"
                          ? "number"
                          : "text"
                      }
                      value={form.specifications[spec.name] || ""}
                      onChange={(event) =>
                        setForm({
                          ...form,
                          specifications: {
                            ...form.specifications,
                            [spec.name]: event.target.value,
                          },
                        })
                      }
                      disabled={saving}
                    />
                  ),
                )}
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <PriceInput
                label="قیمت نقدی"
                value={form.cashPrice}
                onChange={(value) => setForm({ ...form, cashPrice: value })}
                disabled={saving}
              />

              <PriceInput
                label="قیمت اعتباری"
                value={form.creditPrice}
                onChange={(value) => setForm({ ...form, creditPrice: value })}
                disabled={saving}
                error={creditPriceError}
                hint="قیمت اعتباری باید برابر یا بیشتر از قیمت نقدی باشد."
              />
            </div>

            <Checkbox
              checked={form.available}
              onChange={(value) => setForm({ ...form, available: value })}
              label="محصول موجود است"
              disabled={saving}
            />

            <div className="flex flex-wrap justify-end gap-3 border-t border-gray-200 pt-5 dark:border-[#2b2b2b]">
              <Button
                type="button"
                variant="secondary"
                className={secondaryButtonClass}
                disabled={saving}
                onClick={() => router.push("/products/prices")}
              >
                انصراف
              </Button>

              <Button
                type="submit"
                size="md"
                customIcon={CheckCircle2}
                loading={saving}
              >
                ذخیره تغییرات
              </Button>
            </div>
          </form>
        </section>
      </div>
    </main>
  );
}
