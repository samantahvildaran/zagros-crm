import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { all_routes } from "../../../routes/all_routes";
import ImageWithBasePath from "../../../components/image-with-base-path";
import Modal from "./modal";
import RestaurantOrderStatusChart from "./restaurantOrderStatusChart";
import RestaurantRevenueChart from "./restaurantRevenueChart";

const PartnerRestaurantProfile = () => {
  return (
    <>
      <Breadcrumb title="رستوران‌ها" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        {/* ============ Hero ============ */}
        <div
          className="rp-hero"
          style={{
            backgroundImage:
              'linear-gradient(120deg, rgba(11,61,51,.88) 0%, rgba(15,92,70,.82) 42%, rgba(22,125,92,.75) 78%, rgba(28,154,108,.7) 100%), url("assets/img/restaurant/wolseley-building.jpg")',
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="relative p-5 lg:p-6">
            <div className="flex flex-wrap items-start justify-between gap-5">
              <div className="flex items-center gap-4">
                <span className="rp-logo-ring shrink-0">
                  <span className="rp-logo !p-0 overflow-hidden">
                    <ImageWithBasePath
                      src="assets/img/restaurant/wolseley-hero.jpg"
                      alt="The Wolseley"
                      className="size-full object-cover rounded-[5px]"
                    />
                  </span>
                </span>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h1 className="font-display font-bold text-[22px] tracking-tight u-color-fff">
                      The Wolseley
                    </h1>
                    <span className="rp-tag rp-tag-live">
                      <span className="size-1.5 rounded-full animate-pulse u-background-color-success-400" />
                      فعال
                    </span>
                    <span className="rp-tag">British · Brasserie</span>
                    <span className="rp-tag">
                      <i className="icon-trophy text-[10px] text-[#ffd27a]" />
                      Top 5% Partner
                    </span>
                  </div>
                  <p className="text-[12.5px] mt-2 u-color-rgb-255-255-255-0-7 flex items-center gap-1.5 flex-wrap">
                    <span className="flex items-center gap-1">
                      <i className="icon-star text-[11px] text-[#ffd27a]" />
                      4.7 (1,842)
                    </span>
                    · Partner since Feb 2024 · 160 Piccadilly, London
                  </p>
                </div>
              </div>
              <nav className="rp-nav" aria-label="Restaurant sections">
                <button
                  type="button"
                  className="rp-nav-btn"
                  data-hs-overlay="#menu-modal"
                >
                  <i className="icon-cooking-pot text-[13px]" />
                  منو
                </button>
                <button
                  type="button"
                  className="rp-nav-btn"
                  data-hs-overlay="#orders-modal"
                >
                  <i className="icon-utensils-crossed text-[13px]" />
                  سفارش‌ها
                </button>
                <button
                  type="button"
                  className="rp-nav-btn"
                  data-hs-overlay="#reviews-modal"
                >
                  <i className="icon-star text-[13px]" />
                  دیدگاه‌ها
                </button>
                <button
                  type="button"
                  className="rp-nav-btn is-active"
                  data-hs-overlay="#settlement-modal"
                >
                  <i className="icon-banknote text-[13px]" />
                  Settlement
                </button>
              </nav>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="xl:col-span-8 space-y-4">
            {/* ============ Revenue Trend ============ */}
            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-2">
                <h2 className="font-display font-bold text-[14px]">
                  Revenue Trend · Last 7 Days
                </h2>
                <span className="badge-soft badge-success !text-[10.5px]">
                  <i className="icon-arrow-up-right text-[9px]" />
                  8.1% vs prior week
                </span>
              </div>
              <div id="restaurantRevenueChart">
                <RestaurantRevenueChart/>
              </div>
            </div>
            {/* ============ Contact & Business Details ============ */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">
                Contact &amp; Business Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-2.5">
                  <span className="icon-chip is-primary size-8 shrink-0">
                    <i className="icon-user text-[14px]" />
                  </span>
                  <div>
                    <p className="text-[11px] u-color-text-tertiary">مالک</p>
                    <p className="text-[12.5px] font-semibold">
                      Isabelle Grant
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="icon-chip is-info size-8 shrink-0">
                    <i className="icon-phone text-[14px]" />
                  </span>
                  <div>
                    <p className="text-[11px] u-color-text-tertiary">تلفن</p>
                    <p className="text-[12.5px] font-semibold">
                      +44 20 7499 6996
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="icon-chip is-success size-8 shrink-0">
                    <i className="icon-mail text-[14px]" />
                  </span>
                  <div>
                    <p className="text-[11px] u-color-text-tertiary">ایمیل</p>
                    <p className="text-[12.5px] font-semibold">
                      contact@thewolseley-partner.com
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="icon-chip is-warning size-8 shrink-0">
                    <i className="icon-map-pin text-[14px]" />
                  </span>
                  <div>
                    <p className="text-[11px] u-color-text-tertiary">آدرس</p>
                    <p className="text-[12.5px] font-semibold">
                      160 Piccadilly, St. James's, London W1J 9EB
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="grid place-items-center size-8 rounded-lg shrink-0 u-background-surface-sunken_color-text-secondary">
                    <i className="icon-file-digit text-[14px]" />
                  </span>
                  <div>
                    <p className="text-[11px] u-color-text-tertiary">
                      Business / Tax ID
                    </p>
                    <p className="text-[12.5px] font-semibold">
                      GB-VAT-20481937
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="grid place-items-center size-8 rounded-lg shrink-0 u-background-surface-sunken_color-text-secondary">
                    <i className="icon-utensils text-[14px]" />
                  </span>
                  <div>
                    <p className="text-[11px] u-color-text-tertiary">
                      Cuisine Type
                    </p>
                    <p className="text-[12.5px] font-semibold">
                      British, Brasserie, Cafe
                    </p>
                  </div>
                </div>
              </div>
            </div>
            {/* ============ Operating Hours ============ */}
            <div className="surface-card !p-0 overflow-hidden">
              <div className="p-4 border-b flex items-center justify-between u-border-color-border-subtle">
                <h2 className="font-display font-bold text-[14px]">
                  Operating Hours
                </h2>
                <span className="badge-soft badge-success">Open now</span>
              </div>
              <div className="overflow-x-auto scroll-thin">
                <table className="data-table w-full min-w-[420px]">
                  <thead>
                    <tr>
                      <th scope="col">Day</th>
                      <th scope="col">باز</th>
                      <th scope="col">بستن</th>
                      <th scope="col">وضعیت</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="font-semibold">Monday</td>
                      <td className="u-color-text-tertiary">08:00 AM</td>
                      <td className="u-color-text-tertiary">11:00 PM</td>
                      <td>
                        <span className="badge-soft badge-success">باز</span>
                      </td>
                    </tr>
                    <tr>
                      <td className="font-semibold">Tuesday</td>
                      <td className="u-color-text-tertiary">08:00 AM</td>
                      <td className="u-color-text-tertiary">11:00 PM</td>
                      <td>
                        <span className="badge-soft badge-success">باز</span>
                      </td>
                    </tr>
                    <tr>
                      <td className="font-semibold">چهارشنبه</td>
                      <td className="u-color-text-tertiary">08:00 AM</td>
                      <td className="u-color-text-tertiary">11:00 PM</td>
                      <td>
                        <span className="badge-soft badge-success">باز</span>
                      </td>
                    </tr>
                    <tr>
                      <td className="font-semibold">Thursday</td>
                      <td className="u-color-text-tertiary">08:00 AM</td>
                      <td className="u-color-text-tertiary">11:30 PM</td>
                      <td>
                        <span className="badge-soft badge-success">باز</span>
                      </td>
                    </tr>
                    <tr>
                      <td className="font-semibold">Friday</td>
                      <td className="u-color-text-tertiary">08:00 AM</td>
                      <td className="u-color-text-tertiary">12:00 AM</td>
                      <td>
                        <span className="badge-soft badge-success">باز</span>
                      </td>
                    </tr>
                    <tr>
                      <td className="font-semibold">Saturday</td>
                      <td className="u-color-text-tertiary">09:00 AM</td>
                      <td className="u-color-text-tertiary">12:00 AM</td>
                      <td>
                        <span className="badge-soft badge-success">باز</span>
                      </td>
                    </tr>
                    <tr>
                      <td className="font-semibold">Sunday</td>
                      <td className="u-color-text-tertiary">—</td>
                      <td className="u-color-text-tertiary">—</td>
                      <td>
                        <span className="badge-soft badge-neutral">بسته</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            {/* ============ Recent Activity ============ */}
            <div className="surface-card !p-0 overflow-hidden">
              <div className="p-4 border-b flex items-center justify-between u-border-color-border-subtle">
                <h2 className="font-display font-bold text-[14px]">
                  فعالیت‌های اخیر
                </h2>
                <Link
                  to={all_routes.partnerRestaurantOrders}
                  className="text-[11.5px] font-semibold u-color-color-primary-600"
                >
                  View all orders
                </Link>
              </div>
              <div className="divide-y divide-[var(--border-subtle)]">
                <div className="flex items-center gap-3 p-3.5">
                  <span className="icon-chip is-warning size-9 shrink-0">
                    <i className="icon-utensils-crossed text-[14px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold truncate">
                      Order #8821 · Renee Foster
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      2 min ago · 4 items
                    </p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="font-semibold text-[12.5px]">$42.00</span>
                    <span className="badge-soft badge-warning">در حال آماده‌سازی</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3.5">
                  <span className="icon-chip is-success size-9 shrink-0">
                    <i className="icon-utensils-crossed text-[14px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold truncate">
                      Order #8819 · Marcus Lee
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      18 min ago · 2 items
                    </p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="font-semibold text-[12.5px]">$28.00</span>
                    <span className="badge-soft badge-success">تحویل‌شده</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3.5">
                  <span className="icon-chip is-success size-9 shrink-0">
                    <i className="icon-utensils-crossed text-[14px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold truncate">
                      Order #8816 · Priya Nair
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      36 min ago · 3 items
                    </p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="font-semibold text-[12.5px]">$56.50</span>
                    <span className="badge-soft badge-success">تحویل‌شده</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3.5 u-border-inline-start-3px-solid-color-danger-500">
                  <span className="icon-chip is-danger size-9 shrink-0">
                    <i className="icon-x text-[14px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold truncate">
                      Order #8811 · Daniel Osei
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      1 hr ago · 1 item
                    </p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="font-semibold text-[12.5px]">$14.00</span>
                    <span className="badge-soft badge-danger">لغوشده</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3.5">
                  <span className="icon-chip is-success size-9 shrink-0">
                    <i className="icon-utensils-crossed text-[14px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold truncate">
                      Order #8804 · Grace Kim
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      2 hr ago · 5 items
                    </p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="font-semibold text-[12.5px]">$71.20</span>
                    <span className="badge-soft badge-success">تحویل‌شده</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3.5">
                  <span className="icon-chip is-neutral size-9 shrink-0">
                    <i className="icon-cooking-pot text-[14px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold truncate">
                      Menu item updated · "Eggs Benedict"
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      3 hr ago · Price changed to $18.00
                    </p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="badge-soft badge-neutral">منو</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3.5">
                  <span className="icon-chip is-success size-9 shrink-0">
                    <i className="icon-utensils-crossed text-[14px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold truncate">
                      Order #8798 · Tom Whitfield
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      4 hr ago · 2 items
                    </p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="font-semibold text-[12.5px]">$33.80</span>
                    <span className="badge-soft badge-success">تحویل‌شده</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3.5">
                  <span className="icon-chip is-primary size-9 shrink-0">
                    <i className="icon-banknote text-[14px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold truncate">
                      Payout processed · Weekly settlement
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      دیروز
                    </p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="font-semibold text-[12.5px]">
                      $6,904.40
                    </span>
                    <span className="badge-soft badge-success">پرداخت‌شده</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="xl:col-span-4 space-y-4">
            {/* ============ Menu Summary ============ */}
            <button
              type="button"
              data-hs-overlay="#menu-modal"
              className="surface-card p-5 block w-full text-left hover:shadow-md transition-shadow"
            >
              <span className="flex items-center justify-between">
                <span className="block font-display font-bold text-[14px]">
                  منو
                </span>
                <span className="badge-soft badge-success">
                  <i className="icon-check text-[10px] me-1" />
                  Live on app
                </span>
              </span>
              <span className="block text-[19px] font-display font-bold mt-2">
                42 items
              </span>
              <span className="block text-[11.5px] mt-1 u-color-text-tertiary">
                8 categories · Synced from restaurant POS · View full menu →
              </span>
            </button>
            {/* ============ Order Status Split ============ */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">
                Order Status · Today
              </h2>
              <div className="flex items-center gap-4">
                <div id="restaurantOrderStatusChart" className="shrink-0">
                  <RestaurantOrderStatusChart/>
                </div>
                <div className="flex-1 space-y-2">
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="flex items-center gap-1.5 font-medium">
                      <span className="size-2 rounded-full u-background-color-success-500" />
                      تحویل‌شده
                    </span>
                    <span className="font-semibold">72</span>
                  </div>
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="flex items-center gap-1.5 font-medium">
                      <span className="size-2 rounded-full u-background-color-warning-500" />
                      در حال آماده‌سازی
                    </span>
                    <span className="font-semibold">11</span>
                  </div>
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="flex items-center gap-1.5 font-medium">
                      <span className="size-2 rounded-full u-background-color-danger-500" />
                      لغوشده
                    </span>
                    <span className="font-semibold">3</span>
                  </div>
                </div>
              </div>
            </div>
            {/* ============ Payout & Commission ============ */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">
                Payout &amp; Commission
              </h2>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[12.5px]">
                  <span className="u-color-text-tertiary">
                    Gross Sales (This Week)
                  </span>
                  <span>$8,420.00</span>
                </div>
                <div className="flex items-center justify-between text-[12.5px]">
                  <span className="u-color-text-tertiary">
                    Platform Commission (18%)
                  </span>
                  <span>-$1,515.60</span>
                </div>
                <div className="flex items-center justify-between text-[14px] font-bold pt-2 border-t u-border-color-border-subtle">
                  <span>Net Payout</span>
                  <span>$6,904.40</span>
                </div>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-lg text-[11.5px] mt-3.5 u-background-color-success-50_color-color-success-700">
                <i className="icon-check-circle-2 text-[13px]" />
                Paid out Jul 22, 2026 to account ···· 7719
              </div>
              <button
                type="button"
                data-hs-overlay="#settlement-modal"
                className="btn btn-outline w-full justify-center !text-[12.5px] mt-3.5"
              >
                <i className="icon-banknote text-[13px]" />
                View Settlement
              </button>
            </div>
            {/* ============ Documents ============ */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">
                اسناد
              </h2>
              <div className="space-y-2.5">
                <div className="flex items-center gap-2.5 p-2.5 rounded-lg u-background-surface-sunken">
                  <span className="icon-chip is-success size-9 shrink-0">
                    <i className="icon-id-card text-[15px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold">
                      Business License
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      Verified · Expires Mar 2027
                    </p>
                  </div>
                  <button
                    type="button"
                    className="header-icon-btn !size-7"
                    aria-label="مشاهده"
                  >
                    <i className="icon-eye text-[12px]" />
                  </button>
                </div>
                <div className="flex items-center gap-2.5 p-2.5 rounded-lg u-background-surface-sunken">
                  <span className="icon-chip is-success size-9 shrink-0">
                    <i className="icon-shield-check text-[15px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold">
                      Food Safety Certificate
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      Verified · Expires Nov 2026
                    </p>
                  </div>
                  <button
                    type="button"
                    className="header-icon-btn !size-7"
                    aria-label="مشاهده"
                  >
                    <i className="icon-eye text-[12px]" />
                  </button>
                </div>
                <div className="flex items-center gap-2.5 p-2.5 rounded-lg u-background-surface-sunken">
                  <span className="icon-chip is-warning size-9 shrink-0">
                    <i className="icon-file-text text-[15px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold">
                      Public Liability Insurance
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      Renewal due in 21 days
                    </p>
                  </div>
                  <button
                    type="button"
                    className="header-icon-btn !size-7"
                    aria-label="مشاهده"
                  >
                    <i className="icon-eye text-[12px]" />
                  </button>
                </div>
              </div>
            </div>
            {/* ============ Reviews Summary ============ */}
            <button
              type="button"
              data-hs-overlay="#reviews-modal"
              className="surface-card p-5 block w-full text-left hover:shadow-md transition-shadow"
            >
              <span className="flex items-center justify-between mb-2">
                <span className="block font-display font-bold text-[14px]">
                  دیدگاه‌ها
                </span>
                <span className="flex items-center gap-1 text-[12.5px] font-bold">
                  <i className="icon-star text-[12px] u-color-color-warning-500" />
                  4.7
                </span>
              </span>
              <span className="block text-[12.5px] italic u-color-text-secondary">
                "Consistently great food, delivery always on time."
              </span>
              <span className="block text-[11px] mt-1.5 u-color-text-tertiary">
                Renee Foster · Jul 19, 2026 · 1,842 reviews total →
              </span>
            </button>
          </div>
        </div>
      </main>
      <Modal />
    </>
  );
};

export default PartnerRestaurantProfile;
