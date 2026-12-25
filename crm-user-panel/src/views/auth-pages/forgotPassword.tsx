import { Link, useNavigate } from "react-router-dom";
import AuthSupport from "../../components/auth-support/AuthSupport";
import FieldError from "../../components/form-feedback/FieldError";
import FormAlert from "../../components/form-feedback/FormAlert";
import ImageWithBasePath from "../../components/image-with-base-path";
import SubmitButton from "../../components/submit-button/SubmitButton";
import { useForm } from "../../hooks/useForm";
import { useAppDispatch } from "../../redux/hooks";
import { requestPasswordReset } from "../../redux/slices/authSlice";
import { all_routes } from "../../routes/all_routes";
import { validateRequired } from "../../utils/validation";

const inputClass = "w-full ps-9 pe-3 py-2.5 rounded-lg text-[12.5px] outline-none bg-sunken-bordered";

const ForgotPassword = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { values, errors, formError, isSubmitting, setValue, handleSubmit } = useForm(
    { email: "" },
    ({ email }) => ({ email: validateRequired(email, "شماره تلفن یا نام کاربری را وارد کنید.") })
  );

  const identifier = values.email.trim();
  const identifierIcon = /^[0-9۰-۹٠-٩+()\s-]*$/.test(identifier) ? "icon-phone" : "icon-user";

  const onSubmit = handleSubmit(async ({ email }) => {
    await dispatch(requestPasswordReset(email));
    navigate(all_routes.verifyOtp);
  });

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-sunken relative overflow-hidden">
      <div className="absolute -top-24 -left-24 size-72 rounded-full pointer-events-none bg-[var(--color-primary-300)] opacity-[0.25] blur-[70px]" />
      <div className="absolute -bottom-24 -right-24 size-72 rounded-full pointer-events-none bg-[var(--color-accent-300)] opacity-[0.22] blur-[70px]" />

      <div className="w-full max-w-[420px] relative">
        <Link to={all_routes.dashboard} className="flex items-center justify-center gap-2.5 mb-8">
          <ImageWithBasePath src="icon/radasoft-icon.png" alt="لوگوی راداسافت" className="login-logo" />
        </Link>

        <div className="surface-card p-7 shadow-[var(--shadow-lg)]">
          <span className="icon-chip is-primary size-11">
            <i className="icon-key-round text-[18px]" />
          </span>
          <h1 className="font-display font-bold text-[19px] mt-4">رمز عبور را فراموش کرده‌اید؟</h1>

          <form className="space-y-4 mt-5" onSubmit={onSubmit} noValidate>
            <FormAlert message={formError} />

            <div>
              <label htmlFor="forgot-email" className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                شماره تلفن / نام کاربری
              </label>
              <div className="relative mt-1.5">
                <span aria-hidden="true" className="absolute top-1/2 -translate-y-1/2 left-3 flex items-center gap-1 text-[14px] text-tertiary pointer-events-none">
                  <i className={identifierIcon} />
                </span>
                <input
                  id="forgot-email"
                  name="email"
                  type="text"
                  autoComplete="username"
                  placeholder="شماره تلفن یا نام کاربری"
                  value={values.email}
                  onChange={(event) => setValue("email", event.target.value)}
                  style={{ direction: "ltr", textAlign: "left", paddingLeft: "2.25rem" }}
                  aria-invalid={!!errors.email || undefined}
                  aria-describedby={errors.email ? "forgot-email-error" : undefined}
                  className={errors.email ? `${inputClass} !border-danger-500` : inputClass}
                />
              </div>
              <FieldError id="forgot-email-error" message={errors.email} />
            </div>

            <SubmitButton loading={isSubmitting} icon="icon-arrow-right">
              {isSubmitting ? "در حال ارسال کد بازیابی" : "ارسال کد بازیابی"}
            </SubmitButton>
          </form>

          <div className="flex items-start gap-2 p-3 rounded-lg mt-5 bg-[var(--surface-sunken)]">
            <i className="icon-shield-check text-[13px] mt-0.5 shrink-0 text-[var(--color-success-600)]" />
            <p className="text-[11px] text-[var(--text-tertiary)]">
              کد بازیابی تا ۳ دقیقه معتبر است و پس از تغییر رمز عبور، دیگر قابل استفاده نیست.
            </p>
          </div>

          <Link
            to={all_routes.login}
            className="flex items-center justify-center gap-1.5 text-[12.5px] font-semibold mt-6 text-secondary"
          >
            <i className="icon-arrow-left text-[13px]" />
            بازگشت به ورود
          </Link>
        </div>

        <AuthSupport />
      </div>
    </div>
  );
};

export default ForgotPassword;


