import Chart from "react-apexcharts";
import { useChartPalette } from "../../../hooks/useChartPalette";
import {
  paymentVolumeOptions,
  paymentVolumeSeries,
} from "./charts/paymentCenterCharts";
import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";
const PaymentCenter = () => {
  const palette = useChartPalette();

  return (
    <><main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
  {/* ============ Hero ============ */}
  <div className="surface-card !p-0 overflow-hidden animate-rise-in">
    <div className="p-5 lg:p-6 u-background-linear-gradient-135deg-color-primary-700-color-pr">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <span className="badge-soft badge-success !bg-white/15 !text-white mb-2 inline-flex">
            <i className="icon-shield-check text-[10px]" />
            All gateways operational
          </span>
          <h1 className="font-display font-bold text-[22px] u-color-fff">
            Payment Center
          </h1>
          <p className="text-[12.5px] mt-1.5 u-color-rgb-255-255-255-0-75">
            All payment activity across gateways · Updated just now
          </p>
        </div>
      </div>
    </div>
    <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-[var(--border-subtle)]">
      <div className="p-4 lg:p-5">
        <p className="text-[11px] u-color-text-tertiary">Today's Volume</p>
        <p className="text-[19px] font-display font-bold mt-1">$48,200</p>
        <span className="badge-soft badge-success !text-[10.5px] mt-1.5">
          <i className="icon-arrow-up-right text-[9px]" />
          12.4%
        </span>
      </div>
      <div className="p-4 lg:p-5">
        <p className="text-[11px] u-color-text-tertiary">Success Rate</p>
        <p className="text-[19px] font-display font-bold mt-1 u-color-color-success-600">
          98.4%
        </p>
        <span className="badge-soft badge-success !text-[10.5px] mt-1.5">
          <i className="icon-arrow-up-right text-[9px]" />
          0.3pt
        </span>
      </div>
      <div className="p-4 lg:p-5">
        <p className="text-[11px] u-color-text-tertiary">ناموفق</p>
        <p className="text-[19px] font-display font-bold mt-1 u-color-color-danger-600">
          12
        </p>
        <span className="badge-soft badge-danger !text-[10.5px] mt-1.5">
          <i className="icon-arrow-down-right text-[9px]" />
          -4 vs yesterday
        </span>
      </div>
      <div className="p-4 lg:p-5">
        <p className="text-[11px] u-color-text-tertiary">Pending Payout</p>
        <p className="text-[19px] font-display font-bold mt-1">$142,600</p>
        <span className="badge-soft badge-neutral !text-[10.5px] mt-1.5">
          Next: Jul 25
        </span>
      </div>
    </div>
  </div>
  <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
    {/* ============ Payment Volume Trend ============ */}
    <div className="surface-card p-5 xl:col-span-8">
      <div className="flex items-center justify-between mb-1">
        <h2 className="font-display font-bold text-[15px]">
          Payment Volume · Last 7 Days
        </h2>
        <div className="flex items-center gap-3 text-[11px] u-color-text-tertiary">
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full u-background-color-primary-600" />
            Succeeded
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full u-background-color-danger-500" />
            Failed
          </span>
        </div>
      </div>
      <Chart
        type="bar"
        height={260}
        options={paymentVolumeOptions(palette)}
        series={paymentVolumeSeries}
      />
    </div>
    {/* ============ Gateway Mix ============ */}
    <div className="surface-card !p-0 overflow-hidden xl:col-span-4">
      <div className="flex items-center justify-between p-5 pb-3.5">
        <h2 className="font-display font-bold text-[14px]">Gateway Mix</h2>
        <a
          href="#"
          className="text-[11.5px] font-semibold u-color-color-primary-600"
        >
          Manage gateways
        </a>
      </div>
      <div className="divide-y divide-[var(--border-subtle)]">
        <div className="flex items-center gap-3 px-5 py-3">
          <span className="grid place-items-center size-9 rounded-lg shrink-0 u-background-color-mix-in-oklab-color-primary-600-14-transpare">
            <i className="icon-credit-card text-[15px]" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[12.5px] font-semibold">Stripe</span>
              <span className="text-[12px] font-semibold">48%</span>
            </div>
            <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
              <div className="h-full rounded-full w-[48%] bg-[var(--color-primary-600)]" />
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3 px-5 py-3">
          <span className="grid place-items-center size-9 rounded-lg shrink-0 bg-[color-mix(in_oklab,var(--color-info-500)_14%,transparent)] text-[var(--color-info-600)]">
            <i className="icon-wallet text-[15px]" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[12.5px] font-semibold">PayPal</span>
              <span className="text-[12px] font-semibold">27%</span>
            </div>
            <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
              <div className="h-full rounded-full u-width-27_background-color-info-500" />
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3 px-5 py-3">
          <span className="grid place-items-center size-9 rounded-lg shrink-0 bg-[color-mix(in_oklab,var(--color-accent-500)_14%,transparent)] text-[var(--color-accent-600)]">
            <i className="icon-banknote text-[15px]" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[12.5px] font-semibold">Razorpay</span>
              <span className="text-[12px] font-semibold">16%</span>
            </div>
            <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
              <div className="h-full rounded-full u-width-16_background-color-accent-500" />
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3 px-5 py-3">
          <span className="grid place-items-center size-9 rounded-lg shrink-0 u-background-surface-sunken_color-text-tertiary">
            <i className="icon-ellipsis text-[15px]" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[12.5px] font-semibold">سایر</span>
              <span className="text-[12px] font-semibold">9%</span>
            </div>
            <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
              <div className="h-full rounded-full w-[9%] bg-[var(--color-neutral-400)]" />
            </div>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 p-5 pt-4 border-t u-border-color-border-subtle">
        <div>
          <p className="text-[10.5px] u-color-text-tertiary">Top Gateway</p>
          <p className="text-[14px] font-display font-bold mt-0.5">Stripe</p>
        </div>
        <div>
          <p className="text-[10.5px] u-color-text-tertiary">
            Avg. Processing Fee
          </p>
          <p className="text-[14px] font-display font-bold mt-0.5">2.6%</p>
        </div>
      </div>
    </div>
  </div>
  <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
    {/* ============ Recent Transactions ============ */}
    <div className="surface-card !p-0 overflow-hidden xl:col-span-8">
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 pb-0">
        <h2 className="font-display font-bold text-[15px]">
          تراکنش‌های اخیر
        </h2>
      </div>
      <div className="overflow-x-auto scroll-thin p-4">
        <table className="data-table w-full min-w-[600px]">
          <thead>
            <tr>
              <th scope="col">مشتری</th>
              <th scope="col">Gateway</th>
              <th scope="col">مبلغ</th>
              <th scope="col">وضعیت</th>
              <th scope="col">زمان</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <span className="flex items-center gap-2">
                  <img
                    src="assets/img/avatar/avatar-03.jpg"
                    className="size-7 rounded-full"
                    alt="Renee Foster avatar"
                  />
                  Renee Foster
                </span>
              </td>
              <td className="u-color-text-tertiary">Stripe</td>
              <td className="font-semibold">$284.00</td>
              <td>
                <span className="badge-soft badge-success">موفق</span>
              </td>
              <td className="u-color-text-tertiary">2 min ago</td>
            </tr>
            <tr>
              <td>
                <span className="flex items-center gap-2">
                  <img
                    src="assets/img/avatar/avatar-08.jpg"
                    className="size-7 rounded-full"
                    alt="Ahmed Hassan avatar"
                  />
                  Ahmed Hassan
                </span>
              </td>
              <td className="u-color-text-tertiary">PayPal</td>
              <td className="font-semibold">$1,240.00</td>
              <td>
                <span className="badge-soft badge-success">موفق</span>
              </td>
              <td className="u-color-text-tertiary">14 min ago</td>
            </tr>
            <tr>
              <td>
                <span className="flex items-center gap-2">
                  <img
                    src="assets/img/avatar/avatar-12.jpg"
                    className="size-7 rounded-full"
                    alt="Marco Diaz avatar"
                  />
                  Marco Diaz
                </span>
              </td>
              <td className="u-color-text-tertiary">Razorpay</td>
              <td className="font-semibold">$68.00</td>
              <td>
                <span className="badge-soft badge-danger">ناموفق</span>
              </td>
              <td className="u-color-text-tertiary">22 min ago</td>
            </tr>
            <tr>
              <td>
                <span className="flex items-center gap-2">
                  <img
                    src="assets/img/avatar/avatar-19.jpg"
                    className="size-7 rounded-full"
                    alt="Tom Baxter avatar"
                  />
                  Tom Baxter
                </span>
              </td>
              <td className="u-color-text-tertiary">Stripe</td>
              <td className="font-semibold">$420.00</td>
              <td>
                <span className="badge-soft badge-warning">در انتظار</span>
              </td>
              <td className="u-color-text-tertiary">38 min ago</td>
            </tr>
            <tr>
              <td>
                <span className="flex items-center gap-2">
                  <img
                    src="assets/img/avatar/avatar-21.jpg"
                    className="size-7 rounded-full"
                    alt="Linda Park avatar"
                  />
                  Linda Park
                </span>
              </td>
              <td className="u-color-text-tertiary">Stripe</td>
              <td className="font-semibold">$96.00</td>
              <td>
                <span className="badge-soft badge-success">موفق</span>
              </td>
              <td className="u-color-text-tertiary">1 hr ago</td>
            </tr>
            <tr>
              <td>
                <span className="flex items-center gap-2">
                  <img
                    src="assets/img/avatar/avatar-15.jpg"
                    className="size-7 rounded-full"
                    alt="James Miller avatar"
                  />
                  James Miller
                </span>
              </td>
              <td className="u-color-text-tertiary">PayPal</td>
              <td className="font-semibold">$612.00</td>
              <td>
                <span className="badge-soft badge-success">موفق</span>
              </td>
              <td className="u-color-text-tertiary">1 hr ago</td>
            </tr>
            <tr>
              <td>
                <span className="flex items-center gap-2">
                  <img
                    src="assets/img/avatar/avatar-09.jpg"
                    className="size-7 rounded-full"
                    alt="Owen Ng avatar"
                  />
                  Owen Ng
                </span>
              </td>
              <td className="u-color-text-tertiary">Razorpay</td>
              <td className="font-semibold">$140.00</td>
              <td>
                <span className="badge-soft badge-danger">ناموفق</span>
              </td>
              <td className="u-color-text-tertiary">2 hr ago</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
    {/* ============ Sidebar ============ */}
    <div className="xl:col-span-4 space-y-4">
      <div className="surface-card !p-0 overflow-hidden">
        <div className="flex items-center justify-between p-5 pb-3.5">
          <h2 className="font-display font-bold text-[14px]">Gateway Status</h2>
          <Link
            to={all_routes.paymentGateways}
            className="text-[11.5px] font-semibold u-color-color-primary-600"
          >
            مدیریت
          </Link>
        </div>
        <div className="divide-y divide-[var(--border-subtle)]">
          <div className="flex items-center gap-3 px-5 py-2.5">
            <span className="grid place-items-center size-8 rounded-lg shrink-0 u-background-color-mix-in-oklab-color-primary-600-14-transpare">
              <i className="icon-plug text-[13px]" />
            </span>
            <span className="flex-1 text-[12.5px] font-medium">Stripe</span>
            <span className="text-[11px] u-color-text-tertiary mr-1">
              99.98%
            </span>
            <span className="badge-soft badge-success">عملیاتی</span>
          </div>
          <div className="flex items-center gap-3 px-5 py-2.5">
            <span className="grid place-items-center size-8 rounded-lg shrink-0 bg-[color-mix(in_oklab,var(--color-info-500)_14%,transparent)] text-[var(--color-info-600)]">
              <i className="icon-plug text-[13px]" />
            </span>
            <span className="flex-1 text-[12.5px] font-medium">PayPal</span>
            <span className="text-[11px] u-color-text-tertiary mr-1">
              99.91%
            </span>
            <span className="badge-soft badge-success">عملیاتی</span>
          </div>
          <div className="flex items-center gap-3 px-5 py-2.5">
            <span className="grid place-items-center size-8 rounded-lg shrink-0 bg-[color-mix(in_oklab,var(--color-warning-500)_14%,transparent)] text-[var(--color-warning-600)]">
              <i className="icon-plug text-[13px]" />
            </span>
            <span className="flex-1 text-[12.5px] font-medium">Razorpay</span>
            <span className="text-[11px] u-color-text-tertiary mr-1">
              97.42%
            </span>
            <span className="badge-soft badge-warning">Degraded</span>
          </div>
          <div className="flex items-center gap-3 px-5 py-2.5">
            <span className="grid place-items-center size-8 rounded-lg shrink-0 bg-[color-mix(in_oklab,var(--color-accent-500)_14%,transparent)] text-[var(--color-accent-600)]">
              <i className="icon-plug text-[13px]" />
            </span>
            <span className="flex-1 text-[12.5px] font-medium">Adyen</span>
            <span className="text-[11px] u-color-text-tertiary mr-1">
              99.99%
            </span>
            <span className="badge-soft badge-success">عملیاتی</span>
          </div>
          <div className="flex items-center gap-3 px-5 py-2.5">
            <span className="grid place-items-center size-8 rounded-lg shrink-0 u-background-surface-sunken_color-text-tertiary">
              <i className="icon-plug text-[13px]" />
            </span>
            <span className="flex-1 text-[12.5px] font-medium">Square</span>
            <span className="text-[11px] u-color-text-tertiary mr-1">
              99.95%
            </span>
            <span className="badge-soft badge-success">عملیاتی</span>
          </div>
        </div>
      </div>
      <div className="ai-callout p-5 rounded-2xl relative overflow-hidden">
        <div className="absolute -top-8 -end-8 size-28 rounded-full opacity-[0.12] blur-2xl pointer-events-none u-background-linear-gradient-135deg-color-primary-600-color-ac" />
        <div className="flex items-start gap-3 relative">
          <span className="grid place-items-center size-9 rounded-lg shrink-0 text-white shadow-sm u-background-linear-gradient-135deg-color-primary-600-color-ac">
            <i className="icon-sparkles text-[15px]" />
          </span>
          <div>
            <h3 className="font-display font-bold text-[13px]">AI Insight</h3>
            <p className="text-[11.5px] mt-1">
              Razorpay failure rate is up 3.2x in the last hour — likely linked
              to today's gateway degradation. Consider routing new transactions
              to Stripe.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* ============ Payout Schedule ============ */}
  <div className="surface-card !p-0 overflow-hidden">
    <div className="flex items-center justify-between p-4 pb-0">
      <h2 className="font-display font-bold text-[15px]">Upcoming Payouts</h2>
      <Link
        to={all_routes.paymentPayouts}
        className="text-[11.5px] font-semibold u-color-color-primary-600"
      >
        مشاهده همه
      </Link>
    </div>
    <div className="overflow-x-auto scroll-thin p-4">
      <table className="data-table w-full min-w-[700px]">
        <thead>
          <tr>
            <th scope="col">Payout Date</th>
            <th scope="col">Bank Account</th>
            <th scope="col">Gross</th>
            <th scope="col">Fees</th>
            <th scope="col">Net Amount</th>
            <th scope="col">وضعیت</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="font-medium">Jul 25, 2026</td>
            <td className="u-color-text-tertiary">****4821 · Chase Business</td>
            <td>$148,900.00</td>
            <td className="u-color-text-tertiary">$6,300.00</td>
            <td className="font-semibold">$142,600.00</td>
            <td>
              <span className="badge-soft badge-info">زمان‌بندی‌شده</span>
            </td>
          </tr>
          <tr>
            <td className="font-medium">Jul 18, 2026</td>
            <td className="u-color-text-tertiary">****4821 · Chase Business</td>
            <td>$132,400.00</td>
            <td className="u-color-text-tertiary">$5,610.00</td>
            <td className="font-semibold">$126,790.00</td>
            <td>
              <span className="badge-soft badge-success">پرداخت‌شده</span>
            </td>
          </tr>
          <tr>
            <td className="font-medium">Jul 11, 2026</td>
            <td className="u-color-text-tertiary">****4821 · Chase Business</td>
            <td>$119,850.00</td>
            <td className="u-color-text-tertiary">$5,090.00</td>
            <td className="font-semibold">$114,760.00</td>
            <td>
              <span className="badge-soft badge-success">پرداخت‌شده</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</main>
</>
  )
}

export default PaymentCenter