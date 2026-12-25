import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import SelectAllCheckbox from "../../../components/data-table/SelectAllCheckbox";
import ImageWithBasePath from "../../../components/image-with-base-path";
import ExportModal from "../../../components/import-export/ExportModal";
import ConfirmDeleteModal, {
  type DeleteRequest,
} from "../../../components/modal/ConfirmDeleteModal";
import SuccessModal, {
  type SuccessNotice,
} from "../../../components/modal/SuccessModal";
import Select from "../../../components/select/Select";
import { usePrelineDropdowns } from "../../../hooks/usePrelineDropdowns";
import { useRowSelection } from "../../../hooks/useRowSelection";
import { all_routes } from "../../../routes/all_routes";
import {
  DEPARTMENTS,
  EMPLOYEES,
  EMPTY_EMPLOYEE_FILTERS,
  STATUSES,
  SUMMARY,
  type Employee,
  type EmployeeFilters,
} from "./employeesData";
import {
  DeleteEmployeeModal,
  EmployeesFilterDrawer,
} from "./employeesListModal";

const MENU_LINK =
  "flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]";
const MENU_ITEM = `w-full ${MENU_LINK} text-start`;

const EmployeesList = () => {
  const [employees, setEmployees] = useState(EMPLOYEES);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("all");
  const [status, setStatus] = useState("all");
  const [filters, setFilters] = useState<EmployeeFilters>(
    EMPTY_EMPLOYEE_FILTERS,
  );
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [deleting, setDeleting] = useState<Employee | null>(null);
  const [bulkDelete, setBulkDelete] = useState<DeleteRequest | null>(null);
  const [notice, setNotice] = useState<SuccessNotice | null>(null);

  const query = search.trim().toLowerCase();
  const visible = employees.filter(
    (employee) =>
      (!query || employee.search.includes(query)) &&
      (department === "all" || employee.department === department) &&
      (status === "all" || employee.status === status),
  );

  usePrelineDropdowns(visible.map((employee) => employee.name).join());
  const selection = useRowSelection(
    visible.map((employee) => employee.name),
    employees.map((employee) => employee.name),
  );

  const removeEmployees = (names: string[]) =>
    setEmployees((current) =>
      current.filter((employee) => !names.includes(employee.name)),
    );

  return (
    <>
      <Breadcrumb title="کارکنان" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display font-bold text-[19px]">کارکنان</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              248 employees across 8 departments
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => setExportOpen(true)}
            >
              <i className="icon-download text-[13px]" />
              خروجی
            </button>
            <Link
              to={all_routes.employeeAdd}
              className="btn btn-primary !text-[12.5px]"
            >
              <i className="icon-plus text-[13px]" />
              Add Employee
            </Link>
          </div>
        </div>

        {/* ============ Summary Strip ============ */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          {SUMMARY.map((card) => (
            <div
              key={card.label}
              className="surface-card p-4 flex items-center gap-3"
            >
              <span className={`icon-chip ${card.chip} size-9 shrink-0`}>
                <i className={`${card.icon} text-[16px]`} />
              </span>
              <div>
                <p className="text-[11px] u-color-text-tertiary">
                  {card.label}
                </p>
                <p
                  className={`text-[17px] font-display font-bold mt-0.5 ${card.valueClass}`}
                >
                  {card.value}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="surface-card p-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 min-w-[200px]">
              <i className="icon-search absolute top-1/2 -translate-y-1/2 start-3 text-[14px] u-color-text-tertiary" />
              <input
                type="text"
                placeholder="Search employees…"
                className="w-full ps-9 pe-3 py-2 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                aria-label="Search employees"
              />
            </div>
            <Select
              aria-label="واحد"
              options={DEPARTMENTS}
              value={department}
              onChange={(value) => setDepartment(value ?? "all")}
            />
            <Select
              aria-label="وضعیت"
              options={STATUSES}
              value={status}
              onChange={(value) => setStatus(value ?? "all")}
            />
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => setDrawerOpen(true)}
            >
              <i className="icon-sliders-horizontal text-[13px]" />
              فیلترها
            </button>
            <label className="flex items-center gap-2 text-[12px] font-medium ms-auto shrink-0 cursor-pointer">
              <SelectAllCheckbox
                indeterminate={selection.someSelected}
                checked={selection.allSelected}
                onChange={selection.toggleAll}
                className="size-4 rounded u-accent-color-color-primary-600"
              />
              انتخاب همه
            </label>
          </div>
        </div>

        {selection.count > 0 && (
          <div className="surface-card !p-3 u-border-color-color-primary-300">
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <p className="text-[12.5px] font-semibold">
                {selection.count} employees selected
              </p>
              <div className="flex items-center gap-2">
                <Link
                  to={all_routes.email}
                  className="btn btn-outline !text-[12px] !py-1.5"
                >
                  <i className="icon-mail text-[12px]" />
                  ایمیل
                </Link>
                <button
                  type="button"
                  className="btn btn-outline !text-[12px] !py-1.5 u-color-color-danger-600_border-color-color-danger-200"
                  onClick={() =>
                    setBulkDelete({
                      title: "Delete Selected Employees?",
                      message:
                        "This will permanently remove the selected employees from the directory. This action cannot be undone.",
                      onConfirm: () => {
                        removeEmployees(selection.selectedIds);
                        selection.clear();
                      },
                    })
                  }
                >
                  <i className="icon-trash-2 text-[12px]" />
                  حذف
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ============ Employee Grid ============ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {visible.map((employee) => (
            <div key={employee.name} className="surface-card p-4 relative">
              <div className="flex items-start justify-between mb-3">
                <input
                  type="checkbox"
                  className="size-4 rounded u-accent-color-color-primary-600 mt-1"
                  aria-label={`Select ${employee.name}`}
                  checked={selection.isSelected(employee.name)}
                  onChange={() => selection.toggle(employee.name)}
                />
                <div className="hs-dropdown [--placement:bottom-end] relative">
                  <button
                    aria-expanded="false"
                    aria-haspopup="menu"
                    type="button"
                    className="hs-dropdown-toggle header-icon-btn !size-7"
                    aria-label="گزینه‌های بیشتر"
                  >
                    <i className="icon-more-vertical text-[14px]" />
                  </button>
                  <div
                    className="hidden mt-1 w-44 surface-card !p-1.5 z-50 hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 transition-[opacity,margin] duration"
                    role="menu"
                    aria-orientation="vertical"
                  >
                    <Link to={all_routes.employeeDetails} className={MENU_LINK}>
                      <i className="icon-eye text-[13px]" />
                      مشاهده
                    </Link>
                    <Link to={all_routes.employeeEdit} className={MENU_LINK}>
                      <i className="icon-edit text-[13px]" />
                      ویرایش
                    </Link>
                    <Link
                      to={all_routes.employeeDocuments}
                      className={MENU_LINK}
                    >
                      <i className="icon-file-text text-[13px]" />
                      اسناد
                    </Link>
                    <Link to={all_routes.employeeAssets} className={MENU_LINK}>
                      <i className="icon-laptop text-[13px]" />
                      دارایی‌ها
                    </Link>
                    <Link to={all_routes.employeeSalary} className={MENU_LINK}>
                      <i className="icon-wallet text-[13px]" />
                      Salary
                    </Link>
                    <Link
                      to={all_routes.employeeActivity}
                      className={MENU_LINK}
                    >
                      <i className="icon-history text-[13px]" />
                      فعالیت
                    </Link>
                    <div className="h-px my-1 u-background-border-subtle" />
                    <button
                      type="button"
                      className={`${MENU_ITEM} u-color-color-danger-600`}
                      onClick={() => setDeleting(employee)}
                    >
                      <i className="icon-trash-2 text-[13px]" />
                      حذف
                    </button>
                  </div>
                </div>
              </div>
              <Link
                to={all_routes.employeeDetails}
                className="flex flex-col items-center text-center hover:no-underline"
              >
                <span className="relative">
                  <ImageWithBasePath
                    src={employee.avatar}
                    className="size-16 rounded-full object-cover"
                    alt={`${employee.name} profile photo`}
                  />
                  <span
                    className={`absolute bottom-0.5 end-0.5 size-3.5 rounded-full ring-2 ring-[var(--surface-raised)] ${employee.dot}`}
                  />
                </span>
                <p className="text-[13.5px] font-semibold mt-2.5">
                  {employee.name}
                </p>
                <p className="text-[11.5px] u-color-text-tertiary">
                  {employee.role}
                </p>
              </Link>
              <div className="flex items-center justify-center gap-2 mt-3">
                <span
                  className={`badge-soft ${employee.deptBadge} !text-[10px]`}
                >
                  <i className={employee.deptIcon} />
                  {employee.deptLabel}
                </span>
                <span
                  className={`badge-soft ${employee.statusBadge} !text-[10px]`}
                >
                  {employee.statusLabel}
                </span>
              </div>
              <div className="mt-3.5 pt-3.5 space-y-1.5 text-[11px] u-color-text-tertiary u-border-top-1px-solid-border-subtle">
                {employee.meta.map((row) => (
                  <p
                    key={row.icon}
                    className="flex items-center gap-1.5 truncate"
                  >
                    <i className={`${row.icon} text-[11px] shrink-0`} />
                    {row.text}
                  </p>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-2 mt-3 pt-3 u-border-top-1px-solid-border-subtle text-center">
                <div>
                  <p className="text-[13px] font-display font-bold leading-none">
                    {employee.projects}
                  </p>
                  <p className="text-[10px] mt-1 u-color-text-tertiary">
                    پروژه‌ها
                  </p>
                </div>
                <div>
                  <p className="flex items-center justify-center gap-0.5 text-[13px] font-display font-bold leading-none">
                    <i className="icon-star text-[10px] u-color-color-warning-500" />
                    {employee.rating}
                  </p>
                  <p className="text-[10px] mt-1 u-color-text-tertiary">
                    امتیاز
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {visible.length === 0 && (
          <div className="surface-card p-10 text-center">
            <span className="icon-chip is-neutral size-12 mx-auto">
              <i className="icon-users text-[20px]" />
            </span>
            <p className="text-[13px] font-semibold mt-3">
              No employees match your filters
            </p>
            <p className="text-[12px] mt-1 u-color-text-tertiary">
              Try a different department, status or search term.
            </p>
          </div>
        )}
      </main>

      <EmployeesFilterDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        filters={filters}
        onApply={setFilters}
      />
      <DeleteEmployeeModal
        title={deleting ? `Delete ${deleting.name}?` : null}
        onClose={() => setDeleting(null)}
        onConfirm={() => {
          if (deleting) {
            removeEmployees([deleting.name]);
            setNotice({
              title: "Employee deleted",
              message: `${deleting.name} has been removed from the directory.`,
            });
          }
          setDeleting(null);
        }}
      />
      <ConfirmDeleteModal
        request={bulkDelete}
        onClose={() => setBulkDelete(null)}
      />
      <SuccessModal notice={notice} onClose={() => setNotice(null)} />
      <ExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        entity="Employees"
        selectedCount={selection.count}
      />
    </>
  );
};

export default EmployeesList;
