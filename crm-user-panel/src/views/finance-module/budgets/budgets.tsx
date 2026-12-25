import { useState } from "react";
import Chart from "react-apexcharts";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import {
  matchesRange,
  matchesSelect,
  useFilterDrawer,
  type FilterValues,
} from "../../../components/filter-drawer/useFilterDrawer";
import ImageWithBasePath from "../../../components/image-with-base-path";
import ExportModal from "../../../components/import-export/ExportModal";
import Select from "../../../components/select/Select";
import { useChartPalette } from "../../../hooks/useChartPalette";
import { all_routes } from "../../../routes/all_routes";
import { gaugeColor, gaugeOptions } from "./budgetsCharts";
import {
  BUDGET_FILTERS,
  BUDGETS,
  DEPARTMENT_OPTIONS,
  STATUS_BY_LABEL,
  STATUS_OPTIONS,
  type Budget,
} from "./budgetsData";
import { BudgetsFilterDrawer } from "./budgetsModal";

const matchesDrawer = (budget: Budget, values: FilterValues | null) => {
  if (!values) return true;
  const statuses = (values.checks.Status ?? []).map((label) => STATUS_BY_LABEL[label]);
  return (
    (statuses.length === 0 || statuses.includes(budget.status)) &&
    matchesSelect(values.selects.department, "All Departments", budget.department) &&
    matchesRange(values.ranges.utilization, budget.utilization, BUDGET_FILTERS.ranges.utilization) &&
    matchesRange(values.ranges.allocated, budget.allocatedValue, BUDGET_FILTERS.ranges.allocated)
  );
};

const Budgets = () => {
  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All Departments");
  const [statusFilter, setStatusFilter] = useState("All Statuses");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const filters = useFilterDrawer(BUDGET_FILTERS);
  const palette = useChartPalette();

  const term = search.trim().toLowerCase();
  const matchesToolbar = (budget: Budget) =>
    (!term || budget.name.toLowerCase().includes(term) || budget.department.toLowerCase().includes(term)) &&
    matchesSelect(departmentFilter, "All Departments", budget.department) &&
    (statusFilter === "All Statuses" || STATUS_BY_LABEL[statusFilter] === budget.status);
  const visible = BUDGETS.filter((budget) => matchesToolbar(budget) && matchesDrawer(budget, filters.applied));
  const draftCount = BUDGETS.filter((budget) => matchesToolbar(budget) && matchesDrawer(budget, filters.values)).length;

  return (
    <>
      <Breadcrumb title="بودجه‌ها" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        {/* ============ Smart Toolbar ============ */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display font-bold text-[19px]">بودجه‌ها</h1>
            <p className="text-[12px] mt-0.5 text-tertiary">Department budgets for FY2026</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setExportOpen(true)}>
              <i className="icon-file-down text-[13px]" />
              خروجی
            </button>
            <Link to={all_routes.budgetAdd} className="btn btn-primary !text-[12.5px]">
              <i className="icon-plus text-[13px]" />
              Add Budget
            </Link>
          </div>
        </div>

        <div className="surface-card p-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 min-w-[220px]">
              <i className="icon-search absolute top-1/2 -translate-y-1/2 start-3 text-[14px] text-tertiary" />
              <input
                type="text"
                placeholder="Search budgets…"
                aria-label="Search budgets"
                className="w-full ps-9 pe-3 py-2 rounded-lg text-[12.5px] outline-none bg-sunken-bordered"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>
            <Select
              aria-label="واحد"
              options={DEPARTMENT_OPTIONS}
              value={departmentFilter}
              onChange={(value) => setDepartmentFilter(value ?? "All Departments")}
            />
            <Select
              aria-label="وضعیت"
              options={STATUS_OPTIONS}
              value={statusFilter}
              onChange={(value) => setStatusFilter(value ?? "All Statuses")}
            />
            <button
              type="button"
              className="btn btn-outline !text-[12.5px] ms-auto"
              onClick={() => setDrawerOpen(true)}
            >
              <i className="icon-sliders-horizontal text-[13px]" />
              Filters
              {filters.appliedCount > 0 && (
                <span className="badge-soft badge-primary !text-[10px] !py-0 !px-1.5">{filters.appliedCount}</span>
              )}
            </button>
          </div>
        </div>

        {/* ============ Budgets Grid ============ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {visible.map((budget) => (
            <Link
              key={budget.id}
              to={all_routes.budgetDetails}
              className={`surface-card !p-0 block overflow-hidden hover:shadow-md transition-shadow${budget.cardExtra}`}
            >
              <div className="flex items-start justify-between gap-2 p-4 pb-0">
                <div className="flex items-center gap-2.5">
                  <span className={budget.chip}>
                    <i className={`${budget.icon} text-[15px]`} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[13.5px] font-semibold leading-tight">{budget.name}</p>
                    <p className="text-[11px] mt-0.5 text-tertiary">{budget.subtitle}</p>
                  </div>
                </div>
                <span className={`badge-soft ${budget.badge} shrink-0`}>
                  {budget.badgeIcon && <i className={`${budget.badgeIcon} text-[10px] me-1`} />}
                  {budget.badgeText}
                </span>
              </div>
              <div className="px-4 mt-2 flex items-center gap-3">
                <div className="shrink-0 -my-3 -ms-2">
                  <Chart
                    type="radialBar"
                    height={92}
                    width={92}
                    options={gaugeOptions(budget.utilization, gaugeColor(palette, budget.gaugeColor))}
                    series={[Math.min(budget.utilization, 100)]}
                  />
                </div>
                <div className="grid grid-cols-3 gap-2 text-center flex-1">
                  <div>
                    <p className="text-[13px] font-display font-bold">{budget.allocated}</p>
                    <p className="text-[10px] text-tertiary">Allocated</p>
                  </div>
                  <div>
                    <p className="text-[13px] font-display font-bold">{budget.spent}</p>
                    <p className="text-[10px] text-tertiary">Spent</p>
                  </div>
                  <div>
                    <p className={`text-[13px] font-display font-bold ${budget.remainingClass}`}>{budget.remaining}</p>
                    <p className="text-[10px] text-tertiary">باقی‌مانده</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between px-4 py-3 mt-3.5 border-t u-border-color-border-subtle">
                <span className="flex items-center gap-1.5 text-[11px] font-medium">
                  <ImageWithBasePath
                    src={`assets/img/avatar/${budget.owner.avatar}.jpg`}
                    className="size-5 rounded-full"
                    alt={`${budget.owner.name} profile photo`}
                  />
                  {budget.owner.name}
                </span>
                <span className={`flex items-center gap-1 text-[11px] font-semibold ${budget.trend.className}`}>
                  <i className={`${budget.trend.icon} text-[11px]`} />
                  {budget.trend.text}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </main>

      <BudgetsFilterDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        filters={filters}
        resultCount={draftCount}
      />
      <ExportModal open={exportOpen} onClose={() => setExportOpen(false)} entity="Budgets" />
    </>
  );
};

export default Budgets;
