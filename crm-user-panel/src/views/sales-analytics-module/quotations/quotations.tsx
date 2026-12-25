import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ExportModal from "../../../components/import-export/ExportModal";
import ImageWithBasePath from "../../../components/image-with-base-path";
import ActionModal, { type ActionRequest } from "../../../components/modal/ActionModal";
import Toast from "../../../components/toast/Toast";
import { usePrelineDropdowns } from "../../../hooks/usePrelineDropdowns";
import { useToast } from "../../../hooks/useToast";
import { all_routes } from "../../../routes/all_routes";
import {
  AVATAR,
  daysLeft,
  FILTER_CHIPS,
  formatAmount,
  formatQuoteDate,
  itemsLabel,
  QUOTES,
  STATUS_STYLE,
  TODAY_ISO,
  type Quote,
  type QuoteStatus,
} from "./quotationsData";
import { NewQuoteModal, QuotePreviewModal, type NewQuote } from "./quotationsModal";

const MENU_ITEM =
  "w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start";

const ACTIONS = {
  duplicate: {
    title: "Duplicate quotation?",
    icon: "icon-copy",
    bg: "var(--color-primary-100)",
    color: "var(--color-primary-700)",
    confirmBg: "var(--color-primary-600)",
    confirmLabel: "Duplicate",
    message: (quote: Quote) => `A new draft copy of ${quote.no} for ${quote.customer} will be created.`,
  },
  approve: {
    title: "Approve quotation?",
    icon: "icon-check",
    bg: "var(--color-success-100)",
    color: "var(--color-success-700)",
    confirmBg: "var(--color-success-600)",
    confirmLabel: "Approve",
    message: (quote: Quote) =>
      `${quote.no} (${formatAmount(quote.amount)}) will be marked as approved and the customer notified.`,
  },
  delete: {
    title: "Delete quotation?",
    icon: "icon-trash-2",
    bg: "var(--color-danger-100)",
    color: "var(--color-danger-700)",
    confirmBg: "var(--color-danger-600)",
    confirmLabel: "Delete",
    message: (quote: Quote) => `${quote.no} will be permanently removed. This cannot be undone.`,
  },
};

const nextNumber = (quotes: Quote[]) =>
  `QT-${Math.max(3481, ...quotes.map((quote) => Number(quote.no.replace(/\D/g, "")))) + 1}`;

