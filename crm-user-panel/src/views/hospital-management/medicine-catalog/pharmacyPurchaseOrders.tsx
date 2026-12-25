import { useState } from "react";
import Select from "../../../components/select/Select";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import DateRangeButton from "../../../components/date-range-picker/DateRangeButton";
import { matchesGroup, matchesRange, matchesSelect, useFilterDrawer } from "../../../components/filter-drawer/useFilterDrawer";
import ExportModal from "../../../components/import-export/ExportModal";
import ActionModal, { type ActionRequest } from "../../../components/modal/ActionModal";
import { usePrelineDropdowns } from "../../../hooks/usePrelineDropdowns";
import { useRowSelection } from "../../../hooks/useRowSelection";
import { all_routes } from "../../../routes/all_routes";
import { formatAmount, PO_FILTERS, PURCHASE_ORDERS, SUPPLIERS, type PurchaseOrder } from "./pharmacyPurchaseOrdersData";
import { PharmacyPurchaseOrdersFilterDrawer } from "./pharmacyPurchaseOrdersModal";

const RECEIVE_TITLE = "Mark purchase order as received?";
const RECEIVE_TITLE_BULK = "Mark purchase orders as received?";
const RECEIVE_MESSAGE = "Inventory will be updated once this order is marked received.";
const CANCEL_TITLE = "Cancel purchase order?";
const CANCEL_TITLE_BULK = "Cancel purchase orders?";
const CANCEL_MESSAGE = "The supplier will be notified and this purchase order will be marked cancelled.";
const DELETE_TITLE = "Delete purchase order?";
const DELETE_TITLE_BULK = "Delete purchase orders?";
const DELETE_MESSAGE = "This action cannot be undone. The purchase order will be permanently removed.";

