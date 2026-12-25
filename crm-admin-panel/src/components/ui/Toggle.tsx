// components/ui/Toggle.tsx
"use client";

import { Check } from "lucide-react";

interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  description?: string;
  disabled?: boolean;
  size?: "sm" | "md" | "lg";
}

export default function Toggle({
  checked,
  onChange,
  label,
  description,
  disabled = false,
  size = "md",
}: ToggleProps) {
  const sizes = {
    sm: {
      toggle: "w-9 h-5",
      circle: "w-3.5 h-3.5",
      translate: "translate-x-3.5",
    },
    md: {
      toggle: "w-11 h-6",
      circle: "w-4.5 h-4.5",
      translate: "translate-x-5",
    },
    lg: {
      toggle: "w-14 h-7",
      circle: "w-5.5 h-5.5",
      translate: "translate-x-7",
    },
  };

  const s = sizes[size];

  return (
    <label
      className={`flex items-center gap-3 ${disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer"}`}
      onClick={(e) => {
        if (!disabled) {
          e.preventDefault();
          onChange(!checked);
        }
      }}
    >
      {/* Toggle Switch */}
      <div
        className={`relative inline-flex flex-shrink-0 items-center rounded-full transition-all duration-200 ease-in-out ${
          checked
            ? "bg-[#3b82f6] shadow-md shadow-[#3b82f6]/30"
            : "bg-gray-300 dark:bg-gray-600"
        } ${s.toggle}`}
      >
        <span
          className={`inline-block rounded-full bg-white shadow-sm transition-transform duration-200 ease-in-out ${
            checked ? s.translate : "translate-x-0.5"
          } ${s.circle}`}
        />
      </div>

      {/* Label */}
      {label && (
        <div className="flex flex-col text-right">
          <span
            className={`text-sm font-medium ${checked ? "text-gray-900 dark:text-white" : "text-gray-600 dark:text-gray-400"}`}
          >
            {label}
          </span>
          {description && (
            <span className="text-xs text-gray-500 dark:text-gray-500">
              {description}
            </span>
          )}
        </div>
      )}
    </label>
  );
}
