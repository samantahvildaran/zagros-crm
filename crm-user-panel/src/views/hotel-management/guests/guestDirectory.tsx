import { useState } from "react";
import Chart from "react-apexcharts";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../../components/image-with-base-path";
import ExportModal from "../../../components/import-export/ExportModal";
import Select from "../../../components/select/Select";
import { useChartPalette } from "../../../hooks/useChartPalette";
import { all_routes } from "../../../routes/all_routes";
import { guestTierOptions, guestTierSeries } from "./charts/guestDirectoryCharts";

const toOptions = (values: string[]) => values.map((value) => ({ value, label: value }));
const TIER_OPTIONS = toOptions(["All Tiers", "Platinum", "Gold", "Silver", "Standard"]);
const SORT_OPTIONS = toOptions(["Sort: Last Stay", "Sort: Total Spend", "Sort: Rating"]);

const GuestDirectory = () => {
  const [tier, setTier] = useState("All Tiers");
  const [sort, setSort] = useState("Sort: Last Stay");
  const [exportOpen, setExportOpen] = useState(false);
  const palette = useChartPalette();

  return (
   <>
   <Breadcrumb title="مهمانان" />
   <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
  <div className="flex flex-wrap items-center justify-between gap-3">
    <div>
      <h1 className="font-display font-bold text-[21px]">Guest Directory</h1>
      <p className="text-[12.5px] mt-1 u-color-text-tertiary">
        4,820 guests on record · $2.4M lifetime revenue
      </p>
    </div>
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        className="btn btn-outline !text-[12.5px]"
        onClick={() => setExportOpen(true)}
      >
        <i className="icon-file-down text-[13px]" />
        خروجی
      </button>
      <Link to={all_routes.guestAdd} className="btn btn-primary !text-[12.5px]">
        <i className="icon-user-plus text-[13px]" />
        Add Guest
      </Link>
    </div>
  </div>
  <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
    <div className="xl:col-span-8 space-y-4">
      {/* ============ Toolbar ============ */}
      <div className="surface-card p-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative flex-1 min-w-[200px]">
            <i className="icon-search absolute top-1/2 -translate-y-1/2 start-3 text-[14px] u-color-text-tertiary" />
            <input
              type="text"
              placeholder="Search guests by name, email or phone…"
              className="w-full ps-9 pe-3 py-2 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
            />
          </div>
          <Select
            aria-label="Tier"
            options={TIER_OPTIONS}
            value={tier}
            onChange={(value) => setTier(value ?? "All Tiers")}
          />
          <Select
            aria-label="Sort"
            options={SORT_OPTIONS}
            value={sort}
            onChange={(value) => setSort(value ?? "Sort: Last Stay")}
          />
        </div>
      </div>
      {/* ============ Guest Cards ============ */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Link
          to={all_routes.guestStayHistory}
          className="surface-card !p-0 overflow-hidden block hover:shadow-md transition-shadow u-border-inline-start-3px-solid-color-warning-500"
        >
          <div className="p-4 pb-0">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <span className="relative shrink-0">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-15.jpg"
                    className="size-11 rounded-full"
                    alt="Renee Foster profile photo"
                  />
                  <span className="absolute -bottom-0.5 -end-0.5 grid place-items-center size-4 rounded-full ring-2 ring-white u-background-color-success-500">
                    <i className="icon-check text-[8px] text-white" />
                  </span>
                </span>
                <div>
                  <p className="text-[13px] font-semibold">Renee Foster</p>
                  <p className="text-[11px] u-color-text-tertiary">
                    renee.foster@gmail.com
                  </p>
                </div>
              </div>
              <span className="badge-soft badge-warning !text-[10px]">
                <i className="icon-star text-[9px]" />
                Gold
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2 mt-3.5 pt-3.5 border-t text-center u-border-color-border-subtle">
              <div>
                <p className="text-[13px] font-display font-bold">8</p>
                <p className="text-[10px] u-color-text-tertiary">اقامت‌ها</p>
              </div>
              <div>
                <p className="text-[13px] font-display font-bold">$6.2K</p>
                <p className="text-[10px] u-color-text-tertiary">هزینه‌کرد</p>
              </div>
              <div>
                <p className="text-[13px] font-display font-bold flex items-center justify-center gap-0.5">
                  <i className="icon-star text-[10px] u-color-color-warning-500" />
                  4.9
                </p>
                <p className="text-[10px] u-color-text-tertiary">امتیاز</p>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between px-4 py-3 mt-3.5 border-t u-border-color-border-subtle">
            <span className="text-[11px] u-color-text-tertiary">
              <i className="icon-map-pin text-[11px]" /> New York, USA
            </span>
            <span className="text-[11px] font-semibold u-color-color-success-600">
              Last stay Jul 14
            </span>
          </div>
        </Link>
        <Link
          to={all_routes.guestStayHistory}
          className="surface-card !p-0 overflow-hidden block hover:shadow-md transition-shadow u-border-inline-start-3px-solid-color-info-500"
        >
          <div className="p-4 pb-0">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-08.jpg"
                  className="size-11 rounded-full shrink-0"
                  alt="Ahmed Hassan profile photo"
                />
                <div>
                  <p className="text-[13px] font-semibold">Ahmed Hassan</p>
                  <p className="text-[11px] u-color-text-tertiary">
                    a.hassan@outlook.com
                  </p>
                </div>
              </div>
              <span className="badge-soft badge-info !text-[10px]">Silver</span>
            </div>
            <div className="grid grid-cols-3 gap-2 mt-3.5 pt-3.5 border-t text-center u-border-color-border-subtle">
              <div>
                <p className="text-[13px] font-display font-bold">3</p>
                <p className="text-[10px] u-color-text-tertiary">اقامت‌ها</p>
              </div>
              <div>
                <p className="text-[13px] font-display font-bold">$1.8K</p>
                <p className="text-[10px] u-color-text-tertiary">هزینه‌کرد</p>
              </div>
              <div>
                <p className="text-[13px] font-display font-bold flex items-center justify-center gap-0.5">
                  <i className="icon-star text-[10px] u-color-color-warning-500" />
                  4.6
                </p>
                <p className="text-[10px] u-color-text-tertiary">امتیاز</p>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between px-4 py-3 mt-3.5 border-t u-border-color-border-subtle">
            <span className="text-[11px] u-color-text-tertiary">
              <i className="icon-map-pin text-[11px]" /> Dubai, UAE
            </span>
            <span className="text-[11px] font-semibold u-color-color-success-600">
              Last stay Jul 19
            </span>
          </div>
        </Link>
        <Link
          to={all_routes.guestStayHistory}
          className="surface-card !p-0 overflow-hidden block hover:shadow-md transition-shadow u-border-inline-start-3px-solid-color-primary-500"
        >
          <div className="p-4 pb-0">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-21.jpg"
                  className="size-11 rounded-full shrink-0"
                  alt="Marcus Lee profile photo"
                />
                <div>
                  <p className="text-[13px] font-semibold">Marcus Lee</p>
                  <p className="text-[11px] u-color-text-tertiary">
                    marcus.lee@corp.com
                  </p>
                </div>
              </div>
              <span className="badge-soft badge-primary !text-[10px]">
                <i className="icon-crown text-[9px]" />
                Platinum
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2 mt-3.5 pt-3.5 border-t text-center u-border-color-border-subtle">
              <div>
                <p className="text-[13px] font-display font-bold">22</p>
                <p className="text-[10px] u-color-text-tertiary">اقامت‌ها</p>
              </div>
              <div>
                <p className="text-[13px] font-display font-bold">$18.4K</p>
                <p className="text-[10px] u-color-text-tertiary">هزینه‌کرد</p>
              </div>
              <div>
                <p className="text-[13px] font-display font-bold flex items-center justify-center gap-0.5">
                  <i className="icon-star text-[10px] u-color-color-warning-500" />
                  5.0
                </p>
                <p className="text-[10px] u-color-text-tertiary">امتیاز</p>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between px-4 py-3 mt-3.5 border-t u-border-color-border-subtle">
            <span className="text-[11px] u-color-text-tertiary">
              <i className="icon-map-pin text-[11px]" /> Singapore
            </span>
            <span className="text-[11px] font-semibold u-color-color-success-600">
              Last stay Jul 20
            </span>
          </div>
        </Link>
        <Link
          to={all_routes.guestStayHistory}
          className="surface-card !p-0 overflow-hidden block hover:shadow-md transition-shadow u-border-inline-start-3px-solid-color-warning-500"
        >
          <div className="p-4 pb-0">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-06.jpg"
                  className="size-11 rounded-full shrink-0"
                  alt="Priya Sharma profile photo"
                />
                <div>
                  <p className="text-[13px] font-semibold">Priya Sharma</p>
                  <p className="text-[11px] u-color-text-tertiary">
                    priya.sharma@mail.com
                  </p>
                </div>
              </div>
              <span className="badge-soft badge-warning !text-[10px]">
                <i className="icon-star text-[9px]" />
                Gold
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2 mt-3.5 pt-3.5 border-t text-center u-border-color-border-subtle">
              <div>
                <p className="text-[13px] font-display font-bold">11</p>
                <p className="text-[10px] u-color-text-tertiary">اقامت‌ها</p>
              </div>
              <div>
                <p className="text-[13px] font-display font-bold">$9.1K</p>
                <p className="text-[10px] u-color-text-tertiary">هزینه‌کرد</p>
              </div>
              <div>
                <p className="text-[13px] font-display font-bold flex items-center justify-center gap-0.5">
                  <i className="icon-star text-[10px] u-color-color-warning-500" />
                  4.8
                </p>
                <p className="text-[10px] u-color-text-tertiary">امتیاز</p>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between px-4 py-3 mt-3.5 border-t u-border-color-border-subtle">
            <span className="text-[11px] u-color-text-tertiary">
              <i className="icon-map-pin text-[11px]" /> Mumbai, India
            </span>
            <span className="text-[11px] u-color-text-tertiary">
              Last stay Jun 30
            </span>
          </div>
        </Link>
        <Link
          to={all_routes.guestStayHistory}
          className="surface-card !p-0 overflow-hidden block hover:shadow-md transition-shadow u-border-inline-start-3px-solid-color-neutral-300"
        >
          <div className="p-4 pb-0">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-09.jpg"
                  className="size-11 rounded-full shrink-0"
                  alt="Owen Ng profile photo"
                />
                <div>
                  <p className="text-[13px] font-semibold">Owen Ng</p>
                  <p className="text-[11px] u-color-text-tertiary">
                    owen.ng@studio.io
                  </p>
                </div>
              </div>
              <span className="badge-soft badge-neutral !text-[10px]">
                Standard
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2 mt-3.5 pt-3.5 border-t text-center u-border-color-border-subtle">
              <div>
                <p className="text-[13px] font-display font-bold">1</p>
                <p className="text-[10px] u-color-text-tertiary">اقامت‌ها</p>
              </div>
              <div>
                <p className="text-[13px] font-display font-bold">$420</p>
                <p className="text-[10px] u-color-text-tertiary">هزینه‌کرد</p>
              </div>
              <div>
                <p className="text-[13px] font-display font-bold flex items-center justify-center gap-0.5">
                  <i className="icon-star text-[10px] u-color-color-warning-500" />
                  4.3
                </p>
                <p className="text-[10px] u-color-text-tertiary">امتیاز</p>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between px-4 py-3 mt-3.5 border-t u-border-color-border-subtle">
            <span className="text-[11px] u-color-text-tertiary">
              <i className="icon-map-pin text-[11px]" /> Auckland, NZ
            </span>
            <span className="text-[11px] u-color-color-danger-600">
              Last stay May 2
            </span>
          </div>
        </Link>
        <Link
          to={all_routes.guestStayHistory}
          className="surface-card !p-0 overflow-hidden block hover:shadow-md transition-shadow u-border-inline-start-3px-solid-color-primary-500"
        >
          <div className="p-4 pb-0">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-12.jpg"
                  className="size-11 rounded-full shrink-0"
                  alt="James Miller profile photo"
                />
                <div>
                  <p className="text-[13px] font-semibold">James Miller</p>
                  <p className="text-[11px] u-color-text-tertiary">
                    j.miller@venture.com
                  </p>
                </div>
              </div>
              <span className="badge-soft badge-primary !text-[10px]">
                <i className="icon-crown text-[9px]" />
                Platinum
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2 mt-3.5 pt-3.5 border-t text-center u-border-color-border-subtle">
              <div>
                <p className="text-[13px] font-display font-bold">17</p>
                <p className="text-[10px] u-color-text-tertiary">اقامت‌ها</p>
              </div>
              <div>
                <p className="text-[13px] font-display font-bold">$14.6K</p>
                <p className="text-[10px] u-color-text-tertiary">هزینه‌کرد</p>
              </div>
              <div>
                <p className="text-[13px] font-display font-bold flex items-center justify-center gap-0.5">
                  <i className="icon-star text-[10px] u-color-color-warning-500" />
                  4.9
                </p>
                <p className="text-[10px] u-color-text-tertiary">امتیاز</p>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between px-4 py-3 mt-3.5 border-t u-border-color-border-subtle">
            <span className="text-[11px] u-color-text-tertiary">
              <i className="icon-map-pin text-[11px]" /> London, UK
            </span>
            <span className="text-[11px] u-color-text-tertiary">
              Last stay Jul 8
            </span>
          </div>
        </Link>
      </div>
      <div className="flex items-center justify-center gap-1">
        <button
          type="button"
          className="header-icon-btn !size-8"
          disabled
          aria-label="قبلی"
        >
          <i className="icon-chevron-left text-[14px]" />
        </button>
        <button
          type="button"
          className="grid place-items-center size-8 rounded-lg text-[12px] font-semibold u-background-color-primary-600_color-fff"
        >
          1
        </button>
        <button
          type="button"
          className="header-icon-btn !size-8 text-[12px] font-semibold"
        >
          2
        </button>
        <button
          type="button"
          className="header-icon-btn !size-8 text-[12px] font-semibold"
        >
          3
        </button>
        <button
          type="button"
          className="header-icon-btn !size-8"
          aria-label="بعدی"
        >
          <i className="icon-chevron-right text-[14px]" />
        </button>
      </div>
    </div>
    <div className="xl:col-span-4 space-y-4">
      <div className="surface-card p-5">
        <h2 className="font-display font-bold text-[14px] mb-1">
          Guest Tier Distribution
        </h2>
        <Chart
          options={guestTierOptions(palette)}
          series={guestTierSeries}
          type="donut"
          height={220}
        />
      </div>
      <div className="surface-card !p-0 overflow-hidden">
        <div className="flex items-center justify-between p-3.5 border-b u-border-color-border-subtle">
          <h2 className="font-display font-bold text-[14px]">Top Spenders</h2>
          <span className="badge-soft badge-neutral">YTD</span>
        </div>
        <div className="divide-y divide-[var(--border-subtle)]">
          <div className="flex items-center gap-3 p-3.5">
            <span className="grid place-items-center size-5 rounded-full text-[10px] font-bold text-white u-background-color-primary-600 shrink-0">
              1
            </span>
            <ImageWithBasePath
              src="assets/img/avatar/avatar-21.jpg"
              className="size-8 rounded-full shrink-0"
              alt="Marcus Lee profile photo"
            />
            <span className="flex-1 min-w-0">
              <span className="block text-[12.5px] font-semibold truncate">
                Marcus Lee
              </span>
              <span className="block text-[10.5px] u-color-text-tertiary">
                Singapore
              </span>
            </span>
            <span className="text-[12.5px] font-bold shrink-0">$18.4K</span>
          </div>
          <div className="flex items-center gap-3 p-3.5">
            <span className="grid place-items-center size-5 rounded-full text-[10px] font-bold text-white u-background-color-primary-600 shrink-0">
              2
            </span>
            <ImageWithBasePath
              src="assets/img/avatar/avatar-16.jpg"
              className="size-8 rounded-full shrink-0"
              alt="David Kim profile photo"
            />
            <span className="flex-1 min-w-0">
              <span className="block text-[12.5px] font-semibold truncate">
                David Kim
              </span>
              <span className="block text-[10.5px] u-color-text-tertiary">
                Chicago, USA
              </span>
            </span>
            <span className="text-[12.5px] font-bold shrink-0">$16.2K</span>
          </div>
          <div className="flex items-center gap-3 p-3.5">
            <span className="grid place-items-center size-5 rounded-full text-[10px] font-bold text-white u-background-color-primary-600 shrink-0">
              3
            </span>
            <ImageWithBasePath
              src="assets/img/avatar/avatar-12.jpg"
              className="size-8 rounded-full shrink-0"
              alt="James Miller profile photo"
            />
            <span className="flex-1 min-w-0">
              <span className="block text-[12.5px] font-semibold truncate">
                James Miller
              </span>
              <span className="block text-[10.5px] u-color-text-tertiary">
                London, UK
              </span>
            </span>
            <span className="text-[12.5px] font-bold shrink-0">$14.6K</span>
          </div>
          <div className="flex items-center gap-3 p-3.5">
            <span className="grid place-items-center size-5 rounded-full text-[10px] font-bold text-white u-background-color-primary-600 shrink-0">
              4
            </span>
            <ImageWithBasePath
              src="assets/img/avatar/avatar-06.jpg"
              className="size-8 rounded-full shrink-0"
              alt="Priya Sharma profile photo"
            />
            <span className="flex-1 min-w-0">
              <span className="block text-[12.5px] font-semibold truncate">
                Priya Sharma
              </span>
              <span className="block text-[10.5px] u-color-text-tertiary">
                Mumbai, India
              </span>
            </span>
            <span className="text-[12.5px] font-bold shrink-0">$9.1K</span>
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
            <h3 className="font-display font-bold text-[13px]">
              AI Guest Insight
            </h3>
            <p className="text-[11.5px] mt-1">
              6 Gold members are within 2 stays of Platinum status. Consider a
              targeted upgrade offer to accelerate loyalty conversion before Q3
              ends.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</main>
   <ExportModal
     open={exportOpen}
     onClose={() => setExportOpen(false)}
     entity="Guests"
   />
   </>
  );
};

export default GuestDirectory;
