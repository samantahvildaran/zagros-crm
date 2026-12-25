"use client";

import { Activity, RefreshCcw, Server } from "lucide-react";

const toFa = (n: number | string) =>
  n.toString().replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[parseInt(d)]);

export default function StatusCards() {
  return (
    <aside dir="rtl" className="space-y-4">
      <div className="flex flex-col items-center justify-center rounded-2xl border border-gray-200 bg-white py-8 text-center shadow-sm transition-all hover:shadow-md dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
        <div className="mb-3 rounded-full bg-emerald-50 p-3 dark:bg-emerald-900/20">
          <Activity size={24} className="text-[#10b981]" />
        </div>
        <div className="mb-1 text-sm text-gray-500 dark:text-gray-400">
          وضعیت ارتباط
        </div>
        <div className="font-semibold text-[#10b981]">برقرار</div>
      </div>

      <div className="flex flex-col items-center justify-center rounded-2xl border border-gray-200 bg-white py-8 text-center shadow-sm transition-all hover:shadow-md dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
        <div className="mb-3 rounded-full bg-blue-50 p-3 dark:bg-blue-900/20">
          <RefreshCcw size={24} className="text-[#3b82f6]" />
        </div>
        <div className="mb-1 text-sm text-gray-500 dark:text-gray-400">
          آخرین همگام‌سازی
        </div>
        <div className="font-semibold text-gray-900 dark:text-white">
          {toFa("5 ساعت قبل")}
        </div>
      </div>

      <div className="flex flex-col items-center justify-center rounded-2xl border border-gray-200 bg-white py-8 text-center shadow-sm transition-all hover:shadow-md dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
        <div className="mb-3 rounded-full bg-purple-50 p-3 dark:bg-purple-900/20">
          <Server size={24} className="text-purple-600 dark:text-purple-400" />
        </div>
        <div className="mb-1 text-sm text-gray-500 dark:text-gray-400">
          نسخه افزونه
        </div>
        <div className="font-semibold text-gray-900 dark:text-white">
          {toFa("2.6.7")}
        </div>
      </div>
    </aside>
  );
}
