export const normalizeAmountInput = (value: string) => value
  .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 1776))
  .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 1632))
  .replace(/[٬,\s]/g, "")
  .replace(/٫/g, ".");

export const isAmountInput = (value: string) => /^-?\d*(?:\.\d*)?$/.test(value);

export const groupAmountInput = (value: string, grouping = true) => {
  const raw = normalizeAmountInput(value);
  if (!grouping) return raw;
  const [integer, decimal] = raw.split(".");
  const grouped = integer.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return decimal === undefined ? grouped : `${grouped}.${decimal}`;
};

export const amountInputValue = (value: string | number | undefined) => {
  if (value === undefined) return "";
  const text = typeof value === "number"
    ? value.toLocaleString("en-US", { useGrouping: false, maximumFractionDigits: 20 })
    : value.replace(/^\s*\$/, "").replace(/\/mo\s*$/, "");
  const raw = normalizeAmountInput(text);
  return isAmountInput(raw) ? raw : "";
};

/** Place the caret after the same number of digits/sign/decimal characters. */
export const amountCaretPosition = (formatted: string, characters: number) => {
  if (characters <= 0) return 0;
  let seen = 0;
  for (let index = 0; index < formatted.length; index++) {
    if (formatted[index] !== ",") seen++;
    if (seen === characters) return index + 1;
  }
  return formatted.length;
};
