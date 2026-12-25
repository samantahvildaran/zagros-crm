// The Connect dialog's source types, with the chip and icon a new source card uses.
export const SOURCE_TYPES = [
  { label: "Database", chip: "is-primary", icon: "icon-database" },
  { label: "API", chip: "is-info", icon: "icon-plug" },
  { label: "Spreadsheet", chip: "is-accent", icon: "icon-file-text" },
  { label: "Webhook", chip: "is-neutral", icon: "icon-webhook" },
  { label: "Ecommerce", chip: "is-success", icon: "icon-shopping-bag" },
  { label: "Cloud Storage", chip: "is-warning", icon: "icon-cloud" },
] as const;
export type SourceType = (typeof SOURCE_TYPES)[number]["label"];
