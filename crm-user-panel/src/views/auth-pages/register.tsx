import { Link, useNavigate } from "react-router-dom";
import FieldError from "../../components/form-feedback/FieldError";
import FormAlert from "../../components/form-feedback/FormAlert";
import ImageWithBasePath from "../../components/image-with-base-path";
import PasswordInput from "../../components/password-input/PasswordInput";
import SubmitButton from "../../components/submit-button/SubmitButton";
import { useForm } from "../../hooks/useForm";
import { useAppDispatch } from "../../redux/hooks";
import { signUp } from "../../redux/slices/authSlice";
import { all_routes } from "../../routes/all_routes";
import {
  getPasswordStrength,
  validateEmail,
  validateNewPassword,
  validateRequired,
} from "../../utils/validation";

const labelClass = "text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary";
const inputClass = "w-full px-3 py-2.5 rounded-lg text-[12.5px] outline-none bg-sunken-bordered";
const invalid = (className: string, hasError: boolean) =>
  hasError ? `${className} !border-danger-500` : className;

const setupSteps = [
  {
    title: "فضای کاری آماده شد",
    detail: "acme-corp.dreamsadmin.io",
    icon: "icon-check",
    iconClass: "u-background-color-success-100_color-color-success-700",
    done: true,
  },
  { title: "دعوت از تیم", detail: "تعداد نامحدود کاربر در پلن حرفه‌ای", icon: "icon-users", iconClass: "bg-primary-soft", done: true },
  {
    title: "اتصال ابزارها",
    detail: "بیش از ۴۰ یکپارچه‌سازی",
    icon: "icon-plug",
    iconClass: "u-background-surface-sunken_color-text-tertiary",
    done: false,
  },
  {
    title: "شروع به کار",
    detail: "کسب‌وکارتان را مدیریت کنید",
    icon: "icon-rocket",
    iconClass: "u-background-surface-sunken_color-text-tertiary",
    done: false,
  },
];

