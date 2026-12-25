import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import FieldError from "../../components/form-feedback/FieldError";
import FormAlert from "../../components/form-feedback/FormAlert";
import ImageWithBasePath from "../../components/image-with-base-path";
import PasswordInput from "../../components/password-input/PasswordInput";
import SubmitButton from "../../components/submit-button/SubmitButton";
import { useForm } from "../../hooks/useForm";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { lockSession, signOut, unlockSession } from "../../redux/slices/authSlice";
import { all_routes } from "../../routes/all_routes";
import type { RedirectState } from "../../routes/authGuards";
import { validateRequired } from "../../utils/validation";

const LockScreen = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const redirect = useLocation().state as RedirectState;
  const { user, isLocked } = useAppSelector((state) => state.auth);

  // Opening the lock screen locks the session, so a reload can't skip the password.
  // Decided once on entry: unlocking must not re-trigger the lock before the redirect.
  const [lockOnEntry] = useState(() => !!user && !isLocked);
  useEffect(() => {
    if (lockOnEntry) dispatch(lockSession());
  }, [dispatch, lockOnEntry]);

  const { values, errors, formError, isSubmitting, setValue, handleSubmit } = useForm(
    { password: "" },
    ({ password }) => ({ password: validateRequired(password, "Enter your password to unlock.") })
  );

  // SessionRoute guarantees a user; this only narrows the type.
  if (!user) return null;

  const onSubmit = handleSubmit(async ({ password }) => {
    await dispatch(unlockSession(password));
    navigate(redirect?.from ?? all_routes.dashboard, { replace: true });
  });

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-sunken relative overflow-hidden">
      <div className="absolute -top-24 -left-24 size-72 rounded-full pointer-events-none bg-[var(--color-primary-300)] opacity-[0.25] blur-[70px]" />
      <div className="absolute -bottom-24 -right-24 size-72 rounded-full pointer-events-none bg-[var(--color-accent-300)] opacity-[0.22] blur-[70px]" />

      <div className="w-full max-w-[380px] relative">
        <Link to={all_routes.dashboard} className="flex items-center justify-center gap-2.5 mb-8">
          <ImageWithBasePath src="icon/radasoft-icon.png" alt="لوگوی راداسافت" className="login-logo" />
        </Link>

        <div className="surface-card p-7 shadow-[var(--shadow-lg)] text-center">
          <ImageWithBasePath
            src={user.avatar}
            className="size-16 rounded-full object-cover mx-auto ring-4 ring-[var(--surface-sunken)]"
            alt={`${user.firstName} ${user.lastName} profile photo`}
          />
          <h1 className="font-display font-bold text-[17px] mt-3">
            {user.firstName} {user.lastName}
          </h1>
          <p className="text-[12px] text-tertiary">{user.email}</p>

          <form className="space-y-4 mt-5 text-start" onSubmit={onSubmit} noValidate>
            <FormAlert message={formError} />

            <div>
              <label htmlFor="unlock-password" className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                برای باز کردن قفل، رمز عبور را وارد کنید
              </label>
              <PasswordInput
                id="unlock-password"
                name="password"
                autoComplete="current-password"
                autoFocus
                value={values.password}
                onChange={(event) => setValue("password", event.target.value)}
                hasError={!!errors.password}
                aria-describedby={errors.password ? "unlock-password-error" : undefined}
              />
              <FieldError id="unlock-password-error" message={errors.password} />
            </div>

            <SubmitButton loading={isSubmitting} icon="icon-lock-open" iconPosition="start">
              {isSubmitting ? "Unlocking" : "Unlock"}
            </SubmitButton>
          </form>

          <Link
            to={all_routes.login}
            onClick={() => dispatch(signOut())}
            className="flex items-center justify-center gap-1.5 text-[12.5px] font-semibold mt-6 text-secondary"
          >
            <i className="icon-log-out text-[13px]" />
            ورود با کاربر دیگر
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LockScreen;

