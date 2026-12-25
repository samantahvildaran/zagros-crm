import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import DateRangeButton from "../../../components/date-range-picker/DateRangeButton";
import ExportModal from "../../../components/import-export/ExportModal";
import ImportModal from "../../../components/import-export/ImportModal";
import ActionModal, { type ActionRequest } from "../../../components/modal/ActionModal";
import Select from "../../../components/select/Select";
import { LAST_ROW_CELL_STYLE } from "../../../hooks/useDataTable";
import { usePrelineDropdowns } from "../../../hooks/usePrelineDropdowns";
import { all_routes } from "../../../routes/all_routes";
import {
  applyAdjustment,
  available,
  CATEGORIES,
  formatValue,
  HEADER_WAREHOUSES,
  INVENTORY,
  STATUS_BADGE,
  statusOf,
  STATUSES,
  type InventoryItem,
} from "./inventoryData";
import { AdjustStockModal, HistoryModal, ItemDetailModal, ItemFormModal, type ItemFormValues } from "./inventoryModal";

const MENU_ITEM =
  "w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start";
const options = (values: string[]) => values.map((value) => ({ value, label: value }));
// Reserve holds up to this many available units for an upcoming order.
const RESERVE_UNITS = 10;

const Inventory = () => {
  const [items, setItems] = useState(INVENTORY);
  const [warehouse, setWarehouse] = useState("All Warehouses");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Categories");
  const [status, setStatus] = useState("All Statuses");
  const [form, setForm] = useState<{ open: boolean; item: InventoryItem | null }>({ open: false, item: null });
  const [viewing, setViewing] = useState<InventoryItem | null>(null);
  const [adjusting, setAdjusting] = useState<InventoryItem | null>(null);
  const [history, setHistory] = useState<InventoryItem | null>(null);
  const [action, setAction] = useState<ActionRequest | null>(null);
  const [importOpen, setImportOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);

  const query = search.trim().toLowerCase();
  const rows = items.filter(
    (row) =>
      (warehouse === "All Warehouses" || row.warehouse === warehouse) &&
      (category === "All Categories" || row.category === category) &&
      (status === "All Statuses" || statusOf(row) === status) &&
      (!query || `${row.name} ${row.sku}`.toLowerCase().includes(query)),
  );
  usePrelineDropdowns(rows.map((row) => row.id).join());
  const lastId = rows[rows.length - 1]?.id;

  const update = (id: number, patch: (row: InventoryItem) => Partial<InventoryItem>) =>
    setItems((current) => current.map((row) => (row.id === id ? { ...row, ...patch(row) } : row)));

  const saveItem = (values: ItemFormValues) => {
    const editing = form.item;
    if (editing) {
      update(editing.id, (row) => ({
        ...values,
        sku: values.sku || row.sku,
        // Reserved units can't exceed what's on hand.
        reserved: Math.min(row.reserved, values.qty),
      }));
    } else {
      setItems((current) => {
        const nextSku = Math.max(...current.map((row) => Number(row.sku.replace(/\D/g, "")) || 0)) + 1;
        return [
          ...current,
          {
            id: Math.max(0, ...current.map((row) => row.id)) + 1,
            ...values,
            sku: values.sku || `SKU-${nextSku}`,
            reserved: 0,
            unitCost: 0,
            category: "Uncategorized",
          },
        ];
      });
    }
    setForm((current) => ({ ...current, open: false }));
  };

  const openReserve = (row: InventoryItem) =>
    setAction({
      title: "Reserve stock?",
      icon: "icon-lock",
      bg: "var(--color-primary-100)",
      color: "var(--color-primary-700)",
      confirmBg: "var(--color-primary-600)",
      confirmLabel: "Reserve",
      message: `Reserve available units of ${row.name} for an upcoming order.`,
      onConfirm: () =>
        update(row.id, (current) => ({ reserved: current.reserved + Math.min(RESERVE_UNITS, available(current)) })),
    });

  const openDelete = (row: InventoryItem) =>
    setAction({
      title: "Delete item?",
      icon: "icon-trash-2",
      bg: "var(--color-danger-100)",
      color: "var(--color-danger-700)",
      confirmBg: "var(--color-danger-600)",
      confirmLabel: "Delete",
      message: `${row.name} (${row.sku}) will be permanently removed from inventory.`,
      onConfirm: () => setItems((current) => current.filter((item) => item.id !== row.id)),
    });

  return (
    <>
      <Breadcrumb title="موجودی" />
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-display font-bold text-[21px]">موجودی</h1>
              <Select
                aria-label="انبار"
                options={options(HEADER_WAREHOUSES)}
                value={warehouse}
                onChange={(value) => setWarehouse(value ?? "All Warehouses")}
              />
            </div>
            <p className="text-[12.5px] mt-1 u-color-text-tertiary">4,218 SKUs tracked across 4 warehouses</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <DateRangeButton label="Jul 1 – Jul 20" />
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setImportOpen(true)}>
              <i className="icon-file-up text-[13px]" />
              ورود اطلاعات
            </button>
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setExportOpen(true)}>
              <i className="icon-file-down text-[13px]" />
              خروجی
            </button>
            <button
              type="button"
              className="btn btn-primary !text-[12.5px]"
              onClick={() => setForm({ open: true, item: null })}
            >
              <i className="icon-plus text-[13px]" />
              افزودن مورد
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="surface-card p-5 xl:col-span-7">
            <div className="flex items-center justify-between mb-1">
              <h2 className="font-display font-bold text-[15px]">Stock Level Trend</h2>
              <div className="flex items-center gap-1 text-[11px] font-semibold u-color-color-success-600">
                <i className="icon-trending-up text-[12px]" />
                +12.4% vs Jun
              </div>
            </div>
            <p className="text-[11.5px] mb-3 u-color-text-tertiary">In-stock units, last 6 months</p>
            <svg viewBox="0 0 600 160" className="w-full h-40" preserveAspectRatio="none">
              <defs>
                <linearGradient id="stockTrendFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--color-primary-500)" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="var(--color-primary-500)" stopOpacity="0" />
                </linearGradient>
              </defs>
              <g stroke="var(--color-border-subtle)" strokeWidth="1">
                <line x1="0" y1="20" x2="600" y2="20" />
                <line x1="0" y1="65" x2="600" y2="65" />
                <line x1="0" y1="110" x2="600" y2="110" />
                <line x1="0" y1="150" x2="600" y2="150" />
              </g>
              <path
                d="M0,150 L0,72 L100,88 L200,50 L300,101 L400,80 L500,25 L600,9 L600,150 Z"
                fill="url(#stockTrendFill)"
              />
              <polyline
                points="0,72 100,88 200,50 300,101 400,80 500,25 600,9"
                fill="none"
                stroke="var(--color-primary-500)"
                strokeWidth="2.5"
                strokeLinejoin="round"
                strokeLinecap="round"
              />
              <g fill="var(--color-primary-600)">
                <circle cx="0" cy="72" r="3.5" />
                <circle cx="100" cy="88" r="3.5" />
                <circle cx="200" cy="50" r="3.5" />
                <circle cx="300" cy="101" r="3.5" />
                <circle cx="400" cy="80" r="3.5" />
                <circle cx="500" cy="25" r="3.5" />
                <circle cx="600" cy="9" r="4.5" stroke="white" strokeWidth="1.5" />
              </g>
            </svg>
            <div className="flex justify-between text-[10px] u-color-text-tertiary px-0.5">
              <span>فوریه</span>
              <span>مارس</span>
              <span>آوریل</span>
              <span>مه</span>
              <span>ژوئن</span>
              <span className="font-semibold u-color-text-primary">ژوئیه</span>
            </div>
            <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t u-border-color-border-subtle">
              <div>
                <p className="text-[11px] mb-1 u-color-text-tertiary">ABC Analysis</p>
                <div className="flex h-2 rounded-full overflow-hidden">
                  <div className="u-width-20_background-color-success-500" />
                  <div className="u-width-30_background-color-warning-500" />
                  <div className="w-[50%] bg-[var(--color-neutral-300)]" />
                </div>
                <p className="text-[10.5px] mt-1 u-color-text-tertiary">A: 20% · B: 30% · C: 50%</p>
              </div>
              <div>
                <p className="text-[11px] mb-1 u-color-text-tertiary">Stock Aging</p>
                <div className="flex h-2 rounded-full overflow-hidden">
                  <div className="w-[62%] bg-[var(--color-success-500)]" />
                  <div className="u-width-24_background-color-warning-500" />
                  <div className="w-[14%] bg-[var(--color-danger-500)]" />
                </div>
                <p className="text-[10.5px] mt-1 u-color-text-tertiary">{"<"}30d: 62% · 30-90d: 24% · 90d+: 14%</p>
              </div>
            </div>
          </div>
          <div className="surface-card p-5 xl:col-span-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-[14px]">Warehouse Distribution</h2>
              <Link to={all_routes.stockTransfer} className="text-[11px] font-semibold u-color-color-primary-600">
                Manage warehouses
              </Link>
            </div>
            <div className="flex items-center gap-4 mb-4 pb-4 border-b u-border-color-border-subtle">
              <svg viewBox="0 0 42 42" className="w-16 h-16 shrink-0 -rotate-90">
                <circle cx="21" cy="21" r="15.9" fill="none" stroke="var(--color-border-subtle)" strokeWidth="5" />
                <circle
                  cx="21"
                  cy="21"
                  r="15.9"
                  fill="none"
                  stroke="var(--color-primary-500)"
                  strokeWidth="5"
                  strokeDasharray="60 100"
                  strokeLinecap="round"
                />
              </svg>
              <div className="grid grid-cols-3 gap-3 flex-1">
                <div>
                  <p className="text-[10.5px] u-color-text-tertiary">Avg. Utilization</p>
                  <p className="text-[15px] font-display font-bold mt-0.5">60%</p>
                </div>
                <div>
                  <p className="text-[10.5px] u-color-text-tertiary">Total Capacity</p>
                  <p className="text-[15px] font-display font-bold mt-0.5">184,200</p>
                </div>
                <div>
                  <p className="text-[10.5px] u-color-text-tertiary">Nearing Capacity</p>
                  <p className="text-[15px] font-display font-bold mt-0.5 u-color-color-danger-600">1 site</p>
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-3 p-2 rounded-lg u-background-surface-sunken">
                <div className="w-7 h-7 rounded-md flex items-center justify-center shrink-0 u-color-color-danger-600 bg-[var(--color-danger-50)]">
                  <i className="icon-warehouse text-[13px]" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-[12.5px] font-semibold truncate">Warehouse E – North</span>
                    <span className="text-[11.5px] font-semibold u-color-color-danger-600">82%</span>
                  </div>
                  <div className="h-1 rounded-full overflow-hidden mt-1 u-background-surface-base">
                    <div className="h-full rounded-full w-[82%] bg-[var(--color-danger-500)]" />
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-2 rounded-lg">
                <div className="w-7 h-7 rounded-md flex items-center justify-center shrink-0 u-color-color-info-600 bg-[var(--color-info-50)]">
                  <i className="icon-warehouse text-[13px]" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-[12.5px] font-semibold truncate">Warehouse B – West</span>
                    <span className="text-[11.5px] font-semibold">71%</span>
                  </div>
                  <div className="h-1 rounded-full overflow-hidden mt-1 u-background-surface-sunken">
                    <div className="h-full rounded-full w-[71%] bg-[var(--color-info-500)]" />
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-2 rounded-lg">
                <div className="w-7 h-7 rounded-md flex items-center justify-center shrink-0 u-color-color-primary-600 bg-[var(--color-primary-50)]">
                  <i className="icon-warehouse text-[13px]" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-[12.5px] font-semibold truncate">Warehouse A – East</span>
                    <span className="text-[11.5px] font-semibold">68%</span>
                  </div>
                  <div className="h-1 rounded-full overflow-hidden mt-1 u-background-surface-sunken">
                    <div className="h-full rounded-full w-[68%] bg-[var(--color-primary-500)]" />
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-2 rounded-lg">
                <div className="w-7 h-7 rounded-md flex items-center justify-center shrink-0 u-color-color-success-600 bg-[var(--color-success-50)]">
                  <i className="icon-warehouse text-[13px]" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-[12.5px] font-semibold truncate">Warehouse F – Overseas</span>
                    <span className="text-[11.5px] font-semibold">46%</span>
                  </div>
                  <div className="h-1 rounded-full overflow-hidden mt-1 u-background-surface-sunken">
                    <div className="h-full rounded-full w-[46%] bg-[var(--color-success-500)]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="surface-card p-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 min-w-[200px]">
              <i className="icon-search absolute top-1/2 -translate-y-1/2 start-3 text-[14px] u-color-text-tertiary" />
              <input
                type="text"
                placeholder="Search by product or SKU…"
                aria-label="Search by product or SKU"
                className="w-full ps-9 pe-3 py-2 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>
            <Select
              aria-label="دسته‌بندی"
              options={options(CATEGORIES)}
              value={category}
              onChange={(value) => setCategory(value ?? "All Categories")}
            />
            <Select
              aria-label="Stock status"
              options={options(STATUSES)}
              value={status}
              onChange={(value) => setStatus(value ?? "All Statuses")}
            />
          </div>
        </div>
        <div className="surface-card !p-0 overflow-hidden">
          <div className="overflow-x-auto scroll-thin">
            <table className="data-table w-full min-w-[980px]">
              <thead>
                <tr>
                  <th scope="col">محصول</th>
                  <th scope="col">SKU</th>
                  <th scope="col">انبار</th>
                  <th scope="col">تعداد</th>
                  <th scope="col">رزروشده</th>
                  <th scope="col">در دسترس</th>
                  <th scope="col">Reorder Level</th>
                  <th scope="col">مقدار</th>
                  <th scope="col">وضعیت</th>
                  <th className="w-10" scope="col" />
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => {
                  const cellStyle = row.id === lastId ? LAST_ROW_CELL_STYLE : undefined;
                  const rowStatus = statusOf(row);
                  return (
                    <tr key={row.id}>
                      <td className="font-medium" style={cellStyle}>
                        {row.name}
                      </td>
                      <td className="u-color-text-tertiary" style={cellStyle}>
                        {row.sku}
                      </td>
                      <td className="u-color-text-tertiary" style={cellStyle}>
                        {row.warehouse}
                      </td>
                      <td style={cellStyle}>{row.qty}</td>
                      <td className="u-color-text-tertiary" style={cellStyle}>
                        {row.reserved}
                      </td>
                      <td style={cellStyle}>{available(row)}</td>
                      <td className="u-color-text-tertiary" style={cellStyle}>
                        {row.reorder}
                      </td>
                      <td className="font-semibold" style={cellStyle}>
                        {formatValue(row)}
                      </td>
                      <td style={cellStyle}>
                        <span className={`badge-soft ${STATUS_BADGE[rowStatus]}`}>{rowStatus}</span>
                      </td>
                      <td style={cellStyle}>
                        <div className="hs-dropdown [--placement:bottom-end] relative">
                          <button
                            type="button"
                            className="hs-dropdown-toggle header-icon-btn !size-8"
                            aria-haspopup="menu"
                            aria-expanded="false"
                            aria-label={`${row.name} actions`}
                          >
                            <i className="icon-more-vertical text-[14px]" />
                          </button>
                          <div
                            className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 hidden transition-[opacity,margin] duration mt-1 w-44 surface-card !p-1.5 z-50"
                            role="menu"
                            aria-orientation="vertical"
                          >
                            <button type="button" className={MENU_ITEM} onClick={() => setViewing(row)}>
                              <i className="icon-eye text-[13px]" />
                              مشاهده
                            </button>
                            <button
                              type="button"
                              className={MENU_ITEM}
                              onClick={() => setForm({ open: true, item: row })}
                            >
                              <i className="icon-edit text-[13px]" />
                              ویرایش
                            </button>
                            <Link
                              to={all_routes.stockTransfer}
                              className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
                            >
                              <i className="icon-arrow-left-right text-[13px]" />
                              Transfer
                            </Link>
                            <button type="button" className={MENU_ITEM} onClick={() => setAdjusting(row)}>
                              <i className="icon-sliders-horizontal text-[13px]" />
                              Adjust Stock
                            </button>
                            <button type="button" className={MENU_ITEM} onClick={() => openReserve(row)}>
                              <i className="icon-lock text-[13px]" />
                              Reserve
                            </button>
                            <button type="button" className={MENU_ITEM} onClick={() => window.print()}>
                              <i className="icon-scan-line text-[13px]" />
                              Print Barcode
                            </button>
                            <button type="button" className={MENU_ITEM} onClick={() => setHistory(row)}>
                              <i className="icon-history text-[13px]" />
                              تاریخچه
                            </button>
                            <div className="h-px my-1 u-background-border-subtle" />
                            <button
                              type="button"
                              className={`${MENU_ITEM} u-color-color-danger-600`}
                              onClick={() => openDelete(row)}
                            >
                              <i className="icon-trash-2 text-[13px]" />
                              حذف
                            </button>
                          </div>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      <ItemFormModal
        open={form.open}
        item={form.item}
        onClose={() => setForm((current) => ({ ...current, open: false }))}
        onSave={saveItem}
      />
      <ItemDetailModal item={viewing} onClose={() => setViewing(null)} />
      <AdjustStockModal
        item={adjusting}
        onClose={() => setAdjusting(null)}
        onApply={(type, amount) => {
          if (adjusting) {
            update(adjusting.id, (row) => {
              const qty = applyAdjustment(row.qty, type, amount);
              return { qty, reserved: Math.min(row.reserved, qty) };
            });
          }
          setAdjusting(null);
        }}
      />
      <HistoryModal item={history} onClose={() => setHistory(null)} />
      <ActionModal request={action} onClose={() => setAction(null)} widthClassName="!max-w-[380px]" />
      <ImportModal open={importOpen} onClose={() => setImportOpen(false)} entity="Inventory" />
      <ExportModal open={exportOpen} onClose={() => setExportOpen(false)} entity="Inventory" />
    </>
  );
};

export default Inventory;
