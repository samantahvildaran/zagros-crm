"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { CalendarClock, ChevronDown, ChevronUp, Clock3, X } from "lucide-react";

import {
  JalaliCalendarPanel,
  gregorianToJalali,
  jalaliMonthNames,
  jalaliToGregorian,
  parseJalaliDate,
} from "@/components/ui/JalaliDatePicker";

type Props = {
  value: string;
  onChange: (value: string) => void;
  label?: string;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  clearable?: boolean;
  error?: string;
  hint?: string;
  minYear?: number;
  maxYear?: number;
};

const PERSIAN_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
const ARABIC_DIGITS = "٠١٢٣٤٥٦٧٨٩";

const normalizeDigits = (value: string) =>
  String(value ?? "")
    .replace(/[۰-۹]/g, (digit) => String(PERSIAN_DIGITS.indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String(ARABIC_DIGITS.indexOf(digit)));

const toPersianDigits = (value: number | string) =>
  String(value).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)]);

const pad2 = (value: number | string) => String(value).padStart(2, "0");

function readIsoValue(value: string) {
  if (!value) {
    return {
      date: "",
      hour: "09",
      minute: "00",
    };
  }

  const parsed = new Date(value);

  if (Number.isNaN(parsed.getTime())) {
    return {
      date: "",
      hour: "09",
      minute: "00",
    };
  }

  const jalali = gregorianToJalali(
    parsed.getFullYear(),
    parsed.getMonth() + 1,
    parsed.getDate(),
  );

  return {
    date: `${jalali.year}-${pad2(jalali.month)}-${pad2(jalali.day)}`,
    hour: pad2(parsed.getHours()),
    minute: pad2(parsed.getMinutes()),
  };
}

function toIso(date: string, hour: string, minute: string) {
  const parsedDate = parseJalaliDate(date);
  if (!parsedDate) return "";

  const safeHour = Math.min(23, Math.max(0, Number(hour) || 0));
  const safeMinute = Math.min(59, Math.max(0, Number(minute) || 0));
  const gregorian = jalaliToGregorian(
    parsedDate.year,
    parsedDate.month,
    parsedDate.day,
  );

  return new Date(
    gregorian.year,
    gregorian.month - 1,
    gregorian.day,
    safeHour,
    safeMinute,
    0,
    0,
  ).toISOString();
}

function normalizeTimePart(value: string, max: number, fallback: string) {
  const raw = normalizeDigits(value).replace(/\D/g, "").slice(0, 2);

  if (!raw) return fallback;

  const number = Math.min(max, Math.max(0, Number(raw)));
  return pad2(number);
}

