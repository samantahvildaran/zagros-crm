import { useState } from "react";
import {
  CompactDraftSavedModal,
  CompactSuccessModal,
  CompactValidationModal,
} from "../../../components/modal/CompactDialogs";
import { Link } from "react-router-dom";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";

const BeneficiaryAdd = () => {
  const [name, setName] = useState("");
  const [account, setAccount] = useState("");
  const [draftOpen, setDraftOpen] = useState(false);
  const [createdOpen, setCreatedOpen] = useState(false);
  const [invalidOpen, setInvalidOpen] = useState(false);

  const publish = () => {
    if (!(name.trim() && account.trim())) {
      setInvalidOpen(true);
      return;
    }
    setCreatedOpen(true);
  };

  return (
    <>
      <main className="p-4 lg:p-6 space-y-4 w-full mx-auto pb-24 max-w-full">
        {/* ============ Header ============ */}
        <div className="flex items-center gap-3">
          <Link
            to={all_routes.beneficiaries}
            className="header-icon-btn"
            aria-label="بازگشت"
          >
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">
              Add Beneficiary
            </h1>
            <p className="text-[12px] mt-0.5 text-tertiary">
              Save a new payee for transfers and payments
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-4">
          {/* ============ Main Form ============ */}
          <div className="space-y-4">
            <div className="surface-card p-5 space-y-4">
              <h2 className="font-display font-bold text-[14px]">
                Beneficiary Details
              </h2>
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                  {"Beneficiary Name "}
                  <span className="text-danger-500">*</span>
                </label>{" "}
                <input
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="e.g. Northstar Supplies"
                  className="w-full field-control"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary"
                    htmlFor="beneficiaryAdd_1"
                  >
                    Beneficiary Type
                  </label>{" "}
                  <Select
                    inputId="beneficiaryAdd_1"
                    options={[
                      {
                        value: "Vendor / Supplier",
                        label: "Vendor / Supplier",
                      },
                      { value: "Individual", label: "Individual" },
                      { value: "Payroll Provider", label: "Payroll Provider" },
                      {
                        value: "Utility / Service",
                        label: "Utility / Service",
                      },
                    ]}
                    defaultValue={"Vendor / Supplier"}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                    {"Bank Name "}
                    <span className="text-danger-500">*</span>
                  </label>{" "}
                  <input
                    type="text"
                    placeholder="e.g. First Continental Bank"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                    {"Account Number "}
                    <span className="text-danger-500">*</span>
                  </label>{" "}
                  <input
                    type="text"
                    value={account}
                    onChange={(event) => setAccount(event.target.value)}
                    placeholder="e.g. 000047719"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                    Routing / SWIFT Code
                  </label>{" "}
                  <input
                    type="text"
                    placeholder="e.g. FCBKUS44"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label
                    className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary"
                    htmlFor="beneficiaryAdd_2"
                  >
                    ارز
                  </label>{" "}
                  <Select
                    inputId="beneficiaryAdd_2"
                    options={[
                      { value: "USD", label: "USD" },
                      { value: "EUR", label: "EUR" },
                      { value: "GBP", label: "GBP" },
                    ]}
                    defaultValue={"USD"}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                    Email (for remittance)
                  </label>{" "}
                  <input
                    type="email"
                    placeholder="billing@example.com"
                    className="w-full field-control"
                  />
                </div>
              </div>
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                  یادداشت‌ها
                </label>{" "}
                <textarea
                  rows={2}
                  placeholder="Internal notes about this beneficiary…"
                  className="w-full p-3 rounded-lg text-[12.5px] outline-none bg-sunken-bordered"
                />
              </div>
            </div>
          </div>
          {/* ============ Right Rail ============ */}
          <div className="space-y-4">
            <div className="surface-card p-5 space-y-3">
              <h2 className="font-display font-bold text-[13px]">وضعیت</h2>
              <label className="flex items-center gap-2.5 text-[12.5px]">
                <input
                  type="radio"
                  name="benStatus"
                  className="size-4 accent-primary"
                  defaultChecked
                />{" "}
                <span>Active — ready for payments</span>
              </label>{" "}
              <label className="flex items-center gap-2.5 text-[12.5px]">
                <input
                  type="radio"
                  name="benStatus"
                  className="size-4 accent-primary"
                />{" "}
                <span>Pending verification</span>
              </label>
            </div>
            <div className="surface-card p-5">
              <label className="flex items-center justify-between p-3 rounded-lg bg-sunken">
                <span className="text-[12.5px] font-medium">
                  Save as favorite for quick transfers
                </span>{" "}
                <input
                  type="checkbox"
                  className="size-4 rounded accent-primary"
                />
              </label>
            </div>
            <div className="surface-card p-4 flex gap-2.5 u-background-color-mix-in-oklab-color-primary-500-6-surface-ra">
              <i className="icon-sparkles text-[15px] shrink-0 mt-0.5 text-primary-600" />
              <p className="text-[11.5px] text-secondary">
                Tip: Double-check the account number and routing code —
                incorrect details are the top cause of failed transfers.
              </p>
            </div>
          </div>
        </div>
      </main>
      <div className="sticky bottom-0 z-40 border-t px-4 lg:px-6 py-3 bg-raised-border-color">
        <div className="flex items-center justify-between max-w-[1600px] mx-auto">
          <Link
            to={all_routes.beneficiaries}
            className="btn btn-outline !text-[12.5px] order-last ms-auto"
          >
            انصراف
          </Link>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => setDraftOpen(true)}
            >
              <i className="icon-save text-[13px]" />
              ذخیره پیش‌نویس
            </button>{" "}
            <button
              type="button"
              className="btn btn-primary !text-[12.5px]"
              onClick={publish}
            >
              <i className="icon-check text-[13px]" />
              Add Beneficiary
            </button>
          </div>
        </div>
      </div>
      <CompactDraftSavedModal
        open={draftOpen}
        onClose={() => setDraftOpen(false)}
        title="پیش‌نویس ذخیره شد"
        message="Your beneficiary draft has been saved."
      />
      <CompactSuccessModal
        open={createdOpen}
        onClose={() => setCreatedOpen(false)}
        title="Beneficiary Added"
        message="This payee is now available for transfers."
        linkLabel="Back to Beneficiaries"
        linkTo={all_routes.beneficiaries}
      />
      <CompactValidationModal
        open={invalidOpen}
        onClose={() => setInvalidOpen(false)}
        title="فیلدهای الزامی تکمیل نشده‌اند"
        message="Please enter a beneficiary name and account number before saving."
      />
    </>
  );
};

export default BeneficiaryAdd;
