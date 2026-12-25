import { useEffect, useId, useRef, useState, type InputHTMLAttributes, type TouchEvent as ReactTouchEvent, type WheelEvent } from "react";
import { createPortal } from "react-dom";

/** Always stores HH:mm (ASCII, 24h). The public input may display 12h time. */
export const normalizeDigits = (text: string) =>
  text.replace(/[۰-۹٠-٩]/g, (digit) => {
    const code = digit.charCodeAt(0);
    return String(code >= 0x6f0 && code <= 0x6f9 ? code - 0x6f0 : code - 0x660);
  });

const pad = (value: number) => String(value).padStart(2, "0");
const wrap = (value: number, length: number) => ((value % length) + length) % length;
const mins = (time: string) => {
  const result = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(time);
  return result ? Number(result[1]) * 60 + Number(result[2]) : null;
};
const toTime = (value: number) => `${pad(Math.floor(value / 60))}:${pad(value % 60)}`;

/** Accepts 9:05, 0905, ۹:۰۵, 09:05 PM and full 12h formats. */
export const parseTypedTime = (raw: string, use24Hours: boolean, fallbackMeridiem: "AM" | "PM" = "AM") => {
  const text = normalizeDigits(raw).trim().replace(/\s+/g, " ");
  const match = /^(\d{1,2})(?::(\d{1,2})|\s*(\d{2}))?\s*(AM|PM|A|P|ق\.ظ|ب\.ظ)?$/i.exec(text);
  if (!match) return null;
  const hours = Number(match[1]);
  const minutes = Number(match[2] ?? match[3] ?? "0");
  if (minutes > 59) return null;
  const marker = (match[4] ?? "").toUpperCase();
  const hasMeridiem = Boolean(marker);
  if (hasMeridiem || !use24Hours) {
    if (hours < 1 || hours > 12) return null;
    const meridiem = marker === "PM" || marker === "P" || marker === "ب.ظ" ? "PM" :
      marker === "AM" || marker === "A" || marker === "ق.ظ" ? "AM" : fallbackMeridiem;
    return `${pad((hours % 12) + (meridiem === "PM" ? 12 : 0))}:${pad(minutes)}`;
  }
  if (hours > 23) return null;
  return `${pad(hours)}:${pad(minutes)}`;
};

export const displayTime = (value: string, use24Hours: boolean) => {
  if (mins(value) === null) return "";
  if (use24Hours) return value;
  const hour = Number(value.slice(0, 2));
  return `${pad(hour % 12 || 12)}:${value.slice(3, 5)} ${hour >= 12 ? "PM" : "AM"}`;
};

export interface WheelTimeInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "defaultValue" | "onChange" | "type"> {
  value?: string;
  defaultValue?: string;
  onValueChange?: (time: string) => void;
  use24Hours?: boolean;
  minTime?: string;
  maxTime?: string;
  /** Reuse the same wheels inside a date picker, without an external popup. */
}

const WHEEL_HEIGHT = 38;
const PANEL_HEIGHT = 354;
const WHEEL_BUTTON = "grid h-[38px] w-full shrink-0 place-items-center rounded-lg text-center tabular-nums transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--color-primary-500)]";

