"use client";

import {
  ArrowLeft,
  Eye,
  EyeOff,
  LockKeyhole,
  UserRound,
} from "lucide-react";
import { FormEvent, useEffect, useState } from "react";
import { BRAND } from "@/lib/brand";
import { authApi } from "@/lib/api-client";
import { setAuthCookie } from "@/lib/utils";
import "@/components/mobile-ui/mobile.css";

export default function MobileLoginPage() {
  useEffect(() => {
    document.documentElement.classList.add("mobile-route-active");
    document.body.classList.add("mobile-route-active");

    return () => {
      document.documentElement.classList.remove("mobile-route-active");
      document.body.classList.remove("mobile-route-active");
    };
  }, []);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");
  const [errors, setErrors] = useState<{
    username?: string;
    password?: string;
  }>({});

  const submit = async (e: FormEvent) => {
    e.preventDefault();

    const next: { username?: string; password?: string } = {};

    if (!username.trim()) next.username = "نام کاربری یا شماره موبایل الزامی است";
    if (!password) next.password = "رمز عبور الزامی است";

    setErrors(next);
    setError("");
    if (Object.keys(next).length) return;

    setLoading(true);
    try {
      const result = await authApi.verify({
        username: username.trim(),
        password,
        rememberMe: remember,
      });

      const token = result?.token || result?.accessToken || result?.data?.token;
      if (!token) throw new Error("توکن ورود از سرور دریافت نشد");

      setAuthCookie(token, remember ? 30 : 7);
      window.location.href = "/mobile";
    } catch (err) {
      setError(err instanceof Error ? err.message : "ورود انجام نشد");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="crm-mobile-login crm-master-login" dir="rtl">
      <div className="crm-login-illustration" aria-hidden="true">
        <img
          src={BRAND.logo}
          alt={BRAND.name}
          draggable={false}
        />
      </div>

      <section className="crm-login-sheet">
        <div className="crm-login-heading">
          <h1>ورود به {BRAND.name}</h1>
        </div>

        <form onSubmit={submit} noValidate className="crm-login-form">
          <label
            className={`crm-login-field ${
              errors.username ? "is-invalid" : ""
            }`}
          >
            <span>شماره موبایل یا نام کاربری</span>

            <div className="relative flex h-14 w-full items-center rounded-2xl border-2 border-slate-300 bg-slate-50 transition-colors duration-200 focus-within:border-indigo-600 focus-within:ring-4 focus-within:ring-indigo-600/15">
              <UserRound size={20} className="pointer-events-none absolute left-4 text-slate-600" />
              <input
                dir="ltr"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  setErrors((v) => ({
                    ...v,
                    username: undefined,
                  }));
                }}
                autoComplete="username"
                placeholder="09121234567"
                className="mobile-login-input-v2 h-full w-full rounded-2xl border-0 bg-transparent px-12 text-left text-[16px] font-semibold text-slate-900 placeholder:text-slate-500 outline-none focus:border-0 focus:outline-none focus:ring-0"
              />
            </div>

            {errors.username ? <small>{errors.username}</small> : null}
          </label>

          <label
            className={`crm-login-field ${
              errors.password ? "is-invalid" : ""
            }`}
          >
            <span>رمز عبور</span>

            <div className="relative flex h-14 w-full items-center rounded-2xl border-2 border-slate-300 bg-slate-50 transition-colors duration-200 focus-within:border-indigo-600 focus-within:ring-4 focus-within:ring-indigo-600/15">
              <LockKeyhole size={20} className="pointer-events-none absolute left-4 text-slate-600" />

              <input
                dir="ltr"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setErrors((v) => ({
                    ...v,
                    password: undefined,
                  }));
                }}
                autoComplete="current-password"
                placeholder="رمز عبور خود را وارد کنید"
                className="mobile-login-input-v2 h-full w-full rounded-2xl border-0 bg-transparent px-12 text-left text-[16px] font-semibold text-slate-900 placeholder:text-slate-500 outline-none focus:border-0 focus:outline-none focus:ring-0"
              />

              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3.5 grid h-9 w-9 place-items-center rounded-xl border-0 bg-transparent text-slate-400 transition-colors hover:text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-600/20"
                aria-label="نمایش رمز"
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>

            {errors.password ? <small>{errors.password}</small> : null}
          </label>

          <div className="crm-login-options">
            <button
              type="button"
              onClick={() => setRemember((v) => !v)}
              className={`crm-login-remember ${
                remember ? "checked" : ""
              }`}
            >
              <span>{remember ? "✓" : ""}</span>
              مرا به خاطر بسپار
            </button>

            <a href="#">بازیابی رمز عبور</a>
          </div>

          {error ? <div className="crm-login-error">{error}</div> : null}

          <button disabled={loading} className="crm-login-submit">
            {loading ? "در حال ورود..." : "ورود"}
            <ArrowLeft size={21} />
          </button>
        </form>
      </section>

      <style jsx global>{`
        .mobile-login-input-v2,
        .mobile-login-input-v2:focus,
        .mobile-login-input-v2:focus-visible {
          appearance: none;
          -webkit-appearance: none;
        }

        .mobile-login-input-v2:-webkit-autofill,
        .mobile-login-input-v2:-webkit-autofill:hover,
        .mobile-login-input-v2:-webkit-autofill:focus,
        .mobile-login-input-v2:-webkit-autofill:active {
          -webkit-text-fill-color: #18253d !important;
          -webkit-box-shadow: 0 0 0 1000px #f8fafc inset !important;
          box-shadow: 0 0 0 1000px #f8fafc inset !important;
          background-color: #f8fafc !important;
          caret-color: #27334a;
          transition: background-color 9999s ease-out 0s;
        }
      `}</style>
    </main>
  );
}
