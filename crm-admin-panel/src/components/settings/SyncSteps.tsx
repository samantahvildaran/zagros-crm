// components/settings/SyncSteps.tsx
"use client";

import Button from "@/components/ui/Button";
import { useState } from "react";
import { ChevronLeft, Loader2, Check, XCircle, ShieldCheck, Server } from "lucide-react";
import CustomDropdown, { DropdownOption } from "@/components/ui/CustomDropdown";

const toFa = (n: number | string) =>
  n.toString().replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[parseInt(d)]);

type StepActionState = {
  status: "idle" | "loading" | "success" | "error";
  duration?: number;
};

interface SyncStepsProps {
  isConnectionOk: boolean;
  onServerAction: (status: StepActionState) => void;
}

const serverOptions: DropdownOption[] = [
  { value: "auto", label: "انتخاب خودکار", icon: Server },
  { value: "server1", label: "سرور شماره ۱", icon: Server },
  { value: "server2", label: "سرور شماره ۲", icon: Server },
];

export default function SyncSteps({ isConnectionOk, onServerAction }: SyncStepsProps) {
  const [selectedServer, setSelectedServer] = useState("auto");
  const [serverAction, setServerAction] = useState<StepActionState>({ status: "idle" });
  const [debugAction, setDebugAction] = useState<StepActionState>({ status: "idle" });

  const runStepAction = (type: "server" | "debug") => {
    const setState = type === "server" ? setServerAction : setDebugAction;
    const start = performance.now();

    setState({ status: "loading" });

    const delay = 700 + Math.random() * 1400;
    setTimeout(() => {
      const end = performance.now();
      const duration = Number(((end - start) / 1000).toFixed(1));
      const success = Math.random() < 0.8;

      const newState = {
        status: success ? ("success" as const) : ("error" as const),
        duration,
      };
      
      setState(newState);
      if (type === "server") onServerAction(newState);
    }, delay);
  };

  return (
    <div className="grid items-stretch gap-4 xl:grid-cols-[2fr_auto_1.5fr_auto_1fr]">
      <div className="relative flex min-h-[200px] overflow-visible rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
        <div className="absolute left-4 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-gray-50 text-xl font-bold text-gray-400 dark:bg-[#1e1e1e] dark:text-gray-600">
          {toFa(1)}
        </div>
        <div className="flex flex-1 flex-col justify-center gap-4 pl-16">
          <div className="flex flex-wrap items-end gap-3">
            <Button disabled={serverAction.status === "loading"} onClick={() => runStepAction("server")} variant="primary" size="lg" hideIcon className="inline-flex h-[42px] items-center gap-2 px-6">
              {serverAction.status === "loading" && (
                <Loader2 className="h-4 w-4 animate-spin" />
              )}
              <span>ذخیره و تغییر سرور</span>
            </Button>
            <div className="w-48">
              <CustomDropdown
                options={serverOptions}
                value={selectedServer}
                onChange={setSelectedServer}
                placeholder="انتخاب سرور"
              />
            </div>
          </div>

          <p className="text-xs leading-relaxed text-gray-500 dark:text-gray-400">
            در صورت بروز مشکل در ارتباط با سرور و عدم فعال‌سازی محصولات، با
            همگام‌سازی دستی اقدام به تغییر سرور نمایید.
          </p>

          {serverAction.status === "loading" && (
            <p className="text-xs font-medium text-amber-600 dark:text-amber-400">
              در حال تست اتصال به سرور...
            </p>
          )}
          {serverAction.status === "success" && (
            <p className="text-xs font-medium text-[#10b981]">
              تست تغییر سرور با موفقیت در {toFa(serverAction.duration ?? 0)}{" "}
              ثانیه انجام شد.
            </p>
          )}
          {serverAction.status === "error" && (
            <p className="text-xs font-medium text-red-600 dark:text-red-400">
              تست تغییر سرور ناموفق بود؛ لطفاً دوباره تلاش کنید.
            </p>
          )}
        </div>
      </div>
      <div className="hidden items-center justify-center xl:flex">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-400 dark:bg-[#1e1e1e] dark:text-gray-600">
          <ChevronLeft className="h-4 w-4" />
        </div>
      </div>
      <div className="relative flex min-h-[200px] overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
        <div className="absolute left-4 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-gray-50 text-xl font-bold text-gray-400 dark:bg-[#1e1e1e] dark:text-gray-600">
          {toFa(2)}
        </div>
        <div className="flex flex-1 flex-col justify-center gap-4 pl-16">
          <Button disabled={debugAction.status === "loading"} onClick={() => runStepAction("debug")} variant="success" size="lg" hideIcon className="w-fit inline-flex items-center gap-2 px-6 py-2.5">
            {debugAction.status === "loading" && (
              <Loader2 className="h-4 w-4 animate-spin" />
            )}
            <ShieldCheck size={18} />
            <span>اشکال‌زدایی</span>
          </Button>

          <p className="text-xs leading-relaxed text-gray-500 dark:text-gray-400">
            برای رفع خطاهای احتمالی در همگام‌سازی، از ابزار اشکال‌زدایی استفاده
            کنید.
          </p>

          {debugAction.status === "success" && (
            <p className="text-xs font-medium text-[#10b981]">
              اشکال‌زدایی با موفقیت انجام شد.
            </p>
          )}
        </div>
      </div>
      <div className="hidden items-center justify-center xl:flex">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-400 dark:bg-[#1e1e1e] dark:text-gray-600">
          <ChevronLeft className="h-4 w-4" />
        </div>
      </div>
      <div
        className={`flex min-h-[200px] flex-col items-center justify-center gap-4 rounded-2xl border p-6 text-center transition-all ${
          isConnectionOk
            ? "border-emerald-200 bg-emerald-50 dark:border-emerald-900/30 dark:bg-emerald-900/10"
            : "border-red-200 bg-red-50 dark:border-red-900/30 dark:bg-red-900/10"
        }`}
      >
        <div
          className={`flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-sm dark:bg-[#161616] ${
            isConnectionOk ? "text-[#10b981]" : "text-red-500"
          }`}
        >
          {isConnectionOk ? (
            <Check size={40} strokeWidth={3} />
          ) : (
            <XCircle size={40} strokeWidth={3} />
          )}
        </div>
        <p
          className={`text-sm font-bold ${
            isConnectionOk
              ? "text-[#10b981]"
              : "text-red-600 dark:text-red-400"
          }`}
        >
          {isConnectionOk ? "اتصال با سرور برقرار است" : "اتصال برقرار نیست"}
        </p>
      </div>
    </div>
  );
}
