import AmountInput from "../../../components/amount-input/AmountInput";
import { useId, useState } from "react";
import FlatpickrInput from "../../../components/date-picker/FlatpickrInput";
import Modal from "../../../components/modal/Modal";
import Select from "../../../components/select/Select";
import { CUSTOMERS, formatAmount, formatQuoteDate, itemsLabel, STATUS_STYLE, type Quote } from "./quotationsData";

const LABEL = "text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary";
const LINE_INPUT =
  "py-1.5 px-2 rounded-lg text-[12px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle";

const ModalHeader = ({ id, title, onClose }: { id: string; title: string; onClose: () => void }) => (
  <div className="flex items-center justify-between mb-4">
    <h2 id={id} className="font-display font-bold text-[15px]">
      {title}
    </h2>
    <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
      <i className="icon-x text-[16px]" />
    </button>
  </div>
);

export const QuotePreviewModal = ({ quote: current, onClose }: { quote: Quote | null; onClose: () => void }) => {
  const id = useId();
  // Keep the last quote on screen while the modal fades out.
  const [quote, setQuote] = useState(current);
  if (current && current !== quote) setQuote(current);

  const rows: [string, string][] = quote
    ? [
        ["Customer", quote.customer],
        ["Items", itemsLabel(quote.items)],
        ["Amount", formatAmount(quote.amount)],
        ["Discount", quote.discount === null ? "—" : `${quote.discount}%`],
      ]
    : [];

  return (
    <Modal open={!!current} onClose={onClose} labelledBy={`${id}-title`} dialogClassName="!max-w-[420px] p-5">
      <ModalHeader id={`${id}-title`} title={quote?.no ?? ""} onClose={onClose} />
      <div className="space-y-2.5 text-[12.5px]">
        {rows.map(([label, value]) => (
          <div key={label} className="flex items-center justify-between">
            <span className="u-color-text-tertiary">{label}</span>
            <span className="font-semibold">{value}</span>
          </div>
        ))}
        <div className="flex items-center justify-between">
          <span className="u-color-text-tertiary">وضعیت</span>
          <span>
            {quote && <span className={`badge-soft ${STATUS_STYLE[quote.status].badge}`}>{quote.status}</span>}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="u-color-text-tertiary">Expiry</span>
          <span className="font-semibold">{quote ? formatQuoteDate(quote.expiry) : ""}</span>
        </div>
      </div>
      <div className="flex items-center gap-2 mt-5">
        <button type="button" className="btn btn-outline !text-[12.5px] flex-1" onClick={() => window.print()}>
          <i className="icon-file-down text-[13px]" />
          دانلود PDF
        </button>
        <button type="button" className="btn btn-primary !text-[12.5px] flex-1" onClick={onClose}>
          بستن
        </button>
      </div>
    </Modal>
  );
};

type Line = { id: number; name: string; qty: string; price: string };
export type NewQuote = { customer: string; expiry: string | null; discount: number; items: number; amount: number };

const firstLine = (): Line => ({ id: 1, name: "Enterprise License (Annual)", qty: "1", price: "18400" });

