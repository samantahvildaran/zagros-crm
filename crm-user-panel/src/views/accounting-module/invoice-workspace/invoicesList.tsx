import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { matchesGroup, matchesRange, useFilterDrawer } from "../../../components/filter-drawer/useFilterDrawer";
import ExportModal from "../../../components/import-export/ExportModal";
import ConfirmDeleteModal, { type DeleteRequest } from "../../../components/modal/ConfirmDeleteModal";
import Select from "../../../components/select/Select";
import { usePrelineDropdowns } from "../../../hooks/usePrelineDropdowns";
import { useRowSelection } from "../../../hooks/useRowSelection";
import { all_routes } from "../../../routes/all_routes";
import {
  formatInvoiceAmount,
  INVOICE_FILTERS,
  INVOICE_STATUS_OPTIONS,
  INVOICES,
  STATUS_BADGE,
  type Invoice,
} from "./invoicesData";
import { InvoicesFilterDrawer } from "./invoicesModal";
import { documentPagePath } from "../../../utils/salesDocumentDetails";

const MENU_ITEM =
  "flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]";
const MENU_BUTTON = `w-full ${MENU_ITEM} text-start`;
const STATUS_SELECT_OPTIONS = INVOICE_STATUS_OPTIONS.map((value) => ({ value, label: value }));

type DueRange = { from: Date | null; to: Date | null };

const matchesDueDate = (dueDate: string, range: DueRange | null) => {
  if (!range || (!range.from && !range.to)) return true;
  const time = new Date(dueDate).getTime();
  if (Number.isNaN(time)) return false;
  if (range.from && time < range.from.getTime()) return false;
  if (range.to && time > range.to.getTime()) return false;
  return true;
};

