import AmountInput from "../../../components/amount-input/AmountInput";
import { useState } from "react";
import Select from "../../../components/select/Select";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import DatePicker from "../../../components/date-picker/DatePicker";
import DraftSavedModal from "../../../components/modal/DraftSavedModal";
import PublishResultModal, { type PublishResult } from "../../../components/modal/PublishResultModal";
import { all_routes } from "../../../routes/all_routes";

const CATEGORY_OPTIONS = ["Antibiotics", "Analgesics", "Antihistamines", "Cardiovascular", "Vitamins & Supplements"];
const DOSAGE_FORM_OPTIONS = ["Tablet", "Capsule", "Syrup", "Injection", "Ointment"];
const STORAGE_OPTIONS = ["Room Temperature", "Refrigerated", "Frozen", "Controlled Substance"];
const STATUS_OPTIONS = ["Active", "Discontinued"];

const emptyForm = () => ({
  name: "",
  genericName: "",
  manufacturer: "",
  category: CATEGORY_OPTIONS[0],
  dosageForm: DOSAGE_FORM_OPTIONS[0],
  description: "",
  unitPrice: "",
  sku: "",
  stockQuantity: "",
  reorderThreshold: "",
  expiryDate: "",
  storageRequirement: STORAGE_OPTIONS[0],
  status: STATUS_OPTIONS[0],
});

