import { useEffect, useMemo, useRef, useState, type WheelEvent, type TouchEvent } from "react";
import { createPortal } from "react-dom";
import type { DatePickerProps } from "../date-picker/DatePicker";

export interface TimePickerProps
  extends Omit<DatePickerProps, "dateFormat" | "enableTime" | "mode" | "weekNumbers" | "altFormat" | "minDate" | "maxDate" | "onChange" | "value" | "defaultValue"> {
  timeFormat?: string;
  minTime?: string;
  maxTime?: string;
  value?: string | Date | null;
  defaultValue?: string | Date | null;
  onChange?: (dates: Date[], dateStr: string) => void;
}

type ParsedValue = { hour24: number; minute: number; period: "AM" | "PM" };
const FA_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
const toEnglishDigits = (value: string) => value.replace(/[۰-۹]/g, (digit) => String(FA_DIGITS.indexOf(digit)));
const pad2 = (value: number) => String(value).padStart(2, "0");
const wrap = (value: number, size: number) => ((value % size) + size) % size;
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const parseTimeString = (value?: string | Date | null, time24hr = true): ParsedValue => {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    const hour24 = value.getHours();
    return { hour24, minute: value.getMinutes(), period: hour24 >= 12 ? "PM" : "AM" };
  }

  const source = typeof value === "string" ? toEnglishDigits(value).trim() : "";
  if (!source) return { hour24: 9, minute: 0, period: "AM" };

  const match = source.match(/^(\d{1,2})\s*:\s*(\d{1,2})(?:\s*(AM|PM))?$/i);
  if (!match) return { hour24: 9, minute: 0, period: "AM" };

  let hour = Number(match[1]);
  const minute = Number(match[2]);
  const suffix = match[3]?.toUpperCase() as "AM" | "PM" | undefined;

  if (!Number.isFinite(hour) || !Number.isFinite(minute)) return { hour24: 9, minute: 0, period: "AM" };

  if (!time24hr || suffix) {
    const period = suffix ?? (hour >= 12 ? "PM" : "AM");
    hour = clamp(hour, 1, 12);
    const hour24 = hour % 12 + (period === "PM" ? 12 : 0);
    return { hour24, minute: clamp(minute, 0, 59), period };
  }

  hour = clamp(hour, 0, 23);
  return { hour24: hour, minute: clamp(minute, 0, 59), period: hour >= 12 ? "PM" : "AM" };
};

const parseLimit = (value?: string) => {
  if (!value) return undefined;
  const parsed = parseTimeString(value, true);
  return parsed.hour24 * 60 + parsed.minute;
};

const formatTime = ({ hour24, minute }: ParsedValue, time24hr: boolean) => {
  if (time24hr) return `${pad2(hour24)}:${pad2(minute)}`;
  const period = hour24 >= 12 ? "PM" : "AM";
  const hour12 = hour24 % 12 || 12;
  return `${pad2(hour12)}:${pad2(minute)} ${period}`;
};

const toDate = ({ hour24, minute }: ParsedValue) => {
  const date = new Date();
  date.setHours(hour24, minute, 0, 0);
  return date;
};

const getFieldDisplay = (state: ParsedValue, field: "hour" | "minute", time24hr: boolean) => {
  if (field === "minute") return pad2(state.minute);
  if (time24hr) return pad2(state.hour24);
  return pad2(state.hour24 % 12 || 12);
};

const normalizeByLimits = (state: ParsedValue, minMinutes?: number, maxMinutes?: number): ParsedValue => {
  const total = state.hour24 * 60 + state.minute;
  if (minMinutes !== undefined && total < minMinutes) {
    return { hour24: Math.floor(minMinutes / 60), minute: minMinutes % 60, period: minMinutes >= 12 * 60 ? "PM" : "AM" };
  }
  if (maxMinutes !== undefined && total > maxMinutes) {
    return { hour24: Math.floor(maxMinutes / 60), minute: maxMinutes % 60, period: maxMinutes >= 12 * 60 ? "PM" : "AM" };
  }
  return { ...state, period: state.hour24 >= 12 ? "PM" : "AM" as const };
};

