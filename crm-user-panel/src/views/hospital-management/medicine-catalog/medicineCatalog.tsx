import { useState } from "react";
import Select from "../../../components/select/Select";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { matchesGroup, matchesSelect, useFilterDrawer } from "../../../components/filter-drawer/useFilterDrawer";
import ExportModal from "../../../components/import-export/ExportModal";
import ActionModal, { type ActionRequest } from "../../../components/modal/ActionModal";
import { usePrelineDropdowns } from "../../../hooks/usePrelineDropdowns";
import { useRowSelection } from "../../../hooks/useRowSelection";
import { all_routes } from "../../../routes/all_routes";
import { MEDICINE_CATEGORIES, MEDICINE_FILTERS, MEDICINES, type Medicine } from "./medicineCatalogData";
import { MedicineCatalogFilterDrawer } from "./medicineCatalogModal";

const REORDER_TITLE = "Reorder this medicine?";
const REORDER_TITLE_BULK = "Reorder selected medicines?";
const REORDER_MESSAGE = "A purchase order will be created with your default supplier and reorder quantity.";
const DELETE_TITLE = "Delete this medicine?";
const DELETE_TITLE_BULK = "Delete selected medicines?";
const DELETE_MESSAGE = "This action cannot be undone. The medicine record will be permanently removed from the catalog.";

