/** Shape of the bespoke "Filter …" drawer the three General reports share. */

export type SelectField = {
  id: string;
  label: string;
  options: string[];
};

export type DateRangeField = {
  label: string;
  from: string;
  to: string;
};

export type ReportFilters = {
  selects: Record<string, string>;
  from: string;
  to: string;
};

/** Starting values: every select on its first option, the template's seeded dates. */
export const initialReportFilters = (
  selects: SelectField[],
  range: DateRangeField,
): ReportFilters => ({
  selects: Object.fromEntries(selects.map((f) => [f.id, f.options[0]])),
  from: range.from,
  to: range.to,
});
