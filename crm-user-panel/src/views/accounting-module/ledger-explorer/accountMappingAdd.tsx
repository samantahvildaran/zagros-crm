import { useId, useState } from "react";
import Select from "../../../components/select/Select";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import Modal from "../../../components/modal/Modal";
import { all_routes } from "../../../routes/all_routes";

const ACCOUNT_CLASS_OPTIONS = ["Assets", "Liabilities", "Equity", "Revenue", "Expenses"] as const;
const INTEGRATION_OPTIONS = ["Stripe", "QuickBooks", "Xero", "NetSuite"] as const;

const AccountMappingAdd = () => {
  const draftTitleId = useId();
  const successTitleId = useId();
  const errorTitleId = useId();

  const [glCode, setGlCode] = useState("");
  const [glName, setGlName] = useState("");
  const [accountClass, setAccountClass] = useState<(typeof ACCOUNT_CLASS_OPTIONS)[number]>("Revenue");
  const [integration, setIntegration] = useState<(typeof INTEGRATION_OPTIONS)[number]>("Stripe");
  const [externalCode, setExternalCode] = useState("");
  const [autoSync, setAutoSync] = useState(true);
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState<"active" | "draft">("active");

  const [draftOpen, setDraftOpen] = useState(false);
  const [mappingCreated, setMappingCreated] = useState(false);
  const [validationError, setValidationError] = useState(false);

  const createMapping = () => {
    const valid = !!(glCode.trim() && glName.trim() && externalCode.trim());
    if (!valid) {
      setValidationError(true);
      return;
    }
    setMappingCreated(true);
  };

  return (
    <>
      <Breadcrumb title="Add Account Mapping" />
      <main className="p-4 lg:p-6 space-y-4 w-full mx-auto pb-24 max-w-full">
        <div className="flex items-center gap-3">
          <Link to={all_routes.accountMapping} className="header-icon-btn" aria-label="بازگشت">
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">Add Account Mapping</h1>
            <p className="text-[12px] mt-0.5 text-tertiary">
              Link an internal GL account to an external Stripe or QuickBooks code
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-4">
          <div className="space-y-4">
            <div className="surface-card p-5 space-y-4">
              <h2 className="font-display font-bold text-[14px]">Internal Account</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                    GL Code <span className="text-danger-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 4010"
                    className="w-full field-control"
                    value={glCode}
                    onChange={(event) => setGlCode(event.target.value)}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                    Account Name <span className="text-danger-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Sales Revenue"
                    className="w-full field-control"
                    value={glName}
                    onChange={(event) => setGlName(event.target.value)}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary" htmlFor="accountMappingAdd_1">
                    Account Class
                  </label>
                  <Select
                    inputId="accountMappingAdd_1"
                    options={[
                      ...ACCOUNT_CLASS_OPTIONS.map((option) => ({ value: option, label: option })),
                    ]}
                    value={accountClass}
                    onChange={(value) => setAccountClass((value ?? "") as (typeof ACCOUNT_CLASS_OPTIONS)[number])}
                  />
                </div>
              </div>
            </div>

            <div className="surface-card p-5 space-y-4">
              <h2 className="font-display font-bold text-[14px]">External Target</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary" htmlFor="accountMappingAdd_2">
                    Integration <span className="text-danger-500">*</span>
                  </label>
                  <Select
                    inputId="accountMappingAdd_2"
                    options={[
                      ...INTEGRATION_OPTIONS.map((option) => ({ value: option, label: option })),
                    ]}
                    value={integration}
                    onChange={(value) => setIntegration((value ?? "") as (typeof INTEGRATION_OPTIONS)[number])}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                    External Code / Category <span className="text-danger-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Revenue — SaaS"
                    className="w-full field-control"
                    value={externalCode}
                    onChange={(event) => setExternalCode(event.target.value)}
                  />
                </div>
              </div>
              <label className="flex items-center justify-between p-3 rounded-lg bg-sunken">
                <span className="text-[12.5px] font-medium">Auto-sync new transactions to this mapping</span>
                <input
                  type="checkbox"
                  className="size-4 rounded accent-primary"
                  checked={autoSync}
                  onChange={(event) => setAutoSync(event.target.checked)}
                />
              </label>
            </div>

            <div className="surface-card p-5 space-y-3">
              <h2 className="font-display font-bold text-[14px]">یادداشت‌ها</h2>
              <textarea
                rows={3}
                placeholder="Add any context for this mapping…"
                className="w-full p-3 rounded-lg text-[12.5px] outline-none bg-sunken-bordered"
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
              />
            </div>
          </div>

          <div className="space-y-4">
            <div className="surface-card p-5 space-y-3">
              <h2 className="font-display font-bold text-[13px]">وضعیت</h2>
              <label className="flex items-center gap-2.5 text-[12.5px]">
                <input
                  type="radio"
                  name="mapStatus"
                  className="size-4 accent-primary"
                  checked={status === "active"}
                  onChange={() => setStatus("active")}
                />
                <span>Active — sync immediately</span>
              </label>
              <label className="flex items-center gap-2.5 text-[12.5px]">
                <input
                  type="radio"
                  name="mapStatus"
                  className="size-4 accent-primary"
                  checked={status === "draft"}
                  onChange={() => setStatus("draft")}
                />
                <span>Draft — save for later review</span>
              </label>
            </div>

            <div className="surface-card p-4 flex gap-2.5 u-background-color-mix-in-oklab-color-primary-500-6-surface-ra">
              <i className="icon-sparkles text-[15px] shrink-0 mt-0.5 text-primary-600" />
              <p className="text-[11.5px] text-secondary">
                Tip: Map revenue and expense accounts first — they drive the majority of automated reconciliation
                matches.
              </p>
            </div>
          </div>
        </div>
      </main>

      <div className="sticky bottom-0 z-40 border-t px-4 lg:px-6 py-3 bg-raised-border-color">
        <div className="flex items-center justify-between max-w-[1600px] mx-auto">
          <Link to={all_routes.accountMapping} className="btn btn-outline !text-[12.5px] order-last ms-auto">
            انصراف
          </Link>
          <div className="flex items-center gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setDraftOpen(true)}>
              <i className="icon-save text-[13px]" />
              ذخیره پیش‌نویس
            </button>
            <button type="button" className="btn btn-primary !text-[12.5px]" onClick={createMapping}>
              <i className="icon-check text-[13px]" />
              Create Mapping
            </button>
          </div>
        </div>
      </div>

      <Modal
        open={draftOpen}
        onClose={() => setDraftOpen(false)}
        labelledBy={draftTitleId}
        dialogClassName="!max-w-[420px] p-5 text-center"
      >
        <span className="grid place-items-center size-12 rounded-full mx-auto mb-3 bg-success-soft">
          <i className="icon-check text-[20px]" />
        </span>
        <h3 id={draftTitleId} className="font-display font-bold text-[15px]">
          پیش‌نویس ذخیره شد
        </h3>
        <p className="text-[12.5px] mt-1.5 text-tertiary">
          Your mapping draft has been saved. You can continue editing anytime.
        </p>
        <button
          type="button"
          className="btn btn-primary !text-[12.5px] mt-4 w-full justify-center"
          onClick={() => setDraftOpen(false)}
        >
          ادامه
        </button>
      </Modal>

      <Modal
        open={mappingCreated}
        onClose={() => setMappingCreated(false)}
        labelledBy={successTitleId}
        dialogClassName="!max-w-[420px] p-5 text-center"
      >
        <span className="grid place-items-center size-12 rounded-full mx-auto mb-3 bg-success-soft">
          <i className="icon-check-circle-2 text-[20px]" />
        </span>
        <h3 id={successTitleId} className="font-display font-bold text-[15px]">
          Mapping Created
        </h3>
        <p className="text-[12.5px] mt-1.5 text-tertiary">This account mapping is now active and syncing.</p>
        <Link
          to={all_routes.accountMapping}
          className="btn btn-primary !text-[12.5px] mt-4 w-full justify-center"
        >
          Back to Mappings
        </Link>
      </Modal>

      <Modal
        open={validationError}
        onClose={() => setValidationError(false)}
        labelledBy={errorTitleId}
        dialogClassName="!max-w-[420px] p-5 text-center"
      >
        <span className="grid place-items-center size-12 rounded-full mx-auto mb-3 bg-danger-soft">
          <i className="icon-triangle-alert text-[20px]" />
        </span>
        <h3 id={errorTitleId} className="font-display font-bold text-[15px]">
          فیلدهای الزامی تکمیل نشده‌اند
        </h3>
        <p className="text-[12.5px] mt-1.5 text-tertiary">
          Please fill in GL Code, Account Name and External Code before creating this mapping.
        </p>
        <button
          type="button"
          className="btn btn-primary !text-[12.5px] mt-4 w-full justify-center"
          onClick={() => setValidationError(false)}
        >
          متوجه شدم
        </button>
      </Modal>
    </>
  );
};

export default AccountMappingAdd;
