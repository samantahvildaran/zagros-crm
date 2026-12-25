// Field validators return an error message, or undefined when the value is valid.

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const validateRequired = (value: string, message: string) =>
  value.trim() ? undefined : message;

export const validateEmail = (value: string) => {
  if (!value.trim()) return "وارد کردن آدرس ایمیل الزامی است.";
  if (!EMAIL_PATTERN.test(value.trim())) return "یک آدرس ایمیل معتبر وارد کنید.";
  return undefined;
};

// The requirement list shown on the reset-password page, used for every new password.
export const passwordRules = [
  { label: "حداقل ۸ کاراکتر", test: (value: string) => value.length >= 8 },
  {
    label: "حداقل یک حرف بزرگ انگلیسی و یک عدد",
    test: (value: string) => /[A-Z]/.test(value) && /\d/.test(value),
  },
  { label: "حداقل یک نویسه ویژه", test: (value: string) => /[^A-Za-z0-9]/.test(value) },
];

export const validateNewPassword = (value: string) => {
  if (!value) return "وارد کردن رمز عبور الزامی است.";
  if (!passwordRules.every((rule) => rule.test(value))) {
    return "حداقل ۸ کاراکتر شامل یک حرف بزرگ انگلیسی، یک عدد و یک نویسه ویژه وارد کنید.";
  }
  return undefined;
};

export type PasswordStrength = {
  score: 0 | 1 | 2 | 3 | 4;
  label: string;
  barClass: string;
  textClass: string;
};

// Drives the 4-segment meter on the register page.
export const getPasswordStrength = (value: string): PasswordStrength => {
  // Any non-empty password scores at least 1 so typing always shows feedback.
  const score = value
    ? (Math.max(
        1,
        [
          value.length >= 8,
          /[a-z]/.test(value) && /[A-Z]/.test(value),
          /\d/.test(value),
          /[^A-Za-z0-9]/.test(value),
        ].filter(Boolean).length
      ) as PasswordStrength["score"])
    : 0;

  if (score === 0) return { score, label: "", barClass: "", textClass: "" };
  if (score === 1) return { score, label: "ضعیف", barClass: "bg-danger-500", textClass: "text-danger-600" };
  if (score === 2) return { score, label: "متوسط", barClass: "bg-warning-500", textClass: "text-warning-600" };
  return { score, label: "قوی", barClass: "bg-success-500", textClass: "text-success-600" };
};
