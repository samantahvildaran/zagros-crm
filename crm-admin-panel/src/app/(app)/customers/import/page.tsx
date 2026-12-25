"use client";

import ExcelImportPage from "@/components/imports/ExcelImportPage";
import { adminCustomersApi, type AdminCustomerOptions } from "@/lib/admin-customers-api";
import { type ExcelRow, valueOf } from "@/lib/excel-import";
import { useEffect, useState } from "react";

const headers = ["نام و نام خانوادگی", "موبایل", "ایمیل", "استان", "شهر", "آدرس", "کد پستی", "نوع مشتری", "نوع فعالیت", "قدرت خرید", "نحوه آشنایی", "کارمند فروش"];

export default function ImportCustomersPage() {
  const [options, setOptions] = useState<AdminCustomerOptions | null>(null);
  useEffect(() => { adminCustomersApi.options().then(setOptions).catch(() => setOptions(null)); }, []);

  const find = (items: Array<{ id: string; name: string }>, name: string) => items.find((item) => item.name.trim() === name.trim())?.id || null;
  const validate = (row: ExcelRow) => {
    if (!valueOf(row, "نام و نام خانوادگی", "نام مشتری", "fullName")) return "نام مشتری الزامی است";
    if (!/^09\d{9}$/.test(valueOf(row, "موبایل", "شماره موبایل", "mobile"))) return "موبایل باید ۱۱ رقم و با ۰۹ شروع شود";
    return null;
  };

  const importRow = async (row: ExcelRow) => {
    const employeeName = valueOf(row, "کارمند فروش");
    const employee = options?.salesEmployees.find((item) => item.fullName.trim() === employeeName.trim() || item.mobile === employeeName);
    await adminCustomersApi.create({
      fullName: valueOf(row, "نام و نام خانوادگی", "نام مشتری", "fullName"),
      phone: valueOf(row, "موبایل", "شماره موبایل", "mobile"),
      email: valueOf(row, "ایمیل", "email") || null,
      province: valueOf(row, "استان") || null,
      city: valueOf(row, "شهر") || null,
      address: valueOf(row, "آدرس") || null,
      postalCode: valueOf(row, "کد پستی") || null,
      customerTypeId: find(options?.definitions.customerTypes || [], valueOf(row, "نوع مشتری")),
      activityTypeId: find(options?.definitions.activityTypes || [], valueOf(row, "نوع فعالیت")),
      purchasePowerId: find(options?.definitions.purchasePowers || [], valueOf(row, "قدرت خرید")),
      referralSourceId: find(options?.definitions.referralSources || [], valueOf(row, "نحوه آشنایی")),
      assignedUserId: employee?.id || null,
      isActive: true,
    });
  };

  return <ExcelImportPage title="ورود مشتریان از اکسل" description="ثبت گروهی مشتریان و تخصیص اختیاری کارمند فروش" headers={headers} example={["علی رضایی", "09123456789", "ali@example.com", "تهران", "تهران", "خیابان نمونه", "1234567890", "حقیقی", "فروشگاه", "متوسط", "اینستاگرام", "09120000000"]} templateName="customer-import-template.xlsx" validate={validate} importRow={importRow} />;
}
