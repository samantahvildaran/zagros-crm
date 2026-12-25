import AmountInput from "../../../components/amount-input/AmountInput";
import { useState, type ChangeEvent } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import FlatpickrInput from "../../../components/date-picker/FlatpickrInput";
import ImageWithBasePath from "../../../components/image-with-base-path";
import DraftSavedModal from "../../../components/modal/DraftSavedModal";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";
import { STATUS_BADGE, SUPPLIERS, type PurchaseOrder } from "./purchaseOrdersData";
import { PoPreviewModal, PoSubmitModal } from "./purchaseOrderModal";

const LABEL = "text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary";
const CELL_INPUT =
  "w-full py-1.5 px-2 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle";
const TERMS = ["Net 30", "Net 60", "Due on Receipt", "50% Advance"];
const WAREHOUSES = ["Central Warehouse — Austin, TX", "West Distribution Hub — Reno, NV"];
const options = (values: string[]) => values.map((value) => ({ value, label: value }));
const money = (value: number) =>
  `$${value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const num = (value: string) => parseFloat(value) || 0;

type Line = { id: number; name: string; qty: string; price: string; tax: string };

const SAMPLE_LINES: Line[] = [
  { id: 1, name: "کاشی پرسلان سفید 60×60 مدل 001", qty: "120", price: "180.00", tax: "8" },
  { id: 2, name: "کاشی طرح سنگ روشن 60×120 مدل 002", qty: "40", price: "620.00", tax: "8" },
];

const lineBase = (line: Line) => num(line.qty) * num(line.price);
const lineTax = (line: Line) => lineBase(line) * (num(line.tax) / 100);

export const PurchaseOrderForm = ({ po }: { po?: PurchaseOrder | null }) => {
  const edit = !!po;
  const number = po?.no ?? "PO-8825";
  const [vendor, setVendor] = useState(po?.supplier ?? SUPPLIERS[0]);
  const [orderDate, setOrderDate] = useState("Jul 22, 2026");
  const [delivery, setDelivery] = useState<string | null>(po?.delivery ?? null);
  const [terms, setTerms] = useState(TERMS[0]);
  const [warehouse, setWarehouse] = useState(WAREHOUSES[0]);
  const [lines, setLines] = useState(SAMPLE_LINES);
  const [discount, setDiscount] = useState("500.00");
  const [shipping, setShipping] = useState("240.00");
  const [notes, setNotes] = useState("");
  const [attachments, setAttachments] = useState(["vendor-quote-nova.pdf"]);
  const [itemsError, setItemsError] = useState(false);
  const [dialog, setDialog] = useState<"preview" | "draft" | "submit" | null>(null);

  const subtotal = lines.reduce((sum, line) => sum + lineBase(line), 0);
  const tax = lines.reduce((sum, line) => sum + lineTax(line), 0);
  const total = subtotal + tax - num(discount) + num(shipping);
  const namedLines = lines.filter((line) => line.name.trim());

  const setLine = (id: number, field: "name" | "qty" | "price" | "tax") => (event: ChangeEvent<HTMLInputElement>) => {
    setLines((current) => current.map((line) => (line.id === id ? { ...line, [field]: event.target.value } : line)));
    if (field === "name") setItemsError(false);
  };

  const submit = () => {
    if (!namedLines.length) {
      setItemsError(true);
      return;
    }
    setDialog("submit");
  };

  const status = po ? STATUS_BADGE[po.status] : null;

  return (
    <>
      <Breadcrumb title={edit ? "Edit Purchase Order" : "New Purchase Order"} />
      <main className="p-4 lg:p-6 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <Link to={all_routes.purchaseOrders} className="header-icon-btn" aria-label="بازگشت">
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">
                {edit ? "Edit Purchase Order" : "New Purchase Order"}
              </h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                {number} · {po?.status ?? "Draft"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {po && status ? (
              <span className={`badge-soft ${status.badge}`}>
                <i className={`${status.icon} text-[10px]`} />
                {po.status}
              </span>
            ) : (
              <span className="badge-soft badge-neutral">
                <i className="icon-file-edit text-[10px]" />
                پیش‌نویس
              </span>
            )}
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setDialog("preview")}>
              <i className="icon-eye text-[13px]" />
              پیش‌نمایش
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-4 items-start">
          <div className="space-y-4">
            {/* Vendor & PO details */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">Vendor &amp; Order Details</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className={LABEL} htmlFor="po-vendor">
                    فروشنده<span className="u-color-color-danger-600">*</span>
                  </label>
                  <Select
                    inputId="po-vendor"
                    options={options(SUPPLIERS)}
                    value={vendor}
                    onChange={(value) => setVendor(value ?? SUPPLIERS[0])}
                  />
                </div>
                <div>
                  <label className={LABEL} htmlFor="po-order-date">
                    Order Date
                  </label>
                  <input
                    id="po-order-date"
                    type="text"
                    className="w-full field-control"
                    value={orderDate}
                    onChange={(event) => setOrderDate(event.target.value)}
                  />
                </div>
                <div>
                  <label className={LABEL} htmlFor="po-delivery">
                    Expected Delivery
                  </label>
                  <FlatpickrInput
                    id="po-delivery"
                    placeholder="انتخاب تاریخ"
                    className="w-full field-control"
                    options={{ dateFormat: "M j, Y" }}
                    value={delivery}
                    valueFormat="Y-m-d"
                    onChange={(_dates, _text, instance) =>
                      setDelivery(
                        instance.selectedDates[0] ? instance.formatDate(instance.selectedDates[0], "Y-m-d") : null,
                      )
                    }
                  />
                </div>
                <div>
                  <label className={LABEL} htmlFor="po-terms">
                    شرایط پرداخت
                  </label>
                  <Select
                    inputId="po-terms"
                    options={options(TERMS)}
                    value={terms}
                    onChange={(value) => setTerms(value ?? TERMS[0])}
                  />
                </div>
                <div>
                  <label className={LABEL} htmlFor="po-warehouse">
                    Delivery Warehouse
                  </label>
                  <Select
                    inputId="po-warehouse"
                    options={options(WAREHOUSES)}
                    value={warehouse}
                    onChange={(value) => setWarehouse(value ?? WAREHOUSES[0])}
                  />
                </div>
              </div>
            </div>
            {/* Line items */}
            <div className="surface-card !p-0 overflow-hidden">
              <div className="flex items-center justify-between p-5 pb-3">
                <h2 className="font-display font-bold text-[14px]">موارد</h2>
                <button
                  type="button"
                  className="btn btn-outline !text-[12px]"
                  onClick={() =>
                    setLines((current) => [
                      ...current,
                      {
                        id: Math.max(0, ...current.map((line) => line.id)) + 1,
                        name: "",
                        qty: "1",
                        price: "0.00",
                        tax: "0",
                      },
                    ])
                  }
                >
                  <i className="icon-plus text-[12px]" />
                  افزودن مورد
                </button>
              </div>
              <div className="overflow-x-auto scroll-thin">
                <table className="data-table w-full min-w-[680px]">
                  <thead>
                    <tr>
                      <th scope="col">محصول</th>
                      <th className="w-24" scope="col">
                        تعداد
                      </th>
                      <th className="w-28" scope="col">
                        قیمت واحد
                      </th>
                      <th className="w-24" scope="col">
                        Tax %
                      </th>
                      <th className="w-28" scope="col">
                        جمع جزء
                      </th>
                      <th className="w-10" scope="col" />
                    </tr>
                  </thead>
                  <tbody>
                    {lines.map((line, index) => (
                      <tr key={line.id}>
                        <td>
                          <input
                            type="text"
                            placeholder="Product name"
                            aria-label={`Item ${index + 1} product`}
                            className={CELL_INPUT}
                            value={line.name}
                            onChange={setLine(line.id, "name")}
                          />
                        </td>
                        <td>
                          <input
                            type="number"
                            aria-label={`Item ${index + 1} quantity`}
                            className={`po-qty ${CELL_INPUT} text-center`}
                            value={line.qty}
                            onChange={setLine(line.id, "qty")}
                          />
                        </td>
                        <td>
                          <AmountInput
                            inputMode="decimal"
                            aria-label={`Item ${index + 1} unit price`}
                            className={`po-price ${CELL_INPUT} text-center`}
                            value={line.price}
                            onValueChange={(rawValue) => setLines((current) => current.map((entry) => entry.id === line.id ? { ...entry, price: rawValue } : entry))}
                          />
                        </td>
                        <td>
                          <input
                            type="text"
                            inputMode="decimal"
                            aria-label={`Item ${index + 1} tax percent`}
                            className={`po-tax ${CELL_INPUT} text-center`}
                            value={line.tax}
                            onChange={setLine(line.id, "tax")}
                          />
                        </td>
                        <td className="po-subtotal font-semibold">{money(lineBase(line) + lineTax(line))}</td>
                        <td>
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
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className={`${itemsError ? "" : "hidden "}px-5 pt-3 text-[11px] u-color-color-danger-600`}>
                Add at least one item with a product name.
              </p>
              <div className="p-5 pt-3 flex justify-end">
                <div className="w-full max-w-[280px] space-y-2">
                  <div className="flex items-center justify-between text-[12.5px]">
                    <span className="u-color-text-tertiary">جمع جزء</span>
                    <span className="font-semibold">{money(subtotal)}</span>
                  </div>
                  <div className="flex items-center justify-between text-[12.5px]">
                    <span className="u-color-text-tertiary">Discount</span>
                    <span className="flex items-center gap-1">
                      ریال
                      <AmountInput
                        inputMode="decimal"
                        aria-label="Discount"
                        className="w-20 py-1 px-1.5 rounded-md text-[12.5px] outline-none text-end u-background-surface-sunken_border-1px-solid-border-subtle"
                        value={discount}
                        onValueChange={(rawValue) => setDiscount(rawValue)}
                      />
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[12.5px]">
                    <span className="u-color-text-tertiary">Shipping</span>
                    <span className="flex items-center gap-1">
                      ریال
                      <AmountInput
                        inputMode="decimal"
                        aria-label="Shipping"
                        className="w-20 py-1 px-1.5 rounded-md text-[12.5px] outline-none text-end u-background-surface-sunken_border-1px-solid-border-subtle"
                        value={shipping}
                        onValueChange={(rawValue) => setShipping(rawValue)}
                      />
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[12.5px]">
                    <span className="u-color-text-tertiary">Tax</span>
                    <span className="font-semibold">{money(tax)}</span>
                  </div>
                  <div className="flex items-center justify-between text-[15px] font-bold pt-2 border-t u-border-color-border-subtle">
                    <span>مجموع</span>
                    <span>{money(total)}</span>
                  </div>
                </div>
              </div>
            </div>
            {/* Notes & attachments */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">Notes &amp; Attachments</h2>
              <textarea
                rows={3}
                placeholder="Add internal notes or delivery instructions for the vendor…"
                aria-label="یادداشت‌ها"
                className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle"
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
              />
              <label className="grid place-items-center rounded-lg p-6 text-center cursor-pointer mt-4 u-border-1-5px-dashed-border-default_background-surface-sunken">
                <span className="block">
                  <i className="icon-paperclip text-[18px] u-color-text-tertiary" />
                  <span className="block text-[12px] font-semibold mt-2">Attach quotes, contracts, or spec sheets</span>
                  <span className="block text-[11px] mt-0.5 u-color-text-tertiary">PDF, DOCX, XLSX up to 10MB</span>
                </span>
                <input
                  type="file"
                  className="hidden"
                  accept=".pdf,.doc,.docx,.xls,.xlsx"
                  multiple
                  onChange={(event) => {
                    const names = [...(event.target.files ?? [])].map((file) => file.name);
                    setAttachments((current) => [...current, ...names.filter((name) => !current.includes(name))]);
                    event.target.value = "";
                  }}
                />
              </label>
              <div className="flex items-center gap-2 mt-3 flex-wrap">
                {attachments.map((name) => (
                  <span
                    key={name}
                    className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[11.5px] font-medium u-background-surface-sunken"
                  >
                    <i className="icon-file-text text-[12px]" />
                    {name}
                    <button
                      type="button"
                      className="ms-1 grid place-items-center size-3.5 rounded-full hover:bg-black/10"
                      aria-label={`Remove ${name}`}
                      onClick={() => setAttachments((current) => current.filter((item) => item !== name))}
                    >
                      <i className="icon-x text-[8px]" />
                    </button>
                  </span>
                ))}
              </div>
            </div>
          </div>
          {/* Right rail */}
          <div className="space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">Approval</h2>
              <div className="flex items-center gap-2.5 p-3 rounded-lg u-background-surface-sunken">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-12.jpg"
                  className="size-8 rounded-full"
                  alt="Amelia Hart profile photo"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] font-semibold">Amelia Hart</p>
                  <p className="text-[10.5px] u-color-text-tertiary">Approver · Procurement Manager</p>
                </div>
                <span className="badge-soft badge-warning">در انتظار</span>
              </div>
              <p className="text-[11px] mt-2 u-color-text-tertiary">
                Orders over $25,000 require manager approval before being sent to the vendor.
              </p>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">Vendor Snapshot</h2>
              <div className="space-y-2.5 text-[12px]">
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">امتیاز</span>
                  <span className="font-semibold flex items-center gap-1">
                    <i className="icon-star text-[11px] u-color-color-warning-500" />
                    4.8
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">میانگین زمان تأمین</span>
                  <span className="font-semibold">9 days</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">On-time Delivery</span>
                  <span className="font-semibold">96%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">Open Orders</span>
                  <span className="font-semibold">3</span>
                </div>
              </div>
            </div>
            <div className="surface-card p-4 u-background-color-primary-50_border-color-color-primary-200">
              <p className="flex items-center gap-2 text-[12.5px] font-semibold u-color-color-primary-700">
                <i className="icon-sparkle text-[13px]" />
                AI Suggestion
              </p>
              <p className="text-[11.5px] mt-1.5 u-color-text-secondary">
                Nova Components offers a 4% discount on orders above $50,000. Consider adjusting quantity to qualify.
              </p>
            </div>
          </div>
        </div>
      </main>
      <div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle">
        <div className="px-4 lg:px-6 py-4 flex items-center justify-between gap-2">
          <Link to={all_routes.purchaseOrders} className="btn btn-outline !text-[12.5px] order-last ms-auto">
            انصراف
          </Link>
          <div className="flex items-center gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setDialog("draft")}>
              <i className="icon-save text-[13px]" />
              ذخیره به‌عنوان پیش‌نویس
            </button>
            <button type="button" className="btn btn-primary !text-[12.5px]" onClick={submit}>
              <i className="icon-send text-[13px]" />
              {edit ? "Save Changes" : "Submit for Approval"}
            </button>
          </div>
        </div>
      </div>

      <PoPreviewModal
        open={dialog === "preview"}
        onClose={() => setDialog(null)}
        number={number}
        issued={orderDate}
        vendor={vendor}
        lines={namedLines.map((line) => ({
          name: line.name,
          qty: num(line.qty),
          subtotal: lineBase(line) + lineTax(line),
        }))}
        total={total}
      />
      <DraftSavedModal
        open={dialog === "draft"}
        onClose={() => setDialog(null)}
        message={`${number} has been saved as a draft.`}
        goLabel="Back to Purchase Orders"
        goTo={all_routes.purchaseOrders}
      />
      <PoSubmitModal open={dialog === "submit"} onClose={() => setDialog(null)} number={number} edit={edit} />
    </>
  );
};

const PurchaseOrderAdd = () => <PurchaseOrderForm />;

export default PurchaseOrderAdd;
