const formatNumber = (value: number) => value.toLocaleString("fa-IR", { maximumFractionDigits: 5 });

export const formatRialAmount = (rial: number) => `${formatNumber(rial)} ریال`;

export const formatTomanAmount = (rial: number) => `${formatNumber(rial / 10)} تومان`;

// Legacy panel templates use a dollar marker for their native monetary values.
// Localize their display without changing numeric state or stored amounts.
export const localizePanelAmount = (text: string) => {
  if (text.trim() === "IRR") return text.replace("IRR", "ریال");
  if (text.trim() === "$") return text.replace("$", "ریال");
  if (/(?:https?:\/\/|www\.|\b[A-Z]+-(?:USD|USDT)\b)/i.test(text)) return text;
  return text.replace(/([+-]?)\$\s*(\d[\d,]*(?:\.\d+)?)([KMB])?/gi, (_match, sign: string, digits: string, scale: string | undefined) => {
    const unit = scale?.toUpperCase();
    const multiplier = unit === "K" ? 1000 : unit === "M" ? 1000000 : unit === "B" ? 1000000000 : 1;
    const value = Number(digits.replace(/,/g, "")) * multiplier;
    return `${sign}${formatRialAmount(value)}`;
  });
};
