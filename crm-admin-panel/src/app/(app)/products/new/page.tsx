"use client";
import { useEffect, useState } from "react";
import { CheckCircle2, PackagePlus } from "lucide-react";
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

const records = (d: unknown): Entry[] =>
  Array.isArray(d) ? d : (d as { data?: Entry[] })?.data || [];

const unitOptions: Array<{ value: ProductUnit; label: string }> = [
  { value: "ton", label: "تن" },
  { value: "kg", label: "کیلوگرم" },
  { value: "meter", label: "متر" },
  { value: "liter", label: "لیتر" },
];

export default function NewProductPage() {
  const [factories, setFactories] = useState<Entry[]>([]),
    [categories, setCategories] = useState<Entry[]>([]),
    [brands, setBrands] = useState<Entry[]>([]),
    [specs, setSpecs] = useState<Entry[]>([]),
    [saving, setSaving] = useState(false),
    [imageFile, setImageFile] = useState<File | null>(null);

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
    void Promise.all(
      ["factories", "categories", "brands", "specifications"].map((x) =>
        fetch(`/api/admin-catalog?resource=${x}`).then(async (r) => {
          const data = await r.json();
          if (!r.ok) {
            throw new Error(data?.message || "دریافت اطلاعات ناموفق بود");
          }
          return data;
        }),
      ),
    )
      .then(([f, c, b, s]) => {
        setFactories(records(f));
        setCategories(records(c));
        setBrands(records(b));
        setSpecs(records(s));
      })
      .catch(() =>
        toast.error("خطا در دریافت اطلاعات", "اطلاعات فرم بارگذاری نشد"),
      );
  }, []);

  const cashPrice = Number(form.cashPrice || 0);
  const creditPrice = Number(form.creditPrice || 0);
  const creditPriceError =
    Number.isFinite(cashPrice) &&
      Number.isFinite(creditPrice) &&
      creditPrice < cashPrice
      ? "قیمت اعتباری نمی‌تواند کمتر از قیمت نقدی باشد."
      : "";

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name.trim())
      return toast.warning("نام محصول الزامی است", "نام محصول را وارد کنید");

    if (!form.factoryId)
      return toast.warning(
        "کارخانه الزامی است",
        "یک کارخانه برای محصول انتخاب کنید",
      );

    if (!unitOptions.some((option) => option.value === form.unit))
      return toast.warning(
        "واحد اندازه‌گیری الزامی است",
        "یک واحد اندازه‌گیری معتبر انتخاب کنید",
      );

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

      const r = await fetch("/api/admin-catalog?resource=products", {
        method: "POST",
        body: payload,
      });

      const d = await r.json();
      if (!r.ok) throw new Error(d.message);

      toast.success("محصول ثبت شد", "محصول جدید در دیتابیس ذخیره شد");

      setImageFile(null);
      setForm({
        ...form,
        name: "",
        imageUrl: "",
        cashPrice: "",
        creditPrice: "",
      });
    } catch (e: any) {
      toast.error("خطا در ثبت محصول", e.message || "ثبت محصول ممکن نشد");
    } finally {
      setSaving(false);
    }
  };

  return (
    <main
      className="min-h-full bg-gray-50 p-4 text-gray-900 dark:bg-[#0a0a0a] dark:text-gray-100 sm:p-6"
      dir="rtl"
    >
      <div className="mx-auto max-w-[1080px]">
        <section className="rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
          <header className="flex items-center gap-3 border-b border-gray-200 px-6 py-5 dark:border-[#1e1e1e]/50">
            <span className="rounded-xl bg-blue-500/10 p-2 text-[#3b82f6]">
              <PackagePlus size={21} />
            </span>
            <div>
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                ایجاد محصول
              </h1>
              <p className="mt-1 text-sm text-gray-500">
                اطلاعات و قیمت محصول جدید را وارد کنید.
              </p>
            </div>
          </header>

          <form onSubmit={submit} className="space-y-6 p-6">
            <div className="grid gap-4 md:grid-cols-2">
              <InputField
                label="نام محصول"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                disabled={saving}
              />

              <CustomDropdown
                label="کارخانه"
                required
                value={form.factoryId}
                onChange={(v) => setForm({ ...form, factoryId: v })}
                options={factories.map((x) => ({
                  value: String(x.id),
                  label: x.name,
                }))}
                placeholder="انتخاب کارخانه"
                disabled={saving}
              />

              <CustomDropdown
                label="دسته‌بندی محصول"
                value={form.categoryId}
                onChange={(v) => setForm({ ...form, categoryId: v })}
                options={[
                  { value: "", label: "بدون دسته‌بندی" },
                  ...categories.map((x) => ({
                    value: String(x.id),
                    label: x.name,
                  })),
                ]}
                placeholder="انتخاب دسته‌بندی"
                disabled={saving}
              />

              <CustomDropdown
                label="برند"
                value={form.brandId}
                onChange={(v) => setForm({ ...form, brandId: v })}
                options={brands.map((x) => ({
                  value: String(x.id),
                  label: x.name,
                }))}
                placeholder="انتخاب برند"
                disabled={saving}
              />

              <CustomDropdown
                label="واحد اندازه‌گیری"
                required
                value={form.unit}
                onChange={(v) => setForm({ ...form, unit: v as ProductUnit })}
                options={unitOptions}
                placeholder="انتخاب واحد اندازه‌گیری"
                disabled={saving}
              />

              <ProductImageUpload
                value={imageFile}
                onChange={setImageFile}
                disabled={saving}
              />
            </div>

            <div className="rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-[#303030] dark:bg-[#0d0d0d]">
              <h2 className="mb-4 font-bold">مشخصات کالا</h2>
              <div className="grid gap-4 md:grid-cols-2">
                {specs.map((s) =>
                  s.inputType === "select" ? (
                    <CustomDropdown
                      key={s.id}
                      label={s.name}
                      value={form.specifications[s.name] || ""}
                      onChange={(v) =>
                        setForm({
                          ...form,
                          specifications: {
                            ...form.specifications,
                            [s.name]: v,
                          },
                        })
                      }
                      options={(s.values || []).map((v) => ({
                        value: v,
                        label: v,
                      }))}
                      placeholder={`انتخاب ${s.name}`}
                      disabled={saving}
                      searchable
                    />
                  ) : (
                    <InputField
                      key={s.id}
                      label={s.name}
                      type={
                        s.inputType === "number" || s.inputType === "range"
                          ? "number"
                          : "text"
                      }
                      value={form.specifications[s.name] || ""}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          specifications: {
                            ...form.specifications,
                            [s.name]: e.target.value,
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
                onChange={(v) => setForm({ ...form, cashPrice: v })}
                disabled={saving}
              />
              <PriceInput
                label="قیمت اعتباری"
                value={form.creditPrice}
                onChange={(v) => setForm({ ...form, creditPrice: v })}
                disabled={saving}
                error={creditPriceError}
                hint="قیمت اعتباری باید برابر یا بیشتر از قیمت نقدی باشد."
              />
            </div>

            <Checkbox
              checked={form.available}
              onChange={(v) => setForm({ ...form, available: v })}
              label="محصول موجود است"
              disabled={saving}
            />

            <Button
              type="submit"
              size="md"
              className="h-10 px-5"
              customIcon={CheckCircle2}
              loading={saving}
            >
              ثبت محصول
            </Button>
          </form>
        </section>
      </div>
    </main>
  );
}
