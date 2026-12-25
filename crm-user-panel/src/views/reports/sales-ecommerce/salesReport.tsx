import AmountInput from "../../../components/amount-input/AmountInput";
import { useState } from "react";
import Drawer from "../../../components/drawer/Drawer";
import Select from "../../../components/select/Select";
import ImportModal from "../../../components/import-export/ImportModal";
import ExportModal from "../../../components/import-export/ExportModal";
import DateRangeButton from "../../../components/date-range-picker/DateRangeButton";
import ImageWithBasePath from "../../../components/image-with-base-path";
import {
  DataTableLength,
  DataTablePagination,
  DataTableSearch,
  DataTableTh,
} from "../../../components/data-table/DataTableControls";
import { ManageColumnsList } from "../../../components/data-table/ManageColumns";
import { useDataTable } from "../../../hooks/useDataTable";
import { useManagedColumns } from "../../../hooks/useManagedColumns";
import { CELL_CLASS, COLUMNS, cellText, productSales } from "./salesReportData";
import type { SalesColumn } from "./salesReportData";

const SalesReport = () => {
  const columns = useManagedColumns<SalesColumn>(
    COLUMNS.map((label) => ({ key: label, label })),
  );
  const table = useDataTable(productSales, {
    cellText: (product, column) => cellText(product, COLUMNS[column - 1]),
    rowText: (product) =>
      [...COLUMNS.map((key) => cellText(product, key)), product.sku].join("\n"),
    sortValue: (product, column) =>
      COLUMNS[column - 1] === "Units Sold" ? product.units : undefined,
  });
  const [filterOpen, setFilterOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [importOpen, setImportOpen] = useState(false);

  return (
    <>
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display font-bold text-[21px]">Sales Report</h1>
            <p className="text-[12.5px] mt-1 u-color-text-tertiary">
              426 units sold across 11 products · Last 30 days
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
            
      onClick={() => setImportOpen(true)}
    >
              <i className="icon-file-up text-[13px]" />
              ورود اطلاعات
            </button>
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
            
      onClick={() => setExportOpen(true)}
    >
              <i className="icon-file-down text-[13px]" />
              خروجی
            </button>
          </div>
        </div>
        {/* ============ KPI Metric Cards ============ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="surface-card is-interactive p-4 animate-rise-in">
            <div className="flex items-center justify-between mb-2">
              <span className="icon-chip is-primary size-9">
                <i className="icon-dollar-sign text-[16px] leading-none" />
              </span>
              <span className="badge-soft badge-success">
                <i className="icon-arrow-up-right text-[9px]" />
                12.6%
              </span>
            </div>
            <p className="text-[20px] font-display font-bold leading-none">
              $48,564
            </p>
            <p className="text-[11.5px] mt-1 u-color-text-tertiary">
              Total Revenue
            </p>
            <p className="text-[10.5px] mt-2 pt-2 border-t u-border-color-border-subtle u-color-text-tertiary">
              vs $43,120 prior period
            </p>
          </div>
          <div className="surface-card is-interactive p-4 animate-rise-in">
            <div className="flex items-center justify-between mb-2">
              <span className="icon-chip is-info size-9">
                <i className="icon-package text-[16px] leading-none" />
              </span>
              <span className="badge-soft badge-success">
                <i className="icon-arrow-up-right text-[9px]" />
                6.8%
              </span>
            </div>
            <p className="text-[20px] font-display font-bold leading-none">
              426
            </p>
            <p className="text-[11.5px] mt-1 u-color-text-tertiary">
              Units Sold
            </p>
            <p className="text-[10.5px] mt-2 pt-2 border-t u-border-color-border-subtle u-color-text-tertiary">
              11 active SKUs · 14.2/day avg
            </p>
          </div>
          <div className="surface-card is-interactive p-4 animate-rise-in">
            <div className="flex items-center justify-between mb-2">
              <span className="icon-chip is-accent size-9">
                <i className="icon-receipt text-[16px] leading-none" />
              </span>
              <span className="badge-soft badge-danger">
                <i className="icon-arrow-down-right text-[9px]" />
                1.2%
              </span>
            </div>
            <p className="text-[20px] font-display font-bold leading-none">
              $114.00
            </p>
            <p className="text-[11.5px] mt-1 u-color-text-tertiary">
              Avg. Order Value
            </p>
            <p className="text-[10.5px] mt-2 pt-2 border-t u-border-color-border-subtle u-color-text-tertiary">
              Range $18 – $412
            </p>
          </div>
          <div className="surface-card is-interactive p-4 animate-rise-in">
            <div className="flex items-center justify-between mb-2">
              <span className="icon-chip is-success size-9">
                <i className="icon-trending-up text-[16px] leading-none" />
              </span>
              <span className="badge-soft badge-success">
                <i className="icon-arrow-up-right text-[9px]" />
                12.6%
              </span>
            </div>
            <p className="text-[20px] font-display font-bold leading-none">
              +12.6%
            </p>
            <p className="text-[11.5px] mt-1 u-color-text-tertiary">
              Growth vs Last 30 Days
            </p>
            <p className="text-[10.5px] mt-2 pt-2 border-t u-border-color-border-subtle u-color-text-tertiary">
              7th straight period of growth
            </p>
          </div>
          <div className="surface-card is-interactive p-4 animate-rise-in">
            <div className="flex items-center justify-between mb-2">
              <span className="icon-chip is-warning size-9">
                <i className="icon-rotate-ccw text-[16px] leading-none" />
              </span>
              <span className="badge-soft badge-danger">
                <i className="icon-arrow-down-right text-[9px]" />
                0.6%
              </span>
            </div>
            <p className="text-[20px] font-display font-bold leading-none">
              3.1%
            </p>
            <p className="text-[11.5px] mt-1 u-color-text-tertiary">
              Return Rate
            </p>
            <p className="text-[10.5px] mt-2 pt-2 border-t u-border-color-border-subtle u-color-text-tertiary">
              13 units returned this period
            </p>
          </div>
          <div className="surface-card is-interactive p-4 animate-rise-in">
            <div className="flex items-center justify-between mb-2">
              <span className="icon-chip is-danger size-9">
                <i className="icon-store text-[16px] leading-none" />
              </span>
              <span className="badge-soft badge-success">
                <i className="icon-arrow-up-right text-[9px]" />
                9.4%
              </span>
            </div>
            <p className="text-[20px] font-display font-bold leading-none">
              فروشگاه آنلاین
            </p>
            <p className="text-[11.5px] mt-1 u-color-text-tertiary">
              Top Performing Channel
            </p>
            <p className="text-[10.5px] mt-2 pt-2 border-t u-border-color-border-subtle u-color-text-tertiary">
              54% of total revenue share
            </p>
          </div>
        </div>
        {/* ============ Category / Channel Breakdown ============ */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="surface-card p-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display font-bold text-[15px]">
                Revenue by Category
              </h2>
              <span className="badge-soft badge-neutral">4 categories</span>
            </div>
            <div className="space-y-3.5">
              <div>
                <div className="flex items-center justify-between text-[12.5px] mb-1">
                  <span className="font-medium flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-[var(--color-primary-500)]" />
                    Electronics
                  </span>
                  <span className="u-color-text-tertiary">$75,296 · 62%</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden bg-[var(--surface-sunken)]">
                  <div className="h-full rounded-full w-[62%] bg-[var(--color-primary-500)]" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-[12.5px] mb-1">
                  <span className="font-medium flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-[var(--color-accent-500)]" />
                    Fashion
                  </span>
                  <span className="u-color-text-tertiary">$22,368 · 18%</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden bg-[var(--surface-sunken)]">
                  <div className="h-full rounded-full w-[18%] bg-[var(--color-accent-500)]" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-[12.5px] mb-1">
                  <span className="font-medium flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-[var(--color-info-500)]" />
                    Home &amp; Living
                  </span>
                  <span className="u-color-text-tertiary">$12,880 · 11%</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden bg-[var(--surface-sunken)]">
                  <div className="h-full rounded-full w-[11%] bg-[var(--color-info-500)]" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-[12.5px] mb-1">
                  <span className="font-medium flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-[var(--color-success-500)]" />
                    Sports
                  </span>
                  <span className="u-color-text-tertiary">$10,180 · 9%</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden bg-[var(--surface-sunken)]">
                  <div className="h-full rounded-full w-[9%] bg-[var(--color-success-500)]" />
                </div>
              </div>
            </div>
          </div>
          <div className="surface-card p-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display font-bold text-[15px]">
                Sales by Channel
              </h2>
              <span className="badge-soft badge-neutral">3 channels</span>
            </div>
            <div className="divide-y divide-[var(--border-subtle)]">
              <div className="flex items-center justify-between py-2.5">
                <span className="flex items-center gap-2.5 text-[12.5px] font-medium">
                  <span className="icon-chip is-primary size-8">
                    <i className="icon-store text-[13px] leading-none" />
                  </span>
                  فروشگاه آنلاین
                </span>
                <div className="text-end">
                  <p className="font-semibold text-[13px]">$26,225</p>
                  <p className="text-[10.5px] u-color-text-tertiary">
                    54% share
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <span className="flex items-center gap-2.5 text-[12.5px] font-medium">
                  <span className="icon-chip is-info size-8">
                    <i className="icon-layers text-[13px] leading-none" />
                  </span>
                  بازارچه
                </span>
                <div className="text-end">
                  <p className="font-semibold text-[13px]">$14,569</p>
                  <p className="text-[10.5px] u-color-text-tertiary">
                    30% share
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <span className="flex items-center gap-2.5 text-[12.5px] font-medium">
                  <span className="icon-chip is-accent size-8">
                    <i className="icon-receipt text-[13px] leading-none" />
                  </span>
                  خرده‌فروشی
                </span>
                <div className="text-end">
                  <p className="font-semibold text-[13px]">$7,770</p>
                  <p className="text-[10.5px] u-color-text-tertiary">
                    16% share
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* ============ Toolbar ============ */}
        <div className="surface-card p-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <Select
              inputId="salesecommerce_salesReport_1"
              options={[
                { value: "All Categories", label: "All Categories" },
                { value: "Electronics", label: "Electronics" },
                { value: "Fashion", label: "Fashion" },
                { value: "Home & Living", label: "Home & Living" },
                { value: "Sports", label: "Sports" },
              ]}
              defaultValue="All Categories"
            />
            <Select
              inputId="salesecommerce_salesReport_2"
              options={[
                { value: "All Channels", label: "All Channels" },
                { value: "Online Store", label: "Online Store" },
                { value: "Marketplace", label: "Marketplace" },
                { value: "Retail", label: "Retail" },
              ]}
              defaultValue="All Channels"
            />
            <DateRangeButton
              label="Last 30 days"
              className="btn btn-outline !text-[12.5px] u-width-auto_min-width-160px_box-shadow-none"
            />
            <button
              type="button"
              className="btn btn-outline !text-[12.5px] !rounded-[5px]"
              onClick={() => setFilterOpen(true)}
            >
              <i className="icon-sliders-horizontal text-[13px]" />
              فیلترها
              <span className="badge-soft badge-primary !text-[10px] !py-0 !px-1.5">
                2
              </span>
            </button>
            <div className="hs-dropdown [--auto-close:outside] relative ms-auto">
              <button
                type="button"
                className="hs-dropdown-toggle btn btn-outline !text-[12.5px] !rounded-[5px]"
                aria-haspopup="menu"
                aria-expanded="false"
              >
                <i className="icon-columns-3 text-[13px]" />
                ستون‌ها
              </button>
              <div
                className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 hidden transition-[opacity,margin] duration w-56 surface-card !p-2 z-50"
                role="menu"
                aria-orientation="vertical"
              >
                <p className="px-2 py-1.5 text-[10.5px] font-semibold uppercase tracking-wide u-color-text-tertiary">
                  مدیریت ستون‌ها
                </p>
                <ManageColumnsList manager={columns} />
              </div>
            </div>
          </div>
        </div>
        {/* ============ Sales by Product Data Table ============ */}
        <div className="surface-card !p-3.5 overflow-hidden">
          <div className="pb-3 flex items-center justify-between gap-3 flex-wrap">
            <h3 className="text-[15px] font-display font-bold">
              Sales by Product
            </h3>
            <div className="flex items-center">
              <DataTableSearch value={table.search} onChange={table.setSearch} />
            </div>
          </div>
          <div className="overflow-x-auto scroll-thin">
            <table className="datatable data-table w-full min-w-[900px]">
              <thead>
                <tr>
                  {columns.visible.map((key) => (
                    <DataTableTh
                      key={key}
                      column={COLUMNS.indexOf(key) + 1}
                      sort={table.sort}
                      onSort={table.toggleSort}
                    >
                      {key}
                    </DataTableTh>
                  ))}
                </tr>
              </thead>
              <tbody>
                {table.rows.map((product) => (
                  <tr key={product.sku}>
                    {columns.visible.map((key) => (
                      <td key={key} className={CELL_CLASS[key]}>
                        {key === "Product" ? (
                          <span className="flex items-center gap-2.5">
                            <span className="grid place-items-center size-9 rounded-lg shrink-0 overflow-hidden u-background-surface-sunken">
                              <ImageWithBasePath
                                src={product.image}
                                alt={product.alt}
                                className="w-full h-full object-cover"
                              />
                            </span>
                            <span className="min-w-0">
                              <span className="block font-medium truncate">
                                {product.name}
                              </span>
                              <span className="text-[10.5px] u-color-text-tertiary">
                                {product.sku}
                              </span>
                            </span>
                          </span>
                        ) : key === "Growth" ? (
                          <span className={`badge-soft ${product.badge}`}>
                            <i className={`${product.icon} text-[9px]`} />
                            {product.growth}
                          </span>
                        ) : (
                          cellText(product, key)
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* DataTables Controls */}
          <div className="grid grid-cols-12 gap-2 p-3.5 border-t u-border-color-border-subtle">
            <div className="sm:col-span-6 col-span-12">
              <div className="flex justify-center sm:block">
                <DataTableLength
                  value={table.pageSize}
                  onChange={table.setPageSize}
                />
              </div>
            </div>
            <div className="sm:col-span-6 col-span-12 flex items-center sm:justify-end justify-center">
              <div className="flex justify-center sm:block">
                <DataTablePagination
                  page={table.page}
                  totalPages={table.totalPages}
                  onChange={table.setPage}
                />
              </div>
            </div>
            <div className="hidden">{table.info}</div>
          </div>
        </div>
      </main>
      <>
        {/* ============ Filter Drawer (Offcanvas) ============ */}
        <Drawer
          open={filterOpen}
          onClose={() => setFilterOpen(false)}
          className="flex flex-col !max-w-[400px] u-background-surface-base"
          aria-label="فیلترهای پیشرفته"
        >
          <div className="flex items-center justify-between p-4 border-b shrink-0 u-border-color-border-subtle">
            <div className="flex items-center gap-2">
              <h2 className="font-display font-bold text-[15px]">
                فیلترهای پیشرفته
              </h2>
              <span className="badge-soft badge-primary">2 active</span>
            </div>
            <button
              type="button"
              className="header-icon-btn"
              onClick={() => setFilterOpen(false)}
              aria-label="بستن"
            >
              <i className="icon-x text-[16px]" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto scroll-thin p-4 space-y-4">
            <div className="surface-card p-3.5">
              <p className="flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wide mb-2.5 u-color-text-tertiary">
                <i className="icon-tag text-[12px]" />
                دسته‌بندی
              </p>
              <div className="grid grid-cols-2 gap-2">
                <label className="flex items-center gap-2 text-[12.5px] font-medium p-2 rounded-lg cursor-pointer u-background-surface-sunken">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="filter-check size-4 rounded u-accent-color-color-primary-600"
                    data-group="Category"
                    data-label="Electronics"
                  />
                  Electronics
                </label>
                <label className="flex items-center gap-2 text-[12.5px] font-medium p-2 rounded-lg cursor-pointer u-background-surface-sunken">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="filter-check size-4 rounded u-accent-color-color-primary-600"
                    data-group="Category"
                    data-label="Fashion"
                  />
                  Fashion
                </label>
                <label className="flex items-center gap-2 text-[12.5px] font-medium p-2 rounded-lg cursor-pointer u-background-surface-sunken">
                  <input
                    type="checkbox"
                    className="filter-check size-4 rounded u-accent-color-color-primary-600"
                    data-group="Category"
                    data-label="Home"
                  />
                  Home &amp; Living
                </label>
                <label className="flex items-center gap-2 text-[12.5px] font-medium p-2 rounded-lg cursor-pointer u-background-surface-sunken">
                  <input
                    type="checkbox"
                    className="filter-check size-4 rounded u-accent-color-color-primary-600"
                    data-group="Category"
                    data-label="Sports"
                  />
                  Sports
                </label>
              </div>
            </div>
            <div className="surface-card p-3.5">
              <p className="flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wide mb-2.5 u-color-text-tertiary">
                <i className="icon-store text-[12px]" />
                Sales Channel
              </p>
              <div className="grid grid-cols-1 gap-2">
                <label className="flex items-center gap-2 text-[12.5px] font-medium p-2 rounded-lg cursor-pointer u-background-surface-sunken">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="filter-check size-4 rounded u-accent-color-color-primary-600"
                    data-group="Channel"
                    data-label="Online Store"
                  />
                  فروشگاه آنلاین
                </label>
                <label className="flex items-center gap-2 text-[12.5px] font-medium p-2 rounded-lg cursor-pointer u-background-surface-sunken">
                  <input
                    type="checkbox"
                    className="filter-check size-4 rounded u-accent-color-color-primary-600"
                    data-group="Channel"
                    data-label="Marketplace"
                  />
                  بازارچه
                </label>
                <label className="flex items-center gap-2 text-[12.5px] font-medium p-2 rounded-lg cursor-pointer u-background-surface-sunken">
                  <input
                    type="checkbox"
                    className="filter-check size-4 rounded u-accent-color-color-primary-600"
                    data-group="Channel"
                    data-label="Retail"
                  />
                  خرده‌فروشی
                </label>
              </div>
            </div>
            <div className="surface-card p-3.5">
              <p className="flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wide mb-2.5 u-color-text-tertiary">
                <i className="icon-dollar-sign text-[12px]" />
                Revenue Range
              </p>
              <div className="flex items-center gap-2">
                <AmountInput
                  id="salesRevenueMinInput"
                  defaultValue={0}
                  min={0}
                  max={50000}
                  className="w-full field-control"
                />
                <span className="text-[12px] u-color-text-tertiary">to</span>
                <AmountInput
                  id="salesRevenueMaxInput"
                  defaultValue={50000}
                  min={0}
                  max={50000}
                  className="w-full field-control"
                />
              </div>
            </div>
          </div>
          <div className="p-4 border-t shrink-0 u-border-color-border-subtle">
            <div className="flex items-center gap-2">
              <button
                type="button"
                id="filterResetBtn"
                className="btn btn-outline !text-[12.5px]"
                title="بازنشانی"
                aria-label="چرخش"
              >
                <i className="icon-rotate-ccw text-[13px]" />
              </button>
              <button
                type="button"
                className="btn btn-primary !text-[12.5px] flex-1"
                onClick={() => setFilterOpen(false)}
              >
                Show 11 Results
              </button>
            </div>
          </div>
                </Drawer>

      </>
      <ExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        entity="Sales Data"
      />
      <ImportModal
        open={importOpen}
        onClose={() => setImportOpen(false)}
        entity="Sales Data"
      />
    </>
  );
};

export default SalesReport;
