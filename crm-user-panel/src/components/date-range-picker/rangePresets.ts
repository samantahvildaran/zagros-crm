export type DateRange = [Date, Date];

export type RangePreset = {
  label: string;
  range: () => DateRange;
};

const persianFormatter = new Intl.DateTimeFormat("en-US-u-ca-persian", {
  year: "numeric",
  month: "numeric",
  day: "numeric",
});

const startOfDay = (offsetDays = 0) => {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() + offsetDays);
  return date;
};

const addDays = (date: Date, days: number) => {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return startOfDayAt(next);
};

const persianDay = (date: Date) => {
  const parts = persianFormatter.formatToParts(date);
  return Number(parts.find((part) => part.type === "day")?.value ?? 1);
};

const startOfPersianMonth = (date: Date) => addDays(startOfDayAt(date), -(persianDay(date) - 1));
const startOfDayAt = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());
const nextPersianMonth = (date: Date) => startOfPersianMonth(addDays(startOfPersianMonth(date), 32));
const previousPersianMonth = (date: Date) => startOfPersianMonth(addDays(startOfPersianMonth(date), -1));

export const defaultRangePresets: RangePreset[] = [
  { label: "امروز", range: () => [startOfDay(), startOfDay()] },
  { label: "دیروز", range: () => [startOfDay(-1), startOfDay(-1)] },
  { label: "۷ روز اخیر", range: () => [startOfDay(-6), startOfDay()] },
  { label: "۳۰ روز اخیر", range: () => [startOfDay(-29), startOfDay()] },
  {
    label: "ماه جاری",
    range: () => {
      const from = startOfPersianMonth(new Date());
      return [from, addDays(nextPersianMonth(from), -1)];
    },
  },
  {
    label: "ماه قبل",
    range: () => {
      const from = previousPersianMonth(new Date());
      return [from, addDays(nextPersianMonth(from), -1)];
    },
  },
];
