// components/ui/FieldValidation.tsx
"use client";

import { AlertTriangle, CheckCircle2, Info } from "lucide-react";

interface FieldValidationProps {
  message: string;
  show: boolean;
  type: "error" | "warning" | "success" | "info";
}

const icons = {
  error: AlertTriangle,
  warning: AlertTriangle,
  success: CheckCircle2,
  info: Info,
};

const colors = {
  error:
    "text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-900/50",
  warning:
    "text-yellow-600 dark:text-yellow-400 bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-900/50",
  success:
    "text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-900/50",
  info: "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-900/50",
};

export default function FieldValidation({
  message,
  show,
  type,
}: FieldValidationProps) {
  if (!show || !message) return null;
  const Icon = icons[type];

  return (
    <div
      className={`mt-2 flex items-center gap-2 rounded-lg border px-3 py-2 text-xs ${colors[type]}`}
    >
      <Icon size={14} className="flex-shrink-0" />
      <span>{message}</span>
    </div>
  );
}
