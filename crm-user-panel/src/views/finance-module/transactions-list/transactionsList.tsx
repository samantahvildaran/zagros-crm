import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import {
  matchesGroup,
  matchesRange,
  useFilterDrawer,
  type FilterValues,
} from "../../../components/filter-drawer/useFilterDrawer";
import ExportModal from "../../../components/import-export/ExportModal";
import ImportModal from "../../../components/import-export/ImportModal";
import { usePrelineDropdowns } from "../../../hooks/usePrelineDropdowns";
import { useRowSelection } from "../../../hooks/useRowSelection";
import { all_routes } from "../../../routes/all_routes";
import {
  amountClass,
  formatAmount,
  STATUS_BADGE,
  TRANSACTIONS,
  TXN_FILTERS,
  TXN_TABS,
  TYPE_STYLES,
  type Transaction,
} from "./transactionsData";
import { TransactionsFilterDrawer, TxnDeleteModal, TxnSuccessModal, type TxnNotice } from "./transactionsListModal";

const MENU_ITEM =
  "flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]";
const MENU_BUTTON = `w-full ${MENU_ITEM} text-start`;

const matchesDrawer = (txn: Transaction, values: FilterValues | null) =>
  !values ||
  (matchesGroup(values.checks.Type, txn.type) &&
    matchesGroup(values.checks.Status, txn.status) &&
    matchesRange(values.ranges.amount, Math.abs(txn.amount), TXN_FILTERS.ranges.amount));

type PendingDelete = { ids: string[]; title: string; message: string };

