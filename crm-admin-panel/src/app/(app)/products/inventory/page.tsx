"use client";

import { Megaphone } from "lucide-react";
import Link from "next/link";
import Button from "@/components/ui/Button";
import InventoryList from "@/components/catalog/InventoryList";

export default function InventoryPage() {
  return (
    <main
      className="min-h-full bg-gray-50 p-4 text-gray-900 dark:bg-[#0a0a0a] dark:text-gray-100 sm:p-6"
      dir="rtl"
    >
      <div className="mx-auto max-w-7xl space-y-5">
        <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-[#2b2b2b] dark:bg-[#151515]">
          <header className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-xl font-bold">موجودی کالا</h1>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                مشاهده و مدیریت موجودی ثبت‌شده به تفکیک محصول و انبار
              </p>
            </div>

            <Link href="/products/inventory/announce">
              <Button size="md" icon={Megaphone}>
                اعلام موجودی
              </Button>
            </Link>
          </header>
        </section>

        <InventoryList
          title="لیست موجودی"
          description="اطلاعات محصول، سایز، کارخانه، انبار، موجودی، قیمت و آخرین بروزرسانی"
          editable
        />
      </div>
    </main>
  );
}
