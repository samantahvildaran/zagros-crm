import { useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import {
  DataTableLength,
  DataTablePagination,
  DataTableSearch,
  DataTableTh,
} from "../../../components/data-table/DataTableControls";
import { ManageColumnsList } from "../../../components/data-table/ManageColumns";
import SelectAllCheckbox from "../../../components/data-table/SelectAllCheckbox";
import DateRangePicker from "../../../components/date-range-picker/DateRangePicker";
import {
  matchesGroup,
  matchesRange,
  matchesSelect,
  useFilterDrawer,
  type FilterValues,
} from "../../../components/filter-drawer/useFilterDrawer";
import ExportModal from "../../../components/import-export/ExportModal";
import ActionModal, { type ActionRequest } from "../../../components/modal/ActionModal";
import ShareModal from "../../../components/modal/ShareModal";
import Select from "../../../components/select/Select";
import Toast from "../../../components/toast/Toast";
import { LAST_ROW_CELL_STYLE, useDataTable } from "../../../hooks/useDataTable";
import { useManagedColumns } from "../../../hooks/useManagedColumns";
import { usePrelineDropdowns } from "../../../hooks/usePrelineDropdowns";
import { useRowSelection } from "../../../hooks/useRowSelection";
import { useToast } from "../../../hooks/useToast";
import { all_routes } from "../../../routes/all_routes";
import {
  formatDelivery,
  formatPoAmount,
  itemsLabel,
  PAYMENT_BADGE,
  PO_FILTERS,
  PURCHASE_ORDERS,
  STATUS_BADGE,
  SUPPLIERS,
  type PoStatus,
  type PurchaseOrder,
} from "./purchaseOrdersData";
import { PoDetailModal, PoEmailModal, PurchaseOrdersFilterDrawer } from "./purchaseOrdersModal";

type ColumnKey = "no" | "supplier" | "items" | "amount" | "delivery" | "status" | "payment";
const COLUMNS: { key: ColumnKey; label: string }[] = [
  { key: "no", label: "PO Number" },
  { key: "supplier", label: "Supplier" },
  { key: "items", label: "Items" },
  { key: "amount", label: "Amount" },
  { key: "delivery", label: "Expected Delivery" },
  { key: "status", label: "Status" },
  { key: "payment", label: "Payment" },
];
// Sort index of each column.
const COLUMN_INDEX = Object.fromEntries(COLUMNS.map((column, index) => [column.key, index + 1])) as Record<
  ColumnKey,
  number
>;
const MENU_ITEM =
  "w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start";
const TOOLBAR_SELECT_OPTIONS = (values: string[]) => values.map((value) => ({ value, label: value }));
const STATUS_OPTIONS = TOOLBAR_SELECT_OPTIONS(["All Statuses", "Pending Approval", "Ordered", "Received", "Cancelled"]);
const SUPPLIER_OPTIONS = TOOLBAR_SELECT_OPTIONS(["Supplier: All", ...SUPPLIERS]);
const PAYMENT_OPTIONS = TOOLBAR_SELECT_OPTIONS(["Payment: All", "Paid", "Partial", "Unpaid", "Refunded"]);

type ActionKind = "approve" | "receive" | "duplicate" | "cancel" | "delete";
const ACTIONS: Record<ActionKind, Omit<ActionRequest, "onConfirm"> & { titleBulk: string }> = {
  approve: {
    title: "Approve purchase order?",
    titleBulk: "Approve purchase orders?",
    message: "The purchase order will be approved and sent to the vendor.",
    icon: "icon-check",
    bg: "var(--color-success-100)",
    color: "var(--color-success-700)",
    confirmBg: "var(--color-success-600)",
    confirmLabel: "Approve",
  },
  receive: {
    title: "Mark as received?",
    titleBulk: "Mark as received?",
    message: "Confirm that all items for this purchase order have arrived at the warehouse.",
    icon: "icon-package-check",
    bg: "var(--color-primary-100)",
    color: "var(--color-primary-700)",
    confirmBg: "var(--color-primary-600)",
    confirmLabel: "Mark Received",
  },
  duplicate: {
    title: "Duplicate purchase order?",
    titleBulk: "Duplicate purchase orders?",
    message: "A new draft will be created with the same items and supplier.",
    icon: "icon-copy",
    bg: "var(--color-primary-100)",
    color: "var(--color-primary-700)",
    confirmBg: "var(--color-primary-600)",
    confirmLabel: "Duplicate",
  },
  cancel: {
    title: "Cancel purchase order?",
    titleBulk: "Cancel purchase orders?",
    message: "The purchase order will be marked as cancelled and the vendor notified.",
    icon: "icon-x-circle",
    bg: "var(--color-warning-100)",
    color: "var(--color-warning-700)",
    confirmBg: "var(--color-warning-600)",
    confirmLabel: "Cancel PO",
  },
  delete: {
    title: "Delete purchase order?",
    titleBulk: "Delete purchase orders?",
    message: "This action cannot be undone. The purchase order will be permanently removed.",
    icon: "icon-trash-2",
    bg: "var(--color-danger-100)",
    color: "var(--color-danger-700)",
    confirmBg: "var(--color-danger-600)",
    confirmLabel: "Delete",
  },
};

const cellText = (po: PurchaseOrder, key: ColumnKey) => {
  switch (key) {
    case "no":
      return po.no;
    case "supplier":
      return po.supplier;
    case "items":
      return itemsLabel(po.items);
    case "amount":
      return formatPoAmount(po.amount);
    case "delivery":
      return formatDelivery(po.delivery);
    case "status":
      return po.status;
    case "payment":
      return po.payment;
  }
};

const matchesDrawer = (po: PurchaseOrder, filters: FilterValues | null) => {
  if (!filters) return true;
  const { min, max } = PO_FILTERS.ranges.amount;
  return (
    matchesGroup(filters.checks.Status, po.status) &&
    matchesGroup(filters.checks.Payment, po.payment) &&
    matchesSelect(filters.selects.supplier, "All Suppliers", po.supplier) &&
    matchesRange(filters.ranges.amount, po.amount, { min, max }) &&
    matchesGroup(filters.tags, po.deliveryTag)
  );
};

const nextNumber = (orders: PurchaseOrder[]) => Math.max(...orders.map((po) => Number(po.no.replace(/\D/g, "")))) + 1;

const PurchaseOrders = () => {
  const [orders, setOrders] = useState(PURCHASE_ORDERS);
  const [statusFilter, setStatusFilter] = useState("All Statuses");
  const [supplierFilter, setSupplierFilter] = useState("Supplier: All");
  const [paymentFilter, setPaymentFilter] = useState("Payment: All");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [viewing, setViewing] = useState<PurchaseOrder | null>(null);
  const [emailing, setEmailing] = useState<PurchaseOrder | null>(null);
  const [action, setAction] = useState<ActionRequest | null>(null);
  const [share, setShare] = useState({ open: false, no: "PO-8821" });
  const [exportOpen, setExportOpen] = useState(false);
  const filters = useFilterDrawer(PO_FILTERS);
  const columns = useManagedColumns(COLUMNS);
  const toast = useToast();

  const matchesToolbar = (po: PurchaseOrder) =>
    (statusFilter === "All Statuses" || po.status === statusFilter) &&
    (supplierFilter === "Supplier: All" || po.supplier === supplierFilter) &&
    (paymentFilter === "Payment: All" || po.payment === paymentFilter);
  const visibleOrders = orders.filter((po) => matchesToolbar(po) && matchesDrawer(po, filters.applied));
  const draftCount = orders.filter((po) => matchesToolbar(po) && matchesDrawer(po, filters.values)).length;

  const table = useDataTable(visibleOrders, {
    cellText: (po, column) => cellText(po, COLUMNS[column - 1]?.key ?? "no"),
    rowText: (po) => COLUMNS.map((column) => cellText(po, column.key)).join("\n"),
    sortValue: (po, column) => {
      const key = COLUMNS[column - 1]?.key;
      if (key === "no") return Number(po.no.replace(/\D/g, ""));
      if (key === "items") return po.items;
      if (key === "amount") return po.amount;
      if (key === "delivery") return po.delivery;
      return undefined;
    },
  });
  usePrelineDropdowns(table.rows.map((po) => `${po.no}:${po.status}`).join());
  const selection = useRowSelection(
    table.rows.map((po) => po.no),
    orders.map((po) => po.no),
  );

  const applyAction = (kind: ActionKind, nos: string[]) => {
    const targets = new Set(nos);
    if (kind === "delete") {
      setOrders((current) => current.filter((po) => !targets.has(po.no)));
      return;
    }
    if (kind === "duplicate") {
      setOrders((current) => {
        let next = nextNumber(current);
        const copies = current
          .filter((po) => targets.has(po.no))
          .map((po) => ({
            ...po,
            no: `PO-${next++}`,
            status: "Pending Approval" as PoStatus,
            payment: "Unpaid" as const,
          }));
        return [...copies.reverse(), ...current];
      });
      return;
    }
    setOrders((current) =>
      current.map((po) => {
        if (!targets.has(po.no)) return po;
        if (kind === "approve") return po.status === "Pending Approval" ? { ...po, status: "Ordered" } : po;
        if (kind === "receive") return po.status === "Cancelled" ? po : { ...po, status: "Received" };
        return { ...po, status: "Cancelled" };
      }),
    );
  };

  const openAction = (kind: ActionKind, nos: string[], bulk = false) => {
    const { titleBulk, ...copy } = ACTIONS[kind];
    setAction({
      ...copy,
      title: bulk ? titleBulk : copy.title,
      message: bulk ? `This will apply to ${nos.length} selected item(s).` : copy.message,
      onConfirm: () => {
        applyAction(kind, nos);
        if (bulk) selection.clear();
      },
    });
  };

  const lastRowNo = table.rows[table.rows.length - 1]?.no;

  const renderCell = (po: PurchaseOrder, key: ColumnKey, cellStyle?: CSSProperties) => {
    switch (key) {
      case "no":
        return (
          <td key={key} style={cellStyle}>
            <button
              type="button"
              className="font-semibold hover:underline u-color-color-primary-600"
              onClick={() => setViewing(po)}
            >
              {po.no}
            </button>
          </td>
        );
      case "supplier":
        return (
          <td key={key} style={cellStyle}>
            {po.supplier}
          </td>
        );
      case "items":
        return (
          <td key={key} className="u-color-text-tertiary" style={cellStyle}>
            {itemsLabel(po.items)}
          </td>
        );
      case "amount":
        return (
          <td key={key} className="font-semibold" style={cellStyle}>
            {formatPoAmount(po.amount)}
          </td>
        );
      case "delivery":
        return (
          <td key={key} className="u-color-text-tertiary" style={cellStyle}>
            {formatDelivery(po.delivery)}
          </td>
        );
      case "status":
        return (
          <td key={key} style={cellStyle}>
            <span className={`badge-soft ${STATUS_BADGE[po.status].badge}`}>
              <i className={`${STATUS_BADGE[po.status].icon} text-[9px]`} />
              {po.status}
            </span>
          </td>
        );
      case "payment":
        return (
          <td key={key} style={cellStyle}>
            <span className={`badge-soft ${PAYMENT_BADGE[po.payment]}`}>{po.payment}</span>
          </td>
        );
    }
  };

  return (
    <>
      <Breadcrumb title="سفارش‌های خرید" />
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        {/* ============ Page Title ============ */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display font-bold text-[21px]">سفارش‌های خرید</h1>
            <p className="text-[12.5px] mt-1 u-color-text-tertiary">
              $842K in open purchase value · 12 day avg lead time
            </p>
          </div>
          <Link to={all_routes.purchaseOrderAdd} className="btn btn-primary !text-[12.5px]">
            <i className="icon-plus text-[13px]" />
            New Purchase Order
          </Link>
        </div>

        {/* ============ KPI Cards ============ */}
        <div className="surface-card !p-0 overflow-hidden">
          <div className="grid grid-cols-2 lg:grid-cols-5">
            <div className="p-4 lg:border-e u-border-color-border-subtle relative">
              <div className="flex items-center justify-between mb-3">
                <span className="icon-chip is-primary size-9">
                  <i className="icon-file-text text-[16px]" />
                </span>
                <span className="badge-soft badge-success !text-[10.5px]">
                  <i className="icon-arrow-up-right text-[9px]" />
                  6.4%
                </span>
              </div>
              <p className="text-[21px] font-display font-bold leading-none">38</p>
              <p className="text-[11.5px] mt-1.5 u-color-text-tertiary">Open POs</p>
              <div className="flex items-end gap-0.5 h-6 mt-3">
                <div className="flex-1 rounded-sm h-[45%] bg-[var(--color-primary-200)]" />
                <div className="flex-1 rounded-sm h-[55%] bg-[var(--color-primary-200)]" />
                <div className="flex-1 rounded-sm h-[50%] bg-[var(--color-primary-300)]" />
                <div className="flex-1 rounded-sm h-[70%] bg-[var(--color-primary-300)]" />
                <div className="flex-1 rounded-sm h-[65%] bg-[var(--color-primary-400)]" />
                <div className="flex-1 rounded-sm h-[85%] bg-[var(--color-primary-500)]" />
                <div className="flex-1 rounded-sm h-[100%] bg-[var(--color-primary-600)]" />
              </div>
            </div>
            <div className="p-4 xl:border-e u-border-color-border-subtle relative">
              <div className="flex items-center justify-between mb-3">
                <span className="icon-chip is-success size-9">
                  <i className="icon-badge-check text-[16px]" />
                </span>
                <span className="badge-soft badge-success !text-[10.5px]">
                  <i className="icon-arrow-up-right text-[9px]" />
                  11.2%
                </span>
              </div>
              <p className="text-[21px] font-display font-bold leading-none">214</p>
              <p className="text-[11.5px] mt-1.5 u-color-text-tertiary">تکمیل‌شده</p>
              <div className="flex items-end gap-0.5 h-6 mt-3">
                <div className="flex-1 rounded-sm h-[55%] bg-[var(--color-success-200)]" />
                <div className="flex-1 rounded-sm h-[62%] bg-[var(--color-success-200)]" />
                <div className="flex-1 rounded-sm h-[68%] bg-[var(--color-success-300)]" />
                <div className="flex-1 rounded-sm h-[75%] bg-[var(--color-success-400)]" />
                <div className="flex-1 rounded-sm h-[82%] bg-[var(--color-success-400)]" />
                <div className="flex-1 rounded-sm h-[92%] bg-[var(--color-success-500)]" />
                <div className="flex-1 rounded-sm h-[100%] bg-[var(--color-success-600)]" />
              </div>
            </div>
            <div className="p-4 lg:border-e u-border-color-border-subtle relative">
              <div className="flex items-center justify-between mb-3">
                <span className="icon-chip is-warning size-9">
                  <i className="icon-clock text-[16px]" />
                </span>
                <span className="badge-soft badge-danger !text-[10.5px]">
                  <i className="icon-arrow-down-right text-[9px]" />
                  2.1%
                </span>
              </div>
              <p className="text-[21px] font-display font-bold leading-none u-color-color-warning-600">9</p>
              <p className="text-[11.5px] mt-1.5 u-color-text-tertiary">Pending Approval</p>
              <div className="flex items-end gap-0.5 h-6 mt-3">
                <div className="flex-1 rounded-sm h-[45%] bg-[var(--color-warning-200)]" />
                <div className="flex-1 rounded-sm h-[65%] bg-[var(--color-warning-300)]" />
                <div className="flex-1 rounded-sm h-[52%] bg-[var(--color-warning-200)]" />
                <div className="flex-1 rounded-sm h-[85%] bg-[var(--color-warning-400)]" />
                <div className="flex-1 rounded-sm h-[72%] bg-[var(--color-warning-300)]" />
                <div className="flex-1 rounded-sm h-[62%] bg-[var(--color-warning-400)]" />
                <div className="flex-1 rounded-sm h-[100%] bg-[var(--color-warning-500)]" />
              </div>
            </div>
            <div className="p-4 xl:border-e u-border-color-border-subtle relative">
              <div className="flex items-center justify-between mb-3">
                <span className="icon-chip is-info size-9">
                  <i className="icon-dollar-sign text-[16px]" />
                </span>
                <span className="badge-soft badge-success !text-[10.5px]">
                  <i className="icon-arrow-up-right text-[9px]" />
                  8.9%
                </span>
              </div>
              <p className="text-[21px] font-display font-bold leading-none">$842K</p>
              <p className="text-[11.5px] mt-1.5 u-color-text-tertiary">Purchase Value</p>
              <div className="flex items-end gap-0.5 h-6 mt-3">
                <div className="flex-1 rounded-sm h-[50%] bg-[var(--color-info-200)]" />
                <div className="flex-1 rounded-sm h-[58%] bg-[var(--color-info-200)]" />
                <div className="flex-1 rounded-sm h-[66%] bg-[var(--color-info-300)]" />
                <div className="flex-1 rounded-sm h-[74%] bg-[var(--color-info-300)]" />
                <div className="flex-1 rounded-sm h-[82%] bg-[var(--color-info-400)]" />
                <div className="flex-1 rounded-sm h-[90%] bg-[var(--color-info-500)]" />
                <div className="flex-1 rounded-sm h-[100%] bg-[var(--color-info-600)]" />
              </div>
            </div>
            <div className="p-4 relative">
              <div className="flex items-center justify-between mb-3">
                <span className="icon-chip is-accent size-9">
                  <i className="icon-truck text-[16px]" />
                </span>
                <span className="badge-soft badge-success !text-[10.5px]">
                  <i className="icon-arrow-down-right text-[9px]" />
                  1.4d
                </span>
              </div>
              <p className="text-[21px] font-display font-bold leading-none">12 days</p>
              <p className="text-[11.5px] mt-1.5 u-color-text-tertiary">میانگین زمان تأمین</p>
              <div className="flex items-end gap-0.5 h-6 mt-3">
                <div className="flex-1 rounded-sm h-[100%] bg-[var(--color-accent-500)]" />
                <div className="flex-1 rounded-sm h-[92%] bg-[var(--color-accent-400)]" />
                <div className="flex-1 rounded-sm h-[88%] bg-[var(--color-accent-400)]" />
                <div className="flex-1 rounded-sm h-[78%] bg-[var(--color-accent-300)]" />
                <div className="flex-1 rounded-sm h-[70%] bg-[var(--color-accent-300)]" />
                <div className="flex-1 rounded-sm h-[62%] bg-[var(--color-accent-200)]" />
                <div className="flex-1 rounded-sm h-[55%] bg-[var(--color-accent-200)]" />
              </div>
            </div>
          </div>
        </div>

        {/* ============ Toolbar ============ */}
        <div className="surface-card p-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <Select
              aria-label="PO status"
              options={STATUS_OPTIONS}
              value={statusFilter}
              onChange={(value) => setStatusFilter(value ?? "All Statuses")}
            />
            <Select
              aria-label="تأمین‌کننده"
              options={SUPPLIER_OPTIONS}
              value={supplierFilter}
              onChange={(value) => setSupplierFilter(value ?? "Supplier: All")}
            />
            <Select
              aria-label="Payment status"
              options={PAYMENT_OPTIONS}
              value={paymentFilter}
              onChange={(value) => setPaymentFilter(value ?? "Payment: All")}
            />
            <DateRangePicker aria-label="بازهٔ زمانی" defaultValue={[new Date(2026, 6, 1), new Date(2026, 6, 20)]} />
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setDrawerOpen(true)}>
              <i className="icon-sliders-horizontal text-[13px]" />
              Filters
              {filters.appliedCount > 0 && (
                <span className="badge-soft badge-primary !text-[10px] !py-0 !px-1.5">{filters.appliedCount}</span>
              )}
            </button>
            <div className="hs-dropdown [--auto-close:outside] relative ms-auto">
              <button
                type="button"
                className="hs-dropdown-toggle btn btn-outline !text-[12.5px]"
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

        {/* ============ Bulk Actions Bar (shown while rows are selected) ============ */}
        <div className={`${selection.count > 0 ? "" : "hidden "}surface-card !p-3 u-border-color-color-primary-300`}>
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <p className="text-[12.5px] font-semibold">
              <span>{selection.count}</span> purchase orders selected
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                className="btn btn-outline !text-[12px] !py-1.5"
                onClick={() => openAction("approve", selection.selectedIds, true)}
              >
                <i className="icon-check text-[12px]" />
                تأیید
              </button>
              <button
                type="button"
                className="btn btn-outline !text-[12px] !py-1.5"
                onClick={() => openAction("receive", selection.selectedIds, true)}
              >
                <i className="icon-package-check text-[12px]" />
                Mark Received
              </button>
              <button
                type="button"
                className="btn btn-outline !text-[12px] !py-1.5"
                onClick={() => setExportOpen(true)}
              >
                <i className="icon-file-down text-[12px]" />
                خروجی
              </button>
              <button
                type="button"
                className="btn btn-outline !text-[12px] !py-1.5"
                onClick={() => openAction("cancel", selection.selectedIds, true)}
              >
                <i className="icon-x-circle text-[12px]" />
                انصراف
              </button>
              <button
                type="button"
                className="btn btn-outline !text-[12px] !py-1.5 u-color-color-danger-600_border-color-color-danger-200"
                onClick={() => openAction("delete", selection.selectedIds, true)}
              >
                <i className="icon-trash-2 text-[12px]" />
                حذف
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          {/* ============ Purchase Table ============ */}
          <div className="xl:col-span-12 surface-card !p-3.5 overflow-hidden">
            <div className="pb-3 flex items-center justify-between gap-3 flex-wrap">
              <h2 className="text-[15px] font-display font-bold">Purchase Order List</h2>
              <div className="flex items-center">
                <div>
                  <DataTableSearch value={table.search} onChange={table.setSearch} />
                </div>
              </div>
            </div>
            <div className="overflow-x-auto scroll-thin">
              <table className="datatable data-table w-full min-w-[900px]">
                <thead>
                  <tr>
                    <DataTableTh className="w-10" sort={table.sort} onSort={table.toggleSort}>
                      <SelectAllCheckbox
                        indeterminate={selection.someSelected}
                        aria-label="Select all purchase orders"
                        className="size-4 rounded u-accent-color-color-primary-600"
                        checked={selection.allSelected}
                        onChange={selection.toggleAll}
                      />
                    </DataTableTh>
                    {columns.visible.map((key) => (
                      <DataTableTh key={key} column={COLUMN_INDEX[key]} sort={table.sort} onSort={table.toggleSort}>
                        {COLUMNS[COLUMN_INDEX[key] - 1].label}
                      </DataTableTh>
                    ))}
                    <DataTableTh className="w-10" sort={table.sort} onSort={table.toggleSort} />
                  </tr>
                </thead>
                <tbody>
                  {table.rows.map((po) => {
                    const cellStyle = po.no === lastRowNo ? LAST_ROW_CELL_STYLE : undefined;
                    return (
                      <tr key={po.no}>
                        <td style={cellStyle}>
                          <input
                            type="checkbox"
                            aria-label={`Select ${po.no}`}
                            className="row-select size-4 rounded u-accent-color-color-primary-600"
                            checked={selection.isSelected(po.no)}
                            onChange={() => selection.toggle(po.no)}
                          />
                        </td>
                        {columns.visible.map((key) => renderCell(po, key, cellStyle))}
                        <td style={cellStyle}>
                          <div className="hs-dropdown [--placement:bottom-end] relative">
                            <button
                              type="button"
                              className="hs-dropdown-toggle header-icon-btn !size-8"
                              aria-haspopup="menu"
                              aria-expanded="false"
                              aria-label={`${po.no} actions`}
                            >
                              <i className="icon-more-vertical text-[14px]" />
                            </button>
                            <div
                              className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 hidden transition-[opacity,margin] duration mt-1 w-44 surface-card !p-1.5 z-50"
                              role="menu"
                              aria-orientation="vertical"
                            >
                              <button type="button" className={MENU_ITEM} onClick={() => setViewing(po)}>
                                <i className="icon-eye text-[13px]" />
                                مشاهده
                              </button>
                              <Link
                                to={`${all_routes.purchaseOrderEdit}?po=${po.no}`}
                                className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
                              >
                                <i className="icon-pencil text-[13px]" />
                                ویرایش
                              </Link>
                              <button
                                type="button"
                                className={MENU_ITEM}
                                onClick={() => openAction("approve", [po.no])}
                              >
                                <i className="icon-check text-[13px]" />
                                تأیید
                              </button>
                              <button
                                type="button"
                                className={MENU_ITEM}
                                onClick={() => openAction("receive", [po.no])}
                              >
                                <i className="icon-package-check text-[13px]" />
                                Mark Received
                              </button>
                              <button type="button" className={MENU_ITEM} onClick={() => window.print()}>
                                <i className="icon-printer text-[13px]" />
                                چاپ
                              </button>
                              <button type="button" className={MENU_ITEM} onClick={() => setEmailing(po)}>
                                <i className="icon-mail text-[13px]" />
                                Email Supplier
                              </button>
                              <button
                                type="button"
                                className={MENU_ITEM}
                                onClick={() => setShare({ open: true, no: po.no })}
                              >
                                <i className="icon-share-2 text-[13px]" />
                                اشتراک‌گذاری
                              </button>
                              <button
                                type="button"
                                className={MENU_ITEM}
                                onClick={() => openAction("duplicate", [po.no])}
                              >
                                <i className="icon-copy text-[13px]" />
                                تکثیر
                              </button>
                              <div className="h-px my-1 u-background-border-subtle" />
                              <button
                                type="button"
                                className={`${MENU_ITEM} u-color-color-danger-600`}
                                onClick={() => openAction("delete", [po.no])}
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
            {/* DataTables Controls */}
            <div className="grid grid-cols-12 gap-2 p-3.5 border-t u-border-color-border-subtle">
              <div className="sm:col-span-6 col-span-12">
                <div className="flex justify-center sm:block">
                  <DataTableLength value={table.pageSize} onChange={table.setPageSize} />
                </div>
              </div>
              <div className="sm:col-span-6 col-span-12 flex items-center sm:justify-end justify-center">
                <div className="flex justify-center sm:block">
                  <DataTablePagination page={table.page} totalPages={table.totalPages} onChange={table.setPage} />
                </div>
              </div>
              <div className="hidden">{table.info}</div>
            </div>
          </div>
        </div>
      </main>

      <PurchaseOrdersFilterDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        filters={filters}
        resultCount={draftCount}
      />
      <PoDetailModal po={viewing} onClose={() => setViewing(null)} />
      <PoEmailModal
        po={emailing}
        onClose={() => setEmailing(null)}
        onSend={(to) => {
          setEmailing(null);
          toast.show(`Email sent to ${to}`);
        }}
      />
      <ActionModal
        request={action}
        onClose={() => setAction(null)}
        selectOptions={["Nova Components Ltd", "Cedarline Textiles", "Solstice Electronics"]}
      />
      <ShareModal
        open={share.open}
        onClose={() => setShare((current) => ({ ...current, open: false }))}
        title="Share Purchase Order"
        link={`https://dreamsadmin-store.com/purchase-orders/${share.no}`}
      />
      <ExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        entity="Purchase Orders"
        selectedCount={selection.count}
      />
      <Toast message={toast.message} />
    </>
  );
};

export default PurchaseOrders;
