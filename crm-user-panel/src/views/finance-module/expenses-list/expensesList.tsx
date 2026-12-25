import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import {
  matchesGroup,
  matchesRange,
  matchesSelect,
  useFilterDrawer,
  type FilterValues,
} from "../../../components/filter-drawer/useFilterDrawer";
import ImageWithBasePath from "../../../components/image-with-base-path";
import ExportModal from "../../../components/import-export/ExportModal";
import ConfirmDeleteModal, { type DeleteRequest } from "../../../components/modal/ConfirmDeleteModal";
import Select from "../../../components/select/Select";
import { usePrelineDropdowns } from "../../../hooks/usePrelineDropdowns";
import { useRowSelection } from "../../../hooks/useRowSelection";
import { all_routes } from "../../../routes/all_routes";
import {
  CATEGORY_OPTIONS,
  EXPENSE_FILTERS,
  EXPENSES,
  formatAmount,
  STATUS_BADGE,
  STATUS_OPTIONS,
  type Expense,
  type ExpenseStatus,
} from "./expensesData";
import { ExpensesFilterDrawer } from "./expensesListModal";

const MENU_ITEM =
  "flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]";

const matchesDrawer = (expense: Expense, values: FilterValues | null) =>
  !values ||
  (matchesGroup(values.checks.Status, expense.status) &&
    matchesSelect(values.selects.category, "All Categories", expense.category) &&
    matchesRange(values.ranges.amount, expense.amount, EXPENSE_FILTERS.ranges.amount));

