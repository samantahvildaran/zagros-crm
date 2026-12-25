// components/ui/Checkbox.tsx
"use client";

import { Check } from "lucide-react";

interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  description?: string;
  disabled?: boolean;
  size?: "sm" | "md";
}

export default function Checkbox({
  checked,
  onChange,
  label,
  description,
  disabled = false,
  size = "md",
}: CheckboxProps) {
  const sizes = {
    sm: "w-4 h-4",
    md: "w-5 h-5",
  };

  return (
    <label
      className={`flex cursor-pointer items-start gap-3 rounded-xl p-3 transition-all ${
        disabled
          ? "cursor-not-allowed opacity-60"
          : "hover:bg-gray-50 dark:hover:bg-[#1e1e1e]"
      }`}
      onClick={(e) => {
        if (!disabled) {
          e.preventDefault();
          onChange(!checked);
        }
      }}
    >
      <div
        className={`flex flex-shrink-0 items-center justify-center rounded-md border-2 transition-all mt-0.5 ${
          checked
            ? "border-[#3b82f6] bg-[#3b82f6] shadow-sm shadow-[#3b82f6]/20"
            : "border-gray-300 bg-white dark:border-gray-600 dark:bg-[#0a0a0a]"
        } ${sizes[size]}`}
      >
        {checked && (
          <Check
            size={size === "sm" ? 10 : 12}
            className="text-white"
            strokeWidth={3}
          />
        )}
      </div>
      {label && (
        <div className="flex flex-col text-right">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {label}
          </span>
          {description && (
            <span className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">
              {description}
            </span>
          )}
        </div>
      )}
    </label>
  );
}
