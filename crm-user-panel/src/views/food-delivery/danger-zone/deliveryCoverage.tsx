import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { all_routes } from "../../../routes/all_routes";

const DeliveryCoverage = () => {
  return (
    <>
    <Breadcrumb title="محدوده‌های ارسال" />
    <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
  <div className="flex items-center gap-3">
    <Link
      to={all_routes.deliveryZonesMap}
      className="header-icon-btn"
      aria-label="بازگشت"
    >
      <i className="icon-arrow-left text-[15px]" />
    </Link>
    <div>
      <h1 className="font-display font-bold text-[19px]">Coverage</h1>
      <p className="text-[12px] mt-0.5 u-color-text-tertiary">
        Delivery coverage by neighborhood
      </p>
    </div>
  </div>
  {/* Stats */}
  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
    <div className="surface-card p-4">
      <p className="text-[11px] text-[var(--text-tertiary)]">Neighborhoods</p>
      <p className="text-[19px] font-bold mt-0.5">6</p>
    </div>
    <div className="surface-card p-4">
      <p className="text-[11px] text-[var(--text-tertiary)]">Full Coverage</p>
      <p className="text-[19px] font-bold mt-0.5 text-[var(--color-success-600)]">
        3
      </p>
    </div>
    <div className="surface-card p-4">
      <p className="text-[11px] text-[var(--text-tertiary)]">Avg Coverage</p>
      <p className="text-[19px] font-bold mt-0.5">78%</p>
    </div>
    <div className="surface-card p-4">
      <p className="text-[11px] text-[var(--text-tertiary)]">Active Riders</p>
      <p className="text-[19px] font-bold mt-0.5">42</p>
    </div>
  </div>
  <div className="surface-card p-5">
    <div className="space-y-4">
      <div>
        <div className="flex items-center justify-between text-[12.5px] mb-1.5">
          <span className="font-medium flex items-center gap-2">
            <i className="icon-map-pin text-[12px] text-[var(--text-tertiary)]" />
            Downtown
          </span>
          <span className="font-semibold">100%</span>
        </div>
        <div className="w-full h-2 rounded-full overflow-hidden bg-[var(--surface-sunken)]">
          <div className="h-full rounded-full w-[100%] bg-[var(--color-success-500)]" />
        </div>
      </div>
      <div>
        <div className="flex items-center justify-between text-[12.5px] mb-1.5">
          <span className="font-medium flex items-center gap-2">
            <i className="icon-map-pin text-[12px] text-[var(--text-tertiary)]" />
            Mission District
          </span>
          <span className="font-semibold">96%</span>
        </div>
        <div className="w-full h-2 rounded-full overflow-hidden bg-[var(--surface-sunken)]">
          <div className="h-full rounded-full w-[96%] bg-[var(--color-success-500)]" />
        </div>
      </div>
      <div>
        <div className="flex items-center justify-between text-[12.5px] mb-1.5">
          <span className="font-medium flex items-center gap-2">
            <i className="icon-map-pin text-[12px] text-[var(--text-tertiary)]" />
            SoMa
          </span>
          <span className="font-semibold">91%</span>
        </div>
        <div className="w-full h-2 rounded-full overflow-hidden bg-[var(--surface-sunken)]">
          <div className="h-full rounded-full w-[91%] bg-[var(--color-success-500)]" />
        </div>
      </div>
      <div>
        <div className="flex items-center justify-between text-[12.5px] mb-1.5">
          <span className="font-medium flex items-center gap-2">
            <i className="icon-map-pin text-[12px] text-[var(--text-tertiary)]" />
            Sunset District
          </span>
          <span className="font-semibold">62%</span>
        </div>
        <div className="w-full h-2 rounded-full overflow-hidden bg-[var(--surface-sunken)]">
          <div className="h-full rounded-full w-[62%] bg-[var(--color-warning-500)]" />
        </div>
      </div>
      <div>
        <div className="flex items-center justify-between text-[12.5px] mb-1.5">
          <span className="font-medium flex items-center gap-2">
            <i className="icon-map-pin text-[12px] text-[var(--text-tertiary)]" />
            Richmond District
          </span>
          <span className="font-semibold">58%</span>
        </div>
        <div className="w-full h-2 rounded-full overflow-hidden bg-[var(--surface-sunken)]">
          <div className="h-full rounded-full w-[58%] bg-[var(--color-warning-500)]" />
        </div>
      </div>
      <div>
        <div className="flex items-center justify-between text-[12.5px] mb-1.5">
          <span className="font-medium flex items-center gap-2">
            <i className="icon-map-pin text-[12px] text-[var(--text-tertiary)]" />
            Daly City
          </span>
          <span className="font-semibold">24%</span>
        </div>
        <div className="w-full h-2 rounded-full overflow-hidden bg-[var(--surface-sunken)]">
          <div className="h-full rounded-full w-[24%] bg-[var(--color-danger-500)]" />
        </div>
      </div>
    </div>
  </div>
  <div className="surface-card p-5 bg-[linear-gradient(135deg,var(--color-primary-50),var(--surface-card))]">
    <p className="text-[12.5px] font-semibold mb-1 flex items-center gap-2">
      <i className="icon-lightbulb text-[13px] text-[var(--color-primary-600)]" />
      Coverage Recommendation
    </p>
    <p className="text-[11.5px] text-[var(--text-tertiary)]">
      Adding 4–6 riders to Daly City could raise coverage from 24% to an
      estimated 55% within 2 weeks.
    </p>
  </div>
</main>
    </>
  );
};

export default DeliveryCoverage;