const ExpensesList = () => {
  const [expenses, setExpenses] = useState<Expense[]>(EXPENSES);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All Categories");
  const [statusFilter, setStatusFilter] = useState("All Statuses");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [deleteRequest, setDeleteRequest] = useState<DeleteRequest | null>(null);
  const [exportOpen, setExportOpen] = useState(false);
  const filters = useFilterDrawer(EXPENSE_FILTERS);

  const term = search.trim().toLowerCase();
  const matchesToolbar = (expense: Expense) =>
    (!term || expense.name.toLowerCase().includes(term) || expense.category.toLowerCase().includes(term)) &&
    matchesSelect(categoryFilter, "All Categories", expense.category) &&
    matchesSelect(statusFilter, "All Statuses", expense.status);
  const visible = expenses.filter((expense) => matchesToolbar(expense) && matchesDrawer(expense, filters.applied));
  const draftCount = expenses.filter(
    (expense) => matchesToolbar(expense) && matchesDrawer(expense, filters.values),
  ).length;
  const selection = useRowSelection(
    visible.map((expense) => expense.id),
    expenses.map((expense) => expense.id),
  );
  usePrelineDropdowns(visible.map((expense) => `${expense.id}:${expense.status}`).join());

  const setStatus = (ids: number[], status: ExpenseStatus) =>
    setExpenses((current) => current.map((expense) => (ids.includes(expense.id) ? { ...expense, status } : expense)));

  const remove = (ids: number[]) => {
    setExpenses((current) => current.filter((expense) => !ids.includes(expense.id)));
    selection.clear();
  };

  const askDeleteRow = (expense: Expense) =>
    setDeleteRequest({
      title: "Delete Expense?",
      message: "This will permanently remove this expense entry. This action cannot be undone.",
      onConfirm: () => remove([expense.id]),
    });

  const askDeleteSelected = () =>
    setDeleteRequest({
      title: "Delete Selected Expenses?",
      message: "This will permanently remove the selected expense entries. This action cannot be undone.",
      onConfirm: () => remove(selection.selectedIds),
    });

  return (
    <>
      <Breadcrumb title="هزینه‌ها" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        {/* ============ Smart Toolbar ============ */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display font-bold text-[19px]">هزینه‌ها</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">Employee expense claims and reimbursements</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setExportOpen(true)}>
              <i className="icon-file-down text-[13px]" />
              خروجی
            </button>
            <Link to={all_routes.expenseAdd} className="btn btn-primary !text-[12.5px]">
              <i className="icon-plus text-[13px]" />
              Add Expense
            </Link>
          </div>
        </div>

        <div className="surface-card p-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 min-w-[220px]">
              <i className="icon-search absolute top-1/2 -translate-y-1/2 start-3 text-[14px] u-color-text-tertiary" />
              <input
                type="text"
                placeholder="Search by employee or category…"
                aria-label="Search expenses"
                className="w-full ps-9 pe-3 py-2 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>
            <Select
              aria-label="دسته‌بندی"
              options={CATEGORY_OPTIONS}
              value={categoryFilter}
              onChange={(value) => setCategoryFilter(value ?? "All Categories")}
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

        <div className={`${selection.count > 0 ? "" : "hidden "}surface-card !p-3 u-border-color-color-primary-300`}>
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <p className="text-[12.5px] font-semibold">
              <span>{selection.count}</span> expenses selected
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                className="btn btn-outline !text-[12px] !py-1.5"
                onClick={() => setStatus(selection.selectedIds, "Approved")}
              >
                <i className="icon-check text-[12px]" />
                تأیید
              </button>
              <button
                type="button"
                className="btn btn-outline !text-[12px] !py-1.5"
                onClick={() => setStatus(selection.selectedIds, "Rejected")}
              >
                <i className="icon-x text-[12px]" />
                رد
              </button>
              <button
                type="button"
                className="btn btn-outline !text-[12px] !py-1.5 u-color-color-danger-600_border-color-color-danger-300"
                onClick={askDeleteSelected}
              >
                <i className="icon-trash-2 text-[12px]" />
                حذف
              </button>
            </div>
          </div>
        </div>

        <div className="surface-card !p-0 overflow-hidden">
          <div className="overflow-x-auto scroll-thin">
            <table className="data-table w-full min-w-[920px]">
              <thead>
                <tr>
                  <th className="w-10" scope="col">
                    <input
                      type="checkbox"
                      className="size-4 rounded u-accent-color-color-primary-600"
                      aria-label="Select all expenses"
                      checked={selection.allSelected}
                      onChange={selection.toggleAll}
                    />
                  </th>
                  <th scope="col">Employee</th>
                  <th scope="col">دسته‌بندی</th>
                  <th scope="col">توضیحات</th>
                  <th scope="col">مبلغ</th>
                  <th scope="col">ارسال‌شده</th>
                  <th scope="col">وضعیت</th>
                  <th className="w-10" scope="col" />
                </tr>
              </thead>
              <tbody>
                {visible.map((expense) => (
                  <tr key={expense.id}>
                    <td>
                      <input
                        type="checkbox"
                        className="row-select size-4 rounded u-accent-color-color-primary-600"
                        aria-label={`Select ${expense.description}`}
                        checked={selection.isSelected(expense.id)}
                        onChange={() => selection.toggle(expense.id)}
                      />
                    </td>
                    <td>
                      <span className="flex items-center gap-2">
                        <ImageWithBasePath
                          src={`assets/img/avatar/${expense.avatar}.jpg`}
                          className="size-7 rounded-full"
                          alt={`${expense.name} profile photo`}
                        />
                        {expense.name}
                      </span>
                    </td>
                    <td className="u-color-text-tertiary">{expense.category}</td>
                    <td>
                      <Link to={all_routes.expenseDetails} className="hover:underline">
                        {expense.description}
                      </Link>
                    </td>
                    <td className="font-semibold">{formatAmount(expense.amount)}</td>
                    <td className="u-color-text-tertiary">{expense.submitted}</td>
                    <td>
                      <span className={`badge-soft ${STATUS_BADGE[expense.status]}`}>{expense.status}</span>
                    </td>
                    <td>
                      <div className="hs-dropdown [--placement:bottom-end] relative">
                        <button
                          type="button"
                          className="hs-dropdown-toggle header-icon-btn !size-8"
                          aria-haspopup="menu"
                          aria-expanded="false"
                          aria-label="گزینه‌های بیشتر"
                        >
                          <i className="icon-more-vertical text-[14px]" />
                        </button>
                        <div
                          className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 transition-[opacity,margin] duration hidden mt-1 w-44 surface-card !p-1.5 z-50"
                          role="menu"
                          aria-orientation="vertical"
                        >
                          <Link to={all_routes.expenseDetails} className={MENU_ITEM}>
                            <i className="icon-eye text-[13px]" />
                            {expense.decisionMenu ? "View" : "View Expense"}
                          </Link>
                          <Link to={all_routes.expenseEdit} className={MENU_ITEM}>
                            <i className="icon-edit text-[13px]" />
                            {expense.decisionMenu ? "Edit" : "Edit Expense"}
                          </Link>
                          {expense.decisionMenu ? (
                            <>
                              <button
                                type="button"
                                className={`w-full ${MENU_ITEM} text-start`}
                                onClick={() => setStatus([expense.id], "Approved")}
                              >
                                <i className="icon-check text-[13px]" />
                                تأیید
                              </button>
                              <button
                                type="button"
                                className={`w-full ${MENU_ITEM} text-start`}
                                onClick={() => setStatus([expense.id], "Rejected")}
                              >
                                <i className="icon-x text-[13px]" />
                                رد
                              </button>
                            </>
                          ) : (
                            <Link to={all_routes.expenseActivityLog} className={MENU_ITEM}>
                              <i className="icon-history text-[13px]" />
                              گزارش فعالیت
                            </Link>
                          )}
                          <div className="h-px my-1 u-background-border-subtle" />
                          <button
                            type="button"
                            className={`w-full ${MENU_ITEM} text-start u-color-color-danger-600`}
                            onClick={() => askDeleteRow(expense)}
                          >
                            <i className="icon-trash-2 text-[13px]" />
                            حذف
                          </button>
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      <ExpensesFilterDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        filters={filters}
        resultCount={draftCount}
      />

      <ConfirmDeleteModal request={deleteRequest} onClose={() => setDeleteRequest(null)} />
      <ExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        entity="Expenses"
        selectedCount={selection.count}
      />
    </>
  );
};

export default ExpensesList;
