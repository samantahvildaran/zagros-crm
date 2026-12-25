import LoginBrandPanel from "../../components/login-brand-panel/LoginBrandPanel";
import { Link, useLocation, useNavigate } from "react-router-dom";
import FieldError from "../../components/form-feedback/FieldError";
import FormAlert from "../../components/form-feedback/FormAlert";
import ImageWithBasePath from "../../components/image-with-base-path";
import PasswordInput from "../../components/password-input/PasswordInput";
import SubmitButton from "../../components/submit-button/SubmitButton";
import { DEMO_CREDENTIALS } from "../../core/auth/authService";
import { SESSION_EXPIRED_NOTICE } from "../../core/auth/authSession";
import { useForm } from "../../hooks/useForm";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { signIn } from "../../redux/slices/authSlice";
import { all_routes } from "../../routes/all_routes";
import type { RedirectState } from "../../routes/authGuards";
import { validateRequired } from "../../utils/validation";

const inputClass = "w-full ps-9 pe-3 py-2.5 rounded-lg text-[12.5px] outline-none bg-sunken-bordered focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2";

const Login = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const redirect = useLocation().state as RedirectState;
  const sessionNotice = useAppSelector((state) => state.auth.notice);
  const { values, errors, formError, isSubmitting, setValue, handleSubmit } = useForm(
    { email: DEMO_CREDENTIALS.email, password: DEMO_CREDENTIALS.password, remember: true },
    ({ email, password }) => ({
      email: validateRequired(email, "شماره تلفن یا نام کاربری را وارد کنید."),
      password: validateRequired(password, "وارد کردن رمز عبور الزامی است."),
    })
  );

  const onSubmit = handleSubmit(async ({ email, password, remember }) => {
    await dispatch(signIn({ email, password, remember }));
    navigate(redirect?.from ?? all_routes.dashboard, { replace: true });
  });

  const notice = formError ? undefined : sessionNotice ?? redirect?.notice;

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-base">
      {/* Left: form */}
      <div className="flex flex-col justify-center px-6 sm:px-10 lg:px-16 py-10">
        <div className="w-full max-w-[400px] mx-auto">
          <Link to={all_routes.dashboard} className="flex flex-col items-center gap-2.5 mb-8 text-center">
            <ImageWithBasePath src="icon/radasoft-icon.png" alt="لوگوی راداسافت" className="login-logo !size-11 !rounded-full object-cover" />
            <span className="font-display font-extrabold text-[18px] text-primary-700">راداسافت</span>
          </Link>

          <h1 className="font-display font-bold text-[22px] text-center">ارتباط با مشتریان CRM راداسافت</h1>
          <p className="text-[12.5px] mt-1.5 text-center text-tertiary">برای ورود به سامانه اطلاعات حساب کاربری خود را وارد کنید.</p>

          <form className="space-y-4 mt-6" onSubmit={onSubmit} noValidate>
            <FormAlert message={formError} />
            <FormAlert message={notice} variant={notice === SESSION_EXPIRED_NOTICE ? "danger" : "success"} />

            <div>
              <label htmlFor="login-email" className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                شماره تلفن / نام کاربری
              </label>
              <div className="relative mt-1.5">
                <i className="icon-phone absolute top-1/2 -translate-y-1/2 left-3 text-[14px] text-tertiary" />
                <input
                  id="login-email"
                  name="email"
                  type="text"
                  autoComplete="username"
                  placeholder="شماره تلفن یا نام کاربری"
                  value={values.email}
                  onChange={(event) => setValue("email", event.target.value)}
                  style={{ direction: "ltr", textAlign: "left" }}
                  aria-invalid={!!errors.email || undefined}
                  aria-describedby={errors.email ? "login-email-error" : undefined}
                  className={errors.email ? `${inputClass} !border-danger-500` : inputClass}
                />
              </div>
              <FieldError id="login-email-error" message={errors.email} />
            </div>

            <div className="relative">
              <label htmlFor="login-password" className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                رمز عبور
              </label>
              <PasswordInput
                id="login-password"
                name="password"
                autoComplete="current-password"
                value={values.password}
                className={`${inputClass} !pe-9`}
                style={{ direction: "ltr", textAlign: "left" }}
                onChange={(event) => setValue("password", event.target.value)}
                hasError={!!errors.password}
                aria-describedby={errors.password ? "login-password-error" : undefined}
              />
              <FieldError id="login-password-error" message={errors.password} />
              <button
                type="button"
                onClick={() => navigate(all_routes.forgotPassword)}
                className="absolute top-0 left-0 text-[11.5px] font-semibold text-primary-600 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
              >
                رمز عبور را فراموش کرده‌اید؟
              </button>
            </div>

            <label className="flex items-center gap-2 text-[12px] font-medium cursor-pointer">
              <input
                type="checkbox"
                name="remember"
                className="size-3.5 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
                checked={values.remember}
                onChange={(event) => setValue("remember", event.target.checked)}
              />
              ذخیره نام کاربری و گذرواژه
            </label>

            <SubmitButton
              loading={isSubmitting}
              icon="icon-arrow-right"
              className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
            >
              {isSubmitting ? "در حال ورود" : "ورود"}
            </SubmitButton>
          </form>

          <div className="mt-6">
            <Link
              to={all_routes.otpLogin}
              state={{ from: redirect?.from }}
              className="block w-full py-2.5 px-4 rounded-lg border border-border-color bg-gray-100 text-gray-700 text-center text-[12.5px] font-semibold transition-colors hover:bg-gray-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
            >
              ورود با کد یکبار مصرف
            </Link>
          </div>

          <aside aria-label="پشتیبانی و فروش" className="flex items-center gap-3 mt-7 pt-5 border-t border-[var(--border-subtle)]">
            <span className="icon-chip is-primary !size-12 !rounded-xl shrink-0">
              <i aria-hidden="true" className="icon-headset text-[22px]" />
            </span>
            <div>
              <h2 className="font-display font-bold text-[13px]">پشتیبانی و فروش</h2>
              <p className="text-[11.5px] mt-1 text-tertiary">شماره شرکت</p>
              <a href="tel:+983591092739" dir="ltr" className="inline-block mt-1 text-[13px] font-bold text-primary-700 hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2">
                ۰۳۵-۹۱۰۹۲۷۳۹
              </a>
            </div>
          </aside>

        </div>
      </div>

      {/* Right: brand panel */}
      <LoginBrandPanel />
    </div>
  );
};

export default Login;