export const NewQuoteModal = ({
  open,
  onClose,
  onSend,
  onSaveDraft,
}: {
  open: boolean;
  onClose: () => void;
  onSend: (quote: NewQuote) => void;
  onSaveDraft: () => void;
}) => {
  const id = useId();
  const [customer, setCustomer] = useState(CUSTOMERS[0]);
  const [expiry, setExpiry] = useState<string | null>(null);
  const [discount, setDiscount] = useState("0");
  const [lines, setLines] = useState<Line[]>([firstLine()]);
  const [notes, setNotes] = useState("");
  const [showError, setShowError] = useState(false);

  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) setShowError(false);
  }

  const subtotal = lines.reduce((sum, line) => sum + (parseFloat(line.qty) || 0) * (parseFloat(line.price) || 0), 0);
  const total = subtotal * (1 - (parseFloat(discount) || 0) / 100);

  const setLine = (lineId: number, field: "name" | "qty" | "price", value: string) =>
    setLines((current) => current.map((line) => (line.id === lineId ? { ...line, [field]: value } : line)));

  const reset = () => {
    setCustomer(CUSTOMERS[0]);
    setExpiry(null);
    setDiscount("0");
    setLines([firstLine()]);
    setNotes("");
  };

  const send = () => {
    const named = lines.filter((line) => line.name.trim());
    if (!named.length) {
      setShowError(true);
      return;
    }
    onSend({ customer, expiry, discount: parseFloat(discount) || 0, items: named.length, amount: total });
    reset();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy={`${id}-title`}
      dialogClassName="!max-w-[480px] p-5 max-h-[85vh] overflow-y-auto scroll-thin"
    >
      <ModalHeader id={`${id}-title`} title="New Quotation" onClose={onClose} />
      <div className="space-y-3.5">
        <div>
          <label className={LABEL} htmlFor={`${id}-customer`}>
            مشتری<span className="u-color-color-danger-600">*</span>
          </label>
          <Select
            inputId={`${id}-customer`}
            options={CUSTOMERS.map((value) => ({ value, label: value }))}
            value={customer}
            onChange={(value) => setCustomer(value ?? CUSTOMERS[0])}
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={LABEL} htmlFor={`${id}-expiry`}>
              Valid Until
            </label>
            <FlatpickrInput
              id={`${id}-expiry`}
              placeholder="انتخاب تاریخ"
              className="w-full field-control"
              options={{ dateFormat: "M j, Y" }}
              value={expiry}
              valueFormat="Y-m-d"
              onChange={(_dates, _text, instance) =>
                setExpiry(instance.selectedDates[0] ? instance.formatDate(instance.selectedDates[0], "Y-m-d") : null)
              }
            />
          </div>
          <div>
            <label className={LABEL} htmlFor={`${id}-discount`}>
              Discount %
            </label>
            <input
              id={`${id}-discount`}
              type="text"
              inputMode="decimal"
              className="w-full field-control"
              value={discount}
              onChange={(event) => setDiscount(event.target.value)}
            />
          </div>
        </div>
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className={LABEL}>کالاهای پیش‌فاکتور</label>
            <button
              type="button"
              className="text-[11.5px] font-semibold u-color-color-primary-600"
              onClick={() =>
                setLines((current) => [
                  ...current,
                  { id: Math.max(...current.map((line) => line.id)) + 1, name: "", qty: "1", price: "0" },
                ])
              }
            >
              <i className="icon-plus text-[10px]" /> افزودن مورد
            </button>
          </div>
          <div className="space-y-2">
            {lines.map((line, index) => (
              <div key={line.id} className="flex items-center gap-1.5">
                <input
                  type="text"
                  placeholder="Item name"
                  aria-label={`Item ${index + 1} name`}
                  className={`flex-1 ${LINE_INPUT}`}
                  value={line.name}
                  onChange={(event) => setLine(line.id, "name", event.target.value)}
                />
                <input
                  type="number"
                  placeholder="تعداد"
                  aria-label={`Item ${index + 1} quantity`}
                  className={`quote-qty w-14 text-center ${LINE_INPUT}`}
                  value={line.qty}
                  onChange={(event) => setLine(line.id, "qty", event.target.value)}
                />
                <AmountInput
                  placeholder="قیمت"
                  inputMode="decimal"
                  aria-label={`Item ${index + 1} price`}
                  className={`quote-price w-20 text-center ${LINE_INPUT}`}
                  value={line.price}
                  onValueChange={(rawValue) => setLine(line.id, "price", rawValue)}
                />
                <button
                  type="button"
                  className="header-icon-btn !size-7"
                  aria-label={`Remove item ${index + 1}`}
                  onClick={() =>
                    // At least one line stays (wireRowRemove's minRows).
                    setLines((current) =>
                      current.length > 1 ? current.filter((item) => item.id !== line.id) : current,
                    )
                  }
                >
                  <i className="icon-x text-[13px]" />
                </button>
              </div>
            ))}
          </div>
        </div>
        <div>
          <label className={LABEL} htmlFor={`${id}-notes`}>
            یادداشت‌ها
          </label>
          <textarea
            id={`${id}-notes`}
            rows={2}
            placeholder="Terms, delivery notes, or special conditions…"
            className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle"
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
          />
        </div>
        <div className="flex items-center justify-between text-[14px] font-bold pt-2 border-t u-border-color-border-subtle">
          <span>مجموع</span>
          <span>${total.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
        </div>
        <p className={`${showError ? "" : "hidden "}text-[11px] u-color-color-danger-600`}>
          Please add at least one item before sending.
        </p>
      </div>
      <div className="flex items-center gap-2 mt-5">
        <button type="button" className="btn btn-outline !text-[12.5px] flex-1" onClick={onSaveDraft}>
          ذخیره پیش‌نویس
        </button>
        <button type="button" className="btn btn-primary !text-[12.5px] flex-1" onClick={send}>
          <i className="icon-send text-[13px]" />
          Send Quote
        </button>
      </div>
    </Modal>
  );
};