const TimePicker = ({
  value,
  defaultValue,
  onChange,
  time24hr = true,
  minTime,
  maxTime,
  id,
  name,
  className = "field-control w-full",
  disabled,
  placeholder = "انتخاب ساعت",
  icon = "icon-clock",
  required,
  "aria-invalid": ariaInvalid,
}: TimePickerProps) => {
  const controlled = value !== undefined;
  const minMinutes = useMemo(() => parseLimit(minTime), [minTime]);
  const maxMinutes = useMemo(() => parseLimit(maxTime), [maxTime]);
  const [internal, setInternal] = useState<ParsedValue>(() => normalizeByLimits(parseTimeString(value ?? defaultValue, time24hr), minMinutes, maxMinutes));
  const [hasSelection, setHasSelection] = useState(Boolean((value ?? defaultValue ?? "") !== ""));
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<ParsedValue>(internal);
  const [activeField, setActiveField] = useState<"hour" | "minute">("hour");
  const [position, setPosition] = useState({ top: 0, left: 0, width: 0 });
  const fieldRef = useRef<HTMLDivElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);
  const hourInputRef = useRef<HTMLInputElement>(null);
  const minuteInputRef = useRef<HTMLInputElement>(null);
  const touchStartY = useRef<Record<string, number>>({});

  useEffect(() => {
    if (!controlled) return;
    setInternal(normalizeByLimits(parseTimeString(value, time24hr), minMinutes, maxMinutes));
    setHasSelection(Boolean((value ?? "") !== ""));
  }, [controlled, value, time24hr, minMinutes, maxMinutes]);

  const current = controlled ? normalizeByLimits(parseTimeString(value, time24hr), minMinutes, maxMinutes) : internal;
  const displayValue = hasSelection ? formatTime(current, time24hr) : "";

  const updatePosition = () => {
    const anchor = fieldRef.current;
    if (!anchor || typeof window === "undefined") return;
    const rect = anchor.getBoundingClientRect();
    const popupWidth = Math.min(Math.max(rect.width, 320), window.innerWidth - 16);
    const rtl = document.documentElement.dir === "rtl" || getComputedStyle(anchor).direction === "rtl";
    let left = rtl ? rect.right - popupWidth : rect.left;
    left = Math.max(8, Math.min(left, window.innerWidth - popupWidth - 8));
    let top = rect.bottom + 8;
    const popupHeight = 330;
    if (top + popupHeight > window.innerHeight - 8) top = Math.max(8, rect.top - popupHeight - 8);
    setPosition({ top, left, width: popupWidth });
  };

  const commit = (next: ParsedValue) => {
    const normalized = normalizeByLimits(next, minMinutes, maxMinutes);
    if (!controlled) {
      setInternal(normalized);
      setHasSelection(true);
    }
    onChange?.([toDate(normalized)], formatTime(normalized, time24hr));
  };

  const openPicker = () => {
    if (disabled) return;
    setDraft(current);
    updatePosition();
    setOpen(true);
    window.setTimeout(() => hourInputRef.current?.focus(), 0);
  };

  const closePicker = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (fieldRef.current?.contains(target) || popupRef.current?.contains(target)) return;
      closePicker();
    };
    const onResize = () => updatePosition();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closePicker();
    };
    document.addEventListener("mousedown", onPointerDown);
    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", onResize, true);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onResize, true);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const adjustField = (field: "hour" | "minute", delta: number) => {
    setDraft((previous) => {
      const next = { ...previous };
      if (field === "minute") next.minute = wrap(next.minute + delta, 60);
      else if (time24hr) next.hour24 = wrap(next.hour24 + delta, 24);
      else {
        const hour12 = ((next.hour24 % 12) || 12);
        const wrapped = wrap(hour12 - 1 + delta, 12) + 1;
        next.hour24 = wrapped % 12 + (next.period === "PM" ? 12 : 0);
      }
      next.period = next.hour24 >= 12 ? "PM" : "AM";
      return normalizeByLimits(next, minMinutes, maxMinutes);
    });
  };

  const applyTypedField = (field: "hour" | "minute", raw: string) => {
    const clean = toEnglishDigits(raw).replace(/\D/g, "").slice(0, 2);
    setDraft((previous) => {
      if (!clean) return previous;
      const next = { ...previous };
      const numeric = Number(clean);
      if (!Number.isFinite(numeric)) return previous;
      if (field === "minute") next.minute = clamp(numeric, 0, 59);
      else if (time24hr) next.hour24 = clamp(numeric, 0, 23);
      else next.hour24 = clamp(numeric || 12, 1, 12) % 12 + (next.period === "PM" ? 12 : 0);
      next.period = next.hour24 >= 12 ? "PM" : "AM";
      return normalizeByLimits(next, minMinutes, maxMinutes);
    });
  };

  const onWheelField = (field: "hour" | "minute", event: WheelEvent<HTMLElement>) => {
    event.preventDefault();
    adjustField(field, event.deltaY > 0 ? 1 : -1);
  };

  const onTouchStart = (field: "hour" | "minute", event: TouchEvent<HTMLElement>) => {
    touchStartY.current[field] = event.changedTouches[0]?.clientY ?? 0;
  };

  const onTouchEnd = (field: "hour" | "minute", event: TouchEvent<HTMLElement>) => {
    const startY = touchStartY.current[field];
    const endY = event.changedTouches[0]?.clientY ?? startY;
    const delta = startY - endY;
    if (Math.abs(delta) < 16) return;
    adjustField(field, delta > 0 ? 1 : -1);
  };

  const setNow = () => {
    const now = new Date();
    const next = normalizeByLimits({ hour24: now.getHours(), minute: now.getMinutes(), period: now.getHours() >= 12 ? "PM" : "AM" }, minMinutes, maxMinutes);
    setDraft(next);
    commit(next);
    closePicker();
  };

  const confirm = () => {
    commit(draft);
    closePicker();
  };

  const togglePeriod = (period: "AM" | "PM") => {
    setDraft((previous) => {
      const baseHour = previous.hour24 % 12;
      const nextHour = baseHour + (period === "PM" ? 12 : 0);
      return normalizeByLimits({ hour24: nextHour, minute: previous.minute, period }, minMinutes, maxMinutes);
    });
  };

  const renderField = (field: "hour" | "minute", label: string) => (
    <div className="flex min-w-0 flex-1 flex-col items-center text-center">
      <span className="mb-2 text-[12px] font-semibold text-[var(--text-secondary)]">{label}</span>
      <button
        type="button"
        className="mb-2 grid h-8 w-8 place-items-center rounded-full text-[var(--color-primary-700)] transition-colors hover:bg-[var(--color-primary-50)]"
        onClick={() => adjustField(field, -1)}
        aria-label={`کاهش ${label}`}
      >
        <i className="icon-chevron-up text-[15px]" />
      </button>
      <div
        className={`flex w-full max-w-[96px] items-center justify-center rounded-2xl border-2 bg-white px-2 py-3 shadow-sm transition-colors ${activeField === field ? "border-[var(--color-primary-500)] ring-4 ring-[color-mix(in_oklab,var(--color-primary-500)_14%,transparent)]" : "border-[var(--border-subtle)]"}`}
        onWheel={(event) => onWheelField(field, event)}
        onTouchStart={(event) => onTouchStart(field, event)}
        onTouchEnd={(event) => onTouchEnd(field, event)}
      >
        <input
          ref={field === "hour" ? hourInputRef : minuteInputRef}
          type="text"
          inputMode="numeric"
          className="w-full border-none bg-transparent text-center text-[32px] font-bold leading-none text-[var(--text-primary)] outline-none"
          value={getFieldDisplay(draft, field, time24hr)}
          onFocus={(event) => { setActiveField(field); event.currentTarget.select(); }}
          onChange={(event) => applyTypedField(field, event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "ArrowUp") { event.preventDefault(); adjustField(field, -1); }
            if (event.key === "ArrowDown") { event.preventDefault(); adjustField(field, 1); }
            if (event.key === "Enter") { event.preventDefault(); confirm(); }
          }}
          aria-label={label}
        />
      </div>
      <button
        type="button"
        className="mt-2 grid h-8 w-8 place-items-center rounded-full text-[var(--color-primary-700)] transition-colors hover:bg-[var(--color-primary-50)]"
        onClick={() => adjustField(field, 1)}
        aria-label={`افزایش ${label}`}
      >
        <i className="icon-chevron-down text-[15px]" />
      </button>
    </div>
  );

  return (
    <>
      <div ref={fieldRef} className="relative" dir="rtl">
        <button
          id={id}
          name={name}
          type="button"
          disabled={disabled}
          onClick={openPicker}
          className={`${className} relative flex w-full items-center justify-between gap-3 text-right ${disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer"} ${ariaInvalid ? "!border-danger-500" : ""}`}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-invalid={ariaInvalid}
          aria-required={required}
        >
          <span className={`${displayValue ? "text-[var(--text-primary)]" : "u-color-text-tertiary"}`}>{displayValue || placeholder}</span>
          {icon ? <i className={`${icon} shrink-0 text-[13px] u-color-text-tertiary`} aria-hidden="true" /> : null}
        </button>
      </div>

      {open && typeof document !== "undefined" && createPortal(
        <div
          ref={popupRef}
          role="dialog"
          aria-modal="false"
          className="rounded-2xl border bg-white shadow-[0_18px_50px_-18px_rgba(15,23,42,0.35)]"
          style={{ position: "fixed", top: position.top, left: position.left, width: position.width, zIndex: 10050, borderColor: "var(--border-subtle)" }}
          dir="rtl"
        >
          <div className="flex items-center justify-between gap-3 border-b px-4 py-3" style={{ borderColor: "var(--border-subtle)" }}>
            <div>
              <p className="text-[14px] font-bold text-[var(--text-primary)]">انتخاب ساعت</p>
              <p className="mt-1 inline-flex rounded-lg bg-[var(--color-primary-50)] px-2 py-1 text-[13px] font-bold text-[var(--color-primary-700)]">{formatTime(draft, time24hr)}</p>
            </div>
            {!time24hr ? (
              <div className="inline-flex overflow-hidden rounded-xl border" style={{ borderColor: "var(--border-subtle)" }}>
                {(["AM", "PM"] as const).map((period) => (
                  <button
                    key={period}
                    type="button"
                    className={`px-3 py-2 text-[12px] font-semibold transition-colors ${draft.period === period ? "bg-[var(--color-primary-500)] text-white" : "bg-white text-[var(--text-secondary)] hover:bg-[var(--surface-sunken)]"}`}
                    onClick={() => togglePeriod(period)}
                  >
                    {period}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
          <div className="px-4 py-5">
            <div className="flex items-center gap-3" dir="rtl">
              {renderField("minute", "دقیقه")}
              <span className="px-1 text-[34px] font-bold text-[var(--color-primary-600)]">:</span>
              {renderField("hour", "ساعت")}
            </div>
          </div>
          <div className="flex items-center justify-between gap-3 border-t px-4 py-3" style={{ borderColor: "var(--border-subtle)" }}>
            <button type="button" className="text-[13px] font-semibold text-[var(--color-primary-700)] transition-colors hover:text-[var(--color-primary-800)]" onClick={setNow}>اکنون</button>
            <div className="flex items-center gap-2">
              <button type="button" className="btn !border-[var(--color-primary-600)] !bg-[var(--color-primary-600)] !text-white hover:!bg-[var(--color-primary-700)] hover:!border-[var(--color-primary-700)] !text-[12px]" onClick={confirm}>تأیید</button>
              <button type="button" className="btn btn-outline !text-[12px]" onClick={closePicker}>بستن</button>
            </div>
          </div>
        </div>,
        document.body,
      )}
    </>
  );
};

export default TimePicker;