const MedicineAdd = () => {
  const [form, setForm] = useState(emptyForm());
  const [draftOpen, setDraftOpen] = useState(false);
  const [publishResult, setPublishResult] = useState<PublishResult | null>(null);
  const [formKey, setFormKey] = useState(0);
  const set = <K extends keyof ReturnType<typeof emptyForm>>(key: K, value: ReturnType<typeof emptyForm>[K]) =>
    setForm((current) => ({ ...current, [key]: value }));

  const publishMedicine = () => {
    const errors: string[] = [];
    if (!form.name.trim()) errors.push("Medicine Name is required.");
    if (!form.unitPrice.trim()) errors.push("Unit Price is required.");
    if (errors.length) {
      setPublishResult({ published: false, errors });
      return;
    }
    setPublishResult({ published: true, name: form.name.trim() });
  };

  const addAnother = () => {
    setPublishResult(null);
    setForm(emptyForm());
    setFormKey((current) => current + 1);
  };

  return (
    <>
      <Breadcrumb title="Add Medicine" />
      <main key={formKey} className="p-4 lg:p-6 w-full mx-auto max-w-full">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <Link to={all_routes.medicineCatalog} className="header-icon-btn" aria-label="بازگشت">
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">Add Medicine</h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                Add a new medication to the pharmacy catalog
              </p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-4 items-start">
          <div className="space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                اطلاعات پایه
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Medicine Name{" "}
                    <span className="u-color-color-danger-600">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Amoxicillin 500mg Capsules"
                    className="w-full field-control"
                    value={form.name}
                    onChange={(event) => set("name", event.target.value)}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Generic Name
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Amoxicillin"
                    className="w-full field-control"
                    value={form.genericName}
                    onChange={(event) => set("genericName", event.target.value)}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Manufacturer
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Cipla Ltd."
                    className="w-full field-control"
                    value={form.manufacturer}
                    onChange={(event) => set("manufacturer", event.target.value)}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="medicineAdd_1">
                    دسته‌بندی<span className="u-color-color-danger-600">*</span>
                  </label>
                  <Select
                    inputId="medicineAdd_1"
                    options={[
                      ...CATEGORY_OPTIONS.map((option) => ({ value: option, label: option })),
                    ]}
                    value={form.category}
                    onChange={(value) => set("category", value ?? "")}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="medicineAdd_2">
                    Dosage Form
                  </label>
                  <Select
                    inputId="medicineAdd_2"
                    options={[
                      ...DOSAGE_FORM_OPTIONS.map((option) => ({ value: option, label: option })),
                    ]}
                    value={form.dosageForm}
                    onChange={(value) => set("dosageForm", value ?? "")}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    توضیحات
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Usage notes, indications, warnings…"
                    className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle"
                    value={form.description}
                    onChange={(event) => set("description", event.target.value)}
                  />
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Pricing &amp; Stock
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    قیمت واحد (ریال)<span className="u-color-color-danger-600">*</span>
                  </label>
                  <div className="relative mt-1.5">
                    <span className="absolute top-1/2 -translate-y-1/2 start-2.5 text-[12px] u-color-text-tertiary">
                      ریال
                    </span>
                    <AmountInput
                      placeholder="0.00"
                      className="w-full py-2 ps-6 pe-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                      value={form.unitPrice}
                      onValueChange={(rawValue) => set("unitPrice", rawValue)}
                    />
                  </div>
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    SKU / Batch Code
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. AMX-500-24"
                    className="w-full field-control"
                    value={form.sku}
                    onChange={(event) => set("sku", event.target.value)}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Stock Quantity
                  </label>
                  <input
                    type="number"
                    placeholder="0"
                    className="w-full field-control"
                    value={form.stockQuantity}
                    onChange={(event) => set("stockQuantity", event.target.value)}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Reorder Threshold
                  </label>
                  <input
                    type="number"
                    placeholder="20"
                    className="w-full field-control"
                    value={form.reorderThreshold}
                    onChange={(event) => set("reorderThreshold", event.target.value)}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Expiry Date
                  </label>
                  <DatePicker value={form.expiryDate} onChange={(_dates, dateStr) => set("expiryDate", dateStr)} />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="medicineAdd_3">
                    Storage Requirement
                  </label>
                  <Select
                    inputId="medicineAdd_3"
                    options={[
                      ...STORAGE_OPTIONS.map((option) => ({ value: option, label: option })),
                    ]}
                    value={form.storageRequirement}
                    onChange={(value) => set("storageRequirement", value ?? "")}
                  />
                </div>
              </div>
              <label className="flex items-center justify-between p-3 rounded-lg mt-4 u-background-surface-sunken">
                <span className="text-[12.5px] font-medium">
                  Requires prescription
                </span>
                <span className="relative inline-block w-9 h-5 shrink-0">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="peer sr-only"
                  />
                  <span className="absolute inset-0 rounded-full transition-colors duration-200 ease-in-out bg-[var(--border-default)] peer-checked:!bg-[var(--color-primary-600)]" />
                  <span className="absolute top-0.5 start-0.5 size-4 rounded-full bg-white shadow transition-transform duration-200 ease-in-out peer-checked:translate-x-full" />
                </span>
              </label>
            </div>
          </div>
          {/* Right rail */}
          <div className="space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">وضعیت</h2>
              <div className="space-y-2">
                {STATUS_OPTIONS.map((option) => (
                  <label
                    key={option}
                    className="radio-option flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken"
                  >
                    <input
                      type="radio"
                      name="medStatus"
                      className="u-accent-color-color-primary-600"
                      checked={form.status === option}
                      onChange={() => set("status", option)}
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
                Set an expiry date and reorder threshold to enable automatic
                low-stock and expiry alerts.
              </p>
            </div>
          </div>
        </div>
      </main>
      <div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle">
        <div className="px-4 lg:px-6 py-4 flex items-center justify-between gap-2">
          <Link to={all_routes.medicineCatalog} className="btn btn-outline !text-[12.5px] order-last ms-auto">
            انصراف
          </Link>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => setDraftOpen(true)}
            >
              <i className="icon-save text-[13px]" />
              ذخیره به‌عنوان پیش‌نویس
            </button>
            <button type="button" className="btn btn-primary !text-[12.5px]" onClick={publishMedicine}>
              <i className="icon-check text-[13px]" />
              Add Medicine
            </button>
          </div>
        </div>
      </div>

      <DraftSavedModal
        open={draftOpen}
        onClose={() => setDraftOpen(false)}
        message="Your progress has been saved. You can come back and finish this record anytime from the Catalog."
        goLabel="Go to Catalog"
        goTo={all_routes.medicineCatalog}
        iconClassName="u-background-color-primary-100_color-color-primary-700"
      />
      <PublishResultModal
        result={publishResult}
        onClose={() => setPublishResult(null)}
        onAddAnother={addAnother}
        successTitle="Medicine added"
        successMessage={(name) => `${name} has been added to the catalog.`}
        failTitle="Can't add medicine yet"
        failMessage="Please fix the following before adding this medicine:"
        viewLabel="View Catalog"
        viewTo={all_routes.medicineCatalog}
      />
    </>
  );
};

export default MedicineAdd;
