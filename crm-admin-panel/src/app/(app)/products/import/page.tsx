"use client";

import ExcelImportPage from "@/components/imports/ExcelImportPage";
import { type ExcelRow, valueOf } from "@/lib/excel-import";
import { useEffect, useState } from "react";

type Entry = { id: number; name: string };
const headers = ["نام کالا", "کارخانه", "برند", "واحد", "قیمت نقدی", "قیمت اعتباری", "آدرس تصویر", "وضعیت"];
const units: Record<string, string> = { تن: "ton", کیلوگرم: "kg", کیلو: "kg", متر: "meter", لیتر: "liter", ton: "ton", kg: "kg", meter: "meter", liter: "liter" };

export default function ImportProductsPage() {
  const [factories, setFactories] = useState<Entry[]>([]);
  const [brands, setBrands] = useState<Entry[]>([]);
  useEffect(() => { void Promise.all([fetch("/api/admin-catalog?resource=factories").then((r) => r.json()), fetch("/api/admin-catalog?resource=brands").then((r) => r.json())]).then(([f, b]) => { setFactories(Array.isArray(f) ? f : f.data || []); setBrands(Array.isArray(b) ? b : b.data || []); }); }, []);
  const validate = (row: ExcelRow) => {
    if (!valueOf(row, "نام کالا", "نام محصول", "name")) return "نام کالا الزامی است";
    const factory = valueOf(row, "کارخانه", "factory");
    if (factory && !factories.some((item) => item.name.trim() === factory.trim())) return `کارخانه «${factory}» تعریف نشده است`;
    const unit = valueOf(row, "واحد", "unit");
    if (unit && !units[unit]) return "واحد باید تن، کیلوگرم، متر یا لیتر باشد";
    return null;
  };
  const importRow = async (row: ExcelRow) => {
    const factory = factories.find((item) => item.name.trim() === valueOf(row, "کارخانه", "factory").trim());
    const brandName = valueOf(row, "برند", "brand");
    const brand = brands.find((item) => item.name.trim() === brandName.trim());
    const response = await fetch("/api/admin-catalog?resource=products", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: valueOf(row, "نام کالا", "نام محصول", "name"), factoryId: factory?.id, brandId: brand?.id || null, unit: units[valueOf(row, "واحد", "unit")], cashPrice: Number(valueOf(row, "قیمت نقدی") .replace(/,/g, "") || 0), creditPrice: Number(valueOf(row, "قیمت اعتباری").replace(/,/g, "") || 0), imageUrl: valueOf(row, "آدرس تصویر") || null, available: !["غیرفعال", "ناموجود", "false", "0"].includes(valueOf(row, "وضعیت").toLowerCase()), specifications: {} }) });
    const data = await response.json().catch(() => null);
    if (!response.ok) { const error = new Error(data?.message || (response.status >= 500 ? "سرور در دسترس نیست" : "ثبت کالا انجام نشد")); if (response.status >= 500) error.name = "NetworkError"; throw error; }
  };
  return <ExcelImportPage title="ورود کالاها از اکسل" description="ثبت گروهی کالا، قیمت و وضعیت موجودی" headers={headers} example={["میلگرد ۱۴", "ذوب آهن", "برند نمونه", "کیلوگرم", "35000", "37000", "", "فعال"]} templateName="product-import-template.xlsx" validate={validate} importRow={importRow} />;
}
