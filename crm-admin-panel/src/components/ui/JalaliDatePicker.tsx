"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  X,
} from "lucide-react";
import * as jalaali from "jalaali-js";
import CustomDropdown from "@/components/ui/CustomDropdown";

export interface JalaliDatePickerProps {
  value: string;
  onChange: (value: string) => void;
  label?: string;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  clearable?: boolean;
  error?: string;
  hint?: string;
  minYear?: number;
  maxYear?: number;
  closeOnSelect?: boolean;
}

export interface JalaliCalendarPanelProps {
  value: string;
  onChange: (value: string) => void;
  minYear?: number;
  maxYear?: number;
  onSelected?: () => void;
  showFooter?: boolean;
  clearable?: boolean;
}

const PERSIAN_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
const ARABIC_DIGITS = "٠١٢٣٤٥٦٧٨٩";

const normalizeDigits = (value: string) =>
  String(value ?? "")
    .replace(/[۰-۹]/g, (digit) => String(PERSIAN_DIGITS.indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String(ARABIC_DIGITS.indexOf(digit)));

const toPersianDigits = (value: number | string) =>
  String(value).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)]);

export const jalaliMonthNames = [
  "فروردین",
  "اردیبهشت",
  "خرداد",
  "تیر",
  "مرداد",
  "شهریور",
  "مهر",
  "آبان",
  "آذر",
  "دی",
  "بهمن",
  "اسفند",
] as const;

const weekDays = ["ش", "ی", "د", "س", "چ", "پ", "ج"];

export function gregorianToJalali(gy: number, gm: number, gd: number) {
  const result = jalaali.toJalaali(gy, gm, gd);
  return {
    year: result.jy,
    month: result.jm,
    day: result.jd,
  };
}

export function jalaliToGregorian(jy: number, jm: number, jd: number) {
  const result = jalaali.toGregorian(jy, jm, jd);
  return {
    year: result.gy,
    month: result.gm,
    day: result.gd,
  };
}

export const parseJalaliDate = (value: string) => {
  if (!value) return null;

  const normalized = normalizeDigits(value.trim()).replace(/\//g, "-");
  const match = normalized.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);

  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  if (!jalaali.isValidJalaaliDate(year, month, day)) {
    return null;
  }

  return { year, month, day };
};

