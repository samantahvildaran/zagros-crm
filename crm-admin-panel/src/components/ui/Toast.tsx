// components/ui/Toast.tsx
"use client";

import Button from "@/components/ui/Button";
import { useEffect, useState, useCallback } from "react";
import { CheckCircle2, XCircle, AlertTriangle, Info, X } from "lucide-react";

type ToastType = "success" | "error" | "warning" | "info";

interface ToastData {
  id: string;
  type: ToastType;
  title: string;
  message?: string;
  duration?: number;
}

let addToastFn: ((toast: Omit<ToastData, "id">) => void) | null = null;

export function showToast(toast: Omit<ToastData, "id">) {
  if (addToastFn) addToastFn(toast);
}

export const toast = {
  success: (title: string, message?: string) =>
    showToast({ type: "success", title, message }),
  error: (title: string, message?: string) =>
    showToast({ type: "error", title, message, duration: 6000 }),
  warning: (title: string, message?: string) =>
    showToast({ type: "warning", title, message }),
  info: (title: string, message?: string) =>
    showToast({ type: "info", title, message }),
  danger: (title: string, message?: string) =>
    showToast({ type: "error", title, message, duration: 6000 }),
};

const icons: Record<
  ToastType,
  React.ComponentType<{ size?: number; className?: string }>
> = {
  success: CheckCircle2,
  error: XCircle,
  warning: AlertTriangle,
  info: Info,
};

const colors: Record<ToastType, string> = {
  success:
    "border-emerald-500/30 bg-[#f3faf7] text-gray-900 shadow-[0_16px_40px_-14px_rgba(16,185,129,0.4)] dark:bg-[#12201a] dark:text-white",
  error:
    "border-red-500/30 bg-[#fef5f5] text-gray-900 shadow-[0_16px_40px_-14px_rgba(239,68,68,0.4)] dark:bg-[#221416] dark:text-white",
  warning:
    "border-amber-500/30 bg-[#fffaf0] text-gray-900 shadow-[0_16px_40px_-14px_rgba(245,158,11,0.4)] dark:bg-[#221c12] dark:text-white",
  info: "border-sky-500/30 bg-[#f3f8ff] text-gray-900 shadow-[0_16px_40px_-14px_rgba(59,130,246,0.4)] dark:bg-[#121a22] dark:text-white",
};

const accentBar: Record<ToastType, string> = {
  success: "bg-emerald-500",
  error: "bg-red-500",
  warning: "bg-amber-500",
  info: "bg-sky-500",
};

const iconWrap: Record<ToastType, string> = {
  success: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
  error: "bg-red-500/15 text-red-600 dark:text-red-400",
  warning: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
  info: "bg-sky-500/15 text-sky-600 dark:text-sky-400",
};

export default function ToastContainer() {
  const [toasts, setToasts] = useState<ToastData[]>([]);

  const addToast = useCallback((item: Omit<ToastData, "id">) => {
    const id = Date.now().toString() + Math.random().toString(36).slice(2);
    setToasts((prev) => [...prev, { ...item, id }]);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  useEffect(() => {
    addToastFn = addToast;
    return () => {
      addToastFn = null;
    };
  }, [addToast]);

  useEffect(() => {
    const timers = toasts.map((t) => {
      const duration = t.duration || 4000;
      return setTimeout(() => removeToast(t.id), duration);
    });
    return () => timers.forEach(clearTimeout);
  }, [toasts, removeToast]);

  if (toasts.length === 0) return null;

  return (
    <div
      className="pointer-events-none fixed top-4 right-4 z-[9999] flex w-[min(100vw-2rem,22rem)] flex-col gap-3 sm:top-6 sm:right-6"
      dir="rtl"
    >
      {toasts.map((item) => {
        const Icon = icons[item.type];
        return (
          <div
            key={item.id}
            className={`pointer-events-auto relative animate-slide-up overflow-hidden rounded-2xl border backdrop-blur-2xl ${colors[item.type]}`}
          >
            <div
              className={`absolute inset-y-0 right-0 w-1 ${accentBar[item.type]}`}
              aria-hidden
            />
            <div className="flex items-start gap-3 p-4 pr-5">
              <div
                className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${iconWrap[item.type]}`}
              >
                <Icon size={18} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold">{item.title}</p>
                {item.message ? (
                  <p className="mt-1 text-xs leading-5 text-gray-600 dark:text-gray-400">
                    {item.message}
                  </p>
                ) : null}
              </div>
              <Button
                type="button"
                onClick={() => removeToast(item.id)}
                variant="ghost"
                size="icon"
                hideIcon
                aria-label="بستن"
                className="h-8 w-8 shrink-0 text-gray-500"
              >
                <X size={16} />
              </Button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
