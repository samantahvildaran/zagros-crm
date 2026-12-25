import AmountInput from "../../../components/amount-input/AmountInput";
import { Fragment, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";

const TYPE_OPTIONS = ["Checking", "Savings", "Credit"].map((value) => ({ value, label: value }));
const CURRENCY_OPTIONS = [{ value: "IRR", label: "ریال" }];
const STEPS = ["General", "Ownership", "Review"];

type Owner = { id: number; name: string; relationship: string; percent: string };

const AccountAdd = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [type, setType] = useState("Checking");
  const [currency, setCurrency] = useState("IRR");
  const [balance, setBalance] = useState("");
  const [owners, setOwners] = useState<Owner[]>([{ id: 1, name: "", relationship: "", percent: "" }]);

  const addOwner = () =>
    setOwners((current) => [
      ...current,
      { id: Math.max(0, ...current.map((owner) => owner.id)) + 1, name: "", relationship: "", percent: "" },
    ]);
  const removeOwner = (ownerId: number) => setOwners((current) => current.filter((owner) => owner.id !== ownerId));
  const updateOwner = (ownerId: number, patch: Partial<Owner>) =>
    setOwners((current) => current.map((owner) => (owner.id === ownerId ? { ...owner, ...patch } : owner)));

  const dotClass = (index: number) =>
    index + 1 <= step
      ? "grid place-items-center size-7 rounded-full text-[12px] font-bold bg-primary-solid"
      : "grid place-items-center size-7 rounded-full text-[12px] font-bold bg-sunken-text-tertiary";
  const labelClass = (index: number) => {
    const n = index + 1;
    if (n === step) return "text-[12.5px] font-semibold";
    if (n < step) return "text-[12.5px]";
    return "text-[12.5px] text-tertiary";
  };

  const continueClick = () => {
    if (step === 3) {
      navigate(all_routes.accounts);
      return;
    }
    setStep((current) => Math.min(3, current + 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const backClick = () => {
    setStep((current) => Math.max(1, current - 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <Breadcrumb title="Add Account" />
      <main className="p-4 lg:p-6 space-y-5 w-full mx-auto max-w-full">
        {/* ============ Header ============ */}
        <div className="flex items-center gap-3">
          <Link to={all_routes.accounts} className="header-icon-btn" aria-label="بازگشت">
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">Add Account</h1>
            <p className="text-[12px] mt-0.5 text-tertiary">
              <span className="flex items-center gap-1.5">
                <i className="icon-check text-[11px] text-success-500" />
                Autosaved 12s ago
              </span>
            </p>
          </div>
        </div>

        {/* ============ Step Indicator ============ */}
        <div className="flex items-center">
          {STEPS.map((label, index) => (
            <Fragment key={label}>
              <button
                type="button"
                className="flex items-center gap-2 wizard-step-nav"
                onClick={() => setStep(index + 1)}
              >
                <span className={dotClass(index)}>
                  {index + 1 < step ? <i className="icon-check text-[11px]" /> : index + 1}
                </span>
                <span className={labelClass(index)}>{label}</span>
              </button>
              {index < STEPS.length - 1 && <div className="flex-1 h-px mx-3 u-background-border-default" />}
            </Fragment>
          ))}
        </div>

        {/* ============ Step 1: General ============ */}
        {step === 1 && (
          <div className="space-y-5">
            <div className="surface-card p-5 lg:p-6 space-y-5">
              <h2 className="font-display font-bold text-[14px]">اطلاعات عمومی</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                    Account Name <span className="text-danger-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Operating Account"
                    className="w-full field-control"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                  />
                  <p className="text-[11px] mt-1 text-tertiary">This name appears on all statements.</p>
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                    Account Type <span className="text-danger-500">*</span>
                  </label>
                  <Select
                    aria-label="Account type"
                    options={TYPE_OPTIONS}
                    value={type}
                    onChange={(value) => setType(value ?? type)}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                    ارز
                  </label>
                  <Select
                    aria-label="ارز"
                    options={CURRENCY_OPTIONS}
                    value={currency}
                    onChange={(value) => setCurrency(value ?? currency)}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                    Opening Balance (ریال)
                  </label>
                  <AmountInput
                    placeholder="$0.00"
                    className="w-full field-control"
                    value={balance}
                    onValueChange={(rawValue) => setBalance(rawValue)}
                  />
                </div>
              </div>

              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                  توضیحات
                </label>
                <div className="mt-1.5 rounded-lg overflow-hidden border-subtle">
                  <div className="flex items-center gap-1 p-1.5 border-b u-background-surface-sunken_border-color-border-subtle">
                    <button type="button" className="header-icon-btn !size-7" aria-label="پررنگ">
                      <i className="icon-bold text-[12px]" />
                    </button>
                    <button type="button" className="header-icon-btn !size-7" aria-label="مورب">
                      <i className="icon-italic text-[12px]" />
                    </button>
                    <button type="button" className="header-icon-btn !size-7" aria-label="Underline">
                      <i className="icon-underline text-[12px]" />
                    </button>
                    <span className="w-px h-4 mx-1 u-background-border-default" />
                    <button type="button" className="header-icon-btn !size-7" aria-label="نمای فهرستی">
                      <i className="icon-list text-[12px]" />
                    </button>
                    <button type="button" className="header-icon-btn !size-7" aria-label="پیوند">
                      <i className="icon-link-2 text-[12px]" />
                    </button>
                  </div>
                  <textarea
                    rows={3}
                    placeholder="Add internal notes about this account…"
                    className="w-full p-3 text-[12.5px] outline-none bg-raised"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                  Supporting Documents
                </label>
                <div className="flex items-center justify-center p-6 rounded-lg border-2 border-dashed text-center mt-1.5 u-border-color-border-default">
                  <div>
                    <i className="icon-cloud-upload text-[22px] text-tertiary" />
                    <p className="text-[11.5px] mt-1.5 text-tertiary">
                      Drag files here or click to browse · PDF, PNG up to 10MB
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* ============ Dynamic Section: Signatories ============ */}
            <div className="surface-card p-5 lg:p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display font-bold text-[14px]">Authorized Signatories</h2>
                <button type="button" className="btn btn-outline !text-[11.5px] !py-1.5">
                  <i className="icon-plus text-[12px]" />
                  Add Signatory
                </button>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-2.5 p-3 rounded-lg bg-sunken">
                  <input
                    type="text"
                    placeholder="Full name"
                    className="flex-1 py-2 px-2.5 rounded-lg text-[12.5px] outline-none bg-raised-bordered"
                  />
                  <input
                    type="text"
                    placeholder="عنوان"
                    className="flex-1 py-2 px-2.5 rounded-lg text-[12.5px] outline-none bg-raised-bordered"
                  />
                  <button type="button" className="header-icon-btn !size-8 text-danger-600" aria-label="حذف">
                    <i className="icon-circle-minus text-[14px]" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ============ Step 2: Ownership ============ */}
        {step === 2 && (
          <div className="space-y-5">
            <div className="surface-card p-5 lg:p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display font-bold text-[14px]">Owners &amp; Beneficiaries</h2>
                <button type="button" className="btn btn-outline !text-[11.5px] !py-1.5" onClick={addOwner}>
                  <i className="icon-plus text-[12px]" />
                  Add Owner
                </button>
              </div>
              <div className="space-y-3">
                {owners.map((owner) => (
                  <div key={owner.id} className="owner-row flex items-center gap-2.5 p-3 rounded-lg bg-sunken">
                    <input
                      type="text"
                      placeholder="Full name"
                      aria-label="Owner name"
                      className="flex-1 py-2 px-2.5 rounded-lg text-[12.5px] outline-none bg-raised-bordered"
                      value={owner.name}
                      onChange={(event) => updateOwner(owner.id, { name: event.target.value })}
                    />
                    <input
                      type="text"
                      placeholder="نسبت"
                      aria-label="Owner relationship"
                      className="flex-1 py-2 px-2.5 rounded-lg text-[12.5px] outline-none bg-raised-bordered"
                      value={owner.relationship}
                      onChange={(event) => updateOwner(owner.id, { relationship: event.target.value })}
                    />
                    <div className="relative w-24 shrink-0">
                      <input
                        type="text"
                        placeholder="0"
                        aria-label="Owner percent"
                        className="w-full py-2 px-2.5 pe-6 rounded-lg text-[12.5px] outline-none text-end bg-raised-bordered"
                        value={owner.percent}
                        onChange={(event) => updateOwner(owner.id, { percent: event.target.value })}
                      />
                      <span className="absolute top-1/2 -translate-y-1/2 end-2 text-[11px] text-tertiary">%</span>
                    </div>
                    <button
                      type="button"
                      className="header-icon-btn !size-8 text-danger-600 owner-row-remove"
                      aria-label="حذف"
                      onClick={() => removeOwner(owner.id)}
                    >
                      <i className="icon-circle-minus text-[14px]" />
                    </button>
                  </div>
                ))}
              </div>
              <p className="text-[11px] mt-3 text-tertiary">Total ownership should equal 100%.</p>
            </div>

            <div className="surface-card p-5 lg:p-6 space-y-4">
              <h2 className="font-display font-bold text-[14px]">Compliance</h2>
              <label className="flex items-start gap-2.5 text-[12.5px]">
                <input type="checkbox" className="size-4 rounded mt-0.5 accent-primary" />
                <span>All beneficial owners have been verified and identification documents collected.</span>
              </label>
              <label className="flex items-start gap-2.5 text-[12.5px]">
                <input type="checkbox" className="size-4 rounded mt-0.5 accent-primary" />
                <span>This account is not being opened on behalf of a politically exposed person (PEP).</span>
              </label>
            </div>
          </div>
        )}

        {/* ============ Step 3: Review ============ */}
        {step === 3 && (
          <div className="space-y-5">
            <div className="surface-card p-5 lg:p-6">
              <h2 className="font-display font-bold text-[14px] mb-4">Review &amp; Confirm</h2>
              <div className="space-y-4">
                <div>
                  <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 text-tertiary">
                    General Information
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[12.5px]">
                    <div>
                      <p className="text-tertiary">Account Name</p>
                      <p className="font-semibold">{name.trim() || "—"}</p>
                    </div>
                    <div>
                      <p className="text-tertiary">Account Type</p>
                      <p className="font-semibold">{type}</p>
                    </div>
                    <div>
                      <p className="text-tertiary">ارز</p>
                      <p className="font-semibold">{currency}</p>
                    </div>
                    <div>
                      <p className="text-tertiary">Opening Balance</p>
                      <p className="font-semibold">{balance.trim() || "$0.00"}</p>
                    </div>
                  </div>
                </div>
                <div className="pt-4 border-t border-color-subtle">
                  <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 text-tertiary">
                    Owners &amp; Beneficiaries
                  </p>
                  <div className="space-y-2 text-[12.5px]">
                    {owners.length === 0 ? (
                      <p className="text-tertiary">No owners added.</p>
                    ) : (
                      owners.map((owner) => (
                        <div key={owner.id} className="flex items-center justify-between p-2.5 rounded-lg bg-sunken">
                          <span>
                            {owner.name.trim() || "Unnamed owner"}{" "}
                            <span className="text-tertiary">· {owner.relationship.trim() || "—"}</span>
                          </span>
                          <span className="font-semibold">{owner.percent.trim() || "0"}%</span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* ============ Sticky Action Footer ============ */}
      <div className="sticky bottom-0 z-40 border-t px-4 lg:px-6 py-3 bg-raised-border-color">
        <div className="flex items-center justify-between max-w-[880px] mx-auto">
          <div className="flex items-center gap-2">
            <Link to={all_routes.accounts} className="btn btn-outline !text-[12.5px] order-last ms-auto">
              انصراف
            </Link>
            {step > 1 && (
              <button type="button" className="btn btn-outline !text-[12.5px]" onClick={backClick}>
                <i className="icon-arrow-left text-[13px]" />
                بازگشت
              </button>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px]">
              <i className="icon-save text-[13px]" />
              ذخیره پیش‌نویس
            </button>
            <button type="button" className="btn btn-primary !text-[12.5px]" onClick={continueClick}>
              {step === 3 ? (
                <>
                  <i className="icon-check text-[13px]" />
                  Create Account
                </>
              ) : (
                <>
                  ادامه
                  <i className="icon-arrow-right text-[13px]" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default AccountAdd;
