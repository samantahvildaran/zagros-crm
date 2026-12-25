import { Link, useNavigate } from "react-router-dom";
import AuthSupport from "../../components/auth-support/AuthSupport";
import FieldError from "../../components/form-feedback/FieldError";
import FormAlert from "../../components/form-feedback/FormAlert";
import ImageWithBasePath from "../../components/image-with-base-path";
import PasswordInput from "../../components/password-input/PasswordInput";
import SubmitButton from "../../components/submit-button/SubmitButton";
import { useForm } from "../../hooks/useForm";
import { useAppDispatch } from "../../redux/hooks";
import { completePasswordReset } from "../../redux/slices/authSlice";
import { all_routes } from "../../routes/all_routes";
import type { RedirectState } from "../../routes/authGuards";
import { passwordRules, validateNewPassword } from "../../utils/validation";

const labelClass = "text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary";

const ResetPassword = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  // The service requires a verified recovery flow before updating the password.
  const { values, errors, formError, isSubmitting, setValue, handleSubmit } = useForm(
    { password: "", confirmPassword: "" },
    ({ password, confirmPassword }) => ({
      password: validateNewPassword(password),
      confirmPassword: !confirmPassword
        ? "رمز عبور جدید را دوباره وارد کنید."
        : confirmPassword !== password
          ? "رمزهای عبور یکسان نیستند."
          : undefined,
    })
  );

  const onSubmit = handleSubmit(async ({ password }) => {
    await dispatch(completePasswordReset(password));
    const state: RedirectState = { notice: "رمز عبور شما تغییر کرد. با رمز جدید وارد شوید." };
    navigate(all_routes.login, { replace: true, state });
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
            <i className="icon-lock-keyhole text-[18px]" />
          </span>
          <h1 className="font-display font-bold text-[19px] mt-4">رمز عبور جدید تعیین کنید</h1>
          <p className="text-[12.5px] mt-1.5 text-tertiary">
            رمز عبور جدید باید با رمزهای قبلی متفاوت باشد.
          </p>

          <form className="space-y-4 mt-5" onSubmit={onSubmit} noValidate>
            <FormAlert message={formError} />

            <div>
              <label htmlFor="reset-password" className={labelClass}>
                رمز عبور جدید
              </label>
              <PasswordInput
                id="reset-password"
                name="password"
                autoComplete="new-password"
                value={values.password}
                onChange={(event) => setValue("password", event.target.value)}
                hasError={!!errors.password}
                aria-describedby="reset-password-rules reset-password-error"
              />
              <FieldError id="reset-password-error" message={errors.password} />
            </div>

            <div>
              <label htmlFor="reset-confirm-password" className={labelClass}>
                تکرار رمز عبور جدید
              </label>
              <PasswordInput
                id="reset-confirm-password"
                name="confirmPassword"
                autoComplete="new-password"
                value={values.confirmPassword}
                onChange={(event) => setValue("confirmPassword", event.target.value)}
                hasError={!!errors.confirmPassword}
                aria-describedby={errors.confirmPassword ? "reset-confirm-password-error" : undefined}
              />
              <FieldError id="reset-confirm-password-error" message={errors.confirmPassword} />
            </div>

            {/* Requirements tick off live as the new password is typed */}
            <div id="reset-password-rules" className="space-y-1.5">
              {passwordRules.map((rule) => {
                const met = rule.test(values.password);
                return (
                  <p
                    key={rule.label}
                    className={`flex items-center gap-1.5 text-[11.5px] ${met ? "text-[var(--color-success-600)]" : "text-tertiary"}`}
                  >
                    <i className={met ? "icon-check text-[11px]" : "icon-circle text-[6px]"} />
                    {rule.label}
                  </p>
                );
              })}
            </div>

            <SubmitButton loading={isSubmitting} icon="icon-arrow-right">
              {isSubmitting ? "در حال تغییر رمز عبور" : "تغییر رمز عبور"}
            </SubmitButton>
          </form>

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

export default ResetPassword;

