/** Codes stay unchanged in the API; only the displayed label is localized. */
type SettlementOption = { value: string; label: string };
const knownLabels: Record<string, string> = {
  cash: "نقدی", check: "چکی", credit: "اعتباری",
  نقدی: "نقدی", چکی: "چکی", چک: "چکی", اعتباری: "اعتباری",
};
const persianCharacters = /[\u0600-\u06FF]/;

export function settlementMethodLabel(value: string | null | undefined, options: readonly SettlementOption[] = []): string {
  const key = String(value ?? "").trim();
  if (!key) return "—";
  const adminLabel = options.find(option => String(option.value).trim() === key)?.label?.trim();
  if (adminLabel) return adminLabel;
  return knownLabels[key.toLowerCase()] || (persianCharacters.test(key) ? key : "روش تسویه نامشخص");
}
