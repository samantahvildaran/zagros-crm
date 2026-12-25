"use client";
import Button from "@/components/ui/Button";

import { useState } from "react";
import { RefreshCcw, Check, XCircle, ChevronDown } from "lucide-react";

const toFa = (n: number | string) =>
  n.toString().replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[parseInt(d)]);

type TestId = "connection" | "handshake" | "sync";
type TestStatus = "success" | "error";

export interface TestItem {
  id: TestId;
  title: string;
  duration: number;
  description: string;
  status: TestStatus;
}

interface TestsListProps {
  tests: TestItem[];
  onRerun: () => void;
}

export default function TestsList({ tests, onRerun }: TestsListProps) {
  const [openTest, setOpenTest] = useState<TestId | null>("sync");

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
      <div className="flex items-center justify-between border-b border-gray-200 bg-gray-50/50 px-6 py-4 dark:border-[#1e1e1e]/50 dark:bg-[#1e1e1e]/30">
        <h2 className="text-base font-bold text-gray-900 dark:text-white">
          تست اتصال پنل با سایت
        </h2>
        <Button type="button" onClick={onRerun} variant="primary" size="sm" hideIcon className="flex items-center gap-1.5 px-3 py-1.5 dark:hover:bg-blue-900/20">
          <RefreshCcw size={14} />
          اجرای مجدد تست‌ها
        </Button>
      </div>

      <div className="divide-y divide-gray-100 dark:divide-[#1e1e1e]/50">
        {tests.map((test) => {
          const isOpen = openTest === test.id;
          const isSuccess = test.status === "success";

          return (
            <div key={test.id}>
              <Button type="button" onClick={() => setOpenTest((prev) => (prev === test.id ? null : test.id)) } className={`grid w-full grid-cols-[1fr_auto_auto_40px] items-center gap-4 px-6 py-4 text-right transition-all hover:bg-gray-50 dark:hover:bg-[#1e1e1e]/30 ${ isOpen ? "bg-gray-50/80 dark:bg-[#1e1e1e]/20" : "" }`} variant="secondary" hideIcon>
                <span className="truncate text-sm font-medium text-gray-800 dark:text-gray-200">
                  {test.title}
                </span>
                <span className="font-mono text-xs text-gray-400">
                  {toFa(test.duration)}s
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
                    isSuccess
                      ? "bg-[#10b981]/10 text-[#10b981]"
                      : "bg-red-500/10 text-red-600 dark:text-red-400"
                  }`}
                >
                  {isSuccess ? (
                    <>
                      <Check size={12} /> موفق
                    </>
                  ) : (
                    <>
                      <XCircle size={12} /> ناموفق
                    </>
                  )}
                </span>
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 transition-transform dark:text-gray-500 ${
                    isOpen ? "rotate-180 bg-gray-200/50 dark:bg-[#1e1e1e]" : ""
                  }`}
                >
                  <ChevronDown size={16} />
                </span>
              </Button>

              {isOpen && (
                <div className="bg-gray-50/50 px-6 py-4 text-xs leading-relaxed text-gray-600 dark:bg-[#1e1e1e]/10 dark:text-gray-400">
                  {test.description}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
