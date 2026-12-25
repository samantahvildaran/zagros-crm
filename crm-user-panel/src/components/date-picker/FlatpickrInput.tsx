import flatpickr from "flatpickr";
import type { Instance } from "flatpickr/dist/types/instance";
import type { DateOption, Options } from "flatpickr/dist/types/options";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type InputHTMLAttributes,
  type MouseEvent as ReactMouseEvent,
} from "react";
import { createPortal } from "react-dom";
import Select from "../select/Select";
import WheelTimeInput, { normalizeDigits, type WheelTimeInputProps } from "../time-picker/WheelTimeInput";

export type PickerValue = DateOption | DateOption[] | null;

export type JalaliRangePreset = {
  label: string;
  range: () => [Date, Date];
};

export interface FlatpickrInputProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "value" | "defaultValue" | "onChange" | "type"
> {
  options: Options;
  value?: PickerValue;
  defaultValue?: PickerValue;
  valueFormat?: string;
  onChange?: (dates: Date[], dateStr: string, instance: Instance) => void;
  onReady?: (instance: Instance) => void;
  calendar?: "jalali" | "gregorian";
  jalaliPresets?: JalaliRangePreset[];
}

const BASE_OPTIONS: Options = { disableMobile: true, monthSelectorType: "static" };
const PERSIAN_MONTHS = [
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
];
const WEEKDAYS = ["ش", "ی", "د", "س", "چ", "پ", "ج"];
const DAY_MS = 86_400_000;
const PERSIAN_MONTH_OPTIONS = PERSIAN_MONTHS.map((label, index) => ({
  value: String(index + 1),
  label,
}));

const persianPartsFormatter = new Intl.DateTimeFormat("en-US-u-ca-persian", {
  year: "numeric",
  month: "numeric",
  day: "numeric",
});

const serializeOptions = (options: Options) =>
  JSON.stringify(options, (_key, value) => (typeof value === "function" ? String(value) : value));

const toList = (value: PickerValue) => (Array.isArray(value) ? value : value === null ? [] : [value]);

const startOfDay = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());
const sameDay = (a: Date, b: Date) => startOfDay(a).getTime() === startOfDay(b).getTime();
const addDays = (date: Date, days: number) => {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
};

const getPersianParts = (date: Date) => {
  const parts = persianPartsFormatter.formatToParts(date);
  const read = (type: Intl.DateTimeFormatPartTypes) =>
    Number(parts.find((part) => part.type === type)?.value ?? 0);
  return { year: read("year"), month: read("month"), day: read("day") };
};

const getPersianMonthStart = (date: Date) => {
  const normalized = startOfDay(date);
  const { day } = getPersianParts(normalized);
  return addDays(normalized, -(day - 1));
};

const previousPersianMonth = (date: Date) => getPersianMonthStart(addDays(getPersianMonthStart(date), -1));
const nextPersianMonth = (date: Date) => getPersianMonthStart(addDays(getPersianMonthStart(date), 32));

const getPersianMonthStartFromParts = (year: number, month: number) => {
  if (!Number.isInteger(year) || year <= 0 || !Number.isInteger(month) || month < 1 || month > 12) {
    return undefined;
  }

  // 1 Farvardin is always around March 20/21 in Gregorian. Finding it from
  // Intl keeps the picker dependency-free while allowing a directly typed year.
  const gregorianYear = year + 621;
  let farvardinStart: Date | undefined;
  for (let day = 16; day <= 24; day += 1) {
    const candidate = startOfDay(new Date(gregorianYear, 2, day));
    const parts = getPersianParts(candidate);
    if (parts.year === year && parts.month === 1 && parts.day === 1) {
      farvardinStart = candidate;
      break;
    }
  }
  if (!farvardinStart) return undefined;

  const offset = month <= 6 ? (month - 1) * 31 : 186 + (month - 7) * 30;
  return addDays(farvardinStart, offset);
};

