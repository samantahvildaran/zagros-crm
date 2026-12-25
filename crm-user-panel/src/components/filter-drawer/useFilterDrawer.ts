import { useState, type CSSProperties } from "react";

export type RangeValue = [number, number];

export interface FilterDrawerConfig {
  // Checkbox groups, in drawer order: every option's label and the ones ticked at first.
  checks?: Record<string, { options: string[]; initial?: string[] }>;
  // Single-choice buttons (.rating-btn, click again to clear); the chip reads "<value> Rating".
  rating?: { options: string[]; initial?: string | null };
  // Multi-choice buttons (.tag-btn).
  tags?: { options: string[]; initial?: string[] };
  // Selects (.filter-select): a chip shows while the value isn't the first option.
  selects?: Record<string, { options: string[]; initial?: string }>;
  // Range sliders (.range-slider): bounds, the label/chip prefix ("$") and the start value.
  // decimals: fixed digits in the label and chip (the supplier rating reads "3.0 – 5.0").
  ranges?: Record<string, { min: number; max: number; prefix?: string; decimals?: number; initial?: RangeValue }>;
}

export interface FilterValues {
  checks: Record<string, string[]>;
  rating: string | null;
  tags: string[];
  selects: Record<string, string>;
  ranges: Record<string, RangeValue>;
}

export type FilterChip = { key: string; label: string; onRemove: () => void };

const mapEntries = <T, U>(record: Record<string, T> | undefined, fn: (value: T) => U) =>
  Object.fromEntries(Object.entries(record ?? {}).map(([key, value]) => [key, fn(value)])) as Record<string, U>;

const initialValues = (config: FilterDrawerConfig): FilterValues => ({
  checks: mapEntries(config.checks, (group) => group.initial ?? []),
  rating: config.rating?.initial ?? null,
  tags: config.tags?.initial ?? [],
  selects: mapEntries(config.selects, (select) => select.initial ?? select.options[0]),
  ranges: mapEntries(config.ranges, (range) => range.initial ?? [range.min, range.max]),
});

const emptyValues = (config: FilterDrawerConfig): FilterValues => ({
  checks: mapEntries(config.checks, () => []),
  rating: null,
  tags: [],
  selects: mapEntries(config.selects, (select) => select.options[0]),
  ranges: mapEntries(config.ranges, (range): RangeValue => [range.min, range.max]),
});

export const rangeLabel = (prefix: string | undefined, [min, max]: RangeValue, decimals?: number) => {
  const format = (value: number) => prefix
    ? value.toLocaleString("en-US", decimals === undefined ? {} : { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
    : decimals === undefined ? String(value) : value.toFixed(decimals);
  return `${prefix ?? ""}${format(min)} – ${prefix ?? ""}${format(max)}`;
};

const chipsFor = (config: FilterDrawerConfig, values: FilterValues, update: (next: FilterValues) => void) => {
  const chips: FilterChip[] = [];
  for (const [group, { options }] of Object.entries(config.checks ?? {})) {
    for (const option of options) {
      if (!values.checks[group]?.includes(option)) continue;
      chips.push({
        key: `check:${group}:${option}`,
        label: option,
        onRemove: () =>
          update({
            ...values,
            checks: { ...values.checks, [group]: values.checks[group].filter((o) => o !== option) },
          }),
      });
    }
  }
  if (values.rating) {
    chips.push({
      key: "rating",
      label: `${values.rating} Rating`,
      onRemove: () => update({ ...values, rating: null }),
    });
  }
  for (const tag of config.tags?.options ?? []) {
    if (!values.tags.includes(tag)) continue;
    chips.push({
      key: `tag:${tag}`,
      label: tag,
      onRemove: () => update({ ...values, tags: values.tags.filter((t) => t !== tag) }),
    });
  }
  for (const [name, { options }] of Object.entries(config.selects ?? {})) {
    const value = values.selects[name];
    if (value === options[0]) continue;
    chips.push({
      key: `select:${name}`,
      label: value,
      onRemove: () => update({ ...values, selects: { ...values.selects, [name]: options[0] } }),
    });
  }
  for (const [name, range] of Object.entries(config.ranges ?? {})) {
    const value = values.ranges[name];
    if (value[0] === range.min && value[1] === range.max) continue;
    chips.push({
      key: `range:${name}`,
      label: rangeLabel(range.prefix, value, range.decimals),
      onRemove: () => update({ ...values, ranges: { ...values.ranges, [name]: [range.min, range.max] } }),
    });
  }
  return chips;
};

/**
 * The drawer edits a draft (`values`); `apply()` commits it to `applied`, which the page filters its rows by.
 */
export function useFilterDrawer(config: FilterDrawerConfig) {
  const [values, setValues] = useState(() => initialValues(config));
  const [applied, setApplied] = useState<FilterValues | null>(null);

  const chips = chipsFor(config, values, setValues);
  const appliedCount = applied ? chipsFor(config, applied, () => {}).length : 0;

  return {
    values,
    applied,
    chips,
    appliedCount,
    isChecked: (group: string, option: string) => values.checks[group]?.includes(option) ?? false,
    toggleCheck: (group: string, option: string) =>
      setValues((current) => {
        const selected = current.checks[group] ?? [];
        const next = selected.includes(option) ? selected.filter((o) => o !== option) : [...selected, option];
        return { ...current, checks: { ...current.checks, [group]: next } };
      }),
    // Click again to clear.
    toggleRating: (option: string) =>
      setValues((current) => ({ ...current, rating: current.rating === option ? null : option })),
    toggleTag: (tag: string) =>
      setValues((current) => ({
        ...current,
        tags: current.tags.includes(tag) ? current.tags.filter((t) => t !== tag) : [...current.tags, tag],
      })),
    setSelect: (name: string, value: string) =>
      setValues((current) => ({ ...current, selects: { ...current.selects, [name]: value } })),
    setRange: (name: string, value: RangeValue) =>
      setValues((current) => ({ ...current, ranges: { ...current.ranges, [name]: value } })),
    // Clear all and Reset both empty the drawer (resetAllFilters).
    reset: () => setValues(emptyValues(config)),
    apply: () => setApplied(values),
  };
}

export type FilterDrawerState = ReturnType<typeof useFilterDrawer>;

// Helpers for a page's row matcher. An empty group or an untouched select/range matches all.
export const matchesGroup = (selected: string[] | undefined, value: string | readonly string[]) =>
  !selected?.length || (typeof value === "string" ? selected.includes(value) : value.some((v) => selected.includes(v)));

// A range left at its full bounds matches everything (values past the slider's end too).
export const matchesRange = (range: RangeValue | undefined, value: number, bounds?: { min: number; max: number }) =>
  !range ||
  (bounds !== undefined && range[0] === bounds.min && range[1] === bounds.max) ||
  (value >= range[0] && value <= range[1]);

// A select left at its first option ("All Couriers") matches everything.
export const matchesSelect = (selected: string | undefined, allLabel: string, value: string) =>
  !selected || selected === allLabel || selected === value;

export const toggleButtonStyle = (active: boolean, activeBg: string): CSSProperties =>
  active
    ? { background: activeBg, color: "#fff" }
    : { background: "var(--surface-sunken)", color: "var(--text-secondary)" };

export const RATING_ACTIVE_BG = "var(--color-warning-500)";
export const TAG_ACTIVE_BG = "var(--color-primary-600)";
