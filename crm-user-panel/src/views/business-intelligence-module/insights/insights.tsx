import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { all_routes } from "../../../routes/all_routes";

// An AI recommendation's Review button: marks it reviewed.
const ReviewButton = () => {
  const [reviewed, setReviewed] = useState(false);
  return (
    <button
      type="button"
      className={`btn btn-ghost !text-[11.5px] !py-1${reviewed ? " u-color-color-success-600" : ""}`}
      aria-pressed={reviewed}
      onClick={() => setReviewed((current) => !current)}
    >
      {reviewed && <i className="icon-check text-[12px]" />}
      {reviewed ? "Reviewed" : "Review"}
    </button>
  );
};

const Insights = () => {
  const [updated, setUpdated] = useState("4 minutes ago");
  return (
    <>
      <Breadcrumb title="بینش‌ها" />
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        <div className="surface-card !p-0 overflow-hidden relative animate-rise-in">
          <span className="absolute -top-24 -end-16 size-64 rounded-full pointer-events-none bg-[var(--color-primary-500)] opacity-[.16] blur-[60px]" />
          <span className="absolute -bottom-20 -start-10 size-48 rounded-full pointer-events-none bg-[var(--color-accent-500)] opacity-[.14] blur-[56px]" />
          <div className="relative p-5 lg:p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <span className="relative grid place-items-center size-12 rounded-2xl shrink-0 insights-hero-icon-glow">
                  <span className="absolute inset-0 rounded-2xl animate-ping bg-[var(--color-primary-500)] opacity-[.35]" />
                  <i className="icon-brain-circuit text-[20px] relative u-color-fff" />
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="font-display font-bold text-[19px]">خلاصهٔ هوشمند کسب‌وکار</h1>
                    <span className="badge-soft badge-success">
                      <i className="icon-sparkle text-[10px]" />
                      سالم
                    </span>
                  </div>
                  <p className="text-[12px] mt-1 max-w-2xl u-color-text-tertiary">
                    Updated {updated} · Workspace: Global · Model v3.2
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setUpdated("just now")}>
                  <i className="icon-refresh-cw text-[13px]" />
                  تازه‌سازی
                </button>
                <Link to={all_routes.biOverview} className="btn btn-primary !text-[12.5px]">
                  <i className="icon-arrow-up-right text-[13px]" />
                  Full Report
                </Link>
              </div>
            </div>
            <p className="text-[12.5px] leading-relaxed mt-4 max-w-3xl u-color-text-secondary">
              Your business is in a <b className="font-semibold u-color-text-primary">healthy growth phase</b>. Revenue
              is up 18.6% MoM driven by Electronics and Beauty categories. Two risk signals detected in EMEA fulfillment
              costs and Fashion category returns. Overall opportunity score is strong — consider scaling paid
              acquisition in APAC.
            </p>
            <div className="flex flex-wrap items-center gap-2 mt-4">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11.5px] font-semibold u-background-color-success-50_color-color-success-600">
                <i className="icon-trending-up text-[12px]" />
                Revenue +18.6% MoM
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11.5px] font-semibold u-background-color-warning-50_color-color-warning-600">
                <i className="icon-alert-triangle text-[12px]" />2 risk signals
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11.5px] font-semibold u-background-color-primary-50_color-color-primary-600">
                <i className="icon-target text-[12px]" />
                Opportunity: Strong
              </span>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="surface-card p-4">
            <span className="size-9 rounded-full text-white flex items-center justify-center text-[15px] shadow-lg mb-2.5 insights-icon-primary">
              <i className="icon-dollar-sign" />
            </span>
            <h2 className="font-semibold text-[13px]">بینش‌های درآمد</h2>
            <p className="text-[11.5px] mt-1 u-color-text-tertiary">Electronics revenue outpacing forecast by 12%</p>
          </div>
          <div className="surface-card p-4">
            <span className="size-9 rounded-full text-white flex items-center justify-center text-[15px] shadow-lg mb-2.5 insights-icon-accent">
              <i className="icon-shopping-bag" />
            </span>
            <h3 className="font-semibold text-[13px]">بینش‌های فروش</h3>
            <p className="text-[11.5px] mt-1 u-color-text-tertiary">Enterprise North closing deals 22% faster</p>
          </div>
          <div className="surface-card p-4">
            <span className="size-9 rounded-full text-white flex items-center justify-center text-[15px] shadow-lg mb-2.5 insights-icon-info">
              <i className="icon-megaphone" />
            </span>
            <h3 className="font-semibold text-[13px]">بینش‌های بازاریابی</h3>
            <p className="text-[11.5px] mt-1 u-color-text-tertiary">Organic search CAC down 14% this month</p>
          </div>
          <div className="surface-card p-4">
            <span className="size-9 rounded-full text-white flex items-center justify-center text-[15px] shadow-lg mb-2.5 insights-icon-success">
              <i className="icon-users-round" />
            </span>
            <h3 className="font-semibold text-[13px]">بینش‌های مشتریان</h3>
            <p className="text-[11.5px] mt-1 u-color-text-tertiary">Repeat purchase rate up to 41% (+3.2pts)</p>
          </div>
          <div className="surface-card p-4">
            <span className="size-9 rounded-full text-white flex items-center justify-center text-[15px] shadow-lg mb-2.5 insights-icon-warning">
              <i className="icon-boxes" />
            </span>
            <h3 className="font-semibold text-[13px]">بینش‌های موجودی</h3>
            <p className="text-[11.5px] mt-1 u-color-text-tertiary">23 SKUs projected to stock out within 7 days</p>
          </div>
          <div className="surface-card p-4">
            <span className="size-9 rounded-full text-white flex items-center justify-center text-[15px] shadow-lg mb-2.5 insights-icon-danger">
              <i className="icon-landmark" />
            </span>
            <h3 className="font-semibold text-[13px]">بینش‌های مالی</h3>
            <p className="text-[11.5px] mt-1 u-color-text-tertiary">
              Operating margin compressed 1.2pts on freight costs
            </p>
          </div>
          <div className="surface-card p-4">
            <span className="size-9 rounded-full text-white flex items-center justify-center text-[15px] shadow-lg mb-2.5 insights-icon-neutral">
              <i className="icon-briefcase" />
            </span>
            <h3 className="font-semibold text-[13px]">بهره‌وری کارکنان</h3>
            <p className="text-[11.5px] mt-1 u-color-text-tertiary">Support ticket resolution time improved 18%</p>
          </div>
          <div className="surface-card p-4">
            <span className="size-9 rounded-full text-white flex items-center justify-center text-[15px] shadow-lg mb-2.5 insights-icon-accent">
              <i className="icon-map" />
            </span>
            <h3 className="font-semibold text-[13px]">عملکرد منطقه‌ای</h3>
            <p className="text-[11.5px] mt-1 u-color-text-tertiary">APAC is the fastest-growing region at +26% QoQ</p>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="surface-card p-5 xl:col-span-7">
            <h2 className="font-display font-bold text-[15px] mb-4">پیشنهادهای هوشمند</h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="flex items-center gap-2.5 text-[12.5px]">
                  <i className="icon-percent text-[14px] u-color-color-primary-600" />
                  Increase pricing on top 5% margin-thin SKUs
                </span>
                <ReviewButton />
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="flex items-center gap-2.5 text-[12.5px]">
                  <i className="icon-truck text-[14px] u-color-color-warning-600" />
                  Renegotiate EMEA freight contract to reduce costs
                </span>
                <ReviewButton />
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="flex items-center gap-2.5 text-[12.5px]">
                  <i className="icon-target text-[14px] u-color-color-success-600" />
                  Improve checkout conversion with 1-click upsell
                </span>
                <ReviewButton />
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="flex items-center gap-2.5 text-[12.5px]">
                  <i className="icon-package text-[14px] u-color-color-info-600" />
                  Restock 23 SKUs at risk of stockout this week
                </span>
                <ReviewButton />
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="flex items-center gap-2.5 text-[12.5px]">
                  <i className="icon-megaphone text-[14px] u-color-color-accent-600" />
                  Increase APAC ad budget by 15% to match demand
                </span>
                <ReviewButton />
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <span className="flex items-center gap-2.5 text-[12.5px]">
                  <i className="icon-heart-handshake text-[14px] u-color-color-danger-600" />
                  Launch win-back campaign for at-risk customer segment
                </span>
                <ReviewButton />
              </div>
            </div>
          </div>
          <div className="xl:col-span-5 space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">ناهنجاری‌های شناسایی‌شده</h2>
              <div className="space-y-3">
                <div className="flex items-start gap-2.5">
                  <i className="icon-alert-octagon text-[14px] mt-0.5 u-color-color-danger-500" />
                  <div>
                    <p className="text-[12.5px] font-medium">Fashion category returns spiked 18%</p>
                    <p className="text-[11px] u-color-text-tertiary">Detected 6 hours ago · High confidence</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <i className="icon-alert-triangle text-[14px] mt-0.5 u-color-color-warning-500" />
                  <div>
                    <p className="text-[12.5px] font-medium">EMEA fulfillment cost trending above forecast</p>
                    <p className="text-[11px] u-color-text-tertiary">Detected yesterday · Medium confidence</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <i className="icon-trending-up text-[14px] mt-0.5 u-color-color-success-500" />
                  <div>
                    <p className="text-[12.5px] font-medium">Unusual traffic spike from organic search</p>
                    <p className="text-[11px] u-color-text-tertiary">Detected 2 days ago · High confidence</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">فصلی‌بودن و پیش‌بینی</h2>
              <div className="flex items-end gap-2 h-20">
                <div className="flex-1 rounded-t h-[40%] bg-[var(--color-neutral-300)]" />
                <div className="flex-1 rounded-t u-height-55_background-color-neutral-300" />
                <div className="flex-1 rounded-t h-[48%] bg-[var(--color-neutral-300)]" />
                <div className="flex-1 rounded-t u-height-70_background-color-neutral-300" />
                <div className="flex-1 rounded-t u-height-62_background-color-neutral-300" />
                <div className="flex-1 rounded-t h-[85%] bg-[var(--color-primary-500)]" />
                <div className="flex-1 rounded-t h-[96%] bg-[var(--color-primary-400)] border-[1.5px] border-dashed border-[var(--color-primary-600)]" />
              </div>
              <p className="text-[11px] mt-2 u-color-text-tertiary">Dashed bar = AI forecast for next period</p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default Insights;
