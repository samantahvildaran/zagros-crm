// Shared customer form rules. Match the corresponding server-side checks.
export const containsNumbers = (value: string) => /\p{N}/u.test(value);

export const normalizeCustomerDigits = (value: string) =>
  value
    .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)));

export const onlyCustomerDigits = (value: string, maxLength: number) =>
  normalizeCustomerDigits(value).replace(/\D/g, "").slice(0, maxLength);

export const validateCustomerName = (
  value: string,
  label: string,
  required = false,
  maxLength = 50,
): string => {
  const normalized = value.replace(/\s+/g, " ").trim();
  if (!normalized) return required ? `${label} را وارد کنید.` : "";
  if (containsNumbers(normalized)) return `${label} نباید شامل عدد باشد.`;
  if (!/\p{L}/u.test(normalized)) return `${label} باید شامل حروف باشد.`;
  if (normalized.length > maxLength) return `${label} نمی‌تواند بیشتر از ${maxLength} کاراکتر باشد.`;
  return "";
};

export const validateCustomerPhone = (value: string): string =>
  /^09\d{9}$/.test(normalizeCustomerDigits(value))
    ? ""
    : "شماره موبایل باید ۱۱ رقم و با 09 شروع شود.";

export const validateCustomerEmail = (value: string): string => {
  const normalized = value.trim();
  if (!normalized) return "";
  if (normalized.length > 150) return "ایمیل نمی‌تواند بیشتر از ۱۵۰ کاراکتر باشد.";
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized) ? "" : "ایمیل معتبر نیست.";
};

export const validateCustomerPostalCode = (value: string): string => {
  if (!value.trim()) return "";
  return /^\d{10}$/.test(normalizeCustomerDigits(value))
    ? ""
    : "کد پستی باید دقیقاً ۱۰ رقم باشد.";
};

export const validateCustomerBirthDate = (value: string): string => {
  if (!value) return "";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return "تاریخ تولد معتبر نیست.";
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime()) || [date.getFullYear(), date.getMonth() + 1, date.getDate()].join("-") !==
      value.split("-").map((part) => Number(part)).join("-")) {
    return "تاریخ تولد معتبر نیست.";
  }
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return date > today ? "تاریخ تولد نمی‌تواند در آینده باشد." : "";
};

/** Same 0–100 purchase estimate percentage used by the mobile quick-customer API. */
export const validateCustomerPurchaseEstimate = (value: string): string => {
  if (!value.trim()) return "";
  const normalized = normalizeCustomerDigits(value);
  if (!/^\d{1,3}$/.test(normalized) || Number(normalized) > 100) {
    return "تخمین خرید باید عدد صحیح بین ۰ تا ۱۰۰ درصد باشد.";
  }
  return "";
};

export type CustomerFormField =
  | "fullName" | "businessName" | "managerFullName" | "liaisonFullName"
  | "phone" | "email" | "dateOfBirth" | "province" | "city"
  | "postalCode" | "address" | "purchasePowerId" | "purchasePowerAmount"
  | "customerTypeId" | "loyaltyTier" | "industryId" | "referralSourceId";

export type CustomerFormErrors = Partial<Record<CustomerFormField, string>>;

export const hasFormErrors = (errors: CustomerFormErrors) =>
  Object.values(errors).some((message) => Boolean(message));
