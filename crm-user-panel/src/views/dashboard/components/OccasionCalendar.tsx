import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Modal from "../../../components/modal/Modal";
import { apiGet } from "../../../core/api/apiClient";
import { all_routes } from "../../../routes/all_routes";

const MONTH_NAMES = [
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

const persianFormatter = new Intl.DateTimeFormat("en-US-u-ca-persian", {
  year: "numeric",
  month: "numeric",
  day: "numeric",
});

const hijriFormatter = new Intl.DateTimeFormat("fa-IR-u-ca-islamic", {
  month: "long",
  year: "numeric",
});

const gregorianFormatter = new Intl.DateTimeFormat("en-US", {
  month: "long",
  year: "numeric",
});

type PersianDateParts = { year: number; month: number; day: number };

type Occasion = { id: string; title: string; description?: string | null; month: number; day: number; isSystem?: boolean };

type CalendarCell = {
  key: string;
  day: number;
  currentMonth: boolean;
  date: Date;
};

const startOfDay = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());

const addDays = (date: Date, days: number) => {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return startOfDay(result);
};

const getPersianParts = (date: Date): PersianDateParts => {
  const parts = persianFormatter.formatToParts(date);
  const read = (type: Intl.DateTimeFormatPartTypes) =>
    Number(parts.find((part) => part.type === type)?.value ?? 0);

  return {
    year: read("year"),
    month: read("month"),
    day: read("day"),
  };
};

const getPersianMonthStart = (date: Date) => {
  const normalized = startOfDay(date);
  const { day } = getPersianParts(normalized);
  return addDays(normalized, -(day - 1));
};

const fa = (value: number) => value.toLocaleString("fa-IR", { useGrouping: false });

const sameDay = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

