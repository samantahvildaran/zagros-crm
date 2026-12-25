// components/auth/ResetPassword.tsx
"use client";

import Button from "@/components/ui/Button";
import { useState, useEffect } from "react";
import { Eye, EyeOff, ChevronRight } from "lucide-react";
import { authApi } from "@/lib/api-client";

type Step = "mobile" | "verify" | "reset";

interface ResetPasswordProps {
  onBack: () => void;
}

export default function ResetPassword({ onBack }: ResetPasswordProps) {
  const [step, setStep] = useState<Step>("mobile");
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [otpTimer, setOtpTimer] = useState(0);

  useEffect(() => {
    if (otpTimer <= 0) return;
    const t = setTimeout(() => setOtpTimer((prev) => prev - 1), 1000);
    return () => clearTimeout(t);
  }, [otpTimer]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const isValidMobile = (v: string) => /^09[0-9]{9}$/.test(v);

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!mobile || !isValidMobile(mobile)) {
      setError("شماره موبایل معتبر نیست");
      return;
    }
    setLoading(true);
    try {
      const data = await authApi.forgotPassword(mobile);
      if (data.ok) {
        setOtpTimer(300);
        setStep("verify");
      }
      else setError(data.message || "خطایی رخ داد");
    } catch (err: any) {
      setError(err.message || "خطا در ارسال کد");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!otp || otp.length < 4) {
      setError("کد تایید را وارد کنید");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api"}/login/verify-reset-otp`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ mobile, otp }),
        },
      );
      const data = await res.json();
      if (data.success || data.ok) setStep("reset");
      else setError(data.message || "کد تایید اشتباه است");
    } catch (err: any) {
      setError(err.message || "خطا در تایید کد");
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!newPassword || !confirmPassword) {
      setError("تمام فیلدها الزامی هستند");
      return;
    }
    if (newPassword.length < 6) {
      setError("رمز عبور باید حداقل ۶ کاراکتر باشد");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("رمز عبور و تکرار آن یکسان نیستند");
      return;
    }
    setLoading(true);
    try {
      const data = await authApi.resetPassword({ mobile, otp, newPassword });
      if (data.success || data.ok) {
        alert("رمز عبور با موفقیت تغییر یافت");
        onBack();
      } else {
        setError(data.message || "تغییر رمز ناموفق بود");
      }
    } catch (err: any) {
      setError(err.message || "خطایی رخ داد");
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    setError("");
    if (step === "verify") {
      setStep("mobile");
      setOtp("");
    } else if (step === "reset") {
      setStep("verify");
      setNewPassword("");
      setConfirmPassword("");
    }
  };

  return (
    <div>
      <div className="mb-8 text-center">
        <h1 className="mb-2 text-[20px] text-gray-900 dark:text-white">
          {step === "mobile" && "فراموشی رمز عبور"}
          {step === "verify" && "تایید کد"}
          {step === "reset" && "رمز عبور جدید"}
        </h1>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          {step === "mobile" && "شماره موبایل خود را وارد کنید"}
          {step === "verify" && `کد تایید به ${mobile} ارسال شد`}
          {step === "reset" && "رمز عبور جدید را وارد کنید"}
        </p>
      </div>

      {step !== "mobile" && (
        <Button
          onClick={handleBack}
          variant="ghost"
          hideIcon
          className="mb-6 gap-1 text-gray-500 hover:text-[#3b82f6]"
        >
          <ChevronRight size={16} />
          <span>بازگشت</span>
        </Button>
      )}

      {step === "mobile" && (
        <form onSubmit={handleSendOtp} className="space-y-4" dir="rtl">
          <div>
            <label className="mb-2 block text-right text-xs text-gray-700 dark:text-gray-400">
              شماره موبایل
            </label>
            <input
              type="tel"
              value={mobile}
              maxLength={11}
              inputMode="numeric"
              onChange={(e) => {
                setMobile(e.target.value.replace(/\D/g, "").slice(0, 11));
                setError("");
              }}
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:text-white dark:placeholder:text-gray-600"
              placeholder="09123456789"
              disabled={loading}
            />
          </div>
          {error && (
            <div className="rounded-xl border border-red-100 bg-red-50 p-3 text-right text-xs text-red-600 dark:border-red-900/50 dark:bg-red-900/20 dark:text-red-400">
              {error}
            </div>
          )}
          <Button
            type="submit"
            disabled={loading || !mobile}
            variant="primary"
            size="lg"
            hideIcon
            loading={loading}
            fullWidth
            className="py-3.5"
          >
            {loading ? "در حال ارسال..." : "ارسال کد تایید"}
          </Button>
          <Button
            type="button"
            onClick={onBack}
            variant="secondary"
            size="lg"
            hideIcon
            fullWidth
            className="py-3"
          >
            بازگشت به ورود
          </Button>
        </form>
      )}

      {step === "verify" && (
        <form onSubmit={handleVerifyOtp} className="space-y-4" dir="rtl">
          <div>
            <label className="mb-2 block text-right text-xs text-gray-700 dark:text-gray-400">
              کد تایید
            </label>
            <input
              type="text"
              inputMode="numeric"
              maxLength={4}
              value={otp}
              onChange={(e) => {
                setOtp(e.target.value.replace(/\D/g, ""));
                setError("");
              }}
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-center text-lg tracking-[0.5em] text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:text-white dark:placeholder:text-gray-600"
              placeholder="۱۲۳۴"
              disabled={loading}
            />
          </div>
          {error && (
            <div className="rounded-xl border border-red-100 bg-red-50 p-3 text-right text-xs text-red-600 dark:border-red-900/50 dark:bg-red-900/20 dark:text-red-400">
              {error}
            </div>
          )}
          <Button
            type="submit"
            disabled={loading || !otp}
            variant="primary"
            size="lg"
            hideIcon
            loading={loading}
            fullWidth
            className="py-3.5"
          >
            {loading ? "در حال بررسی..." : "تایید کد"}
          </Button>
          {otpTimer > 0 ? (
            <p className="text-center text-xs text-gray-600 dark:text-gray-400">
              کد تا {formatTime(otpTimer)} دیگر معتبر است
            </p>
          ) : (
            <p className="text-center text-xs text-gray-600 dark:text-gray-400">
              کد را دریافت نکردید؟{" "}
              <button
                type="button"
                onClick={handleSendOtp}
                className="font-semibold text-[#3b82f6] hover:underline dark:text-[#60a5fa]"
              >
                ارسال مجدد
              </button>
            </p>
          )}
        </form>
      )}

      {step === "reset" && (
        <form onSubmit={handleResetPassword} className="space-y-4" dir="rtl">
          <div>
            <label className="mb-2 block text-right text-xs text-gray-700 dark:text-gray-400">
              رمز عبور جدید
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={newPassword}
                onChange={(e) => {
                  setNewPassword(e.target.value);
                  setError("");
                }}
                placeholder="حداقل ۶ کاراکتر"
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:text-white dark:placeholder:text-gray-600"
                disabled={loading}
              />
              <Button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                variant="ghost"
                size="icon"
                hideIcon
                className="absolute left-2 top-1/2 h-8 w-8 -translate-y-1/2 text-gray-500"
                aria-label="نمایش رمز"
              >
                {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
              </Button>
            </div>
          </div>
          <div>
            <label className="mb-2 block text-right text-xs text-gray-700 dark:text-gray-400">
              تکرار رمز عبور
            </label>
            <div className="relative">
              <input
                type={showConfirm ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  setError("");
                }}
                placeholder="رمز عبور را تکرار کنید"
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a] dark:text-white dark:placeholder:text-gray-600"
                disabled={loading}
              />
              <Button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                variant="ghost"
                size="icon"
                hideIcon
                className="absolute left-2 top-1/2 h-8 w-8 -translate-y-1/2 text-gray-500"
                aria-label="نمایش رمز"
              >
                {showConfirm ? <Eye size={18} /> : <EyeOff size={18} />}
              </Button>
            </div>
          </div>
          {error && (
            <div className="rounded-xl border border-red-100 bg-red-50 p-3 text-right text-xs text-red-600 dark:border-red-900/50 dark:bg-red-900/20 dark:text-red-400">
              {error}
            </div>
          )}
          <Button
            type="submit"
            disabled={loading || !newPassword || !confirmPassword}
            variant="primary"
            size="lg"
            hideIcon
            loading={loading}
            fullWidth
            className="py-3.5"
          >
            {loading ? "در حال تغییر..." : "تغییر رمز عبور"}
          </Button>
        </form>
      )}
    </div>
  );
}