const shiftPersianMonths = (date: Date, amount: number) => {
  let result = getPersianMonthStart(date);
  if (!amount) return result;

  const step = amount > 0 ? 1 : -1;
  for (let index = 0; index < Math.abs(amount); index += 1) {
    result = step > 0 ? nextPersianMonth(result) : previousPersianMonth(result);
  }
  return result;
};

const faDigits = (value: number | string) =>
  String(value).replace(/\d/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)]);
const pad2 = (value: number) => String(value).padStart(2, "0");

const formatPersianDate = (date: Date) => {
  const { year, month, day } = getPersianParts(date);
  return faDigits(`${year}/${pad2(month)}/${pad2(day)}`);
};

const parseDateOption = (value: DateOption, format?: string): Date | undefined => {
  if (value instanceof Date) return Number.isNaN(value.getTime()) ? undefined : new Date(value);
  if (typeof value === "number") {
    const parsed = new Date(value);
    return Number.isNaN(parsed.getTime()) ? undefined : parsed;
  }
  if (typeof value === "string") {
    if (value === "today") return new Date();
    const parsed = flatpickr.parseDate(value, format);
    if (parsed && !Number.isNaN(parsed.getTime())) return parsed;
    const native = new Date(value);
    return Number.isNaN(native.getTime()) ? undefined : native;
  }
  return undefined;
};

const parsePickerValue = (value: PickerValue, format?: string) =>
  toList(value)
    .map((item) => parseDateOption(item, format))
    .filter((date): date is Date => Boolean(date));

const normalizeHook = (hook: unknown): Array<(...args: any[]) => void> => {
  if (!hook) return [];
  return (Array.isArray(hook) ? hook : [hook]).filter((item): item is (...args: any[]) => void => typeof item === "function");
};

const isDateDisabled = (date: Date, options: Options, parseFormat?: string) => {
  const day = startOfDay(date).getTime();
  const min = options.minDate ? parseDateOption(options.minDate, parseFormat) : undefined;
  const max = options.maxDate ? parseDateOption(options.maxDate, parseFormat) : undefined;
  if (min && day < startOfDay(min).getTime()) return true;
  if (max && day > startOfDay(max).getTime()) return true;

  const rules = Array.isArray(options.disable) ? options.disable : [];
  return rules.some((rule: any) => {
    if (typeof rule === "function") return Boolean(rule(date));
    if (rule && typeof rule === "object" && "from" in rule && "to" in rule) {
      const from = parseDateOption(rule.from, parseFormat);
      const to = parseDateOption(rule.to, parseFormat);
      return Boolean(from && to && day >= startOfDay(from).getTime() && day <= startOfDay(to).getTime());
    }
    const exact = parseDateOption(rule, parseFormat);
    return Boolean(exact && sameDay(exact, date));
  });
};

const GregorianFlatpickrInput = ({
  options,
  value,
  defaultValue,
  valueFormat,
  onChange,
  onReady,
  className,
  calendar: _calendar,
  jalaliPresets: _jalaliPresets,
  ...inputProps
}: FlatpickrInputProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const instanceRef = useRef<Instance | null>(null);
  const latest = useRef({ options, value, defaultValue, valueFormat, onChange, onReady });

  useEffect(() => {
    latest.current = { options, value, defaultValue, valueFormat, onChange, onReady };
  });

  const optionsKey = serializeOptions(options);

  useEffect(() => {
    const input = inputRef.current;
    if (!input) return;
    const { options: config, value: selected, defaultValue: initial, valueFormat: format } = latest.current;
    const startValue = selected !== undefined ? selected : initial;
    const defaultDate = startValue == null ? undefined : parsePickerValue(startValue, format ?? config.dateFormat);

    const instance = flatpickr(input, {
      ...BASE_OPTIONS,
      ...config,
      defaultDate,
      onChange: (dates, dateStr, fp) => latest.current.onChange?.(dates, dateStr, fp),
      onReady: (_dates, _dateStr, fp) => latest.current.onReady?.(fp),
    });
    instanceRef.current = instance;

    return () => {
      instance.destroy();
      instanceRef.current = null;
    };
  }, [optionsKey]);

  useEffect(() => {
    const instance = instanceRef.current;
    if (!instance || value === undefined) return;
    const next = parsePickerValue(value, valueFormat ?? instance.config.dateFormat);
    const current = instance.selectedDates;
    const changed =
      next.length !== current.length || next.some((date, index) => date.getTime() !== current[index].getTime());
    if (changed) instance.setDate(next, false);
  }, [value, valueFormat]);

  return (
    <input
      ref={inputRef}
      type="text"
      className={className ? `${className} flatpickr-input` : "flatpickr-input"}
      {...inputProps}
    />
  );
};