const PharmacyPurchaseOrders = () => {
  const [orders, setOrders] = useState<PurchaseOrder[]>(PURCHASE_ORDERS);
  const [supplierFilter, setSupplierFilter] = useState("All Suppliers");
  const [statusFilter, setStatusFilter] = useState("All Statuses");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [action, setAction] = useState<ActionRequest | null>(null);
  const filters = useFilterDrawer(PO_FILTERS);

  const matchesToolbar = (po: PurchaseOrder) =>
    (supplierFilter === "All Suppliers" || po.supplier === supplierFilter) &&
    (statusFilter === "All Statuses" || po.status === statusFilter);

  const matchesDrawer = (po: PurchaseOrder, values: typeof filters.values | null) =>
    !values ||
    (matchesGroup(values.checks.Status, po.status) &&
      matchesSelect(values.selects.supplier, "All Suppliers", po.supplier) &&
      matchesRange(values.ranges.amount, po.amount, PO_FILTERS.ranges!.amount) &&
      matchesGroup(values.tags, po.category));

  const visibleOrders = orders.filter((po) => matchesToolbar(po) && matchesDrawer(po, filters.applied));
  const draftCount = orders.filter((po) => matchesToolbar(po) && matchesDrawer(po, filters.values)).length;
  const selection = useRowSelection(visibleOrders.map((po) => po.id));

  usePrelineDropdowns(visibleOrders.map((po) => po.id).join());

  const askMarkReceived = (po: PurchaseOrder) =>
    setAction({
      title: RECEIVE_TITLE,
      message: RECEIVE_MESSAGE,
      icon: "icon-package-check",
      bg: "var(--color-success-100)",
      color: "var(--color-success-700)",
      confirmBg: "var(--color-success-600)",
      confirmLabel: "Mark Received",
      onConfirm: () =>
        setOrders((current) => current.map((item) => (item.id === po.id ? { ...item, status: "Received", statusBadgeClass: "badge-success", showEdit: false, showMarkReceived: false, showCancel: false } : item))),
    });

  const askCancel = (po: PurchaseOrder) =>
    setAction({
      title: CANCEL_TITLE,
      message: CANCEL_MESSAGE,
      icon: "icon-x-circle",
      bg: "var(--color-warning-100)",
      color: "var(--color-warning-700)",
      confirmBg: "var(--color-warning-600)",
      confirmLabel: "Cancel PO",
      onConfirm: () =>
        setOrders((current) => current.map((item) => (item.id === po.id ? { ...item, status: "Cancelled", statusBadgeClass: "badge-danger", showEdit: false, showMarkReceived: false, showCancel: false } : item))),
    });

  const askDelete = (po: PurchaseOrder) =>
    setAction({
      title: DELETE_TITLE,
      message: DELETE_MESSAGE,
      icon: "icon-trash-2",
      bg: "var(--color-danger-100)",
      color: "var(--color-danger-700)",
      confirmBg: "var(--color-danger-600)",
      confirmLabel: "Delete",
      onConfirm: () => setOrders((current) => current.filter((item) => item.id !== po.id)),
    });

  const askBulkMarkReceived = () =>
    setAction({
      title: RECEIVE_TITLE_BULK,
      message: RECEIVE_MESSAGE,
      icon: "icon-package-check",
      bg: "var(--color-success-100)",
      color: "var(--color-success-700)",
      confirmBg: "var(--color-success-600)",
      confirmLabel: "Mark Received",
      onConfirm: () => {
        const ids = new Set(selection.selectedIds);
        setOrders((current) =>
          current.map((item) =>
            ids.has(item.id)
              ? { ...item, status: "Received", statusBadgeClass: "badge-success", showEdit: false, showMarkReceived: false, showCancel: false }
              : item,
          ),
        );
        selection.clear();
      },
    });

  const askBulkCancel = () =>
    setAction({
      title: CANCEL_TITLE_BULK,
      message: CANCEL_MESSAGE,
      icon: "icon-x-circle",
      bg: "var(--color-warning-100)",
      color: "var(--color-warning-700)",
      confirmBg: "var(--color-warning-600)",
      confirmLabel: "Cancel PO",
      onConfirm: () => {
        const ids = new Set(selection.selectedIds);
        setOrders((current) =>
          current.map((item) =>
            ids.has(item.id)
              ? { ...item, status: "Cancelled", statusBadgeClass: "badge-danger", showEdit: false, showMarkReceived: false, showCancel: false }
              : item,
          ),
        );
        selection.clear();
      },
    });

  const askBulkDelete = () =>
    setAction({
      title: DELETE_TITLE_BULK,
      message: DELETE_MESSAGE,
      icon: "icon-trash-2",
      bg: "var(--color-danger-100)",
      color: "var(--color-danger-700)",
      confirmBg: "var(--color-danger-600)",
      confirmLabel: "Delete",
      onConfirm: () => {
        const ids = new Set(selection.selectedIds);
        setOrders((current) => current.filter((item) => !ids.has(item.id)));
        selection.clear();
      },
    });

  const orderRowMenu = (po: PurchaseOrder) => (
    <div className="hs-dropdown [--placement:bottom-end] relative">
      <button
        type="button"
        className="hs-dropdown-toggle header-icon-btn !size-8"
        aria-haspopup="menu"
        aria-expanded="false"
        aria-label="گزینه‌های بیشتر"
      >
        <i className="icon-more-vertical text-[15px]" />
      </button>
      <div
        className="hidden hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 transition-[opacity,margin] duration mt-1 w-44 surface-card !p-1.5 z-50"
        role="menu"
        aria-orientation="vertical"
      >
        <Link
          to={all_routes.pharmacyPurchaseOrderView}
          className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
        >
          <i className="icon-eye text-[13px]" />
          مشاهده
        </Link>
        {po.showEdit && (
          <Link
            to={all_routes.pharmacyPurchaseOrderAdd}
            className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
          >
            <i className="icon-pencil text-[13px]" />
            ویرایش
          </Link>
        )}
        {po.showMarkReceived && (
          <button
            type="button"
            className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start"
            onClick={() => askMarkReceived(po)}
          >
            <i className="icon-package-check text-[13px]" />
            Mark Received
          </button>
        )}
        {po.showPrint && (
          <button
            type="button"
            className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start"
            onClick={() => window.print()}
          >
            <i className="icon-printer text-[13px]" />
            چاپ
          </button>
        )}
        <div className="h-px my-1 u-background-border-subtle" />
        {po.showCancel && (
          <button
            type="button"
            className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start"
            onClick={() => askCancel(po)}
          >
            <i className="icon-x-circle text-[13px]" />
            Cancel PO
          </button>
        )}
        <button
          type="button"
          className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start u-color-color-danger-600"
          onClick={() => askDelete(po)}
        >
          <i className="icon-trash-2 text-[13px]" />
          حذف
        </button>
      </div>
    </div>
  );

  return (
    <>
      <Breadcrumb title="سفارش‌های خرید" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link to={all_routes.medicineCatalog} className="header-icon-btn" aria-label="بازگشت">
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">سفارش‌های خرید</h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                Restocking orders sent to pharmacy suppliers
              </p>
            </div>
          </div>
          <Link to={all_routes.pharmacyPurchaseOrderAdd} className="btn btn-primary !text-[12.5px]">
            <i className="icon-plus text-[13px]" />
            New Purchase Order
          </Link>
        </div>
        {/* ============ Toolbar ============ */}
        <div className="surface-card p-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <Select
              options={[
                { value: "All Suppliers", label: "All Suppliers" },
                ...SUPPLIERS.map((supplier) => ({ value: supplier, label: supplier })),
              ]}
              value={supplierFilter}
              onChange={(value) => setSupplierFilter(value ?? "")}
            />
            <Select
              options={[
                { value: "All Statuses", label: "All Statuses" },
                { value: "Awaiting Delivery", label: "Awaiting Delivery" },
                { value: "Received", label: "Received" },
                { value: "Cancelled", label: "Cancelled" },
              ]}
              value={statusFilter}
              onChange={(value) => setStatusFilter(value ?? "")}
            />
            <DateRangeButton label="Jul 1 – Jul 20" />
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => setDrawerOpen(true)}
            >
              <i className="icon-sliders-horizontal text-[13px]" />
              Filters
              {filters.appliedCount > 0 && (
                <span className="badge-soft badge-primary !text-[10px] !py-0 !px-1.5">
                  {filters.appliedCount}
                </span>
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
                <div
                  className="max-h-72 overflow-y-auto scroll-thin space-y-0.5"
                  id="manageColumnsList"
                >
                  {["PO #", "Supplier", "Items", "Total", "Status"].map((column, index) => (
                    <div
                      key={column}
                      className="flex items-center gap-2 px-2 py-1.5 rounded-md text-[12.5px] font-medium cursor-pointer hover:bg-[var(--surface-sunken)]"
                      data-column-index={index + 1}
                    >
                      <i className="icon-grip-vertical text-[12px] cursor-grab u-color-text-tertiary" />
                      <span className="flex-1">{column}</span>
                      <label className="toggle-switch">
                        <input
                          type="checkbox"
                          defaultChecked
                          className="column-toggle"
                        />
                        <span className="toggle-track" />
                        <span className="toggle-thumb" />
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* ============ Bulk Actions Bar (hidden until rows selected) ============ */}
        <div
          className={`${selection.count > 0 ? "" : "hidden "}surface-card !p-3 u-border-color-color-primary-300`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <p className="text-[12.5px] font-semibold">
              <span>{selection.count}</span> purchase orders selected
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                className="btn btn-outline !text-[12px] !py-1.5"
                onClick={askBulkMarkReceived}
              >
                <i className="icon-package-check text-[12px]" />
                Mark Received
              </button>
              <button
                type="button"
                className="btn btn-outline !text-[12px] !py-1.5"
                onClick={() => window.print()}
              >
                <i className="icon-printer text-[12px]" />
                چاپ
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
                onClick={askBulkCancel}
              >
                <i className="icon-x-circle text-[12px]" />
                انصراف
              </button>
              <button
                type="button"
                className="btn btn-outline !text-[12px] !py-1.5 u-color-color-danger-600_border-color-color-danger-200"
                onClick={askBulkDelete}
              >
                <i className="icon-trash-2 text-[12px]" />
                حذف
              </button>
            </div>
          </div>
        </div>
        {/* ============ Data Table ============ */}
        <div className="surface-card !p-3.5 overflow-hidden">
          <div className="pb-3 flex items-center justify-between gap-3 flex-wrap">
            <h2 className="text-[15px] font-display font-bold">
              Purchase Order List
            </h2>
            <div className="flex items-center">
              <div id="tablesearch" />
            </div>
          </div>
          <div className="overflow-x-auto scroll-thin">
            <table className="datatable data-table w-full min-w-[900px]">
              <thead>
                <tr>
                  <th className="w-10 no-sort" scope="col">
                    <input
                      type="checkbox"
                      id="selectAll"
                      className="size-4 rounded u-accent-color-color-primary-600"
                      checked={selection.allSelected}
                      ref={(element) => {
                        if (element) element.indeterminate = selection.someSelected;
                      }}
                      onChange={selection.toggleAll}
                    />
                  </th>
                  <th scope="col">PO #</th>
                  <th scope="col">تأمین‌کننده</th>
                  <th scope="col">موارد</th>
                  <th scope="col">مجموع</th>
                  <th scope="col">وضعیت</th>
                  <th className="w-10 no-sort" scope="col" />
                </tr>
              </thead>
              <tbody id="poTableBody">
                {visibleOrders.map((po) => (
                  <tr key={po.id}>
                    <td>
                      <input
                        type="checkbox"
                        className="row-select size-4 rounded u-accent-color-color-primary-600"
                        checked={selection.isSelected(po.id)}
                        onChange={() => selection.toggle(po.id)}
                      />
                    </td>
                    <td className="font-semibold">
                      <Link
                        to={all_routes.pharmacyPurchaseOrderView}
                        className="hover:underline u-color-color-primary-600"
                      >
                        {po.id}
                      </Link>
                    </td>
                    <td className="u-color-text-tertiary">{po.supplier}</td>
                    <td className="u-color-text-tertiary">{po.itemsLabel}</td>
                    <td>{formatAmount(po.amount)}</td>
                    <td>
                      <span className={`badge-soft ${po.statusBadgeClass}`}>{po.status}</span>
                    </td>
                    <td>{orderRowMenu(po)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* DataTables Controls */}
          <div className="grid grid-cols-12 gap-2 p-3.5 border-t u-border-color-border-subtle">
            <div className="sm:col-span-6 col-span-12">
              <div id="tablelength" className="flex justify-center sm:block" />
            </div>
            <div className="sm:col-span-6 col-span-12 flex items-center sm:justify-end justify-center">
              <div id="tablepage" className="flex justify-center sm:block" />
            </div>
            <div id="tableinfo" className="hidden" />
          </div>
        </div>
      </main>

      <ActionModal request={action} onClose={() => setAction(null)} selectOptions={SUPPLIERS} />
      <ExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        entity="Purchase Orders"
        selectedCount={selection.count}
      />
      <PharmacyPurchaseOrdersFilterDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        filters={filters}
        resultCount={draftCount}
      />
    </>
  );
};

export default PharmacyPurchaseOrders;