export default function JalaliDateTimePicker({
  value,
  onChange,
  label,
  placeholder = "انتخاب تاریخ و ساعت",
  required = false,
  disabled = false,
  clearable = false,
  error,
  hint,
  minYear = 1300,
  maxYear = 1499,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const current = useMemo(() => readIsoValue(value), [value]);
  const [open, setOpen] = useState(false);
  const [openAbove, setOpenAbove] = useState(false);
  const [hourDraft, setHourDraft] = useState(current.hour);
  const [minuteDraft, setMinuteDraft] = useState(current.minute);

  useEffect(() => {
    setHourDraft(current.hour);
    setMinuteDraft(current.minute);
  }, [current.hour, current.minute]);

  useEffect(() => {
    const close = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", escape);

    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", escape);
    };
  }, []);

  const displayValue = useMemo(() => {
    const parsed = parseJalaliDate(current.date);
    if (!parsed) return "";

    return `${toPersianDigits(parsed.day)} ${
      jalaliMonthNames[parsed.month - 1]
    } ${toPersianDigits(parsed.year)} — ${toPersianDigits(
      current.hour,
    )}:${toPersianDigits(current.minute)}`;
  }, [current.date, current.hour, current.minute]);

  const emit = (date: string, hour: string, minute: string) => {
    if (!date) {
      onChange("");
      return;
    }

    onChange(toIso(date, hour, minute));
  };

  const commitHour = () => {
    const next = normalizeTimePart(hourDraft, 23, current.hour || "09");
    setHourDraft(next);

    if (current.date) {
      emit(current.date, next, minuteDraft || current.minute);
    }
  };

  const commitMinute = () => {
    const next = normalizeTimePart(minuteDraft, 59, current.minute || "00");
    setMinuteDraft(next);

    if (current.date) {
      emit(current.date, hourDraft || current.hour, next);
    }
  };

  const stepHour = (delta: number) => {
    const base = Number(normalizeTimePart(hourDraft, 23, current.hour || "09"));
    const next = pad2((base + delta + 24) % 24);
    setHourDraft(next);

    if (current.date) {
      emit(current.date, next, minuteDraft || current.minute);
    }
  };

  const stepMinute = (delta: number) => {
    const base = Number(
      normalizeTimePart(minuteDraft, 59, current.minute || "00"),
    );
    const next = pad2((base + delta + 60) % 60);
    setMinuteDraft(next);

    if (current.date) {
      emit(current.date, hourDraft || current.hour, next);
    }
  };

  const setNow = () => {
    const now = new Date();
    onChange(now.toISOString());
    setOpen(false);
  };

  const toggle = () => {
    if (disabled) return;

    if (!open && ref.current) {
      const rect = ref.current.getBoundingClientRect();
      const below = window.innerHeight - rect.bottom;
      setOpenAbove(below < 500 && rect.top > below);
    }

    setOpen((currentOpen) => !currentOpen);
  };

  return (
    <div ref={ref} className={`relative min-w-0 ${open ? "z-[300]" : "z-0"}`}>
      {label ? (
        <label className="mb-2 block text-right text-sm font-semibold text-gray-700 dark:text-gray-300">
          {label}
          {required ? <span className="mr-1 text-red-500">*</span> : null}
        </label>
      ) : null}

      <button
        type="button"
        disabled={disabled}
        onClick={toggle}
        aria-invalid={Boolean(error) || undefined}
        className={`flex w-full items-center justify-between gap-3 rounded-xl border bg-white px-3 py-3 text-right text-sm outline-none transition-all disabled:cursor-not-allowed disabled:opacity-60 dark:bg-[#0a0a0a] ${
          error
            ? "border-red-500 focus:ring-4 focus:ring-red-500/10"
            : "border-gray-200 hover:border-gray-300 focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 dark:border-[#1e1e1e]/50 dark:hover:border-[#3a3a3a]"
        }`}
      >
        <span
          className={`truncate ${
            displayValue
              ? "text-gray-900 dark:text-white"
              : "text-gray-400 dark:text-gray-600"
          }`}
        >
          {displayValue || placeholder}
        </span>
        <CalendarClock
          size={17}
          className="shrink-0 text-gray-400 dark:text-gray-500"
        />
      </button>

      {open && !disabled ? (
        <div
          className={`absolute right-0 z-[310] w-[min(320px,calc(100vw-24px))] overflow-hidden rounded-xl border border-gray-200 bg-white shadow-2xl shadow-black/10 dark:border-[#2b2b2b] dark:bg-[#161616] dark:shadow-black/50 ${
            openAbove ? "bottom-full mb-2" : "top-full mt-2"
          }`}
        >
          <JalaliCalendarPanel
            value={current.date}
            onChange={(date) =>
              emit(
                date,
                hourDraft || current.hour,
                minuteDraft || current.minute,
              )
            }
            minYear={minYear}
            maxYear={maxYear}
            showFooter={false}
          />

          <div className="border-t border-gray-200 bg-white px-3 py-3 dark:border-[#2b2b2b] dark:bg-[#161616]">
            <div className="mb-2 flex items-center justify-between">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-gray-600 dark:text-gray-300">
                <Clock3 size={13} className="text-gray-400" />
                زمان
              </div>
              <span className="text-[10px] text-gray-400 dark:text-gray-500">
                ۲۴ ساعته
              </span>
            </div>

            <div
              dir="ltr"
              className={`flex items-center justify-center gap-2 rounded-xl border bg-gray-50 p-2 transition dark:bg-[#0f0f0f] ${
                current.date
                  ? "border-gray-200 dark:border-[#303030]"
                  : "border-gray-100 opacity-50 dark:border-[#242424]"
              }`}
            >
              <div className="flex items-center overflow-hidden rounded-lg border border-gray-200 bg-white dark:border-[#343434] dark:bg-[#161616]">
                <div className="flex flex-col border-r border-gray-200 dark:border-[#343434]">
                  <button
                    type="button"
                    disabled={!current.date}
                    onClick={() => stepHour(1)}
                    className="grid h-5 w-7 place-items-center text-gray-400 hover:bg-blue-50 hover:text-[#3b82f6] disabled:cursor-not-allowed dark:hover:bg-blue-950/20"
                  >
                    <ChevronUp size={11} />
                  </button>
                  <button
                    type="button"
                    disabled={!current.date}
                    onClick={() => stepHour(-1)}
                    className="grid h-5 w-7 place-items-center border-t border-gray-200 text-gray-400 hover:bg-blue-50 hover:text-[#3b82f6] disabled:cursor-not-allowed dark:border-[#343434] dark:hover:bg-blue-950/20"
                  >
                    <ChevronDown size={11} />
                  </button>
                </div>
                <input
                  type="text"
                  inputMode="numeric"
                  disabled={!current.date}
                  value={hourDraft}
                  onChange={(event) =>
                    setHourDraft(
                      normalizeDigits(event.target.value)
                        .replace(/\D/g, "")
                        .slice(0, 2),
                    )
                  }
                  onBlur={commitHour}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      event.preventDefault();
                      commitHour();
                    }
                  }}
                  aria-label="ساعت"
                  className="h-10 w-12 bg-transparent text-center text-sm font-bold tabular-nums text-gray-900 outline-none disabled:cursor-not-allowed dark:text-white"
                />
              </div>

              <span className="text-lg font-black text-gray-400">:</span>

              <div className="flex items-center overflow-hidden rounded-lg border border-gray-200 bg-white dark:border-[#343434] dark:bg-[#161616]">
                <input
                  type="text"
                  inputMode="numeric"
                  disabled={!current.date}
                  value={minuteDraft}
                  onChange={(event) =>
                    setMinuteDraft(
                      normalizeDigits(event.target.value)
                        .replace(/\D/g, "")
                        .slice(0, 2),
                    )
                  }
                  onBlur={commitMinute}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      event.preventDefault();
                      commitMinute();
                    }
                  }}
                  aria-label="دقیقه"
                  className="h-10 w-12 bg-transparent text-center text-sm font-bold tabular-nums text-gray-900 outline-none disabled:cursor-not-allowed dark:text-white"
                />
                <div className="flex flex-col border-l border-gray-200 dark:border-[#343434]">
                  <button
                    type="button"
                    disabled={!current.date}
                    onClick={() => stepMinute(1)}
                    className="grid h-5 w-7 place-items-center text-gray-400 hover:bg-blue-50 hover:text-[#3b82f6] disabled:cursor-not-allowed dark:hover:bg-blue-950/20"
                  >
                    <ChevronUp size={11} />
                  </button>
                  <button
                    type="button"
                    disabled={!current.date}
                    onClick={() => stepMinute(-1)}
                    className="grid h-5 w-7 place-items-center border-t border-gray-200 text-gray-400 hover:bg-blue-50 hover:text-[#3b82f6] disabled:cursor-not-allowed dark:border-[#343434] dark:hover:bg-blue-950/20"
                  >
                    <ChevronDown size={11} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-gray-200 bg-gray-50/60 px-3 py-2.5 dark:border-[#2b2b2b] dark:bg-[#111]">
            <button
              type="button"
              onClick={setNow}
              className="rounded-lg px-2.5 py-1.5 text-[11px] font-bold text-[#3b82f6] transition hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-950/20"
            >
              همین الان
            </button>

            <div className="flex items-center gap-1">
              {clearable && value ? (
                <button
                  type="button"
                  onClick={() => {
                    onChange("");
                    setOpen(false);
                  }}
                  className="grid h-8 w-8 place-items-center rounded-lg text-red-600 transition hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/20"
                  aria-label="پاک کردن تاریخ و ساعت"
                >
                  <X size={14} />
                </button>
              ) : null}

              <button
                type="button"
                disabled={!current.date}
                onClick={() => {
                  commitHour();
                  commitMinute();
                  setOpen(false);
                }}
                className="rounded-lg bg-[#3b82f6] px-3 py-1.5 text-[11px] font-bold text-white transition hover:bg-[#2563eb] disabled:cursor-not-allowed disabled:opacity-40"
              >
                تأیید
              </button>
            </div>
          </div>
        </div>
      ) : null}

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
