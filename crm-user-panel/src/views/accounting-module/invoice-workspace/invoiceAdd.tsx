import AmountInput from "../../../components/amount-input/AmountInput";
import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import DatePicker from "../../../components/date-picker/DatePicker";
import DraftSavedModal from "../../../components/modal/DraftSavedModal";
import Modal from "../../../components/modal/Modal";
import { all_routes } from "../../../routes/all_routes";

type LineItem = { id: number; description: string; qty: number; rate: string };

type PublishResult = {
  success: boolean;
  title: string;
  message: string;
  errors: string[];
  icon: string;
  bg: string;
  color: string;
};

const emptyLineItem = (id: number): LineItem => ({ id, description: "", qty: 1, rate: "" });

const InvoiceAdd = () => {
  const [invNumber, setInvNumber] = useState("INV-2026-0148");
  const [poNumber, setPoNumber] = useState("");
  const [issueDate, setIssueDate] = useState("22-07-2026");
  const [dueDate, setDueDate] = useState("05-08-2026");
  const [customer, setCustomer] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [lineItems, setLineItems] = useState<LineItem[]>([emptyLineItem(1)]);
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState<"Draft" | "Sent" | "Paid">("Draft");
  const [draftOpen, setDraftOpen] = useState(false);
  const [publishResult, setPublishResult] = useState<PublishResult | null>(null);
  const [formKey, setFormKey] = useState(0);

  const addLineItem = () =>
    setLineItems((current) => [...current, emptyLineItem(Math.max(0, ...current.map((item) => item.id)) + 1)]);
  const removeLineItem = (id: number) =>
    setLineItems((current) => (current.length > 1 ? current.filter((item) => item.id !== id) : current));
  const updateLineItem = (id: number, patch: Partial<LineItem>) =>
    setLineItems((current) => current.map((item) => (item.id === id ? { ...item, ...patch } : item)));

  const publishInvoice = () => {
    const trimmedCustomer = customer.trim();
    const errors: string[] = [];
    if (!trimmedCustomer) errors.push("Customer Name is required.");

    if (errors.length) {
      setPublishResult({
        success: false,
        title: "Can't send yet",
        message: "Please fix the following before sending:",
        errors,
        icon: "icon-triangle-alert",
        bg: "var(--color-danger-100)",
        color: "var(--color-danger-700)",
      });
    } else {
      setPublishResult({
        success: true,
        title: "Invoice sent",
        message: `Invoice for "${trimmedCustomer}" has been created and sent.`,
        errors: [],
        icon: "icon-check",
        bg: "var(--color-success-100)",
        color: "var(--color-success-700)",
      });
    }
  };

  const addAnother = () => {
    setPublishResult(null);
    setInvNumber("INV-2026-0148");
    setPoNumber("");
    setIssueDate("22-07-2026");
    setDueDate("05-08-2026");
    setCustomer("");
    setEmail("");
    setPhone("");
    setAddress("");
    setLineItems([emptyLineItem(1)]);
    setNotes("");
    setStatus("Draft");
    setFormKey((current) => current + 1);
  };

  return (
    <>
      <Breadcrumb title="Create Invoice" />
      <main key={formKey} className="p-4 lg:p-6 w-full mx-auto max-w-full">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <Link to={all_routes.invoiceTemplates} className="header-icon-btn" aria-label="بازگشت">
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">Create Invoice</h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                Starting from a blank invoice &middot; fill in the details below
              </p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-4 items-start">
          <div className="space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">Invoice Details</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Invoice Number
                  </label>
                  <input
                    type="text"
                    className="w-full field-control"
                    value={invNumber}
                    onChange={(event) => setInvNumber(event.target.value)}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Reference / PO Number
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. PO-4471"
                    className="w-full field-control"
                    value={poNumber}
                    onChange={(event) => setPoNumber(event.target.value)}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Issue Date
                  </label>
                  <DatePicker
                    dateFormat="d-m-Y"
                    value={issueDate}
                    valueFormat="d-m-Y"
                    onChange={(_dates, dateStr) => setIssueDate(dateStr)}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Due Date
                  </label>
                  <DatePicker
                    dateFormat="d-m-Y"
                    value={dueDate}
                    valueFormat="d-m-Y"
                    onChange={(_dates, dateStr) => setDueDate(dateStr)}
                  />
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">Bill To</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Customer Name <span className="u-color-color-danger-600">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Northwind Traders LLC"
                    className="w-full field-control"
                    value={customer}
                    onChange={(event) => setCustomer(event.target.value)}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    ایمیل
                  </label>
                  <input
                    type="email"
                    placeholder="billing@company.com"
                    className="w-full field-control"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    تلفن
                  </label>
                  <input
                    type="text"
                    placeholder="+1 (555) 000-0000"
                    className="w-full field-control"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Billing Address
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Street, city, state, ZIP"
                    className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle"
                    value={address}
                    onChange={(event) => setAddress(event.target.value)}
                  />
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">ردیف‌های فاکتور</h2>
              <div className="space-y-2.5">
                {lineItems.map((item) => (
                  <div
                    key={item.id}
                    className="grid grid-cols-1 sm:grid-cols-[1fr_80px_100px_100px] gap-2 items-center p-3 rounded-lg u-background-surface-sunken"
                  >
                    <input
                      type="text"
                      placeholder="Item description"
                      aria-label="Item description"
                      className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-card_border-1px-solid-border-subtle"
                      value={item.description}
                      onChange={(event) => updateLineItem(item.id, { description: event.target.value })}
                    />
                    <input
                      type="number"
                      placeholder="تعداد"
                      aria-label="تعداد"
                      className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none text-center u-background-surface-card_border-1px-solid-border-subtle"
                      value={item.qty}
                      onChange={(event) => updateLineItem(item.id, { qty: Number(event.target.value) || 0 })}
                    />
                    <AmountInput
                      placeholder="نرخ"
                      aria-label="نرخ"
                      className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none text-center u-background-surface-card_border-1px-solid-border-subtle"
                      value={item.rate}
                      onValueChange={(rawValue) => updateLineItem(item.id, { rate: rawValue })}
                    />
                    <div className="flex items-center gap-1.5">
                      <span className="flex-1 text-[12.5px] font-semibold text-end">$0.00</span>
                      <button
                        type="button"
                        className="header-icon-btn !size-7"
                        aria-label="Remove line item"
                        onClick={() => removeLineItem(item.id)}
                      >
                        <i className="icon-x text-[12px]" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <button type="button" className="btn btn-outline !text-[12px] mt-3" onClick={addLineItem}>
                <i className="icon-plus text-[12px]" />
                Add Line Item
              </button>
              <div className="flex justify-end mt-4 pt-4 u-border-top-1px-solid-border-subtle">
                <div className="w-full sm:w-[240px] space-y-1.5">
                  <div className="flex items-center justify-between text-[12.5px]">
                    <span className="u-color-text-tertiary">جمع جزء</span>
                    <span className="font-semibold">$0.00</span>
                  </div>
                  <div className="flex items-center justify-between text-[12.5px]">
                    <span className="u-color-text-tertiary">Tax (0%)</span>
                    <span className="font-semibold">$0.00</span>
                  </div>
                  <div className="flex items-center justify-between text-[14px] pt-1.5 u-border-top-1px-solid-border-subtle">
                    <span className="font-bold">مجموع</span>
                    <span className="font-display font-bold u-color-color-primary-700">$0.00</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">یادداشت‌ها</h2>
              <textarea
                rows={3}
                placeholder="Payment terms, thank-you note, or additional instructions&hellip;"
                className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle"
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
              />
            </div>
          </div>
          {/* Right rail */}
          <div className="space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">وضعیت</h2>
              <div className="space-y-2">
                {(["Draft", "Sent", "Paid"] as const).map((option) => (
                  <label
                    key={option}
                    className="radio-option flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken"
                  >
                    <input
                      type="radio"
                      name="invStatus"
                      className="u-accent-color-color-primary-600"
                      checked={status === option}
                      onChange={() => setStatus(option)}
                    />
                    <span className="text-[12.5px] font-medium">{option}</span>
                  </label>
                ))}
              </div>
            </div>
            <div className="surface-card p-4 u-background-color-primary-50_border-color-color-primary-200">
              <p className="flex items-center gap-2 text-[12.5px] font-semibold u-color-color-primary-700">
                <i className="icon-sparkle text-[13px]" />
                پیشنهادهای هوش مصنوعی
              </p>
              <p className="text-[11.5px] mt-1.5 u-color-text-secondary">
                Add clear payment terms in Notes to reduce late payments by up to 30%.
              </p>
            </div>
          </div>
        </div>
      </main>
      <div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle">
        <div className="px-4 lg:px-6 py-4 flex items-center justify-between gap-2">
          <Link to={all_routes.invoiceTemplates} className="btn btn-outline !text-[12.5px] order-last ms-auto">
            انصراف
          </Link>
          <div className="flex items-center gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setDraftOpen(true)}>
              <i className="icon-save text-[13px]" />
              ذخیره به‌عنوان پیش‌نویس
            </button>
            <button type="button" className="btn btn-primary !text-[12.5px]" onClick={publishInvoice}>
              <i className="icon-check text-[13px]" />
              Send Invoice
            </button>
          </div>
        </div>
      </div>

      <DraftSavedModal
        open={draftOpen}
        onClose={() => setDraftOpen(false)}
        message="Your progress has been saved. You can come back and finish this invoice anytime from Invoices."
        goLabel="Go to Invoices"
        goTo={all_routes.invoicesList}
      />

      <Modal
        open={!!publishResult}
        onClose={() => setPublishResult(null)}
        dialogClassName="!max-w-[380px] p-6 flex flex-col items-center text-center"
      >
        <span
          className="grid place-items-center size-11 rounded-full mb-4"
          style={{ background: publishResult?.bg, color: publishResult?.color }}
        >
          <i className={`${publishResult?.icon ?? ""} text-[18px]`} />
        </span>
        <p className="font-display font-bold text-[15px]">{publishResult?.title}</p>
        <p className="text-[12.5px] mt-1.5 u-color-text-tertiary">{publishResult?.message}</p>
        {!!publishResult?.errors.length && (
          <div className="w-full text-start mt-3 space-y-1.5">
            {publishResult.errors.map((error) => (
              <p key={error} className="text-[12px] flex items-center gap-2 u-color-color-danger-600">
                <i className="icon-x text-[11px]" />
                {error}
              </p>
            ))}
          </div>
        )}
        {publishResult?.success ? (
          <div className="flex items-center gap-2 w-full mt-5">
            <Link to={all_routes.invoicesList} className="btn btn-outline !text-[12.5px] flex-1 justify-center">
              View Invoices
            </Link>
            <button type="button" className="btn btn-primary !text-[12.5px] flex-1 justify-center" onClick={addAnother}>
              افزودن مورد دیگر
            </button>
          </div>
        ) : (
          <button
            type="button"
            className="btn btn-primary w-full justify-center !text-[12.5px] mt-5"
            onClick={() => setPublishResult(null)}
          >
            باشه
          </button>
        )}
      </Modal>
    </>
  );
};

export default InvoiceAdd;