const MedicineCatalog = () => {
  const [medicines, setMedicines] = useState<Medicine[]>(MEDICINES);
  const [categoryFilter, setCategoryFilter] = useState("All Categories");
  const [statusFilter, setStatusFilter] = useState("All Statuses");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [action, setAction] = useState<ActionRequest | null>(null);
  const filters = useFilterDrawer(MEDICINE_FILTERS);

  const matchesToolbar = (medicine: Medicine) =>
    (categoryFilter === "All Categories" || medicine.category === categoryFilter) &&
    (statusFilter === "All Statuses" || medicine.statusLabel === statusFilter);

  const matchesDrawer = (medicine: Medicine, values: typeof filters.values | null) =>
    !values ||
    (matchesGroup(values.checks.Status, medicine.statusLabel) &&
      matchesSelect(values.selects.category, "All Categories", medicine.category));

  const visibleMedicines = medicines.filter((medicine) => matchesToolbar(medicine) && matchesDrawer(medicine, filters.applied));
  const draftCount = medicines.filter((medicine) => matchesToolbar(medicine) && matchesDrawer(medicine, filters.values)).length;
  const selection = useRowSelection(visibleMedicines.map((medicine) => medicine.id));

  usePrelineDropdowns(visibleMedicines.map((medicine) => medicine.id).join());

  const askReorder = () =>
    setAction({
      title: REORDER_TITLE,
      message: REORDER_MESSAGE,
      icon: "icon-repeat",
      bg: "var(--color-primary-100)",
      color: "var(--color-primary-700)",
      confirmBg: "var(--color-primary-600)",
      confirmLabel: "Reorder",
      onConfirm: () => {},
    });

  const askDelete = (medicine: Medicine) =>
    setAction({
      title: DELETE_TITLE,
      message: DELETE_MESSAGE,
      icon: "icon-trash-2",
      bg: "var(--color-danger-100)",
      color: "var(--color-danger-700)",
      confirmBg: "var(--color-danger-600)",
      confirmLabel: "Delete",
      onConfirm: () => setMedicines((current) => current.filter((item) => item.id !== medicine.id)),
    });

  const askBulkReorder = () =>
    setAction({
      title: REORDER_TITLE_BULK,
      message: REORDER_MESSAGE,
      icon: "icon-repeat",
      bg: "var(--color-primary-100)",
      color: "var(--color-primary-700)",
      confirmBg: "var(--color-primary-600)",
      confirmLabel: "Reorder",
      onConfirm: () => selection.clear(),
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
        setMedicines((current) => current.filter((item) => !ids.has(item.id)));
        selection.clear();
      },
    });

  const medicineRowMenu = (medicine: Medicine) => (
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
        className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 transition-[opacity,margin] duration hidden mt-1 w-44 surface-card !p-1.5 z-50"
        role="menu"
        aria-orientation="vertical"
      >
        <Link
          to={all_routes.medicineAdd}
          className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
        >
          <i className="icon-eye text-[13px]" />
          مشاهده
        </Link>
        <Link
          to={all_routes.medicineAdd}
          className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
        >
          <i className="icon-edit text-[13px]" />
          ویرایش
        </Link>
        <button
          type="button"
          className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start"
          onClick={askReorder}
        >
          <i className="icon-repeat text-[13px]" />
          Reorder
        </button>
        <div className="h-px my-1 u-background-border-subtle" />
        <button
          type="button"
          className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start u-color-color-danger-600"
          onClick={() => askDelete(medicine)}
        >
          <i className="icon-trash-2 text-[13px]" />
          حذف
        </button>
      </div>
    </div>
  );

  return (
    <>
      <Breadcrumb title="داروخانه" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display font-bold text-[19px]">Medicine Catalog</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              1,240 medications on record
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link to={all_routes.pharmacyInventory} className="btn btn-outline !text-[12.5px]">
              <i className="icon-package text-[13px]" />
              موجودی
            </Link>
            <Link to={all_routes.pharmacyPurchaseOrders} className="btn btn-outline !text-[12.5px]">
              <i className="icon-file-text text-[13px]" />
              سفارش‌های خرید
            </Link>
            <Link to={all_routes.medicineAdd} className="btn btn-primary !text-[12.5px]">
              <i className="icon-plus text-[13px]" />
              Add Medicine
            </Link>
          </div>
        </div>
        {/* ============ Stats Strip ============ */}
        <div className="surface-card !p-0 overflow-hidden">
          <div className="grid grid-cols-2 lg:grid-cols-4">
            <div className="relative p-4 lg:p-5 u-border-color-border-subtle sm:border-e lg:border-e last:border-e-0">
              <div className="flex items-start justify-between">
                <span className="icon-chip is-primary size-10">
                  <i className="icon-pill text-[17px]" />
                </span>
              </div>
              <p className="text-[21px] font-display font-bold leading-none mt-3.5">
                1,240
              </p>
              <p className="text-[11.5px] mt-1.5 u-color-text-tertiary">
                Total Medicines
              </p>
            </div>
            <div className="relative p-4 lg:p-5 u-border-color-border-subtle sm:border-e-0 lg:border-e last:border-e-0">
              <div className="flex items-start justify-between">
                <span className="icon-chip is-success size-10">
                  <i className="icon-badge-check text-[17px]" />
                </span>
              </div>
              <p className="text-[21px] font-display font-bold leading-none mt-3.5">
                1,124
              </p>
              <p className="text-[11.5px] mt-1.5 u-color-text-tertiary">موجود</p>
            </div>
            <div className="relative p-4 lg:p-5 u-border-color-border-subtle sm:border-e lg:border-e last:border-e-0">
              <div className="flex items-start justify-between">
                <span className="icon-chip is-warning size-10">
                  <i className="icon-alert-triangle text-[17px]" />
                </span>
              </div>
              <p className="text-[21px] font-display font-bold leading-none mt-3.5">
                98
              </p>
              <p className="text-[11.5px] mt-1.5 u-color-text-tertiary">موجودی کم</p>
            </div>
            <div className="relative p-4 lg:p-5">
              <div className="flex items-start justify-between">
                <span className="icon-chip is-danger size-10">
                  <i className="icon-package-x text-[17px]" />
                </span>
              </div>
              <p className="text-[21px] font-display font-bold leading-none mt-3.5">
                18
              </p>
              <p className="text-[11.5px] mt-1.5 u-color-text-tertiary">
                ناموجود
              </p>
            </div>
          </div>
        </div>
        {/* ============ Toolbar ============ */}
        <div className="surface-card p-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <Select
              options={[
                { value: "All Categories", label: "All Categories" },
                ...MEDICINE_CATEGORIES.map((category) => ({ value: category, label: category })),
              ]}
              value={categoryFilter}
              onChange={(value) => setCategoryFilter(value ?? "")}
            />
            <Select
              options={[
                { value: "All Statuses", label: "All Statuses" },
                { value: "In Stock", label: "In Stock" },
                { value: "Low Stock", label: "Low Stock" },
                { value: "Out of Stock", label: "Out of Stock" },
              ]}
              value={statusFilter}
              onChange={(value) => setStatusFilter(value ?? "")}
            />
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
                  {["Medicine", "Category", "Stock", "Unit Price", "Status"].map((column, index) => (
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
              <span>{selection.count}</span> medicines selected
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                className="btn btn-outline !text-[12px] !py-1.5"
                onClick={askBulkReorder}
              >
                <i className="icon-repeat text-[12px]" />
                Reorder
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
            <h2 className="text-[15px] font-display font-bold">Medicine List</h2>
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
                  <th scope="col">Medicine</th>
                  <th scope="col">دسته‌بندی</th>
                  <th scope="col">موجودی</th>
                  <th scope="col">قیمت واحد</th>
                  <th scope="col">وضعیت</th>
                  <th className="w-10 no-sort" scope="col" />
                </tr>
              </thead>
              <tbody id="medicineTableBody">
                {visibleMedicines.map((medicine) => (
                  <tr key={medicine.id}>
                    <td>
                      <input
                        type="checkbox"
                        className="row-select size-4 rounded u-accent-color-color-primary-600"
                        checked={selection.isSelected(medicine.id)}
                        onChange={() => selection.toggle(medicine.id)}
                      />
                    </td>
                    <td>
                      <span className="flex items-center gap-2.5">
                        <span className={`icon-chip ${medicine.chipVariant} size-9 shrink-0`}>
                          <i className={`${medicine.iconClass} text-[15px]`} />
                        </span>
                        <span className="min-w-0">
                          <span className="block font-medium truncate">
                            {medicine.name}
                          </span>
                          <span className="text-[10.5px] u-color-text-tertiary">
                            {medicine.subtitle}
                          </span>
                        </span>
                      </span>
                    </td>
                    <td className="u-color-text-tertiary">{medicine.category}</td>
                    <td className="u-color-text-tertiary">{medicine.stockDisplay}</td>
                    <td>{medicine.unitPrice}</td>
                    <td>
                      <span className={`badge-soft ${medicine.statusBadgeClass}`}>{medicine.statusLabel}</span>
                    </td>
                    <td>{medicineRowMenu(medicine)}</td>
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

      <ActionModal request={action} onClose={() => setAction(null)} />
      <ExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        entity="Medicines"
        selectedCount={selection.count}
      />
      <MedicineCatalogFilterDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        filters={filters}
        resultCount={draftCount}
      />
    </>
  );
};

export default MedicineCatalog;