const WheelTimeInput = ({
  value,
  defaultValue,
  onValueChange,
  use24Hours = true,
  minTime,
  maxTime,
  className,
  disabled,
  placeholder = "--:--",
  onBlur,
  onFocus,
  onKeyDown,
  onClick,
  ...props
}: WheelTimeInputProps) => {
  const id = useId();
  const isControlled = value !== undefined;
  const [ownTime, setOwnTime] = useState(defaultValue ?? "");
  const selected = isControlled ? value : ownTime;
  const [draft, setDraft] = useState(() => displayTime(selected ?? "", use24Hours));
  const [editing, setEditing] = useState(false);
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const [cursor, setCursor] = useState(() => mins(selected ?? "") ?? 9 * 60);
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const startY = useRef<Record<string, number>>({});
  const suppressClickUntil = useRef(0);
  const latestSelected = useRef(selected ?? "");

  useEffect(() => {
    latestSelected.current = selected ?? "";
    const next = mins(selected ?? "");
    if (next !== null) setCursor(next);
    if (!editing) setDraft(displayTime(selected ?? "", use24Hours));
  }, [selected, use24Hours, editing]);

  const limited = (number: number) => {
    const floor = minTime ? mins(normalizeDigits(minTime)) : null;
    const ceiling = maxTime ? mins(normalizeDigits(maxTime)) : null;
    // Flatpickr also allows overnight ranges (min > max).
    if (floor !== null && ceiling !== null && floor > ceiling) {
      if (number >= floor || number <= ceiling) return number;
      return number - ceiling < floor - number ? ceiling : floor;
    }
    return Math.max(floor ?? 0, Math.min(ceiling ?? 1439, number));
  };

  const commit = (time: string) => {
    if (!time) {
      if (!isControlled) setOwnTime("");
      setDraft("");
      onValueChange?.("");
      return;
    }
    const number = mins(time);
    if (number === null) return;
    const next = toTime(limited(number));
    setCursor(mins(next)!);
    setDraft(displayTime(next, use24Hours));
    if (!isControlled) setOwnTime(next);
    if (next !== latestSelected.current) {
      latestSelected.current = next;
      onValueChange?.(next);
    }
  };

  const updatePosition = () => {
    if (typeof window === "undefined" || !inputRef.current) return;
    const rect = inputRef.current.getBoundingClientRect();
    const width = Math.min(use24Hours ? 274 : 322, window.innerWidth - 16);
    const rtl = document.documentElement.dir === "rtl" || getComputedStyle(inputRef.current.parentElement ?? inputRef.current).direction === "rtl";
    const left = Math.max(8, Math.min(rtl ? rect.right - width : rect.left, window.innerWidth - width - 8));
    const below = window.innerHeight - rect.bottom;
    const above = rect.top;
    const top = below >= PANEL_HEIGHT + 8 || below >= above
      ? Math.max(8, Math.min(rect.bottom + 6, window.innerHeight - PANEL_HEIGHT - 8))
      : Math.max(8, rect.top - PANEL_HEIGHT - 6);
    setPosition({ top, left });
  };

  const show = () => {
    if (disabled) return;
    const next = mins(latestSelected.current);
    if (next !== null) setCursor(next);
    updatePosition();
    setOpen(true);
  };
  const hide = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    updatePosition();
    const outside = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node;
      if (!inputRef.current?.contains(target) && !panelRef.current?.contains(target)) hide();
    };
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape") hide();
    };
    const viewport = () => updatePosition();
    document.addEventListener("mousedown", outside);
    document.addEventListener("touchstart", outside);
    document.addEventListener("keydown", key);
    window.addEventListener("resize", viewport);
    window.addEventListener("scroll", viewport, true);
    // Prevent wheel gestures from also scrolling a modal or the page.
    const wheelPanel = panelRef.current;
    const preventPageScroll = (event: globalThis.WheelEvent) => {
      if ((event.target as Element)?.closest?.("[data-time-wheel]")) event.preventDefault();
    };
    wheelPanel?.addEventListener("wheel", preventPageScroll, { passive: false });
    return () => {
      wheelPanel?.removeEventListener("wheel", preventPageScroll);
      document.removeEventListener("mousedown", outside);
      document.removeEventListener("touchstart", outside);
      document.removeEventListener("keydown", key);
      window.removeEventListener("resize", viewport);
      window.removeEventListener("scroll", viewport, true);
    };
  }, [open, use24Hours]);

  const hour24 = Math.floor(cursor / 60);
  const minute = cursor % 60;
  const meridiem = hour24 >= 12 ? 1 : 0;
  const hour = use24Hours ? hour24 : hour24 % 12 || 12;
  const update = (part: "hour" | "minute" | "meridiem", delta: number) => {
    if (part === "minute") {
      commit(toTime(hour24 * 60 + wrap(minute + delta, 60)));
    } else if (part === "meridiem") {
      commit(toTime(wrap(hour24 + 12, 24) * 60 + minute));
    } else if (use24Hours) {
      commit(toTime(wrap(hour24 + delta, 24) * 60 + minute));
    } else {
      // Keep AM/PM unchanged when cycling the 12-hour wheel.
      const newHour = wrap(hour24 % 12 + delta, 12) + meridiem * 12;
      commit(toTime(newHour * 60 + minute));
    }
  };
  const choose = (part: "hour" | "minute" | "meridiem", offset: number) => {
    if (part === "meridiem") {
      if (offset) update(part, 1);
    } else update(part, offset);
  };

  const column = (part: "hour" | "minute" | "meridiem", title: string) => {
    const length = part === "minute" ? 60 : part === "meridiem" ? 2 : use24Hours ? 24 : 12;
    const current = part === "minute" ? minute : part === "meridiem" ? meridiem : part === "hour" && !use24Hours ? hour - 1 : hour;
    return (
      <div key={part} className="min-w-0 flex-1 select-none">
        <div className="pb-2 text-center text-[11px] font-semibold text-[var(--text-tertiary)]">{title}</div>
        <div
          role="group"
          aria-label={title}
          className="relative flex flex-col items-stretch touch-none gap-0 overflow-hidden rounded-xl bg-[var(--surface-sunken)] px-1.5 py-1"
          onWheel={(event: WheelEvent<HTMLDivElement>) => {
            event.stopPropagation();
            // A wheel tick always moves a single value, even on trackpads.
            if (event.deltaY !== 0) update(part, event.deltaY > 0 ? 1 : -1);
          }}
          data-time-wheel=""
          onTouchStart={(event: ReactTouchEvent<HTMLDivElement>) => { startY.current[part] = event.touches[0].clientY; }}
          onTouchEnd={(event: ReactTouchEvent<HTMLDivElement>) => {
            const dy = startY.current[part] - event.changedTouches[0].clientY;
            if (Math.abs(dy) >= 14) {
              suppressClickUntil.current = Date.now() + 400;
              update(part, Math.sign(dy) * Math.max(1, Math.min(24, Math.round(Math.abs(dy) / 28))));
            }
          }}
        >
          {[-2, -1, 0, 1, 2].map((offset) => {
            if (part === "meridiem" && Math.abs(offset) === 2) return <span key={offset} className="h-[38px]" aria-hidden="true" />;
            const number = wrap(current + offset, length);
            const label = part === "meridiem" ? (number === 0 ? "AM" : "PM") : pad(part === "hour" && !use24Hours ? number + 1 : number);
            return (
              <button
                key={offset}
                type="button"
                onClick={(event) => {
                  if (Date.now() < suppressClickUntil.current) { event.preventDefault(); return; }
                  choose(part, offset);
                }}
                onKeyDown={(event) => {
                  if (event.key === "ArrowUp" || event.key === "ArrowDown") {
                    event.preventDefault();
                    update(part, event.key === "ArrowUp" ? -1 : 1);
                  }
                }}
                aria-label={`${title}: ${label}`}
                aria-pressed={offset === 0}
                className={`${WHEEL_BUTTON} ${offset === 0
                  ? "bg-[var(--color-primary-600)] text-white shadow-sm font-extrabold text-[16px]"
                  : "text-[var(--text-secondary)] hover:bg-[var(--surface-raised)] hover:text-[var(--color-primary-700)] text-[13px]"}`}
                style={{ height: WHEEL_HEIGHT }}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  const panel = (
    <div
      ref={panelRef}
      id={id}
      data-time-wheel-popup=""
      dir="rtl"
      role="dialog"
      aria-label="انتخاب ساعت"
      className="fixed z-[999999] rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-raised)] p-3 shadow-[0_18px_45px_rgba(15,23,42,.18)]"
      style={{ top: position.top, left: position.left, width: `min(${use24Hours ? 274 : 322}px, calc(100vw - 16px))`, maxHeight: "calc(100dvh - 16px)", overflowY: "auto" }}
      onMouseDown={(event) => event.stopPropagation()}
    >
      <div className="mb-3 flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-2">
        <span className="text-[12px] font-bold text-[var(--text-primary)]">انتخاب ساعت</span>
        <span dir="ltr" className="rounded-lg bg-[var(--surface-sunken)] px-2.5 py-1 font-semibold tabular-nums text-[var(--color-primary-700)]">
          {displayTime(toTime(cursor), use24Hours)}
        </span>
      </div>
      <div dir="ltr" className="flex items-start gap-2">
        {column("hour", "ساعت")}
        <div className="pt-[90px] text-[18px] font-bold text-[var(--color-primary-600)]">:</div>
        {column("minute", "دقیقه")}
        {!use24Hours ? column("meridiem", "دوره") : null}
      </div>
      <div className="mt-3 flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-2">
        <button type="button" className="rounded-lg px-3 py-1.5 text-[11px] font-semibold text-[var(--color-primary-700)] hover:bg-[var(--surface-sunken)]" onClick={() => {
          const now = new Date();
          commit(`${pad(now.getHours())}:${pad(now.getMinutes())}`);
        }}>اکنون</button>
        <button type="button" className="rounded-lg bg-[var(--color-primary-600)] px-4 py-1.5 text-[11px] font-bold text-white hover:bg-[var(--color-primary-700)]" onClick={() => { commit(toTime(cursor)); hide(); }}>تأیید</button>
      </div>
    </div>
  );

  return (
    <>
      <input
        {...props}
        ref={inputRef}
        type="text"
        dir="ltr"
        autoComplete="off"
        inputMode={use24Hours ? "numeric" : "text"}
        value={draft}
        className={className}
        disabled={disabled}
        placeholder={placeholder}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        onClick={(event) => { onClick?.(event); show(); }}
        onFocus={(event) => { onFocus?.(event); show(); }}
        onBlur={(event) => {
          const parsed = parseTypedTime(draft, use24Hours, hour24 >= 12 ? "PM" : "AM");
          if (draft.trim() === "") commit("");
          else if (parsed) commit(parsed);
          else setDraft(displayTime(latestSelected.current, use24Hours));
          setEditing(false);
          onBlur?.(event);
        }}
        onChange={(event) => {
          const text = normalizeDigits(event.target.value);
          setEditing(true);
          setDraft(text);
          if (!text.trim()) { commit(""); return; }
          // Only commit fully typed colon-separated values; do not save 09:00
          // prematurely while the user is still typing 09:30.
          if (/^\d{1,2}:\d{2}(?:\s*(?:AM|PM|A|P))?$/i.test(text.trim())) {
            const parsed = parseTypedTime(text, use24Hours, hour24 >= 12 ? "PM" : "AM");
            if (parsed) commit(parsed);
          }
        }}
        onKeyDown={(event) => {
          onKeyDown?.(event);
          if (event.defaultPrevented) return;
          if (event.key === "Enter") {
            const parsed = parseTypedTime(draft, use24Hours, hour24 >= 12 ? "PM" : "AM");
            if (parsed) commit(parsed);
            else if (draft.trim()) setDraft(displayTime(latestSelected.current, use24Hours));
            hide();
            inputRef.current?.blur();
          } else if (event.key === "ArrowDown" && !open) {
            event.preventDefault(); show();
          } else if (event.key === "Escape") hide();
        }}
      />
      {open && !disabled && typeof document !== "undefined" ? createPortal(panel, document.body) : null}
    </>
  );
};

export default WheelTimeInput;