const Register = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { values, errors, formError, isSubmitting, setValue, handleSubmit } = useForm(
    { firstName: "", lastName: "", email: "", password: "", acceptTerms: false },
    ({ firstName, lastName, email, password, acceptTerms }) => ({
      firstName: validateRequired(firstName, "وارد کردن نام الزامی است."),
      lastName: validateRequired(lastName, "وارد کردن نام خانوادگی الزامی است."),
      email: validateEmail(email),
      password: validateNewPassword(password),
      acceptTerms: acceptTerms ? undefined : "پذیرش شرایط استفاده و حریم خصوصی الزامی است.",
    })
  );

  const strength = getPasswordStrength(values.password);

  const onSubmit = handleSubmit(async ({ firstName, lastName, email, password }) => {
    await dispatch(signUp({ firstName: firstName.trim(), lastName: lastName.trim(), email, password }));
    navigate(all_routes.verifyOtp);
  });

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-base">
      {/* Left: onboarding preview */}
      <div className="hidden lg:flex relative items-center justify-center p-12 overflow-hidden order-1 u-background-linear-gradient-150deg-color-primary-700-color-pr">
        <div className="absolute inset-0 opacity-10 u-background-image-radial-gradient-circle-at-20-20-white-1px-t" />
        <div className="relative max-w-[420px] w-full">
          <div className="surface-card !bg-white/95 p-5 shadow-xl flex items-center gap-4">
            <div className="relative size-16 shrink-0">
              <svg className="size-16 -rotate-90" viewBox="0 0 36 36">
                <circle cx={18} cy={18} r="15.5" fill="none" stroke="var(--border-subtle)" strokeWidth={3} />
                <circle
                  cx={18}
                  cy={18}
                  r="15.5"
                  fill="none"
                  stroke="var(--color-primary-600)"
                  strokeWidth={3}
                  strokeDasharray="24.3 97.4"
                  strokeLinecap="round"
                />
              </svg>
              <span className="absolute inset-0 grid place-items-center font-display font-bold text-[13px]">2/4</span>
            </div>
            <div className="min-w-0">
              <p className="text-[13px] font-semibold">راه‌اندازی در حال انجام است</p>
              <p className="text-[11.5px] mt-0.5 text-tertiary">فضای کاری فعال است؛ ۲ مرحله دیگر باقی مانده</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 mt-3">
            {setupSteps.map((step) => (
              <div key={step.title} className={`surface-card ${step.done ? "!bg-white/95" : "!bg-white/60"} p-4 shadow-xl`}>
                <span className={`grid place-items-center size-9 rounded-lg mb-2.5 ${step.iconClass}`}>
                  <i className={`${step.icon} text-[15px]`} />
                </span>
                <p className={`text-[12.5px] font-semibold${step.done ? "" : " text-tertiary"}`}>{step.title}</p>
                <p className="text-[10.5px] mt-1 text-tertiary">{step.detail}</p>
              </div>
            ))}
          </div>

          <h2 className="font-display font-bold text-[24px] text-white mt-6">دوره آزمایشی ۱۴ روزه را شروع کنید.</h2>
          <div className="flex items-center gap-4 mt-4">
            <p className="text-[13px] text-white">
              <span className="font-display font-bold">12,000+</span>{" "}
              <span className="u-color-rgb-255-255-255-0-7">تیم</span>
            </p>
            <span className="w-px h-4 bg-white/20" />
            <p className="text-[13px] text-white">
              <span className="font-display font-bold">4.9/5</span>{" "}
              <span className="u-color-rgb-255-255-255-0-7">امتیاز</span>
            </p>
            <span className="w-px h-4 bg-white/20" />
            <p className="text-[13px] u-color-rgb-255-255-255-0-7">بدون نیاز به کارت بانکی</p>
          </div>
        </div>
      </div>

      {/* Right: form */}
      <div className="flex flex-col justify-center px-6 sm:px-10 lg:px-16 py-10 order-2">
        <div className="w-full max-w-[420px] mx-auto">
          <Link to={all_routes.dashboard} className="flex items-center gap-2.5 mb-8">
            <ImageWithBasePath src="icon/radasoft-icon.png" alt="لوگوی راداسافت" className="login-logo" />
          </Link>

          <h1 className="font-display font-bold text-[22px]">حساب خود را بسازید</h1>
          <p className="text-[12.5px] mt-1.5 text-tertiary">کمتر از ۲ دقیقه شروع کنید</p>

          <div className="flex items-center gap-2 mt-5">
            <div className="flex-1 h-1.5 rounded-full bg-primary-500" />
            <div className="flex-1 h-1.5 rounded-full bg-border-subtle" />
            <div className="flex-1 h-1.5 rounded-full bg-border-subtle" />
            <span className="text-[11px] font-semibold ms-1 shrink-0 text-tertiary">مرحله ۱ از ۳</span>
          </div>

          <form className="space-y-4 mt-5" onSubmit={onSubmit} noValidate>
            <FormAlert message={formError} />

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="register-first-name" className={labelClass}>
                  نام
                </label>
                <input
                  id="register-first-name"
                  name="firstName"
                  type="text"
                  autoComplete="given-name"
                  placeholder="Diane"
                  value={values.firstName}
                  onChange={(event) => setValue("firstName", event.target.value)}
                  aria-invalid={!!errors.firstName || undefined}
                  aria-describedby={errors.firstName ? "register-first-name-error" : undefined}
                  className={invalid(inputClass, !!errors.firstName)}
                />
                <FieldError id="register-first-name-error" message={errors.firstName} />
              </div>
              <div>
                <label htmlFor="register-last-name" className={labelClass}>
                  نام خانوادگی
                </label>
                <input
                  id="register-last-name"
                  name="lastName"
                  type="text"
                  autoComplete="family-name"
                  placeholder="Whitfield"
                  value={values.lastName}
                  onChange={(event) => setValue("lastName", event.target.value)}
                  aria-invalid={!!errors.lastName || undefined}
                  aria-describedby={errors.lastName ? "register-last-name-error" : undefined}
                  className={invalid(inputClass, !!errors.lastName)}
                />
                <FieldError id="register-last-name-error" message={errors.lastName} />
              </div>
            </div>

            <div>
              <label htmlFor="register-email" className={labelClass}>
                ایمیل کاری
              </label>
              <div className="relative mt-1.5">
                <i className="icon-mail absolute top-1/2 -translate-y-1/2 start-3 text-[14px] text-tertiary" />
                <input
                  id="register-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  value={values.email}
                  onChange={(event) => setValue("email", event.target.value)}
                  aria-invalid={!!errors.email || undefined}
                  aria-describedby={errors.email ? "register-email-error" : undefined}
                  className={invalid("w-full ps-9 pe-3 py-2.5 rounded-lg text-[12.5px] outline-none bg-sunken-bordered", !!errors.email)}
                />
              </div>
              <FieldError id="register-email-error" message={errors.email} />
            </div>

            <div>
              <label htmlFor="register-password" className={labelClass}>
                رمز عبور
              </label>
              <PasswordInput
                id="register-password"
                name="password"
                autoComplete="new-password"
                placeholder="یک رمز عبور قوی بسازید"
                className="w-full ps-9 pe-3 py-2.5 rounded-lg text-[12.5px] outline-none bg-sunken-bordered"
                showToggle={false}
                value={values.password}
                onChange={(event) => setValue("password", event.target.value)}
                hasError={!!errors.password}
                aria-describedby="register-password-strength register-password-error"
              />
              <div id="register-password-strength" className="flex items-center gap-1.5 mt-2" aria-live="polite">
                {[0, 1, 2, 3].map((segment) => (
                  <span
                    key={segment}
                    className={`flex-1 h-1 rounded-full ${segment < strength.score ? strength.barClass : "bg-border-subtle"}`}
                  />
                ))}
                {/* Non-breaking space keeps the row height while empty, so the form doesn't jump */}
                <span className={`text-[11px] font-semibold ${strength.textClass}`}>{strength.label || " "}</span>
              </div>
              <FieldError id="register-password-error" message={errors.password} />
            </div>

            <div>
              <label className="flex items-start gap-2 text-[12px] text-tertiary">
                <input
                  type="checkbox"
                  name="acceptTerms"
                  className="size-3.5 rounded mt-0.5"
                  checked={values.acceptTerms}
                  onChange={(event) => setValue("acceptTerms", event.target.checked)}
                  aria-invalid={!!errors.acceptTerms || undefined}
                  aria-describedby={errors.acceptTerms ? "register-terms-error" : undefined}
                />
                با{" "}
                <Link to={all_routes.termsOfService} className="font-semibold text-primary-600">
                  شرایط استفاده
                </Link>{" "}
                و{" "}
                <Link to={all_routes.privacyPolicy} className="font-semibold text-primary-600">
                  حریم خصوصی
                </Link>
              </label>
              <FieldError id="register-terms-error" message={errors.acceptTerms} />
            </div>

            <SubmitButton loading={isSubmitting} icon="icon-arrow-right">
              {isSubmitting ? "در حال ساخت حساب" : "ساخت حساب"}
            </SubmitButton>
          </form>

          <p className="text-center text-[12.5px] mt-6 text-tertiary">
            قبلاً حساب ساخته‌اید؟{" "}
            <Link to={all_routes.login} className="font-semibold text-primary-600">
              ورود
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
