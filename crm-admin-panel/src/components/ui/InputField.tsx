"use client";

import type React from "react";

interface InputFieldProps
  extends Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    "value" | "onChange"
  > {
  label: string;
  required?: boolean;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  isValidated?: boolean;
  validationText?: string;
  error?: string;
  hint?: string;
}

export default function InputField({
  label,
  required,
  value,
  onChange,
  placeholder,
  disabled,
  dir = "rtl",
  readOnly,
  isValidated,
  validationText,
  type = "text",
  className = "",
  maxLength,
  error,
  hint,
  id,
  ...props
}: InputFieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className={`mb-2 block text-right text-sm font-semibold ${error
            ? "text-red-600 dark:text-red-400"
            : "text-gray-700 dark:text-gray-300"
          }`}
      >
        {label} {required && <span className="text-red-500">*</span>}
        {isValidated && validationText && !error && (
          <span className="mr-2 text-xs text-green-600">{validationText}</span>
        )}
      </label>

      <input
        {...props}
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        readOnly={readOnly}
        maxLength={maxLength}
        dir={dir}
        aria-invalid={Boolean(error) || undefined}
        className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-gray-900 shadow-sm outline-none transition-all placeholder:text-gray-400 hover:border-gray-400 focus:ring-4 disabled:opacity-60 dark:bg-[#101010] dark:text-gray-100 dark:shadow-black/20 dark:placeholder:text-gray-500 ${error
            ? "border-red-400 focus:border-red-500 focus:ring-red-500/10 dark:border-red-500/60"
            : "border-gray-300 focus:border-[#3b82f6] focus:ring-[#3b82f6]/15 dark:border-[#414141] dark:hover:border-[#565656] dark:focus:border-[#3b82f6] dark:focus:ring-[#3b82f6]/20"
          } ${readOnly ? "cursor-not-allowed bg-gray-100" : ""} ${className}`}
      />

      {error ? (
        <p className="mt-1 text-xs leading-5 text-red-600 dark:text-red-400">
          {error}
        </p>
      ) : hint ? (
        <p className="mt-1 text-xs leading-5 text-gray-500 dark:text-gray-400">
          {hint}
        </p>
      ) : null}

      {typeof maxLength === "number" && !error && (
        <div
          dir="ltr"
          className="mt-1 px-1 text-left text-[10px] tabular-nums text-gray-400"
        >
          {value.length}/{maxLength}
        </div>
      )}
    </div>
  );
}