const Quotations = () => {
  const [quotes, setQuotes] = useState(QUOTES);
  const [filter, setFilter] = useState<"All" | QuoteStatus>("All");
  const [search, setSearch] = useState("");
  const [preview, setPreview] = useState<Quote | null>(null);
  const [action, setAction] = useState<ActionRequest | null>(null);
  const [newOpen, setNewOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const toast = useToast();

  const query = search.trim().toLowerCase();
  const visible = quotes.filter(
    (quote) =>
      (filter === "All" || quote.status === filter) &&
      (!query || `${quote.no} ${quote.customer}`.toLowerCase().includes(query)),
  );
  usePrelineDropdowns(visible.map((quote) => `${quote.no}:${quote.status}`).join());

  const openAction = (kind: keyof typeof ACTIONS, quote: Quote) => {
    const { message, ...copy } = ACTIONS[kind];
    setAction({
      ...copy,
      message: message(quote),
      onConfirm: () => {
        if (kind === "delete") setQuotes((current) => current.filter((item) => item.no !== quote.no));
        if (kind === "approve") {
          setQuotes((current) =>
            current.map((item) => (item.no === quote.no ? { ...item, status: "Approved", probability: 100 } : item)),
          );
        }
        if (kind === "duplicate") {
          setQuotes((current) => [
            { ...quote, no: nextNumber(current), status: "Pending", created: TODAY_ISO },
            ...current,
          ]);
        }
      },
    });
  };

  const sendQuote = (values: NewQuote) => {
    setQuotes((current) => [
      {
        no: nextNumber(current),
        customer: values.customer,
        items: values.items,
        amount: values.amount,
        discount: values.discount > 0 ? values.discount : null,
        status: "Pending",
        expiry: values.expiry,
        created: TODAY_ISO,
        owner: "Amelia Hart",
        probability: 50,
        terms: "Net 30",
      },
      ...current,
    ]);
    setNewOpen(false);
    toast.show(`Quotation sent to ${values.customer}`);
  };

  return (
    <>
      <Breadcrumb title="پیش‌فاکتورها" />
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        {/* ============ Page Title ============ */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display font-bold text-[21px]">پیش‌فاکتورها</h1>
            <p className="text-[12.5px] mt-1 u-color-text-tertiary">
              248 quotes generated this quarter · $1.2M total value
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setExportOpen(true)}>
              <i className="icon-file-down text-[13px]" />
              خروجی
            </button>
            <button type="button" className="btn btn-primary !text-[12.5px]" onClick={() => setNewOpen(true)}>
              <i className="icon-plus text-[13px]" />
              New Quotation
            </button>
          </div>
        </div>

        {/* ============ Toolbar ============ */}
        <div className="surface-card p-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 min-w-[200px]">
              <i className="icon-search absolute top-1/2 -translate-y-1/2 start-3 text-[14px] u-color-text-tertiary" />
              <input
                type="text"
                placeholder="Search quote number or customer…"
                aria-label="Search quote number or customer"
                className="w-full ps-9 pe-3 py-2 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>
            {FILTER_CHIPS.map((chip) => (
              <button
                key={chip.status}
                type="button"
                aria-pressed={filter === chip.status}
                className={`quote-filter-chip${filter === chip.status ? " is-active" : ""}`}
                onClick={() => setFilter(chip.status)}
              >
                {chip.icon && <i className={chip.icon} />}
                {chip.status} <span className="quote-filter-count">{chip.count}</span>
              </button>
            ))}
          </div>
        </div>

        {/* ============ Quotation Widgets ============ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {visible.map((quote) => {
            const status = STATUS_STYLE[quote.status];
            const left = daysLeft(quote);
            return (
              <div key={quote.no} className="surface-card is-interactive !p-0 overflow-hidden relative">
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <span className="flex items-center gap-2.5 min-w-0">
                      <ImageWithBasePath
                        src={`assets/img/avatar/${AVATAR[quote.customer]}.jpg`}
                        alt={quote.customer}
                        className="size-10 rounded-xl object-cover shrink-0"
                      />
                      <span className="min-w-0">
                        <span
                          role="button"
                          tabIndex={0}
                          className="block font-display font-bold text-[13.5px] truncate cursor-pointer hover:underline"
                          onClick={() => setPreview(quote)}
                          onKeyDown={(event) => {
                            if (event.key === "Enter" || event.key === " ") {
                              event.preventDefault();
                              setPreview(quote);
                            }
                          }}
                        >
                          {quote.no}
                        </span>
                        <span className="block text-[11.5px] truncate u-color-text-tertiary">{quote.customer}</span>
                      </span>
                    </span>
                    <div className="hs-dropdown [--placement:bottom-end] relative shrink-0">
                      <button
                        type="button"
                        className="hs-dropdown-toggle header-icon-btn !size-8"
                        aria-haspopup="menu"
                        aria-expanded="false"
                        aria-label={`${quote.no} actions`}
                      >
                        <i className="icon-more-vertical text-[14px]" />
                      </button>
                      <div
                        className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 hidden transition-[opacity,margin] duration mt-1 w-48 surface-card !p-1.5 z-50"
                        role="menu"
                        aria-orientation="vertical"
                      >
                        <button type="button" className={MENU_ITEM} onClick={() => setPreview(quote)}>
                          <i className="icon-eye text-[13px]" />
                          پیش‌نمایش
                        </button>
                        <button type="button" className={MENU_ITEM} onClick={() => window.print()}>
                          <i className="icon-file-down text-[13px]" />
                          دانلود PDF
                        </button>
                        <button type="button" className={MENU_ITEM} onClick={() => openAction("duplicate", quote)}>
                          <i className="icon-copy text-[13px]" />
                          تکثیر
                        </button>
                        <button type="button" className={MENU_ITEM} onClick={() => openAction("approve", quote)}>
                          <i className="icon-check text-[13px]" />
                          تأیید
                        </button>
                        <Link
                          to={all_routes.invoiceWorkspace}
                          className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
                        >
                          <i className="icon-file-text text-[13px]" />
                          Convert to Invoice
                        </Link>
                        <div className="h-px my-1 u-background-border-subtle" />
                        <button
                          type="button"
                          className={`${MENU_ITEM} u-color-color-danger-600`}
                          onClick={() => openAction("delete", quote)}
                        >
                          <i className="icon-trash-2 text-[13px]" />
                          حذف
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-end justify-between gap-2 mt-3.5 pt-3.5 border-t u-border-color-border-subtle">
                    <div>
                      <p className="text-[10px] u-color-text-tertiary">Quote Amount</p>
                      <p className="font-display font-bold text-[19px] leading-none mt-1">
                        {formatAmount(quote.amount)}
                      </p>
                    </div>
                    <span className={`badge-soft ${status.badge} flex items-center gap-1 shrink-0`}>
                      <i className={`${status.icon} text-[11px]`} />
                      {quote.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-x-2.5 gap-y-2 mt-3.5 pt-3.5 border-t u-border-color-border-subtle text-[11.5px]">
                    <span className="flex items-center gap-1.5 u-color-text-tertiary">
                      <i className="icon-package text-[12px]" />
                      {itemsLabel(quote.items)}
                    </span>
                    <span className="flex items-center gap-1.5 u-color-text-tertiary">
                      <i className="icon-percent text-[12px]" />
                      {quote.discount === null ? "No discount" : `${quote.discount}% off`}
                    </span>
                    <span className="flex items-center gap-1.5 u-color-text-tertiary">
                      <i className="icon-file-text text-[12px]" />
                      {quote.terms}
                    </span>
                    <span className={`flex items-center gap-1.5 ${left.tone}`}>
                      <i className="icon-hourglass text-[12px]" />
                      {left.label}
                    </span>
                    <span className="flex items-center gap-1.5 u-color-text-tertiary">
                      <i className="icon-calendar-plus text-[12px]" />
                      Created {formatQuoteDate(quote.created)}
                    </span>
                    <span className="flex items-center gap-1.5 u-color-text-tertiary">
                      <i className="icon-calendar-x text-[12px]" />
                      Expires {formatQuoteDate(quote.expiry)}
                    </span>
                    <span className="col-span-2 flex items-center gap-1.5 u-color-text-tertiary">
                      <i className="icon-percent-circle text-[12px]" />
                      {quote.probability}% win probability
                    </span>
                  </div>
                </div>

                <div className="px-4 py-2.5 flex items-center justify-between u-background-surface-sunken">
                  <span className="flex items-center gap-1.5 min-w-0">
                    <ImageWithBasePath
                      src={`assets/img/avatar/${AVATAR[quote.owner]}.jpg`}
                      alt={quote.owner}
                      className="size-5 rounded-full object-cover shrink-0"
                    />
                    <span className="text-[11px] font-medium truncate u-color-text-secondary">{quote.owner}</span>
                  </span>
                  <button
                    type="button"
                    className="text-[11.5px] font-semibold flex items-center gap-1 shrink-0 u-color-color-primary-600"
                    onClick={() => setPreview(quote)}
                  >
                    مشاهده
                    <i className="icon-arrow-right text-[11px]" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      <NewQuoteModal
        open={newOpen}
        onClose={() => setNewOpen(false)}
        onSend={sendQuote}
        onSaveDraft={() => {
          setNewOpen(false);
          toast.show("Quotation saved as draft");
        }}
      />
      <QuotePreviewModal quote={preview} onClose={() => setPreview(null)} />
      <ActionModal request={action} onClose={() => setAction(null)} widthClassName="!max-w-[380px]" />
      <ExportModal open={exportOpen} onClose={() => setExportOpen(false)} entity="Quotations" />
      <Toast message={toast.message} />
    </>
  );
};

export default Quotations;
