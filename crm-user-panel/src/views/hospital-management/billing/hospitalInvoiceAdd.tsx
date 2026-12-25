import AmountInput from "../../../components/amount-input/AmountInput";
import { useState } from "react";
import Select from "../../../components/select/Select";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { all_routes } from "../../../routes/all_routes";

type LineItem = { id: number; description: string; qty: string; unitPrice: string };

const emptyLineItem = (id: number): LineItem => ({ id, description: "", qty: "", unitPrice: "" });

const DEPARTMENTS = ["Cardiology", "Orthopedics", "Pediatrics", "Oncology", "Emergency"];
const INSURANCE_PROVIDERS = ["Aetna", "BlueCross", "Cigna", "UnitedHealth", "Humana", "Self-Pay"];
const PAYMENT_STATUSES = ["Pending", "Paid", "Insurance Review", "Overdue"];

const HospitalInvoiceAdd = () => {
  const [patient, setPatient] = useState("");
  const [invoiceDate, setInvoiceDate] = useState("");
  const [department, setDepartment] = useState(DEPARTMENTS[0]);
  const [insuranceProvider, setInsuranceProvider] = useState(INSURANCE_PROVIDERS[0]);
  const [lineItems, setLineItems] = useState<LineItem[]>([emptyLineItem(1), emptyLineItem(2)]);
  const [notes, setNotes] = useState("");
  const [paymentStatus, setPaymentStatus] = useState(PAYMENT_STATUSES[0]);

  const addLineItem = () =>
    setLineItems((current) => [...current, emptyLineItem(Math.max(0, ...current.map((item) => item.id)) + 1)]);
  const removeLineItem = (id: number) =>
    setLineItems((current) => (current.length > 1 ? current.filter((item) => item.id !== id) : current));
  const updateLineItem = (id: number, patch: Partial<LineItem>) =>
    setLineItems((current) => current.map((item) => (item.id === id ? { ...item, ...patch } : item)));

  return (
    <>
      <Breadcrumb title="فاکتور جدید" />
      <main className="p-4 lg:p-6 space-y-5 w-full mx-auto max-w-full">
        <div className="flex items-center gap-3">
          <Link to={all_routes.billing} className="header-icon-btn" aria-label="بازگشت">
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">فاکتور جدید</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              <span className="flex items-center gap-1.5">
                <i className="icon-check text-[11px] u-color-color-success-500" />
                Autosaved just now
              </span>
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-4">
          {/* ============ Main Form ============ */}
          <div className="space-y-4">
            <div className="surface-card p-5 lg:p-6 space-y-5">
              <h2 className="font-display font-bold text-[14px]">
                Patient &amp; Invoice Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    بیمار<span className="u-color-color-danger-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Search patient by name or MRN"
                    className="w-full field-control"
                    value={patient}
                    onChange={(event) => setPatient(event.target.value)}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Invoice Number
                  </label>
                  <input
                    type="text"
                    placeholder="Auto-generated"
                    className="w-full field-control"
                    disabled
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Invoice Date
                  </label>
                  <input
                    type="text"
                    placeholder="Jul 26, 2026"
                    className="w-full field-control"
                    value={invoiceDate}
                    onChange={(event) => setInvoiceDate(event.target.value)}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="hospitalInvoiceAdd_1">
                    واحد
                  </label>
                  <Select
                    inputId="hospitalInvoiceAdd_1"
                    options={[
                      ...DEPARTMENTS.map((option) => ({ value: option, label: option })),
                    ]}
                    value={department}
                    onChange={(value) => setDepartment(value ?? "")}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="hospitalInvoiceAdd_2">
                    Insurance Provider
                  </label>
                  <Select
                    inputId="hospitalInvoiceAdd_2"
                    options={[
                      ...INSURANCE_PROVIDERS.map((option) => ({ value: option, label: option })),
                    ]}
                    value={insuranceProvider}
                    onChange={(value) => setInsuranceProvider(value ?? "")}
                  />
                </div>
              </div>
            </div>
            <div className="surface-card p-5 lg:p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display font-bold text-[14px]">خدمات و کالاها</h2>
                <button
                  type="button"
                  className="btn btn-outline !text-[11.5px] !py-1.5"
                  onClick={addLineItem}
                >
                  <i className="icon-plus text-[12px]" />
                  افزودن مورد
                </button>
              </div>
              <div className="space-y-2.5">
                {lineItems.map((item) => (
                  <div
                    key={item.id}
                    className="grid grid-cols-12 gap-2.5 items-center p-3 rounded-lg u-background-surface-sunken"
                  >
                    <input
                      type="text"
                      placeholder="توضیحات"
                      aria-label="توضیحات"
                      className="col-span-6 py-2 px-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-raised_border-1px-solid-border-subtle"
                      value={item.description}
                      onChange={(event) => updateLineItem(item.id, { description: event.target.value })}
                    />
                    <input
                      type="text"
                      placeholder="تعداد"
                      aria-label="تعداد"
                      className="col-span-2 py-2 px-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-raised_border-1px-solid-border-subtle"
                      value={item.qty}
                      onChange={(event) => updateLineItem(item.id, { qty: event.target.value })}
                    />
                    <AmountInput
                      placeholder="قیمت واحد"
                      aria-label="قیمت واحد"
                      className="col-span-3 py-2 px-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-raised_border-1px-solid-border-subtle"
                      value={item.unitPrice}
                      onValueChange={(rawValue) => updateLineItem(item.id, { unitPrice: rawValue })}
                    />
                    <button
                      type="button"
                      className="col-span-1 header-icon-btn !size-8 justify-self-end u-color-color-danger-600"
                      aria-label="حذف"
                      onClick={() => removeLineItem(item.id)}
                    >
                      <i className="icon-circle-minus text-[14px]" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
            <div className="surface-card p-5 lg:p-6 space-y-4">
              <h2 className="font-display font-bold text-[14px]">یادداشت‌ها</h2>
              <textarea
                rows={3}
                placeholder="Additional billing notes…"
                className="w-full field-control"
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
              />
            </div>
          </div>
          {/* ============ Right Rail ============ */}
          <div className="space-y-4">
            <div className="surface-card p-5 space-y-2.5">
              <h2 className="font-display font-bold text-[13px]">
                Invoice Summary
              </h2>
              <div className="space-y-1.5 text-[12px]">
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">جمع جزء</span>
                  <span className="font-semibold">$0.00</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">Tax</span>
                  <span className="font-semibold">$0.00</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">Insurance Coverage</span>
                  <span className="font-semibold">$0.00</span>
                </div>
              </div>
              <div className="flex items-center justify-between pt-2 border-t text-[12.5px] u-border-color-border-subtle">
                <span className="font-semibold">مبلغ قابل پرداخت</span>
                <span className="font-bold u-color-color-primary-600">$0.00</span>
              </div>
            </div>
            <div className="surface-card p-5 space-y-2.5">
              <h2 className="font-display font-bold text-[13px]">Payment Status</h2>
              <Select
                options={[
                  ...PAYMENT_STATUSES.map((option) => ({ value: option, label: option })),
                ]}
                value={paymentStatus}
                onChange={(value) => setPaymentStatus(value ?? "")}
              />
            </div>
            <div className="surface-card p-4 flex gap-2.5 u-background-color-mix-in-oklab-color-primary-500-6-surface-ra">
              <i className="icon-sparkles text-[15px] shrink-0 mt-0.5 u-color-color-primary-600" />
              <p className="text-[11.5px] u-color-text-secondary">
                Tip: Confirm the insurance provider before finalizing — it
                determines the covered amount shown on the summary.
              </p>
            </div>
          </div>
        </div>
      </main>
      <div className="sticky bottom-0 z-40 border-t px-4 lg:px-6 py-3 u-background-surface-raised_border-color-border-subtle">
        <div className="flex items-center justify-between max-w-[1200px] mx-auto">
          <Link to={all_routes.billing} className="btn btn-outline !text-[12.5px] order-last ms-auto">
            انصراف
          </Link>
          <div className="flex items-center gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px]">
              <i className="icon-save text-[13px]" />
              ذخیره پیش‌نویس
            </button>
            <button type="button" className="btn btn-primary !text-[12.5px]">
              <i className="icon-check text-[13px]" />
              Create Invoice
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default HospitalInvoiceAdd;
