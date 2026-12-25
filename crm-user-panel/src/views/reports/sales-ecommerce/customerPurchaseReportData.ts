export interface Cohort {
  label: string;
  size: number;
  /** Retention % for M0..M6; null once the cohort is younger than that month. */
  values: (number | null)[];
}

export const cohorts: Cohort[] = [
  { label: "Feb 2026", size: 214, values: [100, 68, 54, 47, 41, 38, 35] },
  { label: "Mar 2026", size: 248, values: [100, 71, 59, 52, 46, 42, null] },
  { label: "Apr 2026", size: 196, values: [100, 64, 50, 44, 39, null, null] },
  { label: "May 2026", size: 231, values: [100, 62, 48, 41, null, null, null] },
  { label: "Jun 2026", size: 172, values: [100, 58, 43, null, null, null, null] },
  { label: "Jul 2026", size: 158, values: [100, 55, null, null, null, null, null] },
];

export const cohortCellStyle = (value: number) => {
  const alpha = Math.max(0.08, value / 100);
  return {
    background: `color-mix(in srgb, var(--color-primary-600) ${Math.round(
      alpha * 100,
    )}%, var(--surface-sunken))`,
    color: alpha > 0.55 ? "#fff" : "var(--text-primary)",
  };
};
