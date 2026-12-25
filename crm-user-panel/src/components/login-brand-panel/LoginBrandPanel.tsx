import { useEffect, useState } from "react";
import ImageWithBasePath from "../image-with-base-path";

const features = [
  "بینش‌های لحظه‌ای مالی و عملیاتی",
  "دسترسی مبتنی بر نقش برای همه تیم‌ها",
  "امنیت در سطح بانکی با گواهی SOC 2 Type II",
];

const customerAvatars = [
  "assets/img/avatar/avatar-01.jpg",
  "assets/img/avatar/avatar-02.jpg",
  "assets/img/avatar/avatar-03.jpg",
];

type DailySalesQuote = {
  day: number;
  text_fa: string;
  category: string;
  kind: string;
  person: string;
  company: string;
  source_title: string;
  source_date: string;
  source_url: string;
  verification_note: string;
};

const FALLBACK_DAILY_QUOTE: DailySalesQuote = {
  day: 1,
  text_fa: "هر روز یک نکته تازه برای فروش و بازاریابی اینجا نمایش داده می‌شود.",
  category: "فروش و بازاریابی",
  kind: "نکته روز",
  person: "",
  company: "راداسافت",
  source_title: "",
  source_date: "",
  source_url: "",
  verification_note: "",
};

const getDayOfYear = (date = new Date()) => {
  const start = new Date(date.getFullYear(), 0, 0);
  return Math.floor((date.getTime() - start.getTime()) / 86_400_000);
};

const getDailyQuote = (quotes: DailySalesQuote[], date = new Date()) => {
  if (!quotes.length) return FALLBACK_DAILY_QUOTE;
  const day = ((getDayOfYear(date) - 1) % 365) + 1;
  return quotes.find((quote) => Number(quote.day) === day) ?? quotes[(day - 1) % quotes.length] ?? FALLBACK_DAILY_QUOTE;
};


const LoginBrandPanel = () => {
  const [dailyQuote, setDailyQuote] = useState<DailySalesQuote>(FALLBACK_DAILY_QUOTE);

  useEffect(() => {
    let active = true;
    let midnightTimer: number | undefined;
    let quotesCache: DailySalesQuote[] = [];

    const refreshQuote = () => {
      if (!active) return;
      setDailyQuote(getDailyQuote(quotesCache));

      const now = new Date();
      const nextMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 1);
      midnightTimer = window.setTimeout(refreshQuote, Math.max(nextMidnight.getTime() - now.getTime(), 1000));
    };

    fetch(`${import.meta.env.BASE_URL}data/daily_sales_marketing_fa_365.json`, { cache: "force-cache" })
      .then((response) => {
        if (!response.ok) throw new Error("Daily quote file could not be loaded");
        return response.json() as Promise<DailySalesQuote[]>;
      })
      .then((quotes) => {
        if (!active || !Array.isArray(quotes)) return;
        quotesCache = quotes.filter((quote) => Number.isFinite(Number(quote?.day)) && typeof quote?.text_fa === "string");
        refreshQuote();
      })
      .catch(() => {
        if (active) setDailyQuote(FALLBACK_DAILY_QUOTE);
      });

    return () => {
      active = false;
      if (midnightTimer) window.clearTimeout(midnightTimer);
    };
  }, []);

  return (
      <div dir="rtl" className="hidden lg:flex relative items-center justify-center px-5 py-12 overflow-hidden u-background-linear-gradient-150deg-color-primary-700-color-pr">
        <ImageWithBasePath src="dash-img/dashboard.webp" alt="" className="pointer-events-none absolute inset-y-0 right-0 z-0 h-full w-[78%] object-contain object-right" />
        <div className="relative z-10 w-full max-w-[440px] text-center">
          <h2 className="mx-auto w-fit rounded-xl border border-white/20 bg-[#063f38]/90 px-5 py-3 backdrop-blur-md font-display font-bold text-[24px] text-white shadow-lg">همه‌چیزی که برای مدیریت کسب‌وکارتان نیاز دارید.</h2>
          <p className="mx-auto mt-3 w-fit rounded-lg border border-white/15 bg-[#063f38]/85 px-4 py-2 text-white/90 backdrop-blur-md text-[13px] u-color-rgb-255-255-255-0-7">
            امور مالی، عملیات و تحلیل‌ها؛ یکپارچه در یک فضای کاری.
          </p>

          <div className="mx-auto mt-4 w-fit space-y-2 rounded-xl border border-white/15 bg-[#063f38]/90 px-4 py-3 backdrop-blur-md text-right shadow-md">
            {features.map((feature) => (
              <div key={feature} className="flex items-center gap-2 text-[12.5px] text-white">
                <i className="icon-check-circle-2 text-[15px] shrink-0" />
                {feature}
              </div>
            ))}
          </div>

          <div className="surface-card !bg-white/10 !border-white/15 p-4 mt-6 backdrop-blur-md">
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <span className="text-[10.5px] font-semibold text-white/75">نکته روز</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/10 text-white/70">روز {dailyQuote.day.toLocaleString("fa-IR")}</span>
            </div>
            <p className="text-[12.5px] text-white leading-7">{dailyQuote.text_fa}</p>
            <div className="flex items-center gap-2.5 mt-3">
              <span className="grid place-items-center size-7 rounded-full ring-2 ring-white/30 bg-white/10 text-white shrink-0">
                <i className="icon-sparkles text-[13px]" />
              </span>
              <div className="min-w-0">
                <p className="text-[11.5px] font-semibold text-white leading-none truncate">
                  {dailyQuote.person || dailyQuote.company || "راداسافت"}
                </p>
                <p className="text-[10.5px] mt-1 u-color-rgb-255-255-255-0-7 truncate">
                  {[dailyQuote.person ? dailyQuote.company : "", dailyQuote.category, dailyQuote.kind].filter(Boolean).join(" · ")}
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 mt-6">
            <div className="flex -space-x-2">
              {customerAvatars.map((src) => (
                <ImageWithBasePath
                  key={src}
                  src={src}
                  className="size-7 rounded-full ring-2 ring-white/30 object-cover"
                  alt="Customer avatar"
                />
              ))}
            </div>
            <p className="text-[12px] u-color-rgb-255-255-255-0-7">مورد اعتماد بیش از ۱۲٬۰۰۰ تیم در سراسر جهان</p>
          </div>
        </div>
      </div>
  );
};

export default LoginBrandPanel;

