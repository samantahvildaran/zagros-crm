import { useEffect, useState, type ClipboardEvent, type FormEvent, type KeyboardEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import AuthSupport from "../../components/auth-support/AuthSupport";
import FieldError from "../../components/form-feedback/FieldError";
import FormAlert from "../../components/form-feedback/FormAlert";
import ImageWithBasePath from "../../components/image-with-base-path";
import SubmitButton from "../../components/submit-button/SubmitButton";
import { DEMO_CREDENTIALS, DEMO_OTP } from "../../core/auth/authService";
import { AppError, getErrorMessage } from "../../core/errors/appError";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { resendVerificationCode, verifyCode } from "../../redux/slices/authSlice";
import { all_routes } from "../../routes/all_routes";
import type { RedirectState } from "../../routes/authGuards";

const DEFAULT_CODE_LENGTH = 6;
const OTP_LOGIN_CODE_LENGTH = 4;
const RESEND_COOLDOWN_SECONDS = 30;

const filledClass =
  "size-11 rounded-lg text-center [direction:ltr] text-[16px] font-bold outline-none u-background-surface-sunken_border-1px-solid-color-primary-400";
const emptyClass = "size-11 rounded-lg text-center [direction:ltr] text-[16px] font-bold outline-none bg-sunken-bordered";

const formatCountdown = (seconds: number) => `00:${String(seconds).padStart(2, "0")}`;
const formatExpiry = (seconds: number) => `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
const normalizeCode = (value: string) => value
  .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
  .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)))
  .replace(/\D/g, "");

// A single keystroke leaves the old digit plus the new one ("4" → "47"): keep the new one.
// Anything longer is an SMS autofill of the whole code into the first box: keep all of it.
const getTypedDigits = (value: string, previous: string) =>
  value.length > 2 ? value : value.replace(previous, "") || value.slice(-1);

const VerifyOtp = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const redirect = useLocation().state as RedirectState;
  const { flow, user } = useAppSelector((state) => state.auth);
  const isOtpLogin = flow?.purpose === "otp-login";
  const isServerOtp = isOtpLogin || flow?.purpose === "reset";
  const codeLength = isServerOtp ? OTP_LOGIN_CODE_LENGTH : DEFAULT_CODE_LENGTH;
  // Opened without a sign-up/recovery flow (e.g. from the sidebar): preview with a sample address.
  const email = flow?.email ?? user?.email ?? DEMO_CREDENTIALS.email;

  // Server OTPs are entered by the user; legacy preview flows keep their demo code.
  const [digits, setDigits] = useState<string[]>(() =>
    isServerOtp ? Array(OTP_LOGIN_CODE_LENGTH).fill("") : DEMO_OTP.split("")
  );
  const [codeError, setCodeError] = useState<string>();
  const [formError, setFormError] = useState<string>();
  const [notice, setNotice] = useState<string>();
  const [isVerifying, setIsVerifying] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(RESEND_COOLDOWN_SECONDS);
  const [now, setNow] = useState(Date.now);
  const [fallbackExpiresAt] = useState(() => Date.now() + (isOtpLogin ? flow.expiresIn ?? 180 : 180) * 1000);
  const codeExpiresAt = isOtpLogin ? flow.expiresAt ?? fallbackExpiresAt : fallbackExpiresAt;
  const codeSecondsLeft = Math.max(0, Math.ceil((codeExpiresAt - now) / 1000));

  useEffect(() => {
    if (!isOtpLogin) return;
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [isOtpLogin]);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setTimeout(() => setSecondsLeft((seconds) => seconds - 1), 1000);
    return () => clearTimeout(timer);
  }, [secondsLeft]);

  const focusDigit = (index: number) =>
    document.getElementById(`otp-digit-${Math.max(0, Math.min(index, codeLength - 1))}`)?.focus();

  const clearMessages = () => {
    setCodeError(undefined);
    setFormError(undefined);
    setNotice(undefined);
  };

  const updateDigits = (startIndex: number, value: string) => {
    const incoming = normalizeCode(value).slice(0, codeLength - startIndex).split("");
    if (!incoming.length) return;
    setDigits((prev) => prev.map((digit, index) => incoming[index - startIndex] ?? digit));
    clearMessages();

    focusDigit(startIndex + incoming.length);
  };

  const handleKeyDown = (index: number, event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Backspace") {
      event.preventDefault();
      clearMessages();
      if (digits[index]) {
        setDigits((prev) => prev.map((digit, i) => (i === index ? "" : digit)));
      } else if (index > 0) {
        setDigits((prev) => prev.map((digit, i) => (i === index - 1 ? "" : digit)));
        focusDigit(index - 1);
      }
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      focusDigit(index - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      focusDigit(index + 1);
    }
  };

  const handlePaste = (index: number, event: ClipboardEvent<HTMLInputElement>) => {
    event.preventDefault();
    updateDigits(index, event.clipboardData.getData("text"));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isVerifying) return;
    clearMessages();

    if (isOtpLogin && codeExpiresAt <= Date.now()) {
      setCodeError("اعتبار کد تمام شده است؛ کد جدید درخواست کنید.");
      return;
    }

    const code = digits.join("");
    if (code.length < codeLength) {
      setCodeError(`هر ${codeLength} رقم کد را وارد کنید.`);
      focusDigit(digits.findIndex((digit) => !digit));
      return;
    }

    setIsVerifying(true);
    try {
      const purpose = flow?.purpose;
      await dispatch(verifyCode(code));
      // Recovery continues to choosing a new password; sign-up (and a preview) goes to the app.
      navigate(purpose === "reset" ? all_routes.resetPassword : redirect?.from ?? all_routes.dashboard, { replace: true });
    } catch (error) {
      if (error instanceof AppError && error.field === "code") {
        setCodeError(error.message);
        focusDigit(0);
      } else {
        setFormError(getErrorMessage(error));
      }
      setIsVerifying(false);
    }
  };

  const handleResend = async () => {
    if (secondsLeft > 0 || isResending) return;
    clearMessages();
    setIsResending(true);
    try {
      await dispatch(resendVerificationCode());
      setDigits(Array(codeLength).fill(""));
      setNotice(`کد جدید به ${email} ارسال شد.`);
      setSecondsLeft(RESEND_COOLDOWN_SECONDS);
      focusDigit(0);
    } catch (error) {
      setFormError(getErrorMessage(error));
    } finally {
      setIsResending(false);
    }
  };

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
            <i className="icon-shield-check text-[18px]" />
          </span>
          <h1 className="font-display font-bold text-[19px] mt-4">{isOtpLogin ? "ورود با کد یکبار مصرف" : "تأیید هویت"}</h1>
          <p className="text-[12.5px] mt-1.5 text-tertiary">
            کد {codeLength.toLocaleString("fa-IR")} رقمی ارسال‌شده به <bdi dir="ltr" className="font-semibold text-primary-c">{email}</bdi> را وارد کنید.
          </p>

          <form className="mt-5" onSubmit={handleSubmit} noValidate>
            <FormAlert message={formError} className="mb-4 text-start" />
            <FormAlert message={notice} variant="success" className="mb-4 text-start" />
            {isServerOtp && flow?.developmentOtp && (
              <FormAlert
                message={`کد تست محیط توسعه: ${flow.developmentOtp}`}
                variant="success"
                className="mb-4 text-start"
              />
            )}

            <div
              className="flex items-center justify-center gap-2 [direction:ltr]"
              role="group"
              aria-label="کد تأیید"
                  aria-describedby={[codeError ? "otp-error" : "", isOtpLogin ? "otp-expiry" : ""].filter(Boolean).join(" ") || undefined}
            >
              {digits.map((digit, index) => (
                <input
                  key={index}
                  id={`otp-digit-${index}`}
                  type="text"
                  inputMode="numeric"
                  autoComplete={index === 0 ? "one-time-code" : "off"}
                  value={digit}
                  aria-label={`رقم ${index + 1} از ${codeLength}`}
                  aria-invalid={!!codeError || undefined}
                  onChange={(event) => updateDigits(index, getTypedDigits(event.target.value, digit))}
                  onKeyDown={(event) => handleKeyDown(index, event)}
                  onPaste={(event) => handlePaste(index, event)}
                  onFocus={(event) => event.target.select()}
                  className={`${digit ? filledClass : emptyClass}${codeError ? " !border-danger-500" : ""}`}
                />
              ))}
            </div>
            <FieldError id="otp-error" message={codeError} className="justify-center" />

            {isOtpLogin && (
              <p id="otp-expiry" className={`text-[11.5px] mt-3 text-center ${codeSecondsLeft ? "text-tertiary" : "text-danger-600"}`}>
                {codeSecondsLeft ? <>زمان باقی‌مانده: <bdi dir="ltr" className="font-semibold text-primary-600">{formatExpiry(codeSecondsLeft)}</bdi></> : "اعتبار کد تمام شده است؛ کد جدید درخواست کنید."}
              </p>
            )}

            <p className="text-[12px] mt-4 text-center text-tertiary">
              کد را دریافت نکرده‌اید؟{" "}
              <button
                type="button"
                onClick={handleResend}
                disabled={secondsLeft > 0 || isResending}
                className="font-semibold text-primary-600 disabled:opacity-60 enabled:cursor-pointer"
              >
                {isResending ? "در حال ارسال…" : "ارسال مجدد"}
              </button>
              {secondsLeft > 0 && (
                <>
                  {" "}
                  تا ارسال مجدد: <span className="font-semibold">{formatCountdown(secondsLeft)}</span>
                </>
              )}
            </p>

            <SubmitButton loading={isVerifying} className="mt-5">
              {isVerifying ? "در حال بررسی" : isOtpLogin ? "تأیید و ورود" : "تأیید و ادامه"}
            </SubmitButton>
          </form>

          {isOtpLogin && (
            <Link to={all_routes.otpLogin} state={{ from: redirect?.from }} className="block text-center text-[12px] font-semibold mt-4 text-primary-600">
              ویرایش شماره موبایل
            </Link>
          )}

          <Link
            to={all_routes.login}
            state={{ from: redirect?.from }}
            className="flex items-center justify-center gap-1.5 text-[12.5px] font-semibold mt-6 text-secondary"
          >
            <i className="icon-arrow-left text-[13px]" />
            بازگشت به ورود
          </Link>
        </div>
        {isOtpLogin && <AuthSupport />}
      </div>
    </div>
  );
};

export default VerifyOtp;

