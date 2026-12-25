import type { Hook } from "flatpickr/dist/types/options";

// Flatpickr sizes a multi-month grid once at init; if that measurement ran before the field settled into its
// layout it locks in a near-zero width. Re-measure on open.
export const fixCalendarWidth: Hook = (_dates, _dateStr, fp) => {
  const days = fp.daysContainer?.firstChild as HTMLElement | null;
  if (!days || !fp.calendarContainer) return;
  const daysWidth = (days.offsetWidth + 1) * fp.config.showMonths;
  fp.daysContainer!.style.width = `${daysWidth}px`;
  fp.calendarContainer.style.width = `${daysWidth + (fp.weekWrapper?.offsetWidth ?? 0)}px`;
};