const OccasionCalendar = () => {
  const today = useMemo(() => startOfDay(new Date()), []);
  const [monthStart, setMonthStart] = useState(() => getPersianMonthStart(today));
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [occasions, setOccasions] = useState<Occasion[]>([]);
  const [occasionError, setOccasionError] = useState("");

  const month = useMemo(() => {
    const current = getPersianParts(monthStart);
    const nextStart = getPersianMonthStart(addDays(monthStart, 32));
    const previousLast = addDays(monthStart, -1);
    const previousStart = getPersianMonthStart(previousLast);

    const daysInCurrent = Math.round((nextStart.getTime() - monthStart.getTime()) / DAY_MS);
    const daysInPrevious = Math.round((monthStart.getTime() - previousStart.getTime()) / DAY_MS);
    const offset = (monthStart.getDay() + 1) % 7;

    const cells: CalendarCell[] = Array.from({ length: 42 }, (_, index) => {
      const logicalDay = index - offset + 1;

      if (logicalDay < 1) {
        const day = daysInPrevious + logicalDay;
        return {
          key: `prev-${day}`,
          day,
          currentMonth: false,
          date: addDays(monthStart, logicalDay - 1),
        };
      }

      if (logicalDay > daysInCurrent) {
        const day = logicalDay - daysInCurrent;
        return {
          key: `next-${day}`,
          day,
          currentMonth: false,
          date: addDays(monthStart, logicalDay - 1),
        };
      }

      return {
        key: `current-${logicalDay}`,
        day: logicalDay,
        currentMonth: true,
        date: addDays(monthStart, logicalDay - 1),
      };
    });

    const monthEnd = addDays(nextStart, -1);
    const startGregorian = gregorianFormatter.format(monthStart);
    const endGregorian = gregorianFormatter.format(monthEnd);
    const gregorian = startGregorian === endGregorian ? startGregorian : `${startGregorian} - ${endGregorian}`;
    const hijriStart = hijriFormatter.format(monthStart);
    const hijriEnd = hijriFormatter.format(monthEnd);
    const hijri = hijriStart === hijriEnd ? hijriStart : `${hijriStart} - ${hijriEnd}`;

    return {
      ...current,
      cells,
      gregorian,
      hijri,
    };
  }, [monthStart]);

  useEffect(() => {
    let cancelled = false;
    setOccasionError("");
    apiGet<Occasion[]>("/club/occasions", { month: month.month })
      .then((rows) => {
        if (!cancelled) setOccasions(Array.isArray(rows) ? rows : []);
      })
      .catch((reason: unknown) => {
        if (cancelled) return;
        setOccasions([]);
        setOccasionError(reason instanceof Error ? reason.message : "دریافت مناسبت‌ها ناموفق بود.");
      });
    return () => {
      cancelled = true;
    };
  }, [month.month]);

  const occasionsByDay = useMemo(() => {
    const map = new Map<number, Occasion[]>();
    occasions.forEach((occasion) => {
      const list = map.get(occasion.day) || [];
      list.push(occasion);
      map.set(occasion.day, list);
    });
    return map;
  }, [occasions]);

  const selectedPersianDay = selectedDate ? getPersianParts(selectedDate).day : null;
  const selectedOccasions = selectedPersianDay ? occasionsByDay.get(selectedPersianDay) || [] : [];

  const previousMonth = () => setMonthStart(getPersianMonthStart(addDays(monthStart, -1)));
  const nextMonth = () => setMonthStart(getPersianMonthStart(addDays(monthStart, 32)));
  const goToday = () => setMonthStart(getPersianMonthStart(today));

  return (
    <>
      <article
        dir="rtl"
        className="relative flex h-full min-h-[470px] min-w-0 flex-col rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-raised)] shadow-[var(--shadow-sm)]"
      >
        <span
          aria-hidden
          className="pointer-events-none absolute -top-3 left-[23%] z-10 h-9 w-5 rounded-md border border-[var(--border-subtle)] bg-[var(--color-neutral-400)] shadow-sm"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute -top-3 right-[23%] z-10 h-9 w-5 rounded-md border border-[var(--border-subtle)] bg-[var(--color-neutral-400)] shadow-sm"
        />

        <header className="px-4 pb-3 pt-5 sm:px-5">
          <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2">
            <button
              type="button"
              onClick={previousMonth}
              className="inline-flex h-9 items-center gap-1 rounded-md px-2 text-[11px] font-semibold text-[var(--text-secondary)] transition hover:bg-[var(--surface-sunken)] hover:text-[var(--color-primary-600)]"
            >
              <i className="icon-chevron-right text-[14px]" style={{ transform: "none" }} />
              <span className="hidden sm:inline">ماه قبل</span>
            </button>

            <div className="min-w-0 text-center">
              <div className="inline-flex items-center justify-center gap-2 text-[var(--color-primary-600)]">
                <span className="grid h-7 w-7 place-items-center rounded-full border border-[color-mix(in_oklab,var(--color-primary-500)_45%,transparent)]">
                  <i className="icon-chevron-down text-[13px]" />
                </span>

                <h2 className="truncate text-[17px] font-black">
                  {MONTH_NAMES[month.month - 1]} {fa(month.year)}
                </h2>

                <span className="grid h-7 w-7 place-items-center rounded-full border border-[color-mix(in_oklab,var(--color-primary-500)_45%,transparent)]">
                  <i className="icon-chevron-down text-[13px]" />
                </span>
              </div>

              <p dir="ltr" className="mt-1 text-[11px] font-semibold text-[var(--text-secondary)]">
                {month.gregorian}
              </p>
              <p className="mt-0.5 truncate text-[10px] text-[var(--text-tertiary)]">
                {month.hijri}
              </p>
            </div>

            <button
              type="button"
              onClick={nextMonth}
              className="inline-flex h-9 items-center gap-1 rounded-md px-2 text-[11px] font-semibold text-[var(--text-secondary)] transition hover:bg-[var(--surface-sunken)] hover:text-[var(--color-primary-600)]"
            >
              <span className="hidden sm:inline">ماه بعد</span>
              <i className="icon-chevron-left text-[14px]" />
            </button>
          </div>
        </header>

        <div className="px-3 pb-3 sm:px-4">
          <div className="rounded-xl bg-[var(--surface-sunken)] p-2.5 shadow-sm">
            <div className="grid grid-cols-7 overflow-hidden rounded-lg bg-[var(--color-primary-600)] text-center text-white">
              {WEEKDAYS.map((weekday) => (
                <div key={weekday} className="py-2 text-[12px] font-black">
                  {weekday}
                </div>
              ))}
            </div>

            <div className="mt-2 grid grid-cols-7 gap-1">
              {month.cells.map((cell) => {
                if (!cell.currentMonth) {
                  return (
                    <div
                      key={cell.key}
                      aria-hidden
                      className="flex min-h-[43px] flex-col items-center justify-center rounded-lg text-center opacity-35 sm:min-h-[48px]"
                    >
                      <span className="text-[13px] font-bold text-[var(--text-tertiary)]">{fa(cell.day)}</span>
                    </div>
                  );
                }

                const dayOccasions = occasionsByDay.get(cell.day) || [];
                const isHoliday = cell.date.getDay() === 5;
                const hasOccasion = dayOccasions.length > 0;
                const isToday = sameDay(cell.date, today);

                return (
                  <button
                    key={cell.key}
                    type="button"
                    onClick={() => setSelectedDate(cell.date)}
                    className={`relative flex min-h-[43px] w-full flex-col items-center justify-center rounded-lg px-1 text-center transition sm:min-h-[48px] ${
                      isHoliday ? "bg-[color-mix(in_oklab,var(--color-danger-500)_6%,transparent)]" : ""
                    } ${
                      isToday
                        ? "border-2 border-[var(--color-primary-500)] bg-[color-mix(in_oklab,var(--color-primary-500)_8%,transparent)]"
                        : "border border-transparent"
                    } hover:bg-[color-mix(in_oklab,var(--color-primary-500)_8%,transparent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color-mix(in_oklab,var(--color-primary-500)_35%,transparent)]`}
                  >
                    <span
                      className={`text-[14px] font-black leading-none ${
                        isHoliday ? "text-[var(--color-danger-600)]" : "text-[var(--text-primary)]"
                      }`}
                    >
                      {fa(cell.day)}
                    </span>
                    {isHoliday || hasOccasion ? (
                      <span
                        className={`absolute bottom-1 h-1 w-1 rounded-full ${
                          isHoliday ? "bg-[var(--color-danger-500)]" : "bg-[var(--color-primary-500)]"
                        }`}
                        title={hasOccasion ? dayOccasions.map((item) => item.title).join("، ") : undefined}
                      />
                    ) : null}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <footer className="mt-auto px-3 pb-3 sm:px-4 sm:pb-4">
          <button type="button" onClick={goToday} className="btn btn-outline w-full min-h-10">
            <i className="icon-calendar-days text-[13px]" />
            برو به امروز
          </button>
        </footer>
      </article>

      <Modal
        open={selectedDate !== null}
        onClose={() => setSelectedDate(null)}
        dialogClassName="!max-w-[440px] p-5"
        labelledBy="occasion-calendar-dialog-title"
      >
        {selectedDate ? (
          <div dir="rtl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 id="occasion-calendar-dialog-title" className="font-display text-[15px] font-bold">
                  جزئیات روز
                </h3>
                <p className="mt-1 text-[12px] text-[var(--text-tertiary)]">
                  {new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  }).format(selectedDate)}
                </p>
              </div>
              <button type="button" onClick={() => setSelectedDate(null)} className="header-icon-btn" aria-label="بستن">
                <i className="icon-x text-[14px]" />
              </button>
            </div>

            <div className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-sunken)] p-4 text-[12px] leading-6 text-[var(--text-secondary)]">
              {occasionError ? (
                <span>{occasionError}</span>
              ) : selectedOccasions.length ? (
                <div className="space-y-2">
                  {selectedOccasions.map((occasion) => (
                    <div key={occasion.id}>
                      <p className="font-semibold text-[var(--text-primary)]">{occasion.title}</p>
                      {occasion.description ? <p className="mt-0.5">{occasion.description}</p> : null}
                    </div>
                  ))}
                </div>
              ) : (
                <span>برای این روز مناسبت CRM ثبت نشده است.</span>
              )}
            </div>

            <div className="mt-4 flex items-center justify-end gap-2">
              <Link to={all_routes.campaignAdd} className="btn btn-primary btn-sm">
                <i className="icon-sparkles text-[12px]" />
                ساخت جشنواره
              </Link>
              <button type="button" onClick={() => setSelectedDate(null)} className="btn btn-outline btn-sm">
                بستن
              </button>
            </div>
          </div>
        ) : null}
      </Modal>
    </>
  );
};

export default OccasionCalendar;