/** Time-only fields share the same editable/wheel UI in every live form. */
const TimeOnlyFlatpickrInput = ({
  options,
  value,
  defaultValue,
  valueFormat,
  onChange,
  onReady,
  calendar: _calendar,
  jalaliPresets: _jalaliPresets,
  ...inputProps
}: FlatpickrInputProps) => {
  const currentProps = useRef({ options, onChange, onReady });
  currentProps.current = { options, onChange, onReady };
  const format = valueFormat ?? options.dateFormat ?? "H:i";
  const resolve = (input: PickerValue | undefined): string => {
    if (input == null || input === "") return "";
    const parsed = parsePickerValue(input, format)[0];
    return parsed ? `${pad2(parsed.getHours())}:${pad2(parsed.getMinutes())}` : "";
  };
  const [localValue, setLocalValue] = useState(() => resolve(value === undefined ? defaultValue : value));
  const ready = useRef(false);
  const instanceRef = useRef<Instance | null>(null);
  const update = (next: string, shouldNotify = true) => {
    setLocalValue(next);
    const dates = next ? [new Date()] : [];
    if (dates[0]) {
      const [hours, minutes] = next.split(":").map(Number);
      dates[0].setHours(hours, minutes, 0, 0);
    }
    if (instanceRef.current) (instanceRef.current as any).selectedDates = dates;
    if (!shouldNotify || !instanceRef.current) return;
    const str = dates.map((date) => flatpickr.formatDate(date, currentProps.current.options.dateFormat ?? "H:i")).join("");
    currentProps.current.onChange?.(dates, str, instanceRef.current);
    normalizeHook(currentProps.current.options.onChange).forEach((hook) => hook(dates, str, instanceRef.current));
  };

  if (!instanceRef.current) {
    instanceRef.current = {
      selectedDates: [],
      config: { conjunction: (options.conjunction as string | undefined) ?? ", ", onChange: [] },
      l10n: { rangeSeparator: " to " },
      formatDate: (date: Date, pattern: string) => flatpickr.formatDate(date, pattern),
      parseDate: (text: string, pattern: string) => flatpickr.parseDate(text, pattern),
      setDate: (date: PickerValue, triggerChange = false) => {
        update(resolve(date), Boolean(triggerChange));
      },
      clear: (triggerChange = true) => update("", Boolean(triggerChange)),
    } as unknown as Instance;
  }

  useEffect(() => {
    const next = resolve(value === undefined ? defaultValue : value);
    if (value !== undefined || defaultValue !== undefined) update(next, false);
  }, [value, format]);

  useEffect(() => {
    if (!ready.current && instanceRef.current) {
      ready.current = true;
      onReady?.(instanceRef.current);
    }
  }, [onReady]);

  const wheelProps: WheelTimeInputProps = {
    ...inputProps,
    value: localValue,
    use24Hours: options.time_24hr !== false && !/[hK]/.test(String(options.dateFormat ?? "H:i")),
    minTime: options.minTime == null ? undefined : normalizeDigits(String(options.minTime)),
    maxTime: options.maxTime == null ? undefined : normalizeDigits(String(options.maxTime)),
    onValueChange: (time) => update(time),
    className: inputProps.className ? `${inputProps.className} flatpickr-input` : "flatpickr-input",
  };
  return <WheelTimeInput {...wheelProps} />;
};