const InvoicesList = () => {
  const [invoices, setInvoices] = useState<Invoice[]>(INVOICES);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [dueDraft, setDueDraft] = useState<DueRange>({ from: null, to: null });
  const [dueApplied, setDueApplied] = useState<DueRange | null>(null);
  const [pendingDelete, setPendingDelete] = useState<DeleteRequest | null>(null);
  const [exportOpen, setExportOpen] = useState(false);
  const filters = useFilterDrawer(INVOICE_FILTERS);

  const term = search.trim().toLowerCase();
  const matchesToolbar = (invoice: Invoice) =>
    (!term || invoice.id.toLowerCase().includes(term) || invoice.customer.toLowerCase().includes(term)) &&
    (statusFilter === "All Status" || invoice.status === statusFilter);
  const matchesDrawer = (invoice: Invoice, values: typeof filters.values | null) =>
    !values ||
    (matchesGroup(values.checks.Status, invoice.status) &&
      matchesRange(values.ranges.amount, invoice.amount, INVOICE_FILTERS.ranges.amount));

  const visible = invoices.filter(
    (invoice) => matchesToolbar(invoice) && matchesDrawer(invoice, filters.applied) && matchesDueDate(invoice.dueDate, dueApplied),
  );
  const draftCount = invoices.filter(
    (invoice) => matchesToolbar(invoice) && matchesDrawer(invoice, filters.values) && matchesDueDate(invoice.dueDate, dueDraft),
  ).length;
  const selection = useRowSelection(
    visible.map((invoice) => invoice.id),
    invoices.map((invoice) => invoice.id),
  );
  usePrelineDropdowns(visible.map((invoice) => invoice.id).join());

  const askDeleteRow = (invoice: Invoice) =>
    setPendingDelete({
      title: "Delete Invoice?",
      message: "This will permanently remove this invoice. This action cannot be undone.",
      onConfirm: () => setInvoices((current) => current.filter((item) => item.id !== invoice.id)),
    });

  return (
    <>
      <Breadcrumb title="فاکتورها" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display font-bold text-[19px]">فاکتورها</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">412 invoices · $1.2M outstanding</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link to={all_routes.invoicesKanban} className="header-icon-btn" aria-label="Kanban view">
              <i className="icon-kanban-square text-[14px]" />
            </Link>
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setExportOpen(true)}>
              <i className="icon-download text-[13px]" />
              خروجی
            </button>
            <Link to={all_routes.invoiceTemplates} className="btn btn-primary !text-[12.5px]">
              <i className="icon-plus text-[13px]" />
              فاکتور جدید
            </Link>
          </div>
        </div>
        <div className="surface-card p-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 min-w-[200px]">
              <i className="icon-search absolute top-1/2 -translate-y-1/2 start-3 text-[14px] u-color-text-tertiary" />
              <input
                type="text"
                placeholder="Search invoices, customers…"
                aria-label="Search invoices"
                className="w-full ps-9 pe-3 py-2 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>
            <Select
              aria-label="Invoice status"
              options={STATUS_SELECT_OPTIONS}
              value={statusFilter}
              onChange={(value) => setStatusFilter(value ?? "All Status")}
            />
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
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
        <div
          className={`${selection.count > 0 ? "" : "hidden "}surface-card !p-3 u-border-color-color-primary-300`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <p className="text-[12.5px] font-semibold">
              <span>{selection.count}</span> invoices selected
            </p>
            <div className="flex items-center gap-2">
              <button type="button" className="btn btn-outline !text-[12px] !py-1.5">
                <i className="icon-bell-ring text-[12px]" />
                Send Reminders
              </button>
              <button
                type="button"
                className="btn btn-outline !text-[12px] !py-1.5"
                onClick={() => setExportOpen(true)}
              >
                <i className="icon-download text-[12px]" />
                خروجی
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
                      aria-label="Select all invoices"
                      checked={selection.allSelected}
                      onChange={selection.toggleAll}
                    />
                  </th>
                  <th scope="col">Invoice</th>
                  <th scope="col">مشتری</th>
                  <th scope="col">مبلغ</th>
                  <th scope="col">سررسید</th>
                  <th scope="col">وضعیت</th>
                  <th className="w-10" scope="col" />
                </tr>
              </thead>
              <tbody>
                {visible.map((invoice) => (
                  <tr key={invoice.id}>
                    <td>
                      <input
                        type="checkbox"
                        className="row-select size-4 rounded u-accent-color-color-primary-600"
                        aria-label={`Select ${invoice.id}`}
                        checked={selection.isSelected(invoice.id)}
                        onChange={() => selection.toggle(invoice.id)}
                      />
                    </td>
                    <td>
                      <span className="font-semibold">
                        {invoice.id}
                      </span>
                    </td>
                    <td className="u-color-text-tertiary">{invoice.customer}</td>
                    <td className="font-semibold">{formatInvoiceAmount(invoice.amount)}</td>
                    <td className={invoice.dueUrgent ? "u-color-color-danger-600" : "u-color-text-tertiary"}>
                      {invoice.dueDate}
                    </td>
                    <td>
                      <span className={`badge-soft ${STATUS_BADGE[invoice.status]}`}>{invoice.status}</span>
                    </td>
                    <td>
                      <div className="flex items-center gap-2">
                      <Link to={documentPagePath("invoice", invoice.id)} className="header-icon-btn !size-8" title="مشاهده جزئیات" aria-label={`مشاهده جزئیات فاکتور ${invoice.id}`}><i className="icon-eye text-[15px]" /></Link>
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
                          className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 transition-[opacity,margin] duration hidden mt-1 w-40 surface-card !p-1.5 z-50"
                          role="menu"
                          aria-orientation="vertical"
                        >
                          <Link to={all_routes.invoiceWorkspace} className={MENU_ITEM}>
                            <i className="icon-edit text-[13px]" />
                            Edit Invoice
                          </Link>
                          <Link to={all_routes.invoiceAttachments} className={MENU_ITEM}>
                            <i className="icon-paperclip text-[13px]" />
                            پیوست‌ها
                          </Link>
                          <div className="my-1 u-border-top-1px-solid-border-subtle" />
                          <button
                            type="button"
                            className={`${MENU_BUTTON} u-color-color-danger-600`}
                            onClick={() => askDeleteRow(invoice)}
                          >
                            <i className="icon-trash-2 text-[13px]" />
                            حذف
                          </button>
                        </div>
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

      <InvoicesFilterDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        filters={filters}
        resultCount={draftCount}
        dueFrom={dueDraft.from}
        dueTo={dueDraft.to}
        onDueFromChange={(date) => setDueDraft((current) => ({ ...current, from: date }))}
        onDueToChange={(date) => setDueDraft((current) => ({ ...current, to: date }))}
        onApply={() => setDueApplied(dueDraft)}
        onReset={() => setDueDraft({ from: null, to: null })}
      />
      <ConfirmDeleteModal request={pendingDelete} onClose={() => setPendingDelete(null)} />
      <ExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        entity="Invoices"
        selectedCount={selection.count}
      />
    </>
  );
};

export default InvoicesList;