const TransactionsList = () => {
  const [transactions, setTransactions] = useState<Transaction[]>(TRANSACTIONS);
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState("All");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [pendingDelete, setPendingDelete] = useState<PendingDelete | null>(null);
  const [notice, setNotice] = useState<TxnNotice | null>(null);
  const [importOpen, setImportOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const filters = useFilterDrawer(TXN_FILTERS);

  const term = search.trim().toLowerCase();
  // A tab matches a transaction's type or its status.
  const matchesToolbar = (txn: Transaction) =>
    (!term || txn.id.toLowerCase().includes(term) || txn.description.toLowerCase().includes(term)) &&
    (tab === "All" || txn.type === tab || txn.status === tab);
  const visible = transactions.filter((txn) => matchesToolbar(txn) && matchesDrawer(txn, filters.applied));
  const draftCount = transactions.filter((txn) => matchesToolbar(txn) && matchesDrawer(txn, filters.values)).length;
  const selection = useRowSelection(
    visible.map((txn) => txn.id),
    transactions.map((txn) => txn.id),
  );
  usePrelineDropdowns(visible.map((txn) => txn.id).join());

  const askDeleteRow = (txn: Transaction) =>
    setPendingDelete({
      ids: [txn.id],
      title: `Delete transaction ${txn.id}?`,
      message: `${txn.id} has been deleted.`,
    });

  const askDeleteSelected = () =>
    setPendingDelete({
      ids: selection.selectedIds,
      title: `Delete ${selection.count} selected transaction(s)?`,
      message: "Selected transactions have been deleted.",
    });

  const confirmDelete = () => {
    if (!pendingDelete) return;
    setTransactions((current) => current.filter((txn) => !pendingDelete.ids.includes(txn.id)));
    selection.clear();
    setPendingDelete(null);
    setNotice({ title: "Transaction deleted", message: pendingDelete.message });
  };

  return (
    <>
      <Breadcrumb title="تراکنش‌ها" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        {/* ============ Smart Toolbar ============ */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display font-bold text-[19px]">تراکنش‌ها</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">All ledger movements across accounts</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setImportOpen(true)}>
              <i className="icon-file-up text-[13px]" />
              ورود اطلاعات
            </button>
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setExportOpen(true)}>
              <i className="icon-file-down text-[13px]" />
              خروجی
            </button>
            <Link to={all_routes.transactionAdd} className="btn btn-primary !text-[12.5px]">
              <i className="icon-plus text-[13px]" />
              Add Transaction
            </Link>
          </div>
        </div>

        <div className="surface-card p-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 min-w-[220px]">
              <i className="icon-search absolute top-1/2 -translate-y-1/2 start-3 text-[14px] u-color-text-tertiary" />
              <input
                type="text"
                placeholder="Search by reference or description…"
                aria-label="Search transactions"
                className="w-full ps-9 pe-3 py-2 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>
            <div className="flex items-center rounded-lg overflow-hidden text-[12px] font-semibold u-border-1px-solid-border-subtle">
              {TXN_TABS.map((label) => (
                <button
                  key={label}
                  type="button"
                  className={`px-3 py-2${label === tab ? " u-background-color-primary-600_color-fff" : ""}`}
                  aria-pressed={label === tab}
                  onClick={() => setTab(label)}
                >
                  {label}
                </button>
              ))}
            </div>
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
              <span>{selection.count}</span> transactions selected
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                className="btn btn-outline !text-[12px] !py-1.5"
                onClick={() =>
                  setNotice({
                    title: "Marked as reconciled",
                    message: `${selection.count} transaction(s) marked as reconciled.`,
                  })
                }
              >
                <i className="icon-check text-[12px]" />
                Mark Reconciled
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
            <table className="data-table w-full min-w-[980px]">
              <thead>
                <tr>
                  <th className="w-10" scope="col">
                    <input
                      type="checkbox"
                      className="size-4 rounded u-accent-color-color-primary-600"
                      aria-label="Select all transactions"
                      checked={selection.allSelected}
                      onChange={selection.toggleAll}
                    />
                  </th>
                  <th scope="col">مرجع</th>
                  <th scope="col">توضیحات</th>
                  <th scope="col">حساب کاربری</th>
                  <th scope="col">نوع</th>
                  <th scope="col">مبلغ</th>
                  <th scope="col">وضعیت</th>
                  <th scope="col">تاریخ</th>
                  <th className="w-10" scope="col" />
                </tr>
              </thead>
              <tbody>
                {visible.map((txn) => (
                  <tr key={txn.id}>
                    <td>
                      <input
                        type="checkbox"
                        className="row-select size-4 rounded u-accent-color-color-primary-600"
                        aria-label={`Select ${txn.id}`}
                        checked={selection.isSelected(txn.id)}
                        onChange={() => selection.toggle(txn.id)}
                      />
                    </td>
                    <td className="font-semibold">
                      <Link to={all_routes.transactionDetails} className="hover:underline">
                        {txn.id}
                      </Link>
                    </td>
                    <td>
                      <Link to={all_routes.transactionDetails} className="hover:underline">
                        {txn.description}
                      </Link>
                    </td>
                    <td className="u-color-text-tertiary">{txn.account}</td>
                    <td>
                      <span className={`badge-soft ${TYPE_STYLES[txn.type].badge}`}>
                        <i className={`${TYPE_STYLES[txn.type].icon} text-[9px]`} />
                        {txn.type}
                      </span>
                    </td>
                    <td className={amountClass(txn.amount)}>{formatAmount(txn.amount)}</td>
                    <td>
                      <span className={`badge-soft ${STATUS_BADGE[txn.status]}`}>{txn.status}</span>
                    </td>
                    <td className="u-color-text-tertiary">{txn.date}</td>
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
                          className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 hidden transition-[opacity,margin] duration mt-1 w-44 surface-card !p-1.5 z-50"
                          role="menu"
                          aria-orientation="vertical"
                        >
                          <Link to={all_routes.transactionDetails} className={MENU_ITEM}>
                            <i className="icon-eye text-[13px]" />
                            مشاهده
                          </Link>
                          <Link to={all_routes.transactionEdit} className={MENU_ITEM}>
                            <i className="icon-edit text-[13px]" />
                            ویرایش
                          </Link>
                          <button
                            type="button"
                            className={MENU_BUTTON}
                            onClick={() =>
                              setNotice({
                                title: "Transaction duplicated",
                                message: `A copy of ${txn.id} has been created as a draft.`,
                              })
                            }
                          >
                            <i className="icon-copy text-[13px]" />
                            تکثیر
                          </button>
                          <button
                            type="button"
                            className={MENU_BUTTON}
                            onClick={() =>
                              setNotice({
                                title: "Sent to printer",
                                message: `${txn.id} has been queued for printing.`,
                              })
                            }
                          >
                            <i className="icon-printer text-[13px]" />
                            چاپ
                          </button>
                          <div className="h-px my-1 u-background-border-subtle" />
                          <button
                            type="button"
                            className={`${MENU_BUTTON} u-color-color-danger-600`}
                            onClick={() => askDeleteRow(txn)}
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

      <TransactionsFilterDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        filters={filters}
        resultCount={draftCount}
      />
      <TxnDeleteModal
        title={pendingDelete?.title ?? null}
        onClose={() => setPendingDelete(null)}
        onConfirm={confirmDelete}
      />
      <TxnSuccessModal notice={notice} onClose={() => setNotice(null)} />
      <ImportModal open={importOpen} onClose={() => setImportOpen(false)} entity="Transactions" />
      <ExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        entity="Transactions"
        selectedCount={selection.count}
      />
    </>
  );
};

export default TransactionsList;