const JalaliFlatpickrInput = ({
  options,
  value,
  defaultValue,
  valueFormat,
  onChange,
  onReady,
  className,
  jalaliPresets = [],
  calendar: _calendar,
  disabled,
  ...inputProps
}: FlatpickrInputProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const calendarRef = useRef<HTMLDivElement>(null);
  const readyCalled = useRef(false);
  const latest = useRef({ options, value, defaultValue, valueFormat, onChange, onReady });
  const parseFormat = valueFormat ?? options.dateFormat;
  const initial = value !== undefined ? value : defaultValue;
  const [selectedDates, setSelectedDates] = useState<Date[]>(() => parsePickerValue(initial ?? null, parseFormat));
  const [monthStart, setMonthStart] = useState<Date>(() =>
    getPersianMonthStart(parsePickerValue(initial ?? null, parseFormat)[0] ?? new Date()),
  );
  const [open, setOpen] = useState(Boolean(options.inline));
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const fakeRef = useRef<Instance | null>(null);

  useEffect(() => {
    latest.current = { options, value, defaultValue, valueFormat, onChange, onReady };
  });

  const mode = options.mode ?? "single";
  const showMonths = Math.max(1, Math.min(Number(options.showMonths ?? 1), 2));
  const enableTime = Boolean(options.enableTime);
  const isInline = Boolean(options.inline);
  const formatCallbackValue = (dates: Date[]) => {
    const format = options.dateFormat || "Y-m-d";
    const labels = dates.map((date) => flatpickr.formatDate(date, format));
    if (mode === "range") return labels.join(" to ");
    return labels.join((options.conjunction as string | undefined) ?? ", ");
  };

  const runOptionHooks = (key: "onOpen" | "onClose" | "onChange", dates: Date[]) => {
    normalizeHook((options as any)[key]).forEach((hook) => {
      hook(dates, formatCallbackValue(dates), fakeRef.current);
    });
  };

  const commit = (next: Date[], notify = true) => {
    setSelectedDates(next);
    if (fakeRef.current) (fakeRef.current as any).selectedDates = next;
    if (notify && fakeRef.current) {
      const dateStr = formatCallbackValue(next);
      latest.current.onChange?.(next, dateStr, fakeRef.current);
      runOptionHooks("onChange", next);
      const configHooks = ((fakeRef.current as any).config?.onChange ?? []) as Array<() => void>;
      configHooks.forEach((hook) => hook());
    }
  };

  const updatePosition = () => {
    if (isInline || typeof window === "undefined") return;
    const fake = fakeRef.current as any;
    const anchor = (fake?._positionElement as HTMLElement | undefined) ?? inputRef.current;
    if (!anchor) return;
    const rect = anchor.getBoundingClientRect();
    const baseWidth = showMonths > 1 ? 640 : 310;
    const estimatedWidth = Math.min(window.innerWidth - 16, baseWidth + (jalaliPresets.length ? 145 : 0));
    const estimatedHeight = 390;
    const rtl = document.documentElement.dir === "rtl" || getComputedStyle(anchor).direction === "rtl";
    let left = rtl ? rect.right - estimatedWidth : rect.left;
    left = Math.max(8, Math.min(left, window.innerWidth - estimatedWidth - 8));
    let top = rect.bottom + 8;
    if (top + estimatedHeight > window.innerHeight - 8) top = Math.max(8, rect.top - estimatedHeight - 8);
    setPosition({ top, left });
  };

  const openPicker = () => {
    if (disabled || isInline) return;
    updatePosition();
    setOpen(true);
    runOptionHooks("onOpen", selectedDates);
    const configHooks = (((fakeRef.current as any)?.config?.onOpen ?? []) as Array<() => void>);
    configHooks.forEach((hook) => hook());
  };

  const closePicker = () => {
    if (isInline) return;
    setOpen(false);
    runOptionHooks("onClose", selectedDates);
  };

  if (!fakeRef.current) {
    fakeRef.current = {
      selectedDates,
      config: {
        onChange: [],
        onOpen: [],
        conjunction: (options.conjunction as string | undefined) ?? ", ",
      },
      l10n: { rangeSeparator: " to " },
      open: openPicker,
      close: closePicker,
      setDate: (date: any, triggerChange = false) => {
        const next = parsePickerValue(date as PickerValue, parseFormat);
        commit(next, Boolean(triggerChange));
        if (next[0]) setMonthStart(getPersianMonthStart(next[0]));
      },
      clear: (triggerChange = true) => commit([], Boolean(triggerChange)),
      formatDate: (date: Date, format: string) => flatpickr.formatDate(date, format),
      parseDate: (date: string, format: string) => flatpickr.parseDate(date, format),
      calendarContainer: null as any,
      _positionElement: undefined,
    } as unknown as Instance;
  }

  useEffect(() => {
    const fake = fakeRef.current as any;
    if (!fake) return;
    fake.selectedDates = selectedDates;
    fake.open = openPicker;
    fake.close = closePicker;
    fake.calendarContainer = calendarRef.current;
  });

  useEffect(() => {
    if (value === undefined) return;
    const next = parsePickerValue(value, parseFormat);
    const changed =
      next.length !== selectedDates.length || next.some((date, index) => date.getTime() !== selectedDates[index]?.getTime());
    if (changed) {
      setSelectedDates(next);
      if (next[0]) setMonthStart(getPersianMonthStart(next[0]));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, parseFormat]);

  useEffect(() => {
    if (readyCalled.current || !calendarRef.current || !fakeRef.current) return;
    readyCalled.current = true;
    (fakeRef.current as any).calendarContainer = calendarRef.current;
    onReady?.(fakeRef.current);
  }, [onReady]);

  useEffect(() => {
    if (!open || isInline) return;
    updatePosition();
    const onPointer = (event: MouseEvent) => {
      const target = event.target as Node;
      const targetElement = target instanceof Element ? target : null;
      const fake = fakeRef.current as any;
      const anchor = (fake?._positionElement as HTMLElement | undefined) ?? inputRef.current;
      if (
        calendarRef.current?.contains(target) ||
        inputRef.current?.contains(target) ||
        anchor?.contains(target) ||
        targetElement?.closest(".dc-select__menu-portal, [data-time-wheel-popup]")
      ) {
        return;
      }
      closePicker();
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closePicker();
    };
    const onViewport = () => updatePosition();
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onViewport);
    window.addEventListener("scroll", onViewport, true);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onViewport);
      window.removeEventListener("scroll", onViewport, true);
    };
  });

  const pickDate = (date: Date) => {
    if (isDateDisabled(date, options, parseFormat)) return;
    const picked = new Date(date);
    const currentTime = selectedDates[selectedDates.length - 1] ?? new Date();
    if (enableTime) picked.setHours(currentTime.getHours(), currentTime.getMinutes(), 0, 0);

    if (mode === "range") {
      if (selectedDates.length !== 1) {
        commit([picked]);
        return;
      }
      const ordered = picked.getTime() < selectedDates[0].getTime() ? [picked, selectedDates[0]] : [selectedDates[0], picked];
      commit(ordered);
      if (!enableTime) closePicker();
      return;
    }

    if (mode === "multiple") {
      const exists = selectedDates.some((item) => sameDay(item, picked));
      commit(exists ? selectedDates.filter((item) => !sameDay(item, picked)) : [...selectedDates, picked]);
      return;
    }

    commit([picked]);
    if (!enableTime) closePicker();
  };

  const setTime = (value: string) => {
    if (!selectedDates.length) return;
    const [hours, minutes] = value.split(":").map(Number);
    const next = selectedDates.map((date, index) => {
      if (index !== selectedDates.length - 1) return date;
      const updated = new Date(date);
      updated.setHours(hours || 0, minutes || 0, 0, 0);
      return updated;
    });
    commit(next);
  };

  const displayValue = useMemo(() => {
    if (!selectedDates.length) return "";
    const labels = selectedDates.map((date) => {
      const dateLabel = formatPersianDate(date);
      if (!enableTime) return dateLabel;
      const time = `${pad2(date.getHours())}:${pad2(date.getMinutes())}`;
      return `${dateLabel} - ${faDigits(time)}`;
    });
    return mode === "range" ? labels.join(" تا ") : labels.join("، ");
  }, [enableTime, mode, selectedDates]);

  const months = useMemo(() => {
    const rows = [monthStart];
    if (showMonths > 1) rows.push(nextPersianMonth(monthStart));
    return rows;
  }, [monthStart, showMonths]);

  const renderMonth = (start: Date, monthIndex: number) => {
    const parts = getPersianParts(start);
    const next = nextPersianMonth(start);
    const daysInMonth = Math.round((startOfDay(next).getTime() - startOfDay(start).getTime()) / DAY_MS);
    const offset = (start.getDay() + 1) % 7;
    const cells = Array.from({ length: 42 }, (_, index) => {
      const day = index - offset + 1;
      return day >= 1 && day <= daysInMonth ? addDays(start, day - 1) : null;
    });
    const today = new Date();
    const rangeStart = selectedDates[0] ? startOfDay(selectedDates[0]).getTime() : 0;
    const rangeEnd = selectedDates[1] ? startOfDay(selectedDates[1]).getTime() : 0;

    return (
      <section key={`${parts.year}-${parts.month}`} className="min-w-0 flex-1 p-3">
        <div dir="ltr" className="mb-3 grid grid-cols-[32px_minmax(0,1fr)_32px] items-center gap-2">
          <button
            type="button"
            onClick={() => setMonthStart(nextPersianMonth(monthStart))}
            className={[
              "grid h-8 w-8 place-items-center rounded-lg text-[var(--text-secondary)] transition hover:bg-[var(--surface-sunken)] hover:text-[var(--color-primary-600)]",
              monthIndex === months.length - 1 ? "" : "invisible",
            ].join(" ")}
            aria-label="ماه بعد"
            title="ماه بعد"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>

          <div dir="rtl" className="flex min-w-0 items-center justify-center gap-1.5">
            <div className="w-[124px]">
              <Select
                inputId={`jalali-month-${monthIndex}`}
                aria-label="انتخاب ماه"
                options={PERSIAN_MONTH_OPTIONS}
                value={String(parts.month)}
                onChange={(value) => {
                  const targetMonth = Number(value);
                  if (!targetMonth) return;
                  const selectedMonthStart = getPersianMonthStartFromParts(parts.year, targetMonth);
                  if (!selectedMonthStart) return;
                  setMonthStart(shiftPersianMonths(selectedMonthStart, -monthIndex));
                }}
                isSearchable={false}
                isClearable={false}
                className="text-[11px]"
              />
            </div>

            <input
              key={`jalali-year-${monthIndex}-${parts.year}`}
              type="number"
              inputMode="numeric"
              defaultValue={parts.year}
              aria-label="سال شمسی"
              onKeyDown={(event) => {
                if (event.key === "Enter") event.currentTarget.blur();
              }}
              onBlur={(event) => {
                const targetYear = Number(event.currentTarget.value);
                const selectedMonthStart = getPersianMonthStartFromParts(targetYear, parts.month);
                if (!selectedMonthStart) {
                  event.currentTarget.value = String(parts.year);
                  return;
                }
                setMonthStart(shiftPersianMonths(selectedMonthStart, -monthIndex));
              }}
              className="h-[38px] w-[88px] rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-raised)] px-2 text-center text-[12px] font-black tabular-nums text-[var(--text-primary)] outline-none transition [appearance:textfield] hover:border-[var(--color-primary-300)] focus:border-[var(--color-primary-400)] focus:ring-2 focus:ring-[color-mix(in_oklab,var(--color-primary-500)_14%,transparent)] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
            />
          </div>

          <button
            type="button"
            onClick={() => setMonthStart(previousPersianMonth(monthStart))}
            className={[
              "grid h-8 w-8 place-items-center rounded-lg text-[var(--text-secondary)] transition hover:bg-[var(--surface-sunken)] hover:text-[var(--color-primary-600)]",
              monthIndex === 0 ? "" : "invisible",
            ].join(" ")}
            aria-label="ماه قبل"
            title="ماه قبل"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>

        <div className="mb-1 grid grid-cols-7 text-center">
          {WEEKDAYS.map((weekday) => (
            <div key={weekday} className="py-1.5 text-[10px] font-bold text-[var(--text-tertiary)]">
              {weekday}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {cells.map((date, index) => {
            if (!date) return <span key={`empty-${index}`} className="h-9" />;
            const timestamp = startOfDay(date).getTime();
            const selected = selectedDates.some((item) => sameDay(item, date));
            const inRange = mode === "range" && rangeStart && rangeEnd && timestamp > rangeStart && timestamp < rangeEnd;
            const disabledDay = isDateDisabled(date, options, parseFormat);
            const isToday = sameDay(today, date);
            const day = getPersianParts(date).day;

            return (
              <button
                key={date.toISOString()}
                type="button"
                disabled={disabledDay}
                onClick={() => pickDate(date)}
                className={[
                  "relative grid h-9 place-items-center rounded-lg text-[11px] font-bold transition",
                  disabledDay ? "cursor-not-allowed opacity-30" : "hover:bg-[var(--surface-sunken)]",
                  inRange ? "bg-[color-mix(in_oklab,var(--color-primary-500)_12%,transparent)] text-[var(--color-primary-700)]" : "",
                  selected ? "bg-[var(--color-primary-600)] !text-white shadow-sm" : "text-[var(--text-secondary)]",
                  isToday && !selected ? "ring-1 ring-inset ring-[var(--color-primary-400)] text-[var(--color-primary-700)]" : "",
                ].join(" ")}
                aria-label={`${faDigits(day)} ${PERSIAN_MONTHS[parts.month - 1]} ${faDigits(parts.year)}`}
              >
                {faDigits(day)}
              </button>
            );
          })}
        </div>
      </section>
    );
  };

  const calendar = (
    <div
      ref={calendarRef}
      dir="rtl"
      className={[
        "jalali-calendar-panel overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-raised)] shadow-[0_18px_45px_rgba(15,23,42,0.18)]",
        isInline ? "relative w-full" : "fixed z-[999999]",
        !open && !isInline ? "pointer-events-none invisible opacity-0" : "opacity-100",
      ].join(" ")}
      style={isInline ? undefined : { top: position.top, left: position.left }}
    >
      <div className={jalaliPresets.length ? "flex min-w-0" : "min-w-0"}>
        {jalaliPresets.length ? (
          <aside className="hidden w-[145px] shrink-0 border-e border-[var(--border-subtle)] bg-[var(--surface-sunken)] p-2 sm:block">
            <div className="mb-1 px-2 py-1 text-[10px] font-bold text-[var(--text-tertiary)]">بازه‌های سریع</div>
            <div className="space-y-1">
              {jalaliPresets.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    const range = preset.range();
                    commit(range);
                    setMonthStart(getPersianMonthStart(range[0]));
                    closePicker();
                  }}
                  className="w-full rounded-lg px-2.5 py-2 text-start text-[11px] font-semibold text-[var(--text-secondary)] transition hover:bg-[var(--surface-raised)] hover:text-[var(--color-primary-700)]"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </aside>
        ) : null}

        <div className={showMonths > 1 ? "grid min-w-[620px] grid-cols-2 divide-x divide-x-reverse divide-[var(--border-subtle)]" : "w-[310px]"}>
          {months.map(renderMonth)}
        </div>
      </div>

      <footer className="flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] bg-[var(--surface-sunken)] px-3 py-2.5">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              const today = new Date();
              setMonthStart(getPersianMonthStart(today));
              pickDate(today);
            }}
            className="rounded-md px-2.5 py-1.5 text-[10.5px] font-bold text-[var(--color-primary-700)] transition hover:bg-[var(--surface-raised)]"
          >
            امروز
          </button>
          {selectedDates.length ? (
            <button
              type="button"
              onClick={() => commit([])}
              className="rounded-md px-2.5 py-1.5 text-[10.5px] font-bold text-[var(--text-tertiary)] transition hover:bg-[var(--surface-raised)] hover:text-[var(--color-danger-600)]"
            >
              پاک کردن
            </button>
          ) : null}
        </div>

        {enableTime ? (
          <label className="flex items-center gap-2 text-[10.5px] font-semibold text-[var(--text-tertiary)]">
            ساعت
            <WheelTimeInput
              value={selectedDates.length ? `${pad2(selectedDates[selectedDates.length - 1].getHours())}:${pad2(selectedDates[selectedDates.length - 1].getMinutes())}` : ""}
              onValueChange={(time) => { if (time) setTime(time); }}
              disabled={!selectedDates.length}
              use24Hours={options.time_24hr !== false}
              minTime={options.minTime ? String(options.minTime) : undefined}
              maxTime={options.maxTime ? String(options.maxTime) : undefined}
              placeholder="--:--"
              aria-label="ساعت انتخاب‌شده"
              className={`${options.time_24hr === false ? "w-[124px]" : "w-[100px]"} h-8 rounded-md border border-[var(--border-subtle)] bg-[var(--surface-raised)] px-2 text-center text-[11px] tabular-nums text-[var(--text-primary)] outline-none focus:border-[var(--color-primary-400)]`}
            />
          </label>
        ) : (
          <span className="text-[10px] text-[var(--text-tertiary)]">تقویم شمسی</span>
        )}
      </footer>
    </div>
  );

  const {
    onClick: inputOnClick,
    onFocus: inputOnFocus,
    onKeyDown: inputOnKeyDown,
    readOnly: _readOnly,
    ...restInputProps
  } = inputProps;

  return (
    <>
      <input
        ref={inputRef}
        type="text"
        value={displayValue}
        readOnly
        disabled={disabled}
        className={className ? `${className} flatpickr-input` : "flatpickr-input"}
        onClick={(event: ReactMouseEvent<HTMLInputElement>) => {
          inputOnClick?.(event);
          openPicker();
        }}
        onFocus={(event) => {
          inputOnFocus?.(event);
          openPicker();
        }}
        onKeyDown={(event) => {
          inputOnKeyDown?.(event);
          if (event.key === "Enter" || event.key === "ArrowDown" || event.key === " ") {
            event.preventDefault();
            openPicker();
          }
        }}
        aria-expanded={open || isInline}
        aria-haspopup="dialog"
        {...restInputProps}
      />
      {isInline
        ? calendar
        : typeof document !== "undefined"
          ? createPortal(calendar, document.body)
          : null}
    </>
  );
};

const FlatpickrInput = (props: FlatpickrInputProps) => {
  const calendar = props.calendar ?? "jalali";
  const timeOnly = Boolean(props.options.noCalendar);
  if (timeOnly) return <TimeOnlyFlatpickrInput {...props} />;
  if (calendar === "gregorian") return <GregorianFlatpickrInput {...props} />;
  return <JalaliFlatpickrInput {...props} />;
};

export default FlatpickrInput;
