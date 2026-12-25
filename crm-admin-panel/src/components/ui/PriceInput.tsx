// components/ui/PriceInput.tsx
"use client";

import React, { useState, useEffect } from "react";

interface PriceInputProps {
  value: number | string;
  onChange: (value: string) => void;
  className?: string;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  label?: string;
  icon?: React.ReactNode;
  error?: string;
  hint?: string;
}

export function formatPrice(price: number | string): string {
  if (!price || price === "0") return "";
  const num =
    typeof price === "string" ? parseInt(unformatPrice(price), 10) : price;
  if (!num || isNaN(num)) return "";
  return num.toLocaleString("en-US");
}

function normalizeDigits(value: string): string {
  return value
    .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)));
}

export function unformatPrice(formatted: string): string {
  return normalizeDigits(formatted).replace(/\D/g, "");
}

export default function PriceInput({
  value,
  onChange,
  className = "",
  placeholder = "0",
  disabled = false,
  required = false,
  label,
  icon,
  error,
  hint,
}: PriceInputProps) {
  const getDisplayValue = () => {
    if (!value || value === "0" || value === 0) return "";
    const num =
      typeof value === "string" ? parseInt(unformatPrice(value), 10) : value;
    if (!num || isNaN(num)) return "";
    return num.toLocaleString("en-US");
  };

  const [displayValue, setDisplayValue] = useState(getDisplayValue());

  useEffect(() => {
    setDisplayValue(getDisplayValue());
  }, [value]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    // ارقام فارسی/عربی را نیز به عدد انگلیسی تبدیل می‌کنیم.
    const digits = unformatPrice(raw);

    if (digits === "") {
      setDisplayValue("");
      onChange("0");
      return;
    }

    const num = parseInt(digits, 10);
    const formatted = num.toLocaleString("en-US");
    setDisplayValue(formatted);
    onChange(String(num));
  };

  return (
    <div>
      {label && (
        <label className="mb-2 flex items-end justify-between gap-2 text-right text-sm font-semibold text-gray-700 dark:text-gray-300">
          <span>
            {label.replace(/\s*\(ریال\)/g, "")}{" "}
            {required && <span className="text-red-500">*</span>}
          </span>
          <span className="text-[10px] font-medium text-gray-400 dark:text-gray-500">
            ریال
          </span>
        </label>
      )}
      {!label && (
        <div className="mb-1 text-center text-[10px] font-medium leading-none text-gray-400 dark:text-gray-500">
          ریال
        </div>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
            {icon}
          </div>
        )}
        <input
          type="text"
          inputMode="numeric"
          value={displayValue}
          onChange={handleChange}
          aria-invalid={Boolean(error) || undefined}
          className={`w-full rounded-xl border ${error ? "border-red-500 focus:border-red-500 focus:ring-red-500/10 dark:border-red-500" : "border-gray-200 focus:border-[#3b82f6] focus:ring-[#3b82f6]/10 dark:border-[#1e1e1e]/50"} bg-white py-3 ${label ? "text-right placeholder:text-right" : "text-center placeholder:text-center"} text-sm tabular-nums text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:ring-4 dark:bg-[#0a0a0a] dark:text-white dark:placeholder:text-gray-600 ${icon ? "pr-10" : "pr-4"} pl-4 ${className}`}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          autoComplete="off"
          dir="ltr"
          style={{ textAlign: label ? "right" : "center" }}
        />
      </div>
      {error ? (
        <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">{error}</p>
      ) : hint ? (
        <p className="mt-1.5 text-xs text-gray-500 dark:text-gray-400">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
