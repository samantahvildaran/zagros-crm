import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ConfirmDeleteModal, { type DeleteRequest } from "../../../components/modal/ConfirmDeleteModal";
import { usePrelineDropdowns } from "../../../hooks/usePrelineDropdowns";
import { all_routes } from "../../../routes/all_routes";
import { formatCurrency, WORKSPACE_FILTERS, WORKSPACE_INVOICES, type WorkspaceInvoice } from "./invoiceWorkspaceData";

const MENU_ITEM = "flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]";
const MENU_BUTTON = `w-full ${MENU_ITEM} text-start`;

const InvoiceWorkspace = () => {
  const [invoices, setInvoices] = useState<WorkspaceInvoice[]>(WORKSPACE_INVOICES);
  const [activeFilter, setActiveFilter] = useState<(typeof WORKSPACE_FILTERS)[number]["key"]>("all");
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState(WORKSPACE_INVOICES[0]?.id ?? null);
  const [pendingDelete, setPendingDelete] = useState<DeleteRequest | null>(null);

  usePrelineDropdowns(selectedId ?? "");

  const term = search.trim().toLowerCase();
  const visibleInvoices = invoices.filter(
    (invoice) =>
      (activeFilter === "all" || invoice.status === activeFilter) &&
      (!term || invoice.search.includes(term)),
  );

  const selected = invoices.find((invoice) => invoice.id === selectedId) ?? null;

  const totals = useMemo(() => {
    if (!selected) return { subtotal: 0, tax: 0, total: 0 };
    const subtotal = selected.items.reduce((sum, item) => sum + item.qty * item.rate, 0);
    const tax = subtotal * selected.taxRate;
    return { subtotal, tax, total: subtotal + tax };
  }, [selected]);

  const filterCount = (key: (typeof WORKSPACE_FILTERS)[number]["key"]) =>
    key === "all" ? invoices.length : invoices.filter((invoice) => invoice.status === key).length;

  const askDeleteSelected = () => {
    if (!selected) return;
    const id = selected.id;
    setPendingDelete({
      title: "Delete Invoice?",
      message: "This will permanently remove this invoice. This action cannot be undone.",
      onConfirm: () => {
        setInvoices((current) => {
          const next = current.filter((invoice) => invoice.id !== id);
          setSelectedId(next[0]?.id ?? null);
          return next;
        });
      },
    });
  };

  return (
    <>
      <Breadcrumb title="Invoice Workspace" />
      <div className="sticky top-0 z-30 border-b u-background-surface-base_border-color-border-subtle">
        <div className="px-4 lg:px-6 py-3 flex flex-wrap items-center justify-between gap-3 max-w-[1700px] mx-auto">
          <div>
            <h1 className="font-display font-bold text-[17px]">Invoice Workspace</h1>
            <p className="text-[11px] mt-0.5 u-color-text-tertiary">31,400 invoices &middot; $31.5M billed lifetime</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link to={all_routes.invoicesKanban} className="btn btn-outline !text-[12.5px]">
              <i className="icon-kanban-square text-[13px]" />
              Kanban View
            </Link>
            <Link to={all_routes.invoicesList} className="btn btn-outline !text-[12.5px]">
              <i className="icon-list text-[13px]" />
              List View
            </Link>
            <Link to={all_routes.invoiceTemplates} className="btn btn-primary !text-[12.5px]">
              <i className="icon-plus text-[13px]" />
              فاکتور جدید
            </Link>
          </div>
        </div>
      </div>

      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        {/* ============ KPI Strip ============ */}
        <div className="surface-card !p-0 overflow-hidden">
          <div className="grid grid-cols-2 lg:grid-cols-4">
            <div className="p-4 lg:border-e u-border-color-border-subtle">
              <div className="flex items-center justify-between mb-2.5">
                <span className="icon-chip is-success size-8">
                  <i className="icon-check-circle text-[14px]" />
                </span>
                <span className="text-[10px] font-semibold u-color-text-tertiary">8.9%</span>
              </div>
              <p className="text-[19px] font-display font-bold leading-none u-color-color-success-600">$2,800.00</p>
              <p className="text-[11px] mt-1.5 u-color-text-tertiary">پرداخت‌شده</p>
              <div className="h-1 rounded-full overflow-hidden mt-2.5 u-background-surface-sunken">
                <div className="h-full rounded-full w-[8.9%] bg-[var(--color-success-500)]" />
              </div>
            </div>
            <div className="p-4 border-e u-border-color-border-subtle">
              <div className="flex items-center justify-between mb-2.5">
                <span className="icon-chip is-info size-8">
                  <i className="icon-send text-[14px]" />
                </span>
                <span className="text-[10px] font-semibold u-color-text-tertiary">19.4%</span>
              </div>
              <p className="text-[19px] font-display font-bold leading-none u-color-color-info-600">$6,100.00</p>
              <p className="text-[11px] mt-1.5 u-color-text-tertiary">Sent / Awaiting</p>
              <div className="h-1 rounded-full overflow-hidden mt-2.5 u-background-surface-sunken">
                <div className="h-full rounded-full w-[19.4%] bg-[var(--color-info-500)]" />
              </div>
            </div>
            <div className="p-4 lg:border-e u-border-color-border-subtle">
              <div className="flex items-center justify-between mb-2.5">
                <span className="icon-chip is-warning size-8">
                  <i className="icon-alert-triangle text-[14px]" />
                </span>
                <span className="text-[10px] font-semibold u-color-text-tertiary">26.7%</span>
              </div>
              <p className="text-[19px] font-display font-bold leading-none u-color-color-warning-600">$8,400.00</p>
              <p className="text-[11px] mt-1.5 u-color-text-tertiary">سررسید گذشته</p>
              <div className="h-1 rounded-full overflow-hidden mt-2.5 u-background-surface-sunken">
                <div className="h-full rounded-full w-[26.7%] bg-[var(--color-warning-500)]" />
              </div>
            </div>
            <div className="p-4">
              <div className="flex items-center justify-between mb-2.5">
                <span className="grid place-items-center size-8 rounded-lg u-background-surface-sunken">
                  <i className="icon-file text-[14px] u-color-text-secondary" />
                </span>
                <span className="text-[10px] font-semibold u-color-text-tertiary">45.1%</span>
              </div>
              <p className="text-[19px] font-display font-bold leading-none">$14,200.00</p>
              <p className="text-[11px] mt-1.5 u-color-text-tertiary">پیش‌نویس</p>
              <div className="h-1 rounded-full overflow-hidden mt-2.5 u-background-surface-sunken">
                <div className="h-full rounded-full u-background-color-neutral-400 w-[45.1%]" />
              </div>
            </div>
          </div>
        </div>

        {/* ============ AI Insight ============ */}
        <div className="ai-callout p-4 rounded-2xl relative overflow-hidden">
          <div className="absolute -top-8 -end-8 size-24 rounded-full opacity-[0.12] blur-2xl pointer-events-none u-background-linear-gradient-135deg-color-primary-600-color-ac" />
          <div className="flex items-start gap-3 relative">
            <span className="grid place-items-center size-8 rounded-lg shrink-0 text-white shadow-sm u-background-linear-gradient-135deg-color-primary-600-color-ac">
              <i className="icon-sparkles text-[13px]" />
            </span>
            <p className="text-[12.5px]">
              <span className="font-semibold">Cash flow watch:</span> $8,400 is now overdue from Northwind Traders and 3
              more invoices cross their due date this week. Prioritize reminders to protect this month&apos;s
              collection rate.
            </p>
          </div>
        </div>

        {/* ============ Filter Rail ============ */}
        <div className="surface-card !p-3 overflow-hidden">
          <div className="flex flex-wrap items-center gap-2">
            {WORKSPACE_FILTERS.map((filter) => (
              <button
                key={filter.key}
                type="button"
                className={`filter-chip px-3 py-1.5 rounded-full text-[12px] font-semibold${
                  filter.key === activeFilter ? " u-background-color-primary-600_color-fff" : " font-medium u-background-surface-sunken"
                }`}
                onClick={() => setActiveFilter(filter.key)}
              >
                {filter.label}{" "}
                <span className={filter.badgeClass ? `badge-soft ${filter.badgeClass.replace("badge-soft ", "")} !text-[9.5px] ms-1` : "opacity-80"}>
                  {filterCount(filter.key)}
                </span>
              </button>
            ))}
            <span className="w-px h-5 mx-1 u-background-border-subtle" />
            <div className="relative flex-1 min-w-[180px]">
              <i className="icon-search absolute top-1/2 -translate-y-1/2 start-3 text-[13px] u-color-text-tertiary" />
              <input
                type="text"
                placeholder="Search invoices&hellip;"
                className="w-full ps-8 pe-3 py-1.5 rounded-full text-[12px] outline-none u-background-surface-sunken"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>
          </div>
        </div>

        {/* ============ Workspace Split View ============ */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
          {/* ============ Invoice List ============ */}
          <div className="xl:col-span-4 surface-card !p-0 overflow-hidden">
            <div className="p-3.5 border-b flex items-center justify-between u-border-color-border-subtle">
              <h2 className="text-[13.5px] font-display font-bold">فاکتورها</h2>
              <span className="text-[11px] u-color-text-tertiary">Showing {visibleInvoices.length} of 31,400</span>
            </div>
            <div className="divide-y divide-[var(--border-subtle)] max-h-[640px] overflow-y-auto scroll-thin">
              {visibleInvoices.map((invoice) => (
                <button
                  key={invoice.id}
                  type="button"
                  className={`invoice-row w-full text-start p-3.5 flex items-start gap-3${
                    invoice.id === selectedId ? " u-background-surface-sunken" : ""
                  }`}
                  style={invoice.id === selectedId ? { borderInlineStart: `3px solid ${invoice.borderColor}` } : undefined}
                  onClick={() => setSelectedId(invoice.id)}
                >
                  <span className={invoice.rowIconClass}>
                    <i className={invoice.rowIcon} />
                  </span>
                  <span className="block flex-1 min-w-0">
                    <span className="flex items-center justify-between gap-2">
                      <span className="block text-[12.5px] font-semibold truncate">{invoice.number}</span>
                      <span className="text-[12px] font-display font-bold shrink-0">{invoice.amount}</span>
                    </span>
                    <span className="block text-[11.5px] mt-0.5 u-color-text-tertiary truncate">{invoice.subline}</span>
                    <span className="flex items-center gap-1.5 mt-1.5">
                      <span className={`badge-soft ${invoice.statusBadgeClass.replace("badge-soft ", "")} !text-[9.5px]`}>
                        {invoice.statusLabel}
                      </span>
                      <span className="text-[10px] u-color-text-tertiary">&middot; {invoice.paymentMethod}</span>
                    </span>
                  </span>
                </button>
              ))}
              {visibleInvoices.length === 0 && (
                <p className="p-6 text-center text-[12px] u-color-text-tertiary">No invoices match your search or filter.</p>
              )}
            </div>
          </div>

          {/* ============ Detail Panel ============ */}
          <div className="xl:col-span-8 space-y-4">
            {selected && (
              <>
                <div className="surface-card !p-0 overflow-hidden">
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-3 flex-wrap">
                      <div className="flex items-center gap-3">
                        <span className="grid place-items-center size-11 rounded-2xl shrink-0 invoice-workspace-icon-gradient">
                          <i className="icon-file-text text-[18px] leading-none u-color-fff" />
                        </span>
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <h2 className="font-display font-bold text-[17px]">{selected.number}</h2>
                            <span className={`badge-soft ${selected.statusBadgeClass.replace("badge-soft ", "")}`}>
                              {selected.statusLabel}
                            </span>
                          </div>
                          <p className="text-[12px] mt-0.5 u-color-text-tertiary">{selected.subline}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {selected.showReminderBtn && (
                          <Link to={all_routes.reminderCenter} className="btn btn-outline !text-[12px] !py-1.5">
                            <i className="icon-bell-ring text-[12px]" />
                            Send Reminder
                          </Link>
                        )}
                        <Link to={all_routes.invoiceDetails} className="btn btn-primary !text-[12px] !py-1.5">
                          Open Full View
                        </Link>
                        <div className="hs-dropdown [--placement:bottom-end] relative shrink-0">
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
                            <Link to={all_routes.invoiceDetails} className={MENU_ITEM}>
                              <i className="icon-eye text-[13px]" />
                              View Invoice
                            </Link>
                            <button type="button" className={MENU_BUTTON}>
                              <i className="icon-download text-[13px]" />
                              دانلود PDF
                            </button>
                            <Link to={all_routes.reminderCenter} className={MENU_ITEM}>
                              <i className="icon-bell-ring text-[13px]" />
                              Send Reminder
                            </Link>
                            <div className="my-1 u-border-top-1px-solid-border-subtle" />
                            <button
                              type="button"
                              className={`${MENU_BUTTON} u-color-color-danger-600`}
                              onClick={askDeleteSelected}
                            >
                              <i className="icon-trash-2 text-[13px]" />
                              حذف
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 px-5 py-4 u-background-surface-sunken">
                    <div className="pe-4 border-e u-border-color-border-subtle">
                      <p className="text-[10.5px] u-color-text-tertiary">Amount Due</p>
                      <p className="text-[21px] font-display font-bold leading-none mt-1">{selected.amount}</p>
                    </div>
                    <div>
                      <p className="text-[10.5px] u-color-text-tertiary">{selected.dateLabel}</p>
                      <p className="text-[13px] font-semibold mt-1">{selected.dateValue}</p>
                    </div>
                    <div>
                      <p className="text-[10.5px] u-color-text-tertiary">Terms</p>
                      <p className="text-[13px] font-semibold mt-1">{selected.terms}</p>
                    </div>
                    <div>
                      <p className="text-[10.5px] u-color-text-tertiary">Reminders Sent</p>
                      <p className="text-[13px] font-semibold mt-1">{selected.reminders}</p>
                    </div>
                  </div>

                  <div className="p-5">
                    <div className="flex items-center justify-between text-[11px] u-color-text-tertiary mb-1.5">
                      <span className="flex items-center gap-1.5 font-semibold uppercase tracking-wide">
                        <i className="icon-trending-up text-[11px]" />
                        Payment Progress
                      </span>
                      <span>{selected.progressLabel}</span>
                    </div>
                    <div className="h-2 rounded-full overflow-hidden u-background-surface-sunken">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${selected.progressPercent}%`, background: selected.progressColor }}
                      />
                    </div>
                  </div>
                </div>

                {/* ============ Line Items ============ */}
                <div className="surface-card !p-0 overflow-hidden">
                  <div className="p-5 pb-3.5">
                    <h2 className="flex items-center gap-1.5 font-display font-bold text-[14px]">
                      <i className="icon-list text-[13px] u-color-text-tertiary" />
                      Invoice Items
                    </h2>
                  </div>
                  <div className="overflow-x-auto scroll-thin">
                    <table className="data-table w-full min-w-[520px]">
                      <thead>
                        <tr>
                          <th scope="col">توضیحات</th>
                          <th className="text-end" scope="col">تعداد</th>
                          <th className="text-end" scope="col">نرخ</th>
                          <th className="text-end" scope="col">مبلغ</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selected.items.map((item) => (
                          <tr key={item.desc}>
                            <td>{item.desc}</td>
                            <td className="text-end">{item.qty}</td>
                            <td className="text-end">{formatCurrency(item.rate)}</td>
                            <td className="text-end font-semibold">{formatCurrency(item.qty * item.rate)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="p-5 pt-3.5 flex justify-end">
                    <div className="w-full max-w-[260px] space-y-1.5 rounded-xl p-3.5 u-background-surface-sunken">
                      <div className="flex items-center justify-between text-[12px] u-color-text-tertiary">
                        <span>جمع جزء</span>
                        <span>{formatCurrency(totals.subtotal)}</span>
                      </div>
                      <div className="flex items-center justify-between text-[12px] u-color-text-tertiary">
                        <span>Tax ({Math.round(selected.taxRate * 100)}%)</span>
                        <span>{formatCurrency(totals.tax)}</span>
                      </div>
                      <div className="flex items-center justify-between text-[13.5px] font-bold pt-1.5 border-t border-subtle">
                        <span>مجموع</span>
                        <span className="u-color-color-primary-600">{formatCurrency(totals.total)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </main>

      <ConfirmDeleteModal request={pendingDelete} onClose={() => setPendingDelete(null)} />
    </>
  );
};

export default InvoiceWorkspace;
