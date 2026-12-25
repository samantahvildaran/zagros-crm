"use client";

import { useId } from "react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: ReactNode;
  description?: ReactNode;
  disabled?: boolean;
  className?: string;
  switchClassName?: string;
  id?: string;
  ariaLabel?: string;
}

export default function Switch({
  checked,
  onChange,
  label,
  description,
  disabled = false,
  className,
  switchClassName,
  id,
  ariaLabel,
}: SwitchProps) {
  const generatedId = useId();
  const switchId = id || generatedId;

  return (
    <div
      className={cn(
        "flex items-center justify-between gap-4",
        disabled && "opacity-60",
        className,
      )}
    >
      {label || description ? (
        <div className="min-w-0 flex-1">
          {label ? (
            <label
              htmlFor={switchId}
              className={cn(
                "block text-sm font-semibold text-gray-900 dark:text-white",
                disabled ? "cursor-not-allowed" : "cursor-pointer",
              )}
            >
              {label}
            </label>
          ) : null}

          {description ? (
            <p className="mt-1 text-xs leading-6 text-gray-500 dark:text-gray-400">
              {description}
            </p>
          ) : null}
        </div>
      ) : null}

      <button
        id={switchId}
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={
          ariaLabel || (typeof label === "string" ? label : undefined)
        }
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={cn(
          "relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border border-transparent transition-colors duration-200",
          "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#3b82f6]/20",
          checked ? "bg-[#3b82f6]" : "bg-gray-200 dark:bg-[#333333]",
          disabled
            ? "cursor-not-allowed"
            : "cursor-pointer hover:brightness-95 active:scale-[0.98]",
          switchClassName,
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            "absolute left-0.5 top-0.5 h-6 w-6 rounded-full bg-white shadow-sm ring-1 ring-black/5 transition-transform duration-200",
            checked ? "translate-x-5" : "translate-x-0",
          )}
        />
      </button>
    </div>
  );
}
