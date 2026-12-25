// app/(auth)/auth/login/page.tsx
"use client";
import Button from "@/components/ui/Button";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Eye, EyeOff } from "lucide-react";
import { authApi } from "@/lib/api-client";
import { cn, setAuthCookie } from "@/lib/utils";
import ResetPassword from "@/components/auth/ResetPassword";
import { BRAND } from "@/lib/brand";

/**
 * رنگ‌های هویت بصری این صفحه فقط محلی هستند.
 * Theme اصلی پنل ادمین دست‌نخورده می‌ماند.
 */
const LOGIN_BRAND = {
  navy900: "#10182A",
  navy800: "#17233C",
  navy700: "#22345A",
  gold500: "#D6A72C",
} as const;

/** چک‌باکس سفارشی با UI پنل (جایگزین input پیش‌فرض مرورگر) */
function CustomCheckbox({
  checked,
  onChange,
  label,
  disabled,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={() => !disabled && onChange(!checked)}
      disabled={disabled}
      className={cn(
        "group inline-flex items-center gap-2 text-xs transition",
        disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
      )}
    >
      <span
        className={cn(
          "relative grid h-4 w-4 shrink-0 place-items-center rounded transition-all duration-150",
          checked
            ? "border-[#3b82f6] bg-[#3b82f6] shadow-sm shadow-blue-500/30 dark:border-blue-500 dark:bg-blue-500"
            : "border border-gray-300 bg-white dark:border-[#3a3a3a] dark:bg-[#0a0a0a]",
        )}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={cn(
            "h-3 w-3 text-white transition-all duration-150",
            checked ? "scale-100 opacity-100" : "scale-50 opacity-0",
          )}
          aria-hidden
        >
          <path d="M20 6 9 17l-5-5" />
        </svg>
      </span>
      <span className="text-gray-700 dark:text-gray-400">{label}</span>
    </button>
  );
}

