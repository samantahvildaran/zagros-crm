import { Link } from "react-router-dom";
import { useState } from "react";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import DateRangeButton from "../../../components/date-range-picker/DateRangeButton";
import ExportModal from "../../../components/import-export/ExportModal";
import ScrollToTop from "../../../components/scroll-to-top/ScrollToTop";
import { all_routes } from "../../../routes/all_routes";

const BiOverview = () => {
  const [activeKpi, setActiveKpi] = useState(0);
  const [updated, setUpdated] = useState("4 minutes ago");
  const [exportOpen, setExportOpen] = useState(false);

  return (
    <>
      <Breadcrumb title="نمای کلی هوش تجاری" />
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-display font-bold text-[21px]">Executive Overview</h1>
              <span className="badge-soft badge-primary">
                <i className="icon-layers-3 text-[9px]" />
                Workspace: Global
              </span>
            </div>
            <p className="text-[12.5px] mt-1 text-tertiary">
              Consolidated performance across all business units · Updated {updated}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <DateRangeButton label="Jul 1 – Jul 20" />
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setUpdated("just now")}>
              <i className="icon-refresh-cw text-[13px]" />
              تازه‌سازی
            </button>
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setExportOpen(true)}>
              <i className="icon-file-down text-[13px]" />
              خروجی
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <button
            type="button"
            className={`kpi-card surface-card p-4 text-start${activeKpi === 0 ? " is-active" : ""}`}
            aria-pressed={activeKpi === 0}
            onClick={() => setActiveKpi(0)}
          >
            <span className="flex items-center justify-between mb-3">
              <span className="grid place-items-center size-10 rounded-xl shrink-0 text-white bg-[linear-gradient(135deg,var(--color-primary-500),var(--color-primary-700))]">
                <i className="icon-circle-dollar-sign text-[17px]" />
              </span>
              <span className="badge-soft badge-success !text-[10.5px]">
                <i className="icon-arrow-up-right text-[9px]" />
                18.6%
              </span>
            </span>
            <span className="block text-[11.5px] text-tertiary">Total Revenue</span>
            <span className="block text-[22px] font-display font-bold mt-1 leading-none">$2.84M</span>
            <svg viewBox="0 0 100 28" preserveAspectRatio="none" className="w-full h-7 mt-3">
              <polyline
                points="0,22 14,19 28,21 42,13 56,16 70,7 84,9 100,3"
                fill="none"
                stroke="var(--color-primary-500)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <button
            type="button"
            className={`kpi-card surface-card p-4 text-start${activeKpi === 1 ? " is-active" : ""}`}
            aria-pressed={activeKpi === 1}
            onClick={() => setActiveKpi(1)}
          >
            <span className="flex items-center justify-between mb-3">
              <span className="grid place-items-center size-10 rounded-xl shrink-0 text-white bg-[linear-gradient(135deg,var(--color-success-500),var(--color-success-700))]">
                <i className="icon-trending-up text-[17px]" />
              </span>
              <span className="badge-soft badge-success !text-[10.5px]">
                <i className="icon-arrow-up-right text-[9px]" />
                12.1%
              </span>
            </span>
            <span className="block text-[11.5px] text-tertiary">Gross Profit</span>
            <span className="block text-[22px] font-display font-bold mt-1 leading-none">$1.62M</span>
            <svg viewBox="0 0 100 28" preserveAspectRatio="none" className="w-full h-7 mt-3">
              <polyline
                points="0,20 14,21 28,16 42,18 56,11 70,14 84,6 100,8"
                fill="none"
                stroke="var(--color-success-500)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <button
            type="button"
            className={`kpi-card surface-card p-4 text-start${activeKpi === 2 ? " is-active" : ""}`}
            aria-pressed={activeKpi === 2}
            onClick={() => setActiveKpi(2)}
          >
            <span className="flex items-center justify-between mb-3">
              <span className="grid place-items-center size-10 rounded-xl shrink-0 text-white bg-[linear-gradient(135deg,var(--color-accent-500),var(--color-accent-700))]">
                <i className="icon-wallet text-[17px]" />
              </span>
              <span className="badge-soft badge-success !text-[10.5px]">
                <i className="icon-arrow-up-right text-[9px]" />
                9.4%
              </span>
            </span>
            <span className="block text-[11.5px] text-tertiary">Net Profit</span>
            <span className="block text-[22px] font-display font-bold mt-1 leading-none">$684.2K</span>
            <svg viewBox="0 0 100 28" preserveAspectRatio="none" className="w-full h-7 mt-3">
              <polyline
                points="0,18 14,20 28,15 42,17 56,12 70,15 84,10 100,11"
                fill="none"
                stroke="var(--color-accent-500)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <button
            type="button"
            className={`kpi-card surface-card p-4 text-start${activeKpi === 3 ? " is-active" : ""}`}
            aria-pressed={activeKpi === 3}
            onClick={() => setActiveKpi(3)}
          >
            <span className="flex items-center justify-between mb-3">
              <span className="grid place-items-center size-10 rounded-xl shrink-0 text-white bg-[linear-gradient(135deg,var(--color-warning-500),var(--color-warning-700))]">
                <i className="icon-percent text-[17px]" />
              </span>
              <span className="badge-soft badge-danger !text-[10.5px]">
                <i className="icon-arrow-down-right text-[9px]" />
                1.2%
              </span>
            </span>
            <span className="block text-[11.5px] text-tertiary">Operating Margin</span>
            <span className="block text-[22px] font-display font-bold mt-1 leading-none">24.1%</span>
            <svg viewBox="0 0 100 28" preserveAspectRatio="none" className="w-full h-7 mt-3">
              <polyline
                points="0,8 14,10 28,9 42,14 56,12 70,17 84,15 100,19"
                fill="none"
                stroke="var(--color-warning-500)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="surface-card p-5 xl:col-span-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-[15px]">Revenue & Profit Trend</h2>
              <div className="flex items-center gap-3 text-[11.5px]">
                <span className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full bg-primary-500" />
                  درآمد
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full u-background-color-accent-500" />
                  Profit
                </span>
              </div>
            </div>
            <div className="space-y-2.5">
              <div className="flex items-center gap-3">
                <span className="text-[11.5px] font-semibold w-9 shrink-0 text-tertiary">فوریه</span>
                <span className="flex-1 h-2 rounded-full overflow-hidden bg-sunken">
                  <span className="block h-full rounded-full w-[63%] bg-[var(--color-primary-500)]" />
                </span>
                <span className="flex-1 h-2 rounded-full overflow-hidden bg-sunken">
                  <span className="block h-full rounded-full w-[14%] bg-[var(--color-accent-500)]" />
                </span>
                <span className="text-[11.5px] font-semibold w-16 shrink-0 text-end">$1.86M</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[11.5px] font-semibold w-9 shrink-0 text-tertiary">مارس</span>
                <span className="flex-1 h-2 rounded-full overflow-hidden bg-sunken">
                  <span className="block h-full rounded-full u-width-70_background-color-primary-500" />
                </span>
                <span className="flex-1 h-2 rounded-full overflow-hidden bg-sunken">
                  <span className="block h-full rounded-full u-width-16_background-color-accent-500" />
                </span>
                <span className="text-[11.5px] font-semibold w-16 shrink-0 text-end">$2.05M</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[11.5px] font-semibold w-9 shrink-0 text-tertiary">آوریل</span>
                <span className="flex-1 h-2 rounded-full overflow-hidden bg-sunken">
                  <span className="block h-full rounded-full w-[77%] bg-[var(--color-primary-500)]" />
                </span>
                <span className="flex-1 h-2 rounded-full overflow-hidden bg-sunken">
                  <span className="block h-full rounded-full u-width-20_background-color-accent-500" />
                </span>
                <span className="text-[11.5px] font-semibold w-16 shrink-0 text-end">$2.27M</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[11.5px] font-semibold w-9 shrink-0 text-tertiary">مه</span>
                <span className="flex-1 h-2 rounded-full overflow-hidden bg-sunken">
                  <span className="block h-full rounded-full u-width-72_background-color-primary-500" />
                </span>
                <span className="flex-1 h-2 rounded-full overflow-hidden bg-sunken">
                  <span className="block h-full rounded-full w-[17%] bg-[var(--color-accent-500)]" />
                </span>
                <span className="text-[11.5px] font-semibold w-16 shrink-0 text-end">$2.11M</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[11.5px] font-semibold w-9 shrink-0 text-tertiary">ژوئن</span>
                <span className="flex-1 h-2 rounded-full overflow-hidden bg-sunken">
                  <span className="block h-full rounded-full u-width-86_background-color-primary-500" />
                </span>
                <span className="flex-1 h-2 rounded-full overflow-hidden bg-sunken">
                  <span className="block h-full rounded-full u-width-22_background-color-accent-500" />
                </span>
                <span className="text-[11.5px] font-semibold w-16 shrink-0 text-end">$2.53M</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[11.5px] font-semibold w-9 shrink-0 text-tertiary">ژوئیه</span>
                <span className="flex-1 h-2 rounded-full overflow-hidden bg-sunken">
                  <span className="block h-full rounded-full u-width-100_background-color-primary-500" />
                </span>
                <span className="flex-1 h-2 rounded-full overflow-hidden bg-sunken">
                  <span className="block h-full rounded-full w-[27%] bg-[var(--color-accent-500)]" />
                </span>
                <span className="text-[11.5px] font-semibold w-16 shrink-0 text-end">$2.94M</span>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3 mt-5 pt-4 border-t border-color-subtle">
              <div>
                <p className="text-[11px] text-tertiary">Sales vs Target</p>
                <div className="h-1.5 rounded-full overflow-hidden mt-1.5 bg-sunken">
                  <div className="h-full rounded-full u-width-88_background-color-success-500" />
                </div>
                <p className="text-[11px] mt-1 font-semibold">88% of $3.2M target</p>
              </div>
              <div>
                <p className="text-[11px] text-tertiary">Customer Growth</p>
                <div className="h-1.5 rounded-full overflow-hidden mt-1.5 bg-sunken">
                  <div className="h-full rounded-full u-width-68_background-color-info-500" />
                </div>
                <p className="text-[11px] mt-1 font-semibold">+1,180 this month</p>
              </div>
              <div>
                <p className="text-[11px] text-tertiary">Market Share</p>
                <div className="h-1.5 rounded-full overflow-hidden mt-1.5 bg-sunken">
                  <div className="h-full rounded-full w-[34%] bg-[var(--color-accent-500)]" />
                </div>
                <p className="text-[11px] mt-1 font-semibold">34% of category</p>
              </div>
            </div>
          </div>
          <div className="surface-card p-5 xl:col-span-4 flex flex-col items-center justify-center text-center">
            <p className="text-[12px] font-semibold uppercase tracking-wide text-tertiary">Business Health Score</p>
            <div className="relative my-3 w-[140px] h-[140px]">
              <div className="rounded-full grid place-items-center w-full h-full bi-overview-donut-success">
                <div className="rounded-full grid place-items-center w-[112px] h-[112px] bg-[var(--surface-raised)]">
                  <span className="text-[28px] font-display font-bold">84</span>
                </div>
              </div>
            </div>
            <p className="text-[12px] text-success-600">Healthy · Trending up</p>
            <div className="grid grid-cols-2 gap-2 w-full mt-4 text-start">
              <div className="p-2.5 rounded-lg bg-sunken">
                <p className="text-[11px] text-tertiary">Liquidity</p>
                <p className="text-[13px] font-bold">Strong</p>
              </div>
              <div className="p-2.5 rounded-lg bg-sunken">
                <p className="text-[11px] text-tertiary">رشد</p>
                <p className="text-[13px] font-bold">Accelerating</p>
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">Revenue by Category</h2>
            <div className="flex items-center gap-5">
              <div className="rounded-full shrink-0 w-[96px] h-[96px] bi-overview-donut-multi" />
              <div className="space-y-1.5 text-[11.5px]">
                <p className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full u-background-color-primary-600" />
                  Electronics · 37%
                </p>
                <p className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full u-background-color-accent-500" />
                  Fashion · 22%
                </p>
                <p className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full bg-info-500" />
                  Home · 17%
                </p>
                <p className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full bg-success-500" />
                  Beauty · 13%
                </p>
                <p className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full u-background-color-neutral-400" />
                  Other · 11%
                </p>
              </div>
            </div>
          </div>
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">عملکرد منطقه‌ای</h2>
            <div className="grid grid-cols-6 gap-1">
              <div className="aspect-square rounded u-background-color-primary-700" />
              <div className="aspect-square rounded u-background-color-primary-600" />
              <div className="aspect-square rounded u-background-color-primary-300" />
              <div className="aspect-square rounded bg-primary-500" />
              <div className="aspect-square rounded u-background-color-primary-200" />
              <div className="aspect-square rounded u-background-color-primary-400" />
              <div className="aspect-square rounded u-background-color-primary-400" />
              <div className="aspect-square rounded u-background-color-primary-700" />
              <div className="aspect-square rounded u-background-color-primary-100" />
              <div className="aspect-square rounded u-background-color-primary-600" />
              <div className="aspect-square rounded u-background-color-primary-300" />
              <div className="aspect-square rounded bg-primary-500" />
            </div>
            <div className="flex items-center justify-between mt-3 text-[11px] text-tertiary">
              <span>آمریکای شمالی</span>
              <span>APAC</span>
              <span>EMEA</span>
            </div>
          </div>
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">Channel Performance</h2>
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[12.5px]">Organic Search</span>
                  <span className="text-[12px] font-semibold">92</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden bg-sunken">
                  <div className="h-full rounded-full u-width-92_background-color-success-500" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[12.5px]">Paid Ads</span>
                  <span className="text-[12px] font-semibold">78</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden bg-sunken">
                  <div className="h-full rounded-full u-width-78_background-color-info-500" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[12.5px]">ایمیل</span>
                  <span className="text-[12px] font-semibold">65</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden bg-sunken">
                  <div className="h-full rounded-full w-[65%] bg-[var(--color-accent-500)]" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="surface-card !p-0 overflow-hidden xl:col-span-7">
            <div className="flex items-center justify-between p-4 pb-0">
              <h2 className="font-display font-bold text-[15px]">محصولات برتر</h2>
              <Link to={all_routes.productsList} className="text-[11.5px] font-semibold text-primary-600">
                مشاهده همه
              </Link>
            </div>
            <div className="overflow-x-auto scroll-thin p-4">
              <table className="data-table w-full min-w-[480px]">
                <thead>
                  <tr>
                    <th scope="col">محصول</th>
                    <th scope="col">درآمد</th>
                    <th scope="col">رشد</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Smart Watch Ultra</td>
                    <td className="font-semibold">$187.4K</td>
                    <td>
                      <span className="badge-soft badge-success">
                        <i className="icon-arrow-up-right text-[9px]" />
                        28.5%
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td>Aurora Headset</td>
                    <td className="font-semibold">$142.9K</td>
                    <td>
                      <span className="badge-soft badge-success">
                        <i className="icon-arrow-up-right text-[9px]" />
                        14.2%
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td>Cascade Jacket</td>
                    <td className="font-semibold">$97.1K</td>
                    <td>
                      <span className="badge-soft badge-danger">
                        <i className="icon-arrow-down-right text-[9px]" />
                        3.1%
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td>Halo Smart Lamp</td>
                    <td className="font-semibold">$71.6K</td>
                    <td>
                      <span className="badge-soft badge-success">
                        <i className="icon-arrow-up-right text-[9px]" />
                        9.8%
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div className="surface-card p-5 xl:col-span-5">
            <h2 className="font-display font-bold text-[14px] mb-3.5">Best Sales Teams</h2>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="flex-1 min-w-0">
                  <p className="text-[12.5px] font-semibold truncate">Enterprise North</p>
                  <div className="h-1.5 rounded-full overflow-hidden mt-1 bg-sunken">
                    <div className="h-full rounded-full w-[94%] bg-[var(--color-primary-500)]" />
                  </div>
                </div>
                <span className="text-[12px] font-semibold">$842K</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex-1 min-w-0">
                  <p className="text-[12.5px] font-semibold truncate">SMB West</p>
                  <div className="h-1.5 rounded-full overflow-hidden mt-1 bg-sunken">
                    <div className="h-full rounded-full u-width-76_background-color-primary-500" />
                  </div>
                </div>
                <span className="text-[12px] font-semibold">$618K</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex-1 min-w-0">
                  <p className="text-[12.5px] font-semibold truncate">EMEA Growth</p>
                  <div className="h-1.5 rounded-full overflow-hidden mt-1 bg-sunken">
                    <div className="h-full rounded-full u-width-58_background-color-primary-500" />
                  </div>
                </div>
                <span className="text-[12px] font-semibold">$471K</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex-1 min-w-0">
                  <p className="text-[12.5px] font-semibold truncate">APAC Digital</p>
                  <div className="h-1.5 rounded-full overflow-hidden mt-1 bg-sunken">
                    <div className="h-full rounded-full u-width-47_background-color-primary-500" />
                  </div>
                </div>
                <span className="text-[12px] font-semibold">$389K</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex-1 min-w-0">
                  <p className="text-[12.5px] font-semibold truncate">LATAM Expansion</p>
                  <div className="h-1.5 rounded-full overflow-hidden mt-1 bg-sunken">
                    <div className="h-full rounded-full u-width-34_background-color-primary-500" />
                  </div>
                </div>
                <span className="text-[12px] font-semibold">$276K</span>
              </div>
            </div>
          </div>
        </div>
      </main>
      <ScrollToTop />
      <ExportModal open={exportOpen} onClose={() => setExportOpen(false)} entity="BI Report" />
    </>
  );
};

export default BiOverview;
