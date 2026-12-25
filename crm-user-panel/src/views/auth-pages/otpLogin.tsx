import { Link, useLocation, useNavigate } from "react-router-dom";
import AuthSupport from "../../components/auth-support/AuthSupport";
import FieldError from "../../components/form-feedback/FieldError";
import FormAlert from "../../components/form-feedback/FormAlert";
import ImageWithBasePath from "../../components/image-with-base-path";
import LoginBrandPanel from "../../components/login-brand-panel/LoginBrandPanel";
import SubmitButton from "../../components/submit-button/SubmitButton";
import { useForm } from "../../hooks/useForm";
import { useAppDispatch } from "../../redux/hooks";
import { requestOtpLogin } from "../../redux/slices/authSlice";
import { all_routes } from "../../routes/all_routes";
import type { RedirectState } from "../../routes/authGuards";
import { validateRequired } from "../../utils/validation";

const inputClass = "w-full ps-9 pe-3 py-2.5 rounded-lg text-[12.5px] outline-none bg-sunken-bordered focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2";

const OtpLogin = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const redirect = useLocation().state as RedirectState;
  const { values, errors, formError, isSubmitting, setValue, handleSubmit } = useForm(
    { email: "", remember: true },
    ({ email }) => ({ email: validateRequired(email, "شماره موبایل خود را وارد کنید.") }),
  );

  const onSubmit = handleSubmit(async ({ email, remember }) => {
    await dispatch(requestOtpLogin(email, remember));
    navigate(all_routes.verifyOtp, { state: { from: redirect?.from } });
  });

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-base">
      <div className="flex flex-col justify-center px-6 sm:px-10 lg:px-16 py-10">
        <div className="w-full max-w-[400px] mx-auto">
          <Link to={all_routes.login} className="flex items-center gap-2.5 mb-10">
            <ImageWithBasePath src="icon/radasoft-icon.png" alt="لوگوی راداسافت" className="login-logo !size-11 !rounded-full object-cover" />
            <span className="font-display font-extrabold text-[18px] text-primary-700">راداسافت</span>
          </Link>
          <h1 className="font-display font-bold text-[22px]">ورود با کد یکبار مصرف</h1>
          <form className="space-y-4 mt-6" onSubmit={onSubmit} noValidate>
            <FormAlert message={formError} />
            <div>
              <label htmlFor="otp-mobile" className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">شماره موبایل</label>
              <div className="relative mt-1.5">
                <i aria-hidden="true" className="icon-phone absolute top-1/2 -translate-y-1/2 left-3 text-[14px] text-tertiary pointer-events-none" />
                <input
                  id="otp-mobile"
                  name="email"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="09xxxxxxxxx"
                  value={values.email}
                  onChange={(event) => setValue("email", event.target.value)}
                  style={{ direction: "ltr", textAlign: "left" }}
                  aria-invalid={!!errors.email || undefined}
                  aria-describedby={errors.email ? "otp-mobile-error" : undefined}
                  className={errors.email ? `${inputClass} !border-danger-500` : inputClass}
                />
              </div>
              <FieldError id="otp-mobile-error" message={errors.email} />
            </div>
            <label className="flex items-center gap-2 text-[12px] font-medium cursor-pointer">
              <input type="checkbox" name="remember" checked={values.remember} onChange={(event) => setValue("remember", event.target.checked)} className="size-3.5 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2" />
              مرا به خاطر بسپار
            </label>
            <SubmitButton loading={isSubmitting} icon="icon-arrow-right" className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2">
              {isSubmitting ? "در حال ارسال کد…" : "ارسال کد و ادامه"}
            </SubmitButton>
          </form>
          <div className="mt-6">
            <Link to={all_routes.login} state={{ from: redirect?.from }} className="flex items-center justify-center gap-1.5 w-full py-2.5 px-4 rounded-lg border border-border-color bg-gray-100 text-gray-700 text-[12.5px] font-semibold transition-colors hover:bg-gray-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2">
              <i className="icon-arrow-left text-[13px]" />بازگشت به ورود
            </Link>
          </div>
          <AuthSupport />
        </div>
      </div>
      <LoginBrandPanel />
    </div>
  );
};

export default OtpLogin;