export default function LoginPage() {
  const router = useRouter();
  const [showReset, setShowReset] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const isValidMobile = (v: string) => /^09[0-9]{9}$/.test(v);
  const isUsername = (v: string) =>
    /^[a-zA-Z][a-zA-Z0-9._-]{2,}$/.test(v.trim());

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!username) {
      setError("نام کاربری یا شماره موبایل الزامی است.");
      return;
    }
    if (!isValidMobile(username) && !isUsername(username)) {
      setError("نام کاربری یا شماره موبایل معتبر نیست.");
      return;
    }
    if (!password) {
      setError("رمز عبور الزامی است.");
      return;
    }
    setLoading(true);
    try {
      localStorage.removeItem("auth_token");
      document.cookie = "auth_token=; path=/; max-age=0";
      const data = await authApi.verify({
        username: username.trim(),
        password,
        rememberMe,
      });
      if (data.accessToken || data.token) {
        const token = data.accessToken || data.token;
        if (token) {
          localStorage.setItem("auth_token", token);
          setAuthCookie(token, rememberMe ? 30 : 7);
        }
        if (data.user?.name)
          localStorage.setItem("user_name", encodeURIComponent(data.user.name));
        if (data.user?.mobile)
          localStorage.setItem("user_mobile", data.user.mobile);
        router.replace("/");
      } else {
        setError(data.message || "نام کاربری یا رمز عبور اشتباه است.");
      }
    } catch (err: any) {
      setError(err.message || "خطایی رخ داد. دوباره تلاش کنید.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 dark:border-[#1e1e1e]/50 dark:bg-[#0f0f0f] dark:text-white dark:placeholder:text-gray-600";

  return (
    <main
      dir="rtl"
      className="relative min-h-screen overflow-hidden bg-gray-50 font-semibold dark:bg-[#0a0a0a] dark:text-white"
    >
      <div className="flex min-h-screen w-full">
        {/* ======================================================
            پنل هویت بصری برند — دقیقاً ۵۰٪ صفحه
            ====================================================== */}
        <section
          className="relative hidden min-h-screen min-w-0 flex-col overflow-hidden lg:flex lg:w-1/2"
          style={{
            background: `linear-gradient(145deg, ${LOGIN_BRAND.navy900} 0%, ${LOGIN_BRAND.navy800} 62%, ${LOGIN_BRAND.navy700} 100%)`,
          }}
        >
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -left-16 -top-24 h-72 w-72 rounded-full bg-white/[0.035] blur-2xl" />
            <div
              className="absolute left-[38%] top-[12%] h-48 w-48 rounded-full blur-3xl"
              style={{ backgroundColor: `${LOGIN_BRAND.gold500}1A` }}
            />
            <div className="absolute bottom-14 right-14 h-64 w-64 rounded-full bg-[#4E678A]/20 blur-3xl" />
            <div
              className="absolute inset-0 opacity-[0.07]"
              style={{
                backgroundImage:
                  "radial-gradient(circle at center, white 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            />
          </div>

          <header className="relative z-10 flex items-center justify-between px-10 py-8 xl:px-14">
            <div dir="ltr" className="leading-none">
              <div className="flex items-baseline gap-0.5 font-black tracking-[0.14em]">
                <span className="text-[24px] text-white">
                  {BRAND.latinPrefix}
                </span>
                <span
                  className="text-[24px]"
                  style={{ color: LOGIN_BRAND.gold500 }}
                >
                  {BRAND.latinSuffix}
                </span>
              </div>
              <p className="mt-2 text-[8px] font-medium tracking-[0.3em] text-white/50">
                {BRAND.tagline}
              </p>
            </div>
            <div className="flex items-center gap-5 text-xs font-medium text-white/65">
              <span>درباره {BRAND.name}</span>
              <span className="h-4 w-px bg-white/20" />
              <span>تماس با ما</span>
            </div>
          </header>

          <div className="relative z-10 flex flex-1 items-center justify-center px-10 pb-16 xl:px-14">
            <div className="relative h-[470px] w-full max-w-[720px]">
              {/* کارت داشبورد CRM */}
              <div className="absolute left-[13%] top-[15%] h-[285px] w-[57%] -rotate-[1deg] rounded-[30px] border border-white/10 bg-white/[0.065] p-6 shadow-2xl shadow-black/20 backdrop-blur-md">
                <div className="mb-8 flex items-center justify-between">
                  <span
                    dir="ltr"
                    className="text-lg font-black tracking-[0.18em] text-white"
                  >
                    CRM
                  </span>
                  <div className="flex gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-white/25" />
                    <span className="h-2 w-2 rounded-full bg-white/25" />
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: LOGIN_BRAND.gold500 }}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-[96px_1fr] gap-5">
                  <div
                    className="flex h-24 w-24 items-center justify-center rounded-full ring-1"
                    style={{
                      backgroundColor: `${LOGIN_BRAND.gold500}18`,
                      boxShadow: `inset 0 0 0 1px ${LOGIN_BRAND.gold500}55`,
                    }}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke={LOGIN_BRAND.gold500}
                      strokeWidth={2}
                      className="h-11 w-11"
                      aria-hidden
                    >
                      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                  </div>
                  <div className="space-y-3 pt-1">
                    <div className="h-3 w-4/5 rounded-full bg-white/20" />
                    <div className="h-3 w-3/5 rounded-full bg-white/10" />
                    <div className="h-3 w-2/3 rounded-full bg-white/10" />
                  </div>
                </div>
                <div className="mt-7 flex h-20 items-end gap-3">
                  {[32, 48, 62, 39, 70, 82, 57].map((height, index) => (
                    <span
                      key={`${height}-${index}`}
                      className="flex-1 rounded-t-lg"
                      style={{
                        height,
                        backgroundColor:
                          index === 5
                            ? LOGIN_BRAND.gold500
                            : "rgba(255,255,255,0.15)",
                      }}
                    />
                  ))}
                </div>
              </div>
              {/* کارت پیام */}
              <div className="absolute left-[2%] top-[5%] flex h-20 w-44 items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.08] p-4 shadow-xl backdrop-blur-md">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-white">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    className="h-6 w-6"
                    aria-hidden
                  >
                    <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
                    <path d="M8 12h.01" />
                    <path d="M12 12h.01" />
                    <path d="M16 12h.01" />
                  </svg>
                </div>
                <div className="flex-1 space-y-2">
                  <div className="h-2.5 w-full rounded-full bg-white/20" />
                  <div className="h-2.5 w-2/3 rounded-full bg-white/10" />
                </div>
              </div>
              {/* کارت امنیت */}
              <div className="absolute right-[4%] top-[3%] flex h-24 w-48 items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.07] p-4 shadow-xl backdrop-blur-md">
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-2xl"
                  style={{
                    backgroundColor: `${LOGIN_BRAND.gold500}18`,
                    color: LOGIN_BRAND.gold500,
                  }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    className="h-6 w-6"
                    aria-hidden
                  >
                    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm font-bold text-white">ارتباط امن</div>
                  <div className="mt-1 text-[10px] text-white/50">
                    مدیریت متمرکز مشتریان
                  </div>
                </div>
              </div>
              {/* کارت آمار */}
              <div className="absolute bottom-[10%] right-[5%] flex h-24 w-52 items-center gap-4 rounded-2xl border border-white/10 bg-[#223D5D]/80 p-4 shadow-xl backdrop-blur-md">
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10"
                  style={{ color: LOGIN_BRAND.gold500 }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    className="h-6 w-6"
                    aria-hidden
                  >
                    <path d="M3 3v16a2 2 0 0 0 2 2h16" />
                    <path d="M7 13h4v6H7z" />
                    <path d="M13 7h4v12h-4z" />
                  </svg>
                </div>
                <div>
                  <div className="text-[10px] text-white/50">رشد ارتباطات</div>
                  <div dir="ltr" className="mt-1 text-xl font-black text-white">
                    +28.4%
                  </div>
                </div>
              </div>
              <svg
                className="pointer-events-none absolute inset-0 h-full w-full opacity-40"
                viewBox="0 0 720 470"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M168 96C260 40 326 75 408 107C501 143 557 118 630 77"
                  stroke="white"
                  strokeOpacity=".18"
                  strokeWidth="2"
                  strokeDasharray="5 8"
                />
                <path
                  d="M163 365C267 433 393 429 550 353"
                  stroke={LOGIN_BRAND.gold500}
                  strokeOpacity=".35"
                  strokeWidth="2"
                  strokeDasharray="5 8"
                />
              </svg>
              <div className="absolute bottom-0 left-[4%] max-w-[455px]">
                <h2 className="text-3xl font-black leading-[1.7] text-white xl:text-[34px]">
                  مدیریت ارتباط با مشتری،
                  <span style={{ color: LOGIN_BRAND.gold500 }}>
                    {" "}
                    ساده و متمرکز
                  </span>
                </h2>
                <p className="mt-2 text-sm leading-7 text-white/55">
                  همه تعاملات فروش، مشتریان و پیگیری‌ها را در یک فضای یکپارچه
                  مدیریت کنید.
                </p>
              </div>
            </div>
          </div>

          {/* بخش پشتیبانی */}
          <div className="relative z-10 h-[112px]">
            <div className="absolute bottom-0 right-0 flex h-full w-[48%] items-center rounded-tl-[70px] border-t border-gray-200 bg-white px-10 text-gray-900 dark:border-[#1e1e1e]/50 dark:bg-[#161616] dark:text-white">
              <div className="flex items-center gap-4">
                <div
                  className="flex h-14 w-14 items-center justify-center rounded-2xl shadow-lg shadow-black/10"
                  style={{
                    backgroundColor: LOGIN_BRAND.navy800,
                    color: LOGIN_BRAND.gold500,
                  }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    className="h-7 w-7"
                    aria-hidden
                  >
                    <path d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Z" />
                    <path d="M21 11h-3a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-5Z" />
                    <path d="M3 11v-1a9 9 0 0 1 18 0v1" />
                  </svg>
                </div>
                <div>
                  <p className="text-base font-black">پشتیبانی و فروش</p>
                  <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                    شماره شرکت
                  </p>
                  <p dir="ltr" className="mt-1 text-sm font-bold tracking-wider">
                    {BRAND.supportPhone}
                  </p>
                </div>
              </div>
            </div>
            <p className="absolute bottom-7 left-10 text-[11px] text-white/35 xl:left-14">
              {BRAND.name} · تمامی حقوق محفوظ است.
            </p>
          </div>
        </section>

        {/* ======================================================
            پنل فرم — سکشن ۵۰٪، محتوای داخلی ثابت و وسط‌چین
            ====================================================== */}
        <section className="relative flex min-h-screen w-full flex-col items-center justify-center bg-gray-50 px-4 py-10 dark:bg-[#0a0a0a] lg:w-1/2 lg:px-10">
          <div className="pointer-events-none absolute right-0 top-0 h-44 w-44 rounded-bl-full bg-[#3b82f6]/10 dark:bg-[#3b82f6]/15" />

          {/* محتوای داخلی: عرض ثابت، بدون کشیدگی */}
          <div className="relative w-full max-w-[360px]">
            {/* برند موبایل */}
            <div className="mb-8 flex items-center justify-center gap-2 lg:hidden">
              <div className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
                <Image
                  src={BRAND.logo}
                  alt={BRAND.name}
                  fill
                  sizes="44px"
                  className="object-contain p-1.5"
                />
              </div>
              <span className="text-xl text-gray-900 dark:text-white">
                پنل مدیریت {BRAND.name}
              </span>
            </div>

            <div className="mb-8 hidden flex-col items-center gap-3 lg:flex">
              <div className="flex items-center gap-2">
                <div className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg shadow-blue-500/10 dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
                  <Image
                    src={BRAND.logo}
                    alt={BRAND.name}
                    fill
                    sizes="44px"
                    className="object-contain p-1.5"
                  />
                </div>
                <span className="text-xl text-gray-900 dark:text-white">
                  پنل مدیریت
                </span>
              </div>
            </div>

            {!showReset ? (
              <>
                <div className="mb-8 text-center">
                  <h1 className="mb-2 text-[20px] text-gray-900 dark:text-white">
                    خوش آمدید
                  </h1>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    به پنل مدیریت مشتریان و کمپین‌های خود وارد شوید.
                  </p>
                </div>
                <form onSubmit={handleLogin} className="space-y-4" dir="rtl">
                  <div>
                    <label className="mb-2 block text-right text-xs text-gray-700 dark:text-gray-400">
                      نام کاربری یا شماره موبایل
                    </label>
                    <input
                      type="text"
                      value={username}
                      onChange={(e) => {
                        const val = e.target.value.trim();
                        setUsername(
                          /^\d+$/.test(val) && val.length <= 11 ? val : val,
                        );
                        setError("");
                      }}
                      className={inputClass}
                      placeholder="نام کاربری یا شماره موبایل خود را وارد کنید"
                      disabled={loading}
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-right text-xs text-gray-700 dark:text-gray-400">
                      رمز عبور
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        placeholder="رمز عبور خود را وارد کنید"
                        value={password}
                        onChange={(e) => {
                          setPassword(e.target.value);
                          setError("");
                        }}
                        className={`${inputClass} pl-12`}
                        disabled={loading}
                      />
                      <Button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        variant="ghost"
                        size="icon"
                        hideIcon
                        className="absolute left-2 top-1/2 h-8 w-8 -translate-y-1/2 text-gray-500 hover:text-gray-700 dark:text-gray-500 dark:hover:text-gray-300"
                        aria-label={showPassword ? "مخفی کردن رمز" : "نمایش رمز"}
                      >
                        {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
                      </Button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <CustomCheckbox
                      checked={rememberMe}
                      onChange={setRememberMe}
                      label="مرا به خاطر بسپار"
                      disabled={loading}
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setShowReset(true);
                        setError("");
                      }}
                      className="text-[#3b82f6] underline-offset-2 transition hover:text-[#2563eb] hover:underline dark:text-[#60a5fa] dark:hover:text-[#93c5fd]"
                    >
                      فراموشی رمز عبور؟
                    </button>
                  </div>
                  {error && (
                    <div className="rounded-xl border border-red-100 bg-red-50 p-3 text-right text-xs text-red-600 dark:border-red-900/50 dark:bg-red-900/20 dark:text-red-400">
                      {error}
                    </div>
                  )}
                  <Button
                    type="submit"
                    disabled={loading || !username || !password}
                    variant="primary"
                    size="lg"
                    hideIcon
                    loading={loading}
                    fullWidth
                    className="py-3.5"
                  >
                    {loading ? "در حال بررسی..." : "ورود به پنل"}
                  </Button>
                </form>
              </>
            ) : (
              <ResetPassword onBack={() => setShowReset(false)} />
            )}
          </div>
        </section>
      </div>
    </main>
  );
}