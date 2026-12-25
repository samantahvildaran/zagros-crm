import { useId, useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import DraftSavedModal from "../../../components/modal/DraftSavedModal";
import Modal from "../../../components/modal/Modal";
import { all_routes } from "../../../routes/all_routes";

const emptyForm = () => ({
  name: "",
  license: "",
  leadTime: "",
  contactPerson: "",
  email: "",
  phone: "",
  address: "",
  tier: "Standard",
});

const PharmacySupplierAdd = () => {
  const successTitleId = useId();
  const errorTitleId = useId();

  const [form, setForm] = useState(emptyForm());
  const [draftOpen, setDraftOpen] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [validationOpen, setValidationOpen] = useState(false);
  const [formKey, setFormKey] = useState(0);

  const set = <K extends keyof ReturnType<typeof emptyForm>>(key: K, value: ReturnType<typeof emptyForm>[K]) =>
    setForm((current) => ({ ...current, [key]: value }));

  const publishSupplier = () => {
    const name = form.name.trim();
    const email = form.email.trim();
    if (!name || !email) {
      setValidationOpen(true);
      return;
    }
    setSuccessMessage(`"${name}" has been added to your suppliers.`);
  };

  const addAnother = () => {
    setSuccessMessage(null);
    setForm(emptyForm());
    setFormKey((current) => current + 1);
  };

  return (
    <>
      <Breadcrumb title="Add Supplier" />
      <main key={formKey} className="p-4 lg:p-6 max-w-full w-full mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <Link to={all_routes.pharmacySuppliers} className="header-icon-btn" aria-label="بازگشت">
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">Add Supplier</h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                Register a new pharmaceutical distributor
              </p>
            </div>
          </div>
          <span className="badge-soft badge-neutral">
            <i className="icon-file-edit text-[10px]" />
            ذخیره‌نشده
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-4 items-start">
          <div className="space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">جزئیات شرکت</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Supplier Name <span className="u-color-color-danger-600">*</span>
                  </label>
                  <input
                    type="text"
                    id="psName"
                    placeholder="e.g. MedSource Distributors"
                    className="w-full field-control"
                    value={form.name}
                    onChange={(event) => set("name", event.target.value)}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    License / Registration No.
                  </label>
                  <input
                    type="text"
                    placeholder="DEA-XXXXXXXXX"
                    className="w-full field-control"
                    value={form.license}
                    onChange={(event) => set("license", event.target.value)}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Avg. Lead Time (days)
                  </label>
                  <input
                    type="number"
                    placeholder="7"
                    className="w-full field-control"
                    value={form.leadTime}
                    onChange={(event) => set("leadTime", event.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">تماس</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Contact Person
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Karen Ito"
                    className="w-full field-control"
                    value={form.contactPerson}
                    onChange={(event) => set("contactPerson", event.target.value)}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    ایمیل<span className="u-color-color-danger-600">*</span>
                  </label>
                  <input
                    type="email"
                    id="psEmail"
                    placeholder="orders@supplier.com"
                    className="w-full field-control"
                    value={form.email}
                    onChange={(event) => set("email", event.target.value)}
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
                    value={form.phone}
                    onChange={(event) => set("phone", event.target.value)}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    آدرس
                  </label>
                  <input
                    type="text"
                    placeholder="Street, City, State, Zip"
                    className="w-full field-control"
                    value={form.address}
                    onChange={(event) => set("address", event.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right rail */}
          <div className="space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">Tier</h2>
              <div className="space-y-2">
                <label className="flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken">
                  <input
                    type="radio"
                    name="psTier"
                    className="u-accent-color-color-primary-600"
                    checked={form.tier === "Standard"}
                    onChange={() => set("tier", "Standard")}
                  />
                  <span className="text-[12.5px] font-medium">استاندارد</span>
                </label>
                <label className="flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken">
                  <input
                    type="radio"
                    name="psTier"
                    className="u-accent-color-color-primary-600"
                    checked={form.tier === "Preferred"}
                    onChange={() => set("tier", "Preferred")}
                  />
                  <span className="text-[12.5px] font-medium">Preferred</span>
                </label>
              </div>
            </div>

            <div className="surface-card p-4 u-background-color-primary-50_border-color-color-primary-200">
              <p className="flex items-center gap-2 text-[12.5px] font-semibold u-color-color-primary-700">
                <i className="icon-sparkle text-[13px]" />
                AI Suggestion
              </p>
              <p className="text-[11.5px] mt-1.5 u-color-text-secondary">
                Suppliers with under 5-day lead times reduce stockout risk on
                fast-moving medicines by 22%.
              </p>
            </div>
          </div>
        </div>
      </main>

      <div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle">
        <div className="mx-auto p-4 flex items-center justify-between gap-2">
          <Link to={all_routes.pharmacySuppliers} className="btn btn-outline !text-[12.5px] order-last ms-auto">
            انصراف
          </Link>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              id="saveSupplierDraftBtn"
              onClick={() => setDraftOpen(true)}
            >
              <i className="icon-save text-[13px]" />
              ذخیره به‌عنوان پیش‌نویس
            </button>
            <button
              type="button"
              className="btn btn-primary !text-[12.5px]"
              id="publishSupplierBtn"
              onClick={publishSupplier}
            >
              <i className="icon-check text-[13px]" />
              Add Supplier
            </button>
          </div>
        </div>
      </div>

      <DraftSavedModal
        open={draftOpen}
        onClose={() => setDraftOpen(false)}
        message="This supplier has been saved as a draft."
        goLabel="Go to Suppliers"
        goTo={all_routes.pharmacySuppliers}
      />

      <Modal
        open={!!successMessage}
        onClose={() => setSuccessMessage(null)}
        labelledBy={successTitleId}
        dialogClassName="!max-w-[380px] p-6 flex flex-col items-center text-center"
      >
        <span className="grid place-items-center size-14 rounded-full mb-3 badge-solid-success u-box-shadow-0-4px-14px-2px-color-mix-in-oklab-color-success-5">
          <i className="icon-check text-[24px]" />
        </span>
        <p id={successTitleId} className="font-display font-bold text-[15px]">
          Supplier added
        </p>
        <p className="text-[12.5px] mt-1.5 u-color-text-tertiary">{successMessage}</p>
        <div className="flex items-center gap-2 w-full mt-5">
          <Link
            to={all_routes.pharmacySuppliers}
            className="btn btn-outline !text-[12.5px] flex-1 justify-center"
          >
            View Suppliers
          </Link>
          <button
            type="button"
            className="btn btn-primary !text-[12.5px] flex-1 justify-center"
            onClick={addAnother}
          >
            افزودن مورد دیگر
          </button>
        </div>
      </Modal>

      <Modal
        open={validationOpen}
        onClose={() => setValidationOpen(false)}
        labelledBy={errorTitleId}
        dialogClassName="!max-w-[360px] p-6 flex flex-col items-center text-center"
      >
        <span className="grid place-items-center size-11 rounded-full mb-4 badge-solid-danger">
          <i className="icon-alert-triangle text-[18px]" />
        </span>
        <p id={errorTitleId} className="font-display font-bold text-[15px]">
          Missing required fields
        </p>
        <p className="text-[12.5px] mt-1.5 u-color-text-tertiary">
          Please enter the supplier name and email before continuing.
        </p>
        <button
          type="button"
          className="btn btn-primary !text-[12.5px] w-full mt-5"
          onClick={() => setValidationOpen(false)}
        >
          متوجه شدم
        </button>
      </Modal>
    </>
  );
};

export default PharmacySupplierAdd;
