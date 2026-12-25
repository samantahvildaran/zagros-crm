import { useId, useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import DraftSavedModal from "../../../components/modal/DraftSavedModal";
import Modal from "../../../components/modal/Modal";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";

const LABEL = "text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary";
const options = (values: string[]) => values.map((value) => ({ value, label: value }));
const TYPES = options(["Customer", "Partner", "Prospect", "Vendor"]);
const INDUSTRIES = options(["Retail", "Logistics", "Healthcare", "Technology", "Manufacturing"]);
const SIZES = options([
  "1–10 employees",
  "11–50 employees",
  "51–200 employees",
  "201–1,000 employees",
  "1,000+ employees",
]);
const COUNTRIES = options(["United States", "United Kingdom", "Canada", "Australia"]);

const RESULT_DIALOG = "!max-w-[380px] p-6 flex flex-col items-center text-center";

const CompanyAdd = () => {
  const id = useId();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [showErrors, setShowErrors] = useState(false);
  const [draftOpen, setDraftOpen] = useState(false);
  const [dialog, setDialog] = useState<"added" | "invalid" | null>(null);
  const [formKey, setFormKey] = useState(0);

  const nameMissing = !name.trim();
  const emailMissing = !email.trim();

  const addCompany = () => {
    const invalid = nameMissing || emailMissing;
    setShowErrors(invalid);
    setDialog(invalid ? "invalid" : "added");
  };

  const addAnother = () => {
    setDialog(null);
    setName("");
    setEmail("");
    setShowErrors(false);
    setFormKey((current) => current + 1);
  };

  const fieldClass = (missing: boolean) => `w-full field-control${showErrors && missing ? " !border-danger-500" : ""}`;

  return (
    <>
      <Breadcrumb title="افزودن شرکت" />
      <main key={formKey} className="p-4 lg:p-6 w-full mx-auto max-w-full">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <Link to={all_routes.companies} className="header-icon-btn" aria-label="بازگشت">
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">افزودن شرکت</h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">ثبت اطلاعات شرکت جدید</p>
            </div>
          </div>
          <span className="badge-soft badge-neutral">
            <i className="icon-file-edit text-[10px]" />
            ذخیره‌نشده
          </span>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-4 items-start">
          <div className="space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">جزئیات شرکت</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className={LABEL} htmlFor={`${id}-name`}>
                    Company Name <span className="u-color-color-danger-600">*</span>
                  </label>
                  <input
                    type="text"
                    id={`${id}-name`}
                    placeholder="e.g. Northwind Corp"
                    className={fieldClass(nameMissing)}
                    aria-invalid={(showErrors && nameMissing) || undefined}
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                  />
                </div>
                <div>
                  <label className={LABEL} htmlFor={`${id}-type`}>
                    نوع
                  </label>
                  <Select inputId={`${id}-type`} options={TYPES} defaultValue="Customer" />
                </div>
                <div>
                  <label className={LABEL} htmlFor={`${id}-industry`}>
                    Industry
                  </label>
                  <Select inputId={`${id}-industry`} options={INDUSTRIES} defaultValue="Retail" />
                </div>
                <div>
                  <label className={LABEL} htmlFor={`${id}-size`}>
                    Company Size
                  </label>
                  <Select inputId={`${id}-size`} options={SIZES} defaultValue="1–10 employees" />
                </div>
                <div>
                  <label className={LABEL} htmlFor={`${id}-website`}>
                    Website
                  </label>
                  <input
                    type="text"
                    id={`${id}-website`}
                    placeholder="www.company.com"
                    className="w-full field-control"
                  />
                </div>
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">مخاطب اصلی</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={LABEL} htmlFor={`${id}-email`}>
                    Contact Email <span className="u-color-color-danger-600">*</span>
                  </label>
                  <input
                    type="email"
                    id={`${id}-email`}
                    placeholder="contact@company.com"
                    className={fieldClass(emailMissing)}
                    aria-invalid={(showErrors && emailMissing) || undefined}
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                  />
                </div>
                <div>
                  <label className={LABEL} htmlFor={`${id}-phone`}>
                    تلفن
                  </label>
                  <input
                    type="text"
                    id={`${id}-phone`}
                    placeholder="+1 (555) 000-0000"
                    className="w-full field-control"
                  />
                </div>
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">نشانی صورتحساب</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className={LABEL} htmlFor={`${id}-address`}>
                    Address Line 1
                  </label>
                  <input
                    type="text"
                    id={`${id}-address`}
                    placeholder="Street address"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className={LABEL} htmlFor={`${id}-city`}>
                    شهر
                  </label>
                  <input type="text" id={`${id}-city`} placeholder="شهر" className="w-full field-control" />
                </div>
                <div>
                  <label className={LABEL} htmlFor={`${id}-country`}>
                    کشور
                  </label>
                  <Select inputId={`${id}-country`} options={COUNTRIES} defaultValue="United States" />
                </div>
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">یادداشت‌ها</h2>
              <textarea
                rows={3}
                placeholder="Internal notes about this company…"
                aria-label="یادداشت‌ها"
                className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle"
              />
            </div>
          </div>

          <div className="space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">وضعیت</h2>
              <div className="space-y-2">
                <label className="radio-option flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken">
                  <input type="radio" name="coStatus" defaultChecked className="u-accent-color-color-primary-600" />
                  <span className="text-[12.5px] font-medium">فعال</span>
                </label>
                <label className="radio-option flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken">
                  <input type="radio" name="coStatus" className="u-accent-color-color-primary-600" />
                  <span className="text-[12.5px] font-medium">Prospect (pending)</span>
                </label>
              </div>
            </div>

            <div className="surface-card p-4 u-background-color-primary-50_border-color-color-primary-200">
              <p className="flex items-center gap-2 text-[12.5px] font-semibold u-color-color-primary-700">
                <i className="icon-sparkle text-[13px]" />
                AI Suggestion
              </p>
              <p className="text-[11.5px] mt-1.5 u-color-text-secondary">
                Companies with a billing address on file settle invoices 18% faster on average — consider completing it
                now.
              </p>
            </div>
          </div>
        </div>
      </main>

      <div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle">
        <div className="px-4 lg:px-6 py-4 flex items-center justify-between gap-2">
          <Link to={all_routes.companies} className="btn btn-outline !text-[12.5px] order-last ms-auto">
            انصراف
          </Link>
          <div className="flex items-center gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setDraftOpen(true)}>
              <i className="icon-save text-[13px]" />
              ذخیره به‌عنوان پیش‌نویس
            </button>
            <button type="button" className="btn btn-primary !text-[12.5px]" onClick={addCompany}>
              <i className="icon-check text-[13px]" />
              Add Company
            </button>
          </div>
        </div>
      </div>

      <DraftSavedModal
        open={draftOpen}
        onClose={() => setDraftOpen(false)}
        message="This company has been saved as a draft. You can finish it anytime from Companies."
        goLabel="Go to Companies"
        goTo={all_routes.companies}
      />

      <Modal
        open={dialog === "added"}
        onClose={() => setDialog(null)}
        labelledBy={`${id}-added`}
        dialogClassName={RESULT_DIALOG}
      >
        <span className="grid place-items-center size-14 rounded-full mb-3 badge-solid-success u-box-shadow-0-4px-14px-2px-color-mix-in-oklab-color-success-5">
          <i className="icon-check text-[24px]" />
        </span>
        <p id={`${id}-added`} className="font-display font-bold text-[15px]">
          Company added
        </p>
        <p className="text-[12.5px] mt-1.5 u-color-text-tertiary">
          The new company record has been created successfully.
        </p>
        <div className="flex items-center gap-2 w-full mt-5">
          <Link to={all_routes.companies} className="btn btn-outline !text-[12.5px] flex-1 justify-center">
            View Companies
          </Link>
          <button type="button" className="btn btn-primary !text-[12.5px] flex-1 justify-center" onClick={addAnother}>
            افزودن مورد دیگر
          </button>
        </div>
      </Modal>

      <Modal
        open={dialog === "invalid"}
        onClose={() => setDialog(null)}
        labelledBy={`${id}-invalid`}
        dialogClassName={RESULT_DIALOG}
      >
        <span className="grid place-items-center size-14 rounded-full mb-3 badge-solid-danger">
          <i className="icon-alert-triangle text-[22px]" />
        </span>
        <p id={`${id}-invalid`} className="font-display font-bold text-[15px]">
          Missing required fields
        </p>
        <p className="text-[12.5px] mt-1.5 u-color-text-tertiary">
          Please provide a company name and contact email before continuing.
        </p>
        <button type="button" className="btn btn-primary !text-[12.5px] w-full mt-5" onClick={() => setDialog(null)}>
          متوجه شدم
        </button>
      </Modal>
    </>
  );
};

export default CompanyAdd;