const formatValue = (year: number, month: number, day: number) =>
  `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

const formatDisplayDate = (year: number, month: number, day: number) =>
  `${toPersianDigits(day)} ${jalaliMonthNames[month - 1]} ${toPersianDigits(
    year,
  )}`;

const todayJalali = () => {
  const now = new Date();
  return gregorianToJalali(
    now.getFullYear(),
    now.getMonth() + 1,
    now.getDate(),
  );
};

const saturdayFirstOffset = (year: number, month: number) => {
  const g = jalaliToGregorian(year, month, 1);
  const jsDay = new Date(g.year, g.month - 1, g.day).getDay();
  return (jsDay + 1) % 7;
};

type CalendarCell = {
  year: number;
  month: number;
  day: number;
  currentMonth: boolean;
};

function buildCalendarCells(year: number, month: number): CalendarCell[] {
  const offset = saturdayFirstOffset(year, month);
  const currentLength = jalaali.jalaaliMonthLength(year, month);

  let previousYear = year;
  let previousMonth = month - 1;

  if (previousMonth < 1) {
    previousMonth = 12;
    previousYear -= 1;
  }

  let nextYear = year;
  let nextMonth = month + 1;

  if (nextMonth > 12) {
    nextMonth = 1;
    nextYear += 1;
  }

  const previousLength = jalaali.jalaaliMonthLength(
    previousYear,
    previousMonth,
  );
  const cells: CalendarCell[] = [];

  for (let index = offset - 1; index >= 0; index -= 1) {
    cells.push({
      year: previousYear,
      month: previousMonth,
      day: previousLength - index,
      currentMonth: false,
    });
  }

  for (let day = 1; day <= currentLength; day += 1) {
    cells.push({
      year,
      month,
      day,
      currentMonth: true,
    });
  }

  let nextDay = 1;

  while (cells.length < 42) {
    cells.push({
      year: nextYear,
      month: nextMonth,
      day: nextDay,
      currentMonth: false,
    });
    nextDay += 1;
  }

  return cells;
}

export function JalaliCalendarPanel({
  value,
  onChange,
  minYear = 1300,
  maxYear = 1499,
  onSelected,
  showFooter = true,
  clearable = false,
}: JalaliCalendarPanelProps) {
  const today = useMemo(() => todayJalali(), []);
  const parsed = parseJalaliDate(value);

  const [viewYear, setViewYear] = useState(parsed?.year ?? today.year);
  const [viewMonth, setViewMonth] = useState(parsed?.month ?? today.month);
  const [yearDraft, setYearDraft] = useState(
    String(parsed?.year ?? today.year),
  );

  useEffect(() => {
    const next = parseJalaliDate(value);

    if (!next) return;

    setViewYear(next.year);
    setViewMonth(next.month);
    setYearDraft(String(next.year));
  }, [value]);

  const cells = useMemo(
    () => buildCalendarCells(viewYear, viewMonth),
    [viewMonth, viewYear],
  );

  const setYearSafely = (nextYear: number) => {
    const clamped = Math.min(maxYear, Math.max(minYear, nextYear));
    setViewYear(clamped);
    setYearDraft(String(clamped));
  };

  const commitYear = () => {
    const normalized = normalizeDigits(yearDraft).replace(/\D/g, "");

    if (!normalized) {
      setYearDraft(String(viewYear));
      return;
    }

    setYearSafely(Number(normalized));
  };

  const stepYear = (delta: number) => {
    const parsedDraft = Number(normalizeDigits(yearDraft));
    const base =
      Number.isFinite(parsedDraft) && parsedDraft > 0 ? parsedDraft : viewYear;

    setYearSafely(base + delta);
  };

  const goMonth = (delta: number) => {
    let nextMonth = viewMonth + delta;
    let nextYear = viewYear;

    if (nextMonth < 1) {
      nextMonth = 12;
      nextYear -= 1;
    } else if (nextMonth > 12) {
      nextMonth = 1;
      nextYear += 1;
    }

    if (nextYear < minYear || nextYear > maxYear) return;

    setViewMonth(nextMonth);
    setViewYear(nextYear);
    setYearDraft(String(nextYear));
  };

  const selectCell = (cell: CalendarCell) => {
    if (cell.year < minYear || cell.year > maxYear) return;

    onChange(formatValue(cell.year, cell.month, cell.day));
    setViewYear(cell.year);
    setViewMonth(cell.month);
    setYearDraft(String(cell.year));
    onSelected?.();
  };

  const goToday = () => {
    if (today.year < minYear || today.year > maxYear) return;

    setViewYear(today.year);
    setViewMonth(today.month);
    setYearDraft(String(today.year));
    onChange(formatValue(today.year, today.month, today.day));
    onSelected?.();
  };

  return (
    <div dir="rtl" className="min-w-0">
      <div className="flex items-center gap-1 border-b border-gray-200 bg-gray-50 px-2 py-2 dark:border-[#2b2b2b] dark:bg-[#111]">
        <button
          type="button"
          onClick={() => goMonth(-1)}
          className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-gray-500 transition hover:bg-white hover:text-[#3b82f6] dark:text-gray-400 dark:hover:bg-[#242424] dark:hover:text-blue-400"
          aria-label="ماه قبل"
        >
          <ChevronRight size={15} />
        </button>

        <div className="grid min-w-0 flex-1 grid-cols-[minmax(0,1fr)_104px] gap-2">
          <CustomDropdown
            value={String(viewMonth)}
            onChange={(value) => setViewMonth(Number(value))}
            options={jalaliMonthNames.map((month, index) => ({
              value: String(index + 1),
              label: month,
            }))}
            placeholder="انتخاب ماه"
            searchable={false}
            className="min-w-0"
          />

          <div className="relative h-10 overflow-hidden rounded-lg border border-gray-200 bg-white focus-within:border-[#3b82f6] focus-within:ring-4 focus-within:ring-[#3b82f6]/10 dark:border-[#343434] dark:bg-[#161616]">
            <input
              type="text"
              inputMode="numeric"
              dir="ltr"
              value={yearDraft}
              onChange={(event) => {
                const next = normalizeDigits(event.target.value).replace(
                  /\D/g,
                  "",
                );
                if (next.length <= 4) setYearDraft(next);
              }}
              onBlur={commitYear}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  commitYear();
                } else if (event.key === "ArrowUp") {
                  event.preventDefault();
                  stepYear(1);
                } else if (event.key === "ArrowDown") {
                  event.preventDefault();
                  stepYear(-1);
                }
              }}
              aria-label="سال شمسی"
              className="h-full w-full bg-transparent pl-7 pr-2 text-center text-xs font-bold tabular-nums text-gray-800 outline-none dark:text-gray-100"
            />

            <div className="absolute left-0 top-0 flex h-full w-7 flex-col border-r border-gray-200 dark:border-[#343434]">
              <button
                type="button"
                onClick={() => stepYear(1)}
                className="grid min-h-0 flex-1 place-items-center text-gray-400 transition hover:bg-blue-50 hover:text-[#3b82f6] dark:hover:bg-blue-950/20 dark:hover:text-blue-400"
                aria-label="افزایش سال"
              >
                <ChevronUp size={12} />
              </button>
              <button
                type="button"
                onClick={() => stepYear(-1)}
                className="grid min-h-0 flex-1 place-items-center border-t border-gray-200 text-gray-400 transition hover:bg-blue-50 hover:text-[#3b82f6] dark:border-[#343434] dark:hover:bg-blue-950/20 dark:hover:text-blue-400"
                aria-label="کاهش سال"
              >
                <ChevronDown size={12} />
              </button>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => goMonth(1)}
          className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-gray-500 transition hover:bg-white hover:text-[#3b82f6] dark:text-gray-400 dark:hover:bg-[#242424] dark:hover:text-blue-400"
          aria-label="ماه بعد"
        >
          <ChevronLeft size={15} />
        </button>
      </div>

      <div className="grid grid-cols-7 border-b border-gray-200 bg-gray-50/60 dark:border-[#2b2b2b] dark:bg-[#101010]">
        {weekDays.map((day) => (
          <div
            key={day}
            className="grid h-8 place-items-center text-[10px] font-bold text-gray-400 dark:text-gray-500"
          >
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 px-1.5 py-1.5">
        {cells.map((cell, index) => {
          const selected =
            parsed?.year === cell.year &&
            parsed?.month === cell.month &&
            parsed?.day === cell.day;

          const isToday =
            today.year === cell.year &&
            today.month === cell.month &&
            today.day === cell.day;

          return (
            <button
              key={`${cell.year}-${cell.month}-${cell.day}-${index}`}
              type="button"
              onClick={() => selectCell(cell)}
              className={`mx-auto my-0.5 grid h-9 w-9 place-items-center rounded-lg text-xs font-medium transition ${
                selected
                  ? "bg-[#3b82f6] text-white shadow-sm shadow-blue-500/25"
                  : isToday
                    ? "ring-1 ring-inset ring-[#3b82f6]/50 text-[#3b82f6] dark:text-blue-400"
                    : cell.currentMonth
                      ? "text-gray-800 hover:bg-blue-50 hover:text-[#2563eb] dark:text-gray-200 dark:hover:bg-blue-950/25 dark:hover:text-blue-300"
                      : "text-gray-300 hover:bg-gray-50 dark:text-gray-600 dark:hover:bg-[#202020]"
              }`}
            >
              {toPersianDigits(cell.day)}
            </button>
          );
        })}
      </div>

      {showFooter ? (
        <div className="flex items-center justify-between border-t border-gray-200 bg-gray-50/50 px-2.5 py-2 dark:border-[#2b2b2b] dark:bg-[#111]">
          <button
            type="button"
            onClick={goToday}
            className="rounded-lg px-2.5 py-1.5 text-[11px] font-bold text-[#3b82f6] transition hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-950/20"
          >
            امروز
          </button>

          {clearable && value ? (
            <button
              type="button"
              onClick={() => {
                onChange("");
                onSelected?.();
              }}
              className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[11px] font-bold text-red-600 transition hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/20"
            >
              <X size={12} />
              پاک کردن
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

export default function JalaliDatePicker({
  value,
  onChange,
  label,
  placeholder = "انتخاب تاریخ",
  disabled = false,
  required = false,
  clearable = false,
  error,
  hint,
  minYear = 1300,
  maxYear = 1499,
  closeOnSelect = true,
}: JalaliDatePickerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [openAbove, setOpenAbove] = useState(false);

  const parsed = parseJalaliDate(value);
  const displayValue = parsed
    ? formatDisplayDate(parsed.year, parsed.month, parsed.day)
    : "";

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

  const toggle = () => {
    if (disabled) return;

    if (!open && ref.current) {
      const rect = ref.current.getBoundingClientRect();
      const below = window.innerHeight - rect.bottom;
      setOpenAbove(below < 390 && rect.top > below);
    }

    setOpen((current) => !current);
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
            ? "border-red-500 text-gray-900 focus:ring-4 focus:ring-red-500/10 dark:text-white"
            : "border-gray-200 text-gray-900 hover:border-gray-300 focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 dark:border-[#1e1e1e]/50 dark:text-white dark:hover:border-[#3a3a3a]"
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
        <Calendar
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
            value={value}
            onChange={onChange}
            minYear={minYear}
            maxYear={maxYear}
            clearable={clearable}
            onSelected={closeOnSelect ? () => setOpen(false) : undefined}
          />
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
