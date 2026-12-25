import { useState } from "react";
import Chart from "react-apexcharts";
import { Link } from "react-router-dom";
import Breadcrumb from "../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../components/image-with-base-path";
import { useChartPalette } from "../../hooks/useChartPalette";
import { all_routes } from "../../routes/all_routes";
import {
  inferenceVolumeOptions,
  inferenceVolumeSeries,
  tokenUsageOptions,
  tokenUsageSeries,
} from "./charts/aiAnalyticsCharts";
import AianalyticsModal from "./modal/aianalyticsModal";

const AiAnalytics = () => {
  const palette = useChartPalette();
  const [assistantOpen, setAssistantOpen] = useState(false);

  return (
    <>
      <Breadcrumb title="تحلیل هوش مصنوعی" />
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        {/* ============ Hero Header ============ */}
        <div className="relative overflow-hidden px-5 py-5 lg:px-7 lg:py-6 flex flex-wrap items-start justify-between gap-4 ai-analytics-hero-banner">
          <div className="pointer-events-none absolute inset-0 ai-analytics-hero-glow" />
          <div className="pointer-events-none absolute inset-0 opacity-[0.15] ai-analytics-hero-grid" />
          <div className="relative">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="grid place-items-center size-9 rounded-xl shrink-0 bg-[color-mix(in_oklab,var(--color-neutral-0)_18%,transparent)] backdrop-blur-[4px]">
                <i className="icon-brain-circuit text-[16px] u-color-color-neutral-0" />
              </span>
              <h1 className="font-display font-bold text-[21px] u-color-color-neutral-0">تحلیل هوش مصنوعی</h1>
              <span className="badge-soft bg-[color-mix(in_oklab,var(--color-neutral-0)_20%,transparent)] text-[var(--color-neutral-0)]">
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping u-background-color-neutral-0" />
                  <span className="relative inline-flex rounded-full size-1.5 u-background-color-neutral-0" />
                </span>
                زنده · prod-us-east-1
              </span>
            </div>
            <p className="text-[12.5px] mt-1.5 text-[color-mix(in_oklab,var(--color-neutral-0)_84%,transparent)]">
              عملکرد مدل، زیرساخت استنتاج و تحلیل هزینه در همه سامانه‌های هوش مصنوعی مستقر
            </p>
            <p className="text-[11px] mt-1 text-[color-mix(in_oklab,var(--color-neutral-0)_68%,transparent)]">
              <i className="icon-refresh-cw text-[10px]" /> آخرین همگام‌سازی: ۱۲ ثانیه پیش
            </p>
          </div>
          <div className="relative flex flex-wrap items-center gap-2">
            <Link
              to={all_routes.aiChat}
              className="btn !text-[12.5px] bg-[var(--color-neutral-0)] text-[var(--color-primary-700)]"
            >
              <i className="icon-sparkles text-[13px]" />
              ایجاد گزارش هوش مصنوعی
            </Link>
          </div>
        </div>
        {/* ============ Executive KPI Bento ============ */}
        <div className="bento-grid">
          {/* AI Accuracy (large) */}
          <article className="surface-card is-interactive col-span-12 sm:col-span-6 lg:col-span-4 lg:row-span-2 p-5 relative overflow-hidden animate-rise-in bg-[linear-gradient(155deg,var(--color-primary-700),var(--color-accent-600))] text-[#fff]">
            <div className="pointer-events-none absolute inset-0 opacity-[0.12] ai-analytics-card-grid-overlay" />
            <div className="pointer-events-none absolute -right-10 -top-10 rounded-full w-[180px] h-[180px] bg-[radial-gradient(circle,rgb(255_255_255_/_0.16),transparent_70%)]" />
            <div className="relative flex items-start justify-between gap-2">
              <span className="grid place-items-center size-9 rounded-lg shrink-0 u-background-rgb-255-255-255-0-18">
                <i className="icon-target text-[16px]" />
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full u-background-rgb-255-255-255-0-18">
                <i className="icon-arrow-up-right text-[9px]" />
                ۱٫۸ امتیاز
              </span>
            </div>
            <p className="relative text-[11.5px] mt-3 opacity-85">دقت هوش مصنوعی (میانگین وزنی)</p>
            <h2 className="relative font-display font-extrabold text-[36px] leading-none mt-1 u-color-fff counter-up">
              96.4<span className="text-[16px] font-semibold opacity-80">%</span>
            </h2>
            {/* Target progress rail */}
            <div className="relative mt-5">
              <div className="flex items-center justify-between text-[10.5px] mb-1.5 u-color-rgb-255-255-255-0-8">
                <span>0%</span>
                <span className="font-semibold u-color-fff">هدف ۹۵٪</span>
                <span>100%</span>
              </div>
              <div className="relative h-2.5 rounded-full u-background-rgb-255-255-255-0-18">
                <div className="h-full rounded-full w-[96.4%] bg-[#fff]" />
                <span className="absolute top-1/2 -translate-y-1/2 rounded-full left-[95%] w-[3px] h-[14px] bg-[var(--color-warning-400,#fbbf24)] shadow-[0_0_0_2px_rgb(255_255_255_/_0.25)]" />
              </div>
              <p className="text-[10.5px] mt-1.5 u-color-rgb-255-255-255-0-75">۱٫۴ امتیاز بالاتر از هدف · روند صعودی</p>
            </div>
            <div className="relative grid grid-cols-3 gap-2 mt-4">
              <div className="rounded-lg p-2.5 u-background-rgb-255-255-255-0-12">
                <p className="text-[9px] u-color-rgb-255-255-255-0-75">طبقه‌بندی</p>
                <p className="text-[14px] font-bold mt-0.5 u-color-fff counter-up">97.8%</p>
              </div>
              <div className="rounded-lg p-2.5 u-background-rgb-255-255-255-0-12">
                <p className="text-[9px] u-color-rgb-255-255-255-0-75">مولد</p>
                <p className="text-[14px] font-bold mt-0.5 u-color-fff counter-up">94.9%</p>
              </div>
              <div className="rounded-lg p-2.5 u-background-rgb-255-255-255-0-12">
                <p className="text-[9px] u-color-rgb-255-255-255-0-75">چندوجهی</p>
                <p className="text-[14px] font-bold mt-0.5 u-color-fff counter-up">95.6%</p>
              </div>
            </div>
            {/* 7-day trend sparkline */}
            <div className="relative mt-4 pt-3 border-t border-solid border-[rgb(255_255_255_/_0.16)]">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[10.5px] u-color-rgb-255-255-255-0-8">روند ۷ روزه دقت</span>
                <span className="text-[10px] font-semibold text-[rgb(255_255_255_/_0.9)]">+۱٫۸ امتیاز</span>
              </div>
              <svg viewBox="0 0 100 24" preserveAspectRatio="none" className="w-full u-height-24px">
                <polyline
                  points="0,18 15,16 30,17 45,12 60,13 75,7 100,3"
                  fill="none"
                  stroke="#fff"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.9"
                />
              </svg>
              <p className="text-[10px] mt-2 u-color-rgb-255-255-255-0-7">
                <i className="icon-refresh-cw text-[9px]" /> به‌روزرسانی: ۲ دقیقه پیش · پنجره متحرک ۳۰ روزه
              </p>
            </div>
          </article>
          {/* Model Performance */}
          <article className="surface-card is-interactive col-span-12 sm:col-span-6 lg:col-span-4 p-4 animate-rise-in">
            <div className="flex items-start justify-between gap-2">
              <span className="grid place-items-center size-9 rounded-lg badge-solid-primary shrink-0">
                <i className="icon-cpu text-[16px]" />
              </span>
              <span className="badge-soft badge-success">
                <i className="icon-arrow-up-right text-[9px]" />
                ۲٫۴ امتیاز
              </span>
            </div>
            <p className="text-[11.5px] mt-2.5 text-tertiary">امتیاز عملکرد مدل</p>
            <h3 className="font-display font-extrabold text-[26px] leading-none mt-0.5 counter-up">
              91.2
              <span className="text-[14px] font-semibold text-tertiary">/100</span>
            </h3>
            <svg viewBox="0 0 100 24" preserveAspectRatio="none" className="w-full mt-3 u-height-24px">
              <polyline
                points="0,18 15,15 30,16 45,10 60,11 75,5 100,3"
                fill="none"
                stroke="var(--color-primary-500)"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <p className="text-[10px] mt-1.5 text-tertiary">روند ۷ روزه</p>
          </article>
          {/* Training Jobs */}
          <article className="surface-card is-interactive col-span-12 sm:col-span-6 lg:col-span-4 p-4 animate-rise-in">
            <div className="flex items-start justify-between gap-2">
              <span className="grid place-items-center size-9 rounded-lg badge-solid-accent shrink-0">
                <i className="icon-flask-conical text-[16px]" />
              </span>
              <span className="badge-soft badge-info">۴ مورد در حال اجرا</span>
            </div>
            <p className="text-[11.5px] mt-2.5 text-tertiary">کارهای آموزش (۳۰ روز)</p>
            <h3 className="font-display font-extrabold text-[26px] leading-none mt-0.5 counter-up">182</h3>
            <div className="h-2 rounded-full overflow-hidden mt-3 flex bg-sunken">
              <span className="u-width-71_background-color-success-500" />
              <span className="w-[17%] bg-[var(--color-info-500)]" />
              <span className="w-[12%] bg-[var(--color-danger-500)]" />
            </div>
            <div className="flex items-center gap-2.5 text-[10px] flex-wrap mt-2 text-tertiary">
              <span className="flex items-center gap-1">
                <span className="size-1.5 rounded-full bg-success-500" />
                ۱۲۹ تکمیل‌شده
              </span>
              <span className="flex items-center gap-1">
                <span className="size-1.5 rounded-full bg-info-500" />
                ۳۱ در حال اجرا
              </span>
              <span className="flex items-center gap-1">
                <span className="size-1.5 rounded-full bg-danger-500" />
                ۲۲ ناموفق
              </span>
            </div>
          </article>
          {/* GPU Usage */}
          <article className="surface-card is-interactive col-span-12 sm:col-span-6 lg:col-span-4 p-4 animate-rise-in">
            <div className="flex items-start justify-between gap-2">
              <span className="grid place-items-center size-9 rounded-lg badge-solid-warning shrink-0">
                <i className="icon-server text-[16px]" />
              </span>
              <span className="badge-soft badge-warning">
                <i className="icon-arrow-up-right text-[9px]" />
                6.1%
              </span>
            </div>
            <p className="text-[11.5px] mt-2.5 text-tertiary">مصرف خوشه GPU</p>
            <h3 className="font-display font-extrabold text-[26px] leading-none mt-0.5 counter-up">
              76.3
              <span className="text-[14px] font-semibold text-tertiary">%</span>
            </h3>
            <div className="flex items-end gap-[3px] mt-3 u-height-28px">
              <div className="flex-1 rounded-sm h-[58%] bg-[var(--surface-sunken)]" />
              <div className="flex-1 rounded-sm h-[64%] bg-[var(--surface-sunken)]" />
              <div className="flex-1 rounded-sm h-[70%] bg-[var(--surface-sunken)]" />
              <div className="flex-1 rounded-sm h-[55%] bg-[var(--surface-sunken)]" />
              <div className="flex-1 rounded-sm h-[82%] bg-[var(--surface-sunken)]" />
              <div className="flex-1 rounded-sm h-[90%] bg-[var(--surface-sunken)]" />
              <div className="flex-1 rounded-sm h-[76%] bg-[var(--color-warning-500)]" />
            </div>
            <p className="text-[10px] mt-1.5 text-tertiary">در ۴ خوشه · ۳۲ GPU</p>
          </article>
          {/* Inference Requests */}
          <article className="surface-card is-interactive col-span-12 sm:col-span-6 lg:col-span-4 p-4 animate-rise-in">
            <div className="flex items-start justify-between gap-2">
              <span className="grid place-items-center size-9 rounded-lg badge-solid-info shrink-0">
                <i className="icon-activity text-[16px]" />
              </span>
              <span className="relative flex size-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 bg-success-500" />
                <span className="relative inline-flex rounded-full size-2 bg-success-500" />
              </span>
            </div>
            <p className="text-[11.5px] mt-2.5 text-tertiary">درخواست‌های استنتاج</p>
            <h3 className="font-display font-extrabold text-[24px] leading-none mt-0.5 counter-up">
              ۸٫۹۲ میلیون
              <span className="text-[12px] font-semibold text-tertiary">/روز</span>
            </h3>
            <p className="text-[11px] mt-3 text-success-600">
              <i className="icon-arrow-up-right text-[9px]" /> +۱۴٫۲٪ نسبت به هفته قبل
            </p>
            <p className="text-[10.5px] mt-1 text-tertiary">میانگین ۶٬۲۱۴ درخواست/دقیقه</p>
          </article>
        </div>
        {/* ============ AI Insights Panel ============ */}
        <div className="glass-panel rounded-2xl p-5 lg:p-6 animate-rise-in">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-start gap-3 min-w-0">
              <span className="grid place-items-center size-10 rounded-xl shrink-0 u-background-linear-gradient-135deg-color-primary-600-color-ac">
                <i className="icon-sparkles text-[17px]" />
              </span>
              <div className="min-w-0">
                <h2 className="font-display font-bold text-[15px]">بینش‌های هوش مصنوعی</h2>
                <p className="text-[11px] text-tertiary">
                  تولیدشده امروز، ۰۹:۱۴ · بر اساس ۳۰ روز اخیر تله‌متری پلتفرم
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4 shrink-0">
              <div className="flex items-center gap-2">
                <div className="relative grid place-items-center w-[52px] h-[52px] rounded-full ai-analytics-donut-danger">
                  <div className="rounded-full grid place-items-center u-width-40px_height-40px_background-surface-raised">
                    <span className="text-[11px] font-bold">24</span>
                  </div>
                </div>
                <div className="text-[10.5px] text-tertiary">
                  ریسک
                  <br />
                  امتیاز
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="relative grid place-items-center w-[52px] h-[52px] rounded-full ai-analytics-donut-success">
                  <div className="rounded-full grid place-items-center u-width-40px_height-40px_background-surface-raised">
                    <span className="text-[11px] font-bold">89</span>
                  </div>
                </div>
                <div className="text-[10.5px] text-tertiary">
                  اطمینان
                  <br />
                  امتیاز
                </div>
              </div>
            </div>
          </div>
          <p className="text-[13px] leading-relaxed mt-4 text-secondary">
            دقت کلی پلتفرم به <strong>96.4%</strong> this month, led by the{" "}
            <strong>support-tone-v3</strong> پس از انتشار فاین‌تیون رسید. با این حال، خوشه GPU <strong>node-01</strong> با <strong>۹۲٪ بهره‌برداری و دمای رو به افزایش کار می‌کند</strong>, and Llama-3.1-70B shows a{" "}
            <strong>۲٫۳ امتیاز افت دقت</strong> از آخرین نوسازی مجموعه‌داده رخ داده است. روند مصرف توکن نشان می‌دهد بودجه ماهانه تا <strong>۳ اوت</strong> تجاوز خواهد کرد مگر اینکه مسیریابی بهینه شود. ریسک کلی سیستم همچنان پایین است و با توجه به پوشش پایدار ارزیابی، اطمینان به رتبه‌بندی فعلی مدل‌ها بالاست.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-4">
            <div className="ai-callout rounded-xl p-3">
              <p className="text-[12px] leading-snug font-medium">
                <i className="icon-thermometer text-[12px] text-danger-500" /> Reroute Vision traffic off{" "}
                <strong>node-01</strong> پیش از آنکه محدودسازی حرارتی بر SLA تأخیر اثر بگذارد.
              </p>
            </div>
            <div className="ai-callout rounded-xl p-3">
              <p className="text-[12px] leading-snug font-medium">
                <i className="icon-piggy-bank text-[12px] text-success-500" /> Shift summarization traffic to{" "}
                <strong>Claude-Haiku-4</strong> تا با کمترین افت کیفیت، هزینه حدود ۶۲۰ دلار در ماه کاهش یابد.
              </p>
            </div>
            <div className="ai-callout rounded-xl p-3">
              <p className="text-[12px] leading-snug font-medium">
                <i className="icon-rotate-ccw text-[12px] text-warning-500" /> Consider rolling back{" "}
                <strong>Llama-3.1-70B</strong> به چک‌پوینت پیش از نوسازی بازگردانده شود تا علت ریشه‌ای بررسی شود.
              </p>
            </div>
          </div>
        </div>
        {/* ============ Model Leaderboard + Inference Volume Chart ============ */}
        <div className="grid grid-cols-12 gap-4">
          {/* Model Comparison / Leaderboard */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-5 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2.5">
                <span className="grid place-items-center size-8 rounded-lg shrink-0 badge-solid-primary">
                  <i className="icon-award text-[14px]" />
                </span>
                <h2 className="font-display font-bold text-[15px]">جدول رتبه‌بندی مدل‌ها</h2>
              </div>
              <span className="badge-soft badge-info">بر اساس سهم استفاده</span>
            </div>
            <ul className="space-y-2">
              <li className="flex items-center gap-3 p-2.5 rounded-xl bg-[color-mix(in_oklab,var(--color-primary-500)_8%,transparent)] border border-solid border-[color-mix(in_oklab,var(--color-primary-500)_25%,transparent)]">
                <span className="grid place-items-center size-6 rounded-full text-[11px] font-bold shrink-0 u-background-color-primary-500_color-fff">
                  1
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between text-[12.5px] mb-1">
                    <span className="font-semibold">OpenAI · GPT-4o-mini-ft-v3</span>
                    <span className="font-semibold">52%</span>
                  </span>
                  <span className="block h-1.5 rounded-full overflow-hidden bg-sunken">
                    <span className="block h-full rounded-full w-[52%] bg-[var(--color-primary-500)]" />
                  </span>
                </span>
              </li>
              <li className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-[var(--surface-sunken)]">
                <span className="grid place-items-center size-6 rounded-full text-[11px] font-bold shrink-0 bg-sunken-text-tertiary">
                  2
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between text-[12.5px] mb-1">
                    <span className="font-semibold">Anthropic · Claude-Sonnet-4.5</span>
                    <span className="font-semibold">31%</span>
                  </span>
                  <span className="block h-1.5 rounded-full overflow-hidden bg-sunken">
                    <span className="block h-full rounded-full u-width-31_background-color-accent-500" />
                  </span>
                </span>
              </li>
              <li className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-[var(--surface-sunken)]">
                <span className="grid place-items-center size-6 rounded-full text-[11px] font-bold shrink-0 bg-sunken-text-tertiary">
                  3
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between text-[12.5px] mb-1">
                    <span className="font-semibold">Google · Gemini-1.5-Pro</span>
                    <span className="font-semibold">11%</span>
                  </span>
                  <span className="block h-1.5 rounded-full overflow-hidden bg-sunken">
                    <span className="block h-full rounded-full w-[11%] bg-[var(--color-info-500)]" />
                  </span>
                </span>
              </li>
              <li className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-[var(--surface-sunken)]">
                <span className="grid place-items-center size-6 rounded-full text-[11px] font-bold shrink-0 bg-sunken-text-tertiary">
                  4
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between text-[12.5px] mb-1">
                    <span className="font-semibold">Meta · Llama-3.1-70B</span>
                    <span className="font-semibold">6%</span>
                  </span>
                  <span className="block h-1.5 rounded-full overflow-hidden bg-sunken">
                    <span className="block h-full rounded-full u-width-6_background-color-warning-500" />
                  </span>
                </span>
              </li>
            </ul>
            <div className="grid grid-cols-3 gap-2 mt-4 text-center">
              <div className="rounded-lg p-2 bg-sunken">
                <p className="text-[9.5px] text-tertiary">بهترین دقت</p>
                <p className="text-[11px] font-bold mt-0.5">Claude-Sonnet</p>
              </div>
              <div className="rounded-lg p-2 bg-sunken">
                <p className="text-[9.5px] text-tertiary">بالاترین سرعت</p>
                <p className="text-[11px] font-bold mt-0.5">GPT-4o-mini</p>
              </div>
              <div className="rounded-lg p-2 bg-sunken">
                <p className="text-[9.5px] text-tertiary">بهینه‌ترین هزینه</p>
                <p className="text-[11px] font-bold mt-0.5">Gemini-1.5</p>
              </div>
            </div>
          </div>
          {/* Inference Volume Area Chart */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-7 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-start justify-between gap-3 mb-2">
              <div>
                <h2 className="font-display font-bold text-[15px]">حجم استنتاج</h2>
                <p className="text-[11.5px] mt-0.5 text-tertiary">درخواست در روز، ۱۴ روز اخیر</p>
              </div>
              <span className="badge-soft badge-success">
                <i className="icon-arrow-up-right text-[9px]" />
                ۱۴٫۲٪ هفتگی
              </span>
            </div>
            <Chart type="bar" height={260} options={inferenceVolumeOptions(palette)} series={inferenceVolumeSeries} />
          </div>
        </div>
        {/* ============ Token Breakdown + Training Job Status + GPU/Model Health rail ============ */}
        <div className="grid grid-cols-12 gap-4">
          {/* Token Usage Donut */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-4 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center gap-2.5 mb-1">
              <span className="grid place-items-center size-8 rounded-lg shrink-0 badge-solid-accent">
                <i className="icon-pie-chart text-[14px]" />
              </span>
              <h2 className="font-display font-bold text-[15px]">تفکیک مصرف توکن</h2>
            </div>
            <p className="text-[11px] mb-2 text-tertiary">بر اساس نوع بارکاری، این ماه</p>
            <Chart type="donut" height={270} options={tokenUsageOptions(palette)} series={tokenUsageSeries} />
          </div>
          {/* Training Job Status table */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-4 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="grid place-items-center size-8 rounded-lg shrink-0 badge-solid-warning">
                <i className="icon-bar-chart-2 text-[14px]" />
              </span>
              <h2 className="font-display font-bold text-[15px]">وضعیت کارهای آموزش</h2>
            </div>
            <p className="text-[11px] mb-3 text-tertiary">کارها بر اساس نتیجه، ۶ هفته اخیر</p>
            <div className="overflow-x-auto">
              <table className="w-full text-[11px]">
                <thead>
                  <tr className="text-tertiary">
                    <th className="text-left pb-2" scope="col">
                      هفته
                    </th>
                    <th className="text-center pb-2" scope="col">
                      انجام‌شده
                    </th>
                    <th className="text-center pb-2" scope="col">
                      ناموفق
                    </th>
                    <th className="text-center pb-2" scope="col">
                      در حال اجرا
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="u-border-bottom-1px-solid-border-subtle">
                    <td className="py-2 font-medium">هفته ۱</td>
                    <td className="text-center py-2 text-success-600">12</td>
                    <td className="text-center py-2 text-danger-600">2</td>
                    <td className="text-center py-2 text-info-600">3</td>
                  </tr>
                  <tr className="u-border-bottom-1px-solid-border-subtle">
                    <td className="py-2 font-medium">هفته ۲</td>
                    <td className="text-center py-2 text-success-600">15</td>
                    <td className="text-center py-2 text-danger-600">1</td>
                    <td className="text-center py-2 text-info-600">4</td>
                  </tr>
                  <tr className="u-border-bottom-1px-solid-border-subtle">
                    <td className="py-2 font-medium">هفته ۳</td>
                    <td className="text-center py-2 text-success-600">18</td>
                    <td className="text-center py-2 text-danger-600">3</td>
                    <td className="text-center py-2 text-info-600">2</td>
                  </tr>
                  <tr className="u-border-bottom-1px-solid-border-subtle">
                    <td className="py-2 font-medium">هفته ۴</td>
                    <td className="text-center py-2 text-success-600">14</td>
                    <td className="text-center py-2 text-danger-600">2</td>
                    <td className="text-center py-2 text-info-600">5</td>
                  </tr>
                  <tr className="u-border-bottom-1px-solid-border-subtle">
                    <td className="py-2 font-medium">هفته ۵</td>
                    <td className="text-center py-2 text-success-600">19</td>
                    <td className="text-center py-2 text-danger-600">1</td>
                    <td className="text-center py-2 text-info-600">4</td>
                  </tr>
                  <tr>
                    <td className="py-2 font-medium">هفته ۶</td>
                    <td className="text-center py-2 text-success-600">22</td>
                    <td className="text-center py-2 text-danger-600">2</td>
                    <td className="text-center py-2 text-info-600">5</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="flex items-center justify-between mt-3 pt-3 text-[10.5px] u-border-top-1px-solid-border-subtle_color-text-tertiary">
              <span>میانگین مدت کار</span>
              <span className="font-semibold text-secondary">۳ ساعت و ۱۲ دقیقه</span>
            </div>
          </div>
          {/* Model Latency progress bars */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-4 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="grid place-items-center size-8 rounded-lg shrink-0 badge-solid-info">
                <i className="icon-timer text-[14px]" />
              </span>
              <h2 className="font-display font-bold text-[15px]">تأخیر مدل (p50)</h2>
            </div>
            <p className="text-[11px] mb-3 text-tertiary">میلی‌ثانیه به‌ازای هر درخواست</p>
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[11px] font-medium">GPT-4o-mini</span>
                  <span className="text-[10.5px] font-semibold">۱۸۴ میلی‌ثانیه</span>
                </div>
                <div className="h-2 rounded-full overflow-hidden bg-sunken">
                  <div className="h-full rounded-full w-[15%] bg-[var(--color-success-500)]" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[11px] font-medium">Claude-Sonnet</span>
                  <span className="text-[10.5px] font-semibold">۳۱۲ میلی‌ثانیه</span>
                </div>
                <div className="h-2 rounded-full overflow-hidden bg-sunken">
                  <div className="h-full rounded-full u-width-25_background-color-info-500" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[11px] font-medium">Whisper-lg</span>
                  <span className="text-[10.5px] font-semibold">۱٬۲۴۰ میلی‌ثانیه</span>
                </div>
                <div className="h-2 rounded-full overflow-hidden bg-sunken">
                  <div className="h-full rounded-full u-width-100_background-color-danger-500" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[11px] font-medium">Llama-3.1-70B</span>
                  <span className="text-[10.5px] font-semibold">۴۰۲ میلی‌ثانیه</span>
                </div>
                <div className="h-2 rounded-full overflow-hidden bg-sunken">
                  <div className="h-full rounded-full u-width-32_background-color-warning-500" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[11px] font-medium">Embed-3-lg</span>
                  <span className="text-[10.5px] font-semibold">۴۴ میلی‌ثانیه</span>
                </div>
                <div className="h-2 rounded-full overflow-hidden bg-sunken">
                  <div className="h-full rounded-full w-[4%] bg-[var(--color-accent-500)]" />
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-4 text-center">
              <div className="rounded-lg p-2 bg-sunken">
                <p className="text-[9.5px] text-tertiary">سریع‌ترین مدل</p>
                <p className="text-[11px] font-bold mt-0.5 text-success-600">Embed-3-lg</p>
              </div>
              <div className="rounded-lg p-2 bg-sunken">
                <p className="text-[9.5px] text-tertiary">کندترین مدل</p>
                <p className="text-[11px] font-bold mt-0.5 text-danger-600">Whisper-lg</p>
              </div>
            </div>
          </div>
        </div>
        {/* ============ Training / Fine-Tuning Table + Right Rail ============ */}
        <div className="grid grid-cols-12 gap-4">
          {/* Training Jobs / Fine-Tuning status table */}
          <div className="surface-card is-interactive col-span-12 lg:col-span-8 p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2.5">
                <span className="grid place-items-center size-8 rounded-lg shrink-0 badge-solid-primary">
                  <i className="icon-flask-conical text-[14px]" />
                </span>
                <h2 className="font-display font-bold text-[15px]">کارهای آموزش و فاین‌تیون</h2>
              </div>
              <span className="badge-soft badge-info">۳۱ در حال اجرا</span>
            </div>
            <div className="overflow-x-auto scroll-thin -mx-1">
              <table className="data-table w-full min-w-[680px]">
                <thead className="sticky top-0 bg-[var(--surface-raised)] z-[1]">
                  <tr>
                    <th scope="col">نام کار</th>
                    <th scope="col">مدل پایه</th>
                    <th scope="col">پیشرفت</th>
                    <th scope="col">شروع</th>
                    <th scope="col">وضعیت</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="font-semibold">support-tone-v4</td>
                    <td>GPT-4o-mini</td>
                    <td className="u-min-width-120px">
                      <div className="h-1.5 rounded-full overflow-hidden bg-sunken">
                        <div className="h-full rounded-full w-[78%] bg-[linear-gradient(90deg,var(--color-primary-500),var(--color-primary-700))]" />
                      </div>
                      <span className="text-[10.5px] text-tertiary">78%</span>
                    </td>
                    <td>۲ ساعت پیش</td>
                    <td>
                      <span className="badge-soft badge-info">در حال آموزش</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="font-semibold">legal-doc-summarizer-v2</td>
                    <td>Claude-Haiku-4</td>
                    <td className="u-min-width-120px">
                      <div className="h-1.5 rounded-full overflow-hidden bg-sunken">
                        <div className="h-full rounded-full u-width-2_background-color-info-500" />
                      </div>
                      <span className="text-[10.5px] text-tertiary">در صف</span>
                    </td>
                    <td>—</td>
                    <td>
                      <span className="badge-soft badge-neutral">در صف</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="font-semibold">churn-risk-classifier-v1</td>
                    <td>text-embedding-3-large</td>
                    <td className="u-min-width-120px">
                      <div className="h-1.5 rounded-full overflow-hidden bg-sunken">
                        <div className="h-full rounded-full u-width-100_background-color-success-500" />
                      </div>
                      <span className="text-[10.5px] text-tertiary">100%</span>
                    </td>
                    <td>۱ روز پیش</td>
                    <td>
                      <span className="badge-soft badge-success">تکمیل‌شده</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="font-semibold">sentiment-tuned-v3</td>
                    <td>GPT-4o-mini</td>
                    <td className="u-min-width-120px">
                      <div className="h-1.5 rounded-full overflow-hidden bg-sunken">
                        <div className="h-full rounded-full w-[46%] bg-[var(--color-danger-500)]" />
                      </div>
                      <span className="text-[10.5px] text-tertiary">ناموفق</span>
                    </td>
                    <td>۳ ساعت پیش</td>
                    <td>
                      <span className="badge-soft badge-danger">ناموفق · کمبود حافظه (OOM)</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="font-semibold">onboarding-assistant-v1</td>
                    <td>Claude-Sonnet-4.5</td>
                    <td className="u-min-width-120px">
                      <div className="h-1.5 rounded-full overflow-hidden bg-sunken">
                        <div className="h-full rounded-full w-[34%] bg-[linear-gradient(90deg,var(--color-primary-500),var(--color-primary-700))]" />
                      </div>
                      <span className="text-[10.5px] text-tertiary">34%</span>
                    </td>
                    <td>۴۸ دقیقه پیش</td>
                    <td>
                      <span className="badge-soft badge-info">در حال آموزش</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="font-semibold">fraud-detector-v6</td>
                    <td>Gemini-1.5-Pro</td>
                    <td className="u-min-width-120px">
                      <div className="h-1.5 rounded-full overflow-hidden bg-sunken">
                        <div className="h-full rounded-full u-width-100_background-color-success-500" />
                      </div>
                      <span className="text-[10.5px] text-tertiary">100%</span>
                    </td>
                    <td>۲ روز پیش</td>
                    <td>
                      <span className="badge-soft badge-success">مستقرشده</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          {/* Right Rail */}
          <div className="col-span-12 lg:col-span-4 grid grid-cols-1 gap-4">
            {/* GPU Usage by Cluster */}
            <div className="surface-card is-interactive p-4 lg:p-5 animate-rise-in">
              <h2 className="font-display font-bold text-[13.5px] mb-3">مصرف GPU به تفکیک خوشه</h2>
              <div className="space-y-2.5">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11.5px] font-medium">A100 · node-01</span>
                    <span className="text-[11px] font-semibold">92%</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden bg-sunken">
                    <div className="h-full rounded-full u-width-92_background-color-danger-500" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11.5px] font-medium">A100 · node-02</span>
                    <span className="text-[11px] font-semibold">78%</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden bg-sunken">
                    <div className="h-full rounded-full u-width-78_background-color-warning-500" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11.5px] font-medium">H100 · node-03</span>
                    <span className="text-[11px] font-semibold">61%</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden bg-sunken">
                    <div className="h-full rounded-full w-[61%] bg-[var(--color-info-500)]" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11.5px] font-medium">H100 · node-04</span>
                    <span className="text-[11px] font-semibold">44%</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden bg-sunken">
                    <div className="h-full rounded-full w-[44%] bg-[var(--color-success-500)]" />
                  </div>
                </div>
              </div>
            </div>
            {/* Vector DB / Knowledge Base */}
            <div className="surface-card is-interactive p-4 lg:p-5 animate-rise-in">
              <h2 className="font-display font-bold text-[13.5px] mb-3">پایگاه برداری و پایگاه دانش</h2>
              <div className="grid grid-cols-2 gap-2.5 text-center">
                <div className="rounded-lg p-2 bg-sunken">
                  <p className="text-[9.5px] text-tertiary">بردارها</p>
                  <p className="text-[13px] font-bold mt-0.5 counter-up">42.7M</p>
                </div>
                <div className="rounded-lg p-2 bg-sunken">
                  <p className="text-[9.5px] text-tertiary">فضاهای نام</p>
                  <p className="text-[13px] font-bold mt-0.5 counter-up">3</p>
                </div>
                <div className="rounded-lg p-2 bg-sunken">
                  <p className="text-[9.5px] text-tertiary">اندازه ایندکس</p>
                  <p className="text-[13px] font-bold mt-0.5 counter-up">218 GB</p>
                </div>
                <div className="rounded-lg p-2 bg-sunken">
                  <p className="text-[9.5px] text-tertiary">فراخوانی@۱۰</p>
                  <p className="text-[13px] font-bold mt-0.5 counter-up">98.2%</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 mt-3 pt-3 border-t u-border-color-border-subtle text-[10.5px] text-tertiary">
                <i className="icon-refresh-cw text-[11px]" />
                آخرین ایندکس مجدد: ۱۴ دقیقه پیش
              </div>
            </div>
          </div>
        </div>
        {/* ============ Alerts + Error Rate + Recent Conversations row ============ */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Alerts & Anomalies */}
          <div className="surface-card is-interactive p-4 lg:p-5 animate-rise-in">
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2.5">
                <span className="grid place-items-center size-8 rounded-lg shrink-0 badge-solid-danger">
                  <i className="icon-alert-triangle text-[14px]" />
                </span>
                <h2 className="font-display font-bold text-[13.5px]">هشدارها و ناهنجاری‌ها</h2>
              </div>
              <span className="badge-soft badge-danger">۳ مورد جدید</span>
            </div>
            <div className="space-y-2">
              <div className="flex items-start gap-2.5 rounded-lg p-2.5 bg-[color-mix(in_oklab,var(--color-danger-500)_8%,transparent)] border border-solid border-[color-mix(in_oklab,var(--color-danger-500)_22%,transparent)]">
                <i className="icon-x-circle text-[13px] mt-0.5 shrink-0 text-danger-500" />
                <div className="min-w-0">
                  <p className="text-[11.5px] font-semibold leading-snug">ریسک محدودسازی حرارتی GPU در node-01</p>
                  <p className="text-[10.5px] mt-0.5 text-tertiary">۹۲٪ بهره‌برداری · ۲ دقیقه پیش</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5 rounded-lg p-2.5 u-background-color-mix-in-oklab-color-warning-500-8-transparen-2">
                <i className="icon-alert-triangle text-[13px] mt-0.5 shrink-0 text-warning-500" />
                <div className="min-w-0">
                  <p className="text-[11.5px] font-semibold leading-snug">افت دقت Llama-3.1-70B</p>
                  <p className="text-[10.5px] mt-0.5 text-tertiary">-۲٫۳ امتیاز از زمان نوسازی مجموعه‌داده · ۱ ساعت پیش</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5 rounded-lg p-2.5 u-background-color-mix-in-oklab-color-warning-500-8-transparen-2">
                <i className="icon-trending-up text-[13px] mt-0.5 shrink-0 text-warning-500" />
                <div className="min-w-0">
                  <p className="text-[11.5px] font-semibold leading-snug">روند مصرف توکن بالاتر از بودجه</p>
                  <p className="text-[10.5px] mt-0.5 text-tertiary">عبور پیش‌بینی‌شده از بودجه تا ۳ اوت · ۳ ساعت پیش</p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 mt-3 text-center">
              <div className="rounded-lg p-2 bg-sunken">
                <p className="text-[9.5px] text-tertiary">بحرانی</p>
                <p className="text-[13px] font-bold mt-0.5 text-danger-600">1</p>
              </div>
              <div className="rounded-lg p-2 bg-sunken">
                <p className="text-[9.5px] text-tertiary">هشدار</p>
                <p className="text-[13px] font-bold mt-0.5 text-warning-600">2</p>
              </div>
              <div className="rounded-lg p-2 bg-sunken">
                <p className="text-[9.5px] text-tertiary">رفع‌شده (۷ روز)</p>
                <p className="text-[13px] font-bold mt-0.5 text-success-600">14</p>
              </div>
            </div>
          </div>
          {/* Error Rate */}
          <div className="surface-card is-interactive p-4 lg:p-5 animate-rise-in">
            <div className="flex items-start justify-between gap-3 mb-3">
              <div>
                <h2 className="font-display font-bold text-[13.5px]">نرخ خطای استنتاج</h2>
                <p className="text-[10.5px] mt-0.5 text-tertiary">۱۴ روز اخیر</p>
              </div>
              <span className="badge-soft badge-success">
                <i className="icon-arrow-down-right text-[9px]" />
                ۰٫۳ امتیاز
              </span>
            </div>
            <div className="flex items-end gap-2">
              <h3 className="font-display font-extrabold text-[28px] leading-none counter-up">
                0.8
                <span className="text-[13px] font-semibold text-tertiary">%</span>
              </h3>
              <p className="text-[11px] mb-0.5 text-success-600">کاهش از ۱٫۸٪ · ۲ هفته پیش</p>
            </div>
            <div className="space-y-2.5 mt-4">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[11px] font-medium">خطاهای پایان زمان</span>
                  <span className="text-[10.5px] font-semibold">0.4%</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden bg-sunken">
                  <div className="h-full rounded-full u-width-50_background-color-danger-500" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[11px] font-medium">خطاهای محدودیت نرخ</span>
                  <span className="text-[10.5px] font-semibold">0.2%</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden bg-sunken">
                  <div className="h-full rounded-full w-[25%] bg-[var(--color-warning-500)]" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[11px] font-medium">خطاهای اعتبارسنجی</span>
                  <span className="text-[10.5px] font-semibold">0.2%</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden bg-sunken">
                  <div className="h-full rounded-full u-width-25_background-color-info-500" />
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between mt-4 pt-3 text-[10.5px] u-border-top-1px-solid-border-subtle_color-text-tertiary">
              <span>بیشترین تأثیر</span>
              <span className="font-semibold text-secondary">Whisper-lg · ۱٫۶٪</span>
            </div>
            <div className="flex items-center justify-between mt-2 pt-2 text-[10.5px] text-tertiary">
              <span>کل خطاها (۱۴ روز)</span>
              <span className="font-semibold text-secondary">۱٬۰۴۸ درخواست</span>
            </div>
            <div className="flex items-center justify-between mt-2 text-[10.5px] text-tertiary">
              <span>نرخ موفقیت تلاش مجدد</span>
              <span className="font-semibold text-success-600">94.6%</span>
            </div>
          </div>
          {/* Recent AI Conversations */}
          <div className="surface-card is-interactive p-4 lg:p-5 animate-rise-in">
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2.5">
                <span className="grid place-items-center size-8 rounded-lg shrink-0 badge-solid-info">
                  <i className="icon-message-circle text-[14px]" />
                </span>
                <h2 className="font-display font-bold text-[13.5px]">گفتگوهای اخیر هوش مصنوعی</h2>
              </div>
              <span className="badge-soft badge-info">۱٫۲ هزار امروز</span>
            </div>
            <div className="space-y-3">
              <div className="flex items-start gap-2.5">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-08.jpg"
                  alt="Jordan D."
                  className="size-8 rounded-full shrink-0 object-cover"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11.5px] font-semibold truncate">Jordan D. · ربات پشتیبانی</span>
                    <span className="text-[10px] shrink-0 text-tertiary">۲ دقیقه پیش</span>
                  </div>
                  <p className="text-[11px] mt-0.5 truncate text-secondary">
                    «می‌توانی فرایند بازپرداخت را مرحله‌به‌مرحله توضیح بدهی...؟»
                  </p>
                  <span className="badge-soft badge-success mt-1">
                    <i className="icon-check text-[9px]" />
                    حل‌شده
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-21.jpg"
                  alt="Aisha M."
                  className="size-8 rounded-full shrink-0 object-cover"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11.5px] font-semibold truncate">Aisha M. · دستیار شروع به کار</span>
                    <span className="text-[10px] shrink-0 text-tertiary">۹ دقیقه پیش</span>
                  </div>
                  <p className="text-[11px] mt-0.5 truncate text-secondary">
                    «چطور حساب Stripe خودم را به ... متصل کنم؟»
                  </p>
                  <span className="badge-soft badge-info mt-1">
                    <i className="icon-clock text-[9px]" />
                    در حال انجام
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-12.jpg"
                  alt="Raj K."
                  className="size-8 rounded-full shrink-0 object-cover"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11.5px] font-semibold truncate">Raj K. · دستیار صورتحساب</span>
                    <span className="text-[10px] shrink-0 text-tertiary">۱۸ دقیقه پیش</span>
                  </div>
                  <p className="text-[11px] mt-0.5 truncate text-secondary">
                    «مبلغ کل فاکتور من با مبلغ اعلام‌شده مطابقت ندارد...»
                  </p>
                  <span className="badge-soft badge-danger mt-1">
                    <i className="icon-flag text-[9px]" />
                    ارجاع‌شده
                  </span>
                </div>
              </div>
            </div>
            <button
              type="button"
              className="w-full text-center text-[11px] font-semibold mt-3.5 py-2 rounded-lg u-background-surface-sunken_color-text-secondary"
            >
              مشاهده همه گفتگوها
            </button>
          </div>
        </div>
        {/* ============ RAG Retrieval Pipeline + Agentic Task Automation row ============ */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* RAG Retrieval Pipeline */}
          <div className="surface-card is-interactive p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between gap-3 mb-1">
              <div className="flex items-center gap-2.5">
                <span className="grid place-items-center size-8 rounded-lg shrink-0 badge-solid-info">
                  <i className="icon-search text-[14px]" />
                </span>
                <h2 className="font-display font-bold text-[15px]">خط لوله بازیابی RAG</h2>
              </div>
              <span className="badge-soft badge-success">
                <i className="icon-arrow-up-right text-[9px]" />
                ۱٫۱ امتیاز
              </span>
            </div>
            <p className="text-[11px] mb-4 text-tertiary">قیف پرس‌وجو · ۲۴ ساعت اخیر · ۲۱۴٬۸۸۰ پرس‌وجو</p>
            {/* Stage timeline */}
            <div className="relative">
              <div className="absolute top-0 bottom-0 w-px u-left-15px_background-border-subtle" />
              <div className="relative flex items-start gap-3 pb-4">
                <span className="relative z-10 grid place-items-center size-8 rounded-full text-[11px] font-bold shrink-0 u-background-color-primary-500_color-fff">
                  1
                </span>
                <div className="min-w-0 flex-1 pt-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[12px] font-semibold">پرس‌وجوهای دریافت‌شده</span>
                    <span className="text-[12px] font-bold">214,880</span>
                  </div>
                  <p className="text-[10.5px] mt-0.5 text-tertiary">۱۰۰٪ از کل حجم</p>
                </div>
              </div>
              <div className="relative flex items-start gap-3 pb-4">
                <span className="relative z-10 grid place-items-center size-8 rounded-full text-[11px] font-bold shrink-0 u-background-color-primary-500_color-fff">
                  2
                </span>
                <div className="min-w-0 flex-1 pt-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[12px] font-semibold">قطعه‌های بازیابی‌شده (top-k)</span>
                    <span className="text-[12px] font-bold">203,340</span>
                  </div>
                  <p className="text-[10.5px] mt-0.5 text-danger-600">
                    <i className="icon-arrow-down-right text-[9px]" /> -۵٫۴٪ حذف‌شده · نتیجه خالی از ایندکس
                  </p>
                </div>
              </div>
              <div className="relative flex items-start gap-3 pb-4">
                <span className="relative z-10 grid place-items-center size-8 rounded-full text-[11px] font-bold shrink-0 u-background-color-info-500_color-fff">
                  3
                </span>
                <div className="min-w-0 flex-1 pt-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[12px] font-semibold">عبور از آستانه ارتباط</span>
                    <span className="text-[12px] font-bold">184,910</span>
                  </div>
                  <p className="text-[10.5px] mt-0.5 text-warning-600">
                    <i className="icon-arrow-down-right text-[9px]" /> -۹٫۱٪ حذف‌شده · پایین‌تر از آستانه شباهت
                  </p>
                </div>
              </div>
              <div className="relative flex items-start gap-3">
                <span className="relative z-10 grid place-items-center size-8 rounded-full text-[11px] font-bold shrink-0 u-background-color-success-500_color-fff">
                  <i className="icon-check text-[13px]" />
                </span>
                <div className="min-w-0 flex-1 pt-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[12px] font-semibold">استفاده‌شده در پاسخ نهایی</span>
                    <span className="text-[12px] font-bold">176,220</span>
                  </div>
                  <p className="text-[10.5px] mt-0.5 text-success-600">بازده بازیابی سرتاسری ۸۲٫۰٪</p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 mt-4 pt-4 text-center border-top-subtle">
              <div className="rounded-lg p-2 bg-sunken">
                <p className="text-[9.5px] text-tertiary">فراخوانی@۱۰</p>
                <p className="text-[13px] font-bold mt-0.5 counter-up">98.2%</p>
              </div>
              <div className="rounded-lg p-2 bg-sunken">
                <p className="text-[9.5px] text-tertiary">میانگین قطعه/پرس‌وجو</p>
                <p className="text-[13px] font-bold mt-0.5 counter-up">6.4</p>
              </div>
              <div className="rounded-lg p-2 bg-sunken">
                <p className="text-[9.5px] text-tertiary">تازگی ایندکس</p>
                <p className="text-[13px] font-bold mt-0.5 text-success-600 counter-up">۱۱ دقیقه</p>
              </div>
            </div>
          </div>
          {/* Agentic Task Automation */}
          <div className="surface-card is-interactive p-5 lg:p-6 animate-rise-in">
            <div className="flex items-center justify-between gap-3 mb-1">
              <div className="flex items-center gap-2.5">
                <span className="grid place-items-center size-8 rounded-lg shrink-0 badge-solid-accent">
                  <i className="icon-workflow text-[14px]" />
                </span>
                <h2 className="font-display font-bold text-[15px]">اتوماسیون وظایف عامل‌محور</h2>
              </div>
              <span className="badge-soft badge-info">۳۱۲ اجرا امروز</span>
            </div>
            <p className="text-[11px] mb-4 text-tertiary">اجرای عامل چندمرحله‌ای بر اساس نتیجه، ۲۴ ساعت اخیر</p>
            <div className="flex items-center gap-5">
              <div className="relative grid place-items-center shrink-0 w-[108px] h-[108px] rounded-full ai-analytics-donut-multi">
                <div className="rounded-full grid place-items-center flex-col w-[82px] h-[82px] bg-[var(--surface-raised)]">
                  <span className="text-[20px] font-bold leading-none counter-up">
                    81<span className="text-[12px]">%</span>
                  </span>
                </div>
              </div>
              <div className="min-w-0 flex-1 space-y-2.5">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="flex items-center gap-1.5">
                    <span className="size-1.5 rounded-full bg-success-500" />
                    تکمیل بدون کمک انسانی
                  </span>
                  <span className="font-semibold">253</span>
                </div>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="flex items-center gap-1.5">
                    <span className="size-1.5 rounded-full bg-warning-500" />
                    ارجاع به بررسی انسانی
                  </span>
                  <span className="font-semibold">37</span>
                </div>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="flex items-center gap-1.5">
                    <span className="size-1.5 rounded-full bg-danger-500" />
                    ناموفق · خطای ابزار
                  </span>
                  <span className="font-semibold">22</span>
                </div>
              </div>
            </div>
            <div className="mt-5 pt-5 space-y-3.5 border-top-subtle">
              <div className="flex items-center gap-2.5">
                <span className="grid place-items-center size-6 rounded-full text-[10px] font-bold shrink-0 u-background-color-primary-500_color-fff">
                  <i className="icon-check text-[10px]" />
                </span>
                <span className="text-[11.5px] flex-1">عامل بررسی و تأیید بازپرداخت</span>
                <span className="text-[10px] font-semibold text-success-600">۹۶٪ موفقیت</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="grid place-items-center size-6 rounded-full text-[10px] font-bold shrink-0 u-background-color-warning-500_color-fff">
                  <i className="icon-alert-triangle text-[10px]" />
                </span>
                <span className="text-[11.5px] flex-1">عامل وضعیت و رهگیری سفارش</span>
                <span className="text-[10px] font-semibold text-warning-600">۷۴٪ موفقیت</span>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 mt-4 pt-4 text-center border-top-subtle">
              <div className="rounded-lg p-2 bg-sunken">
                <p className="text-[9.5px] text-tertiary">میانگین گام/اجرا</p>
                <p className="text-[13px] font-bold mt-0.5 counter-up">4.7</p>
              </div>
              <div className="rounded-lg p-2 bg-sunken">
                <p className="text-[9.5px] text-tertiary">میانگین زمان اجرا</p>
                <p className="text-[13px] font-bold mt-0.5 counter-up">۳۸ ثانیه</p>
              </div>
              <div className="rounded-lg p-2 bg-sunken">
                <p className="text-[9.5px] text-tertiary">هزینه صرفه‌جویی‌شده (۲۴ ساعت)</p>
                <p className="text-[13px] font-bold mt-0.5 text-success-600 counter-up">$1,240</p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <AianalyticsModal assistantOpen={assistantOpen} onAssistantClose={() => setAssistantOpen(false)} />
    </>
  );
};

export default AiAnalytics;
