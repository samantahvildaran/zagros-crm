import { useState } from "react";
import DraftSavedModal from "../../../components/modal/DraftSavedModal";
import PublishSuccessModal from "../../../components/modal/PublishSuccessModal";
import ValidationErrorModal from "../../../components/modal/ValidationErrorModal";
import { Link } from "react-router-dom";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";

const AddressAdd = () => {
  const [name, setName] = useState("Diane Whitfield");
  const [line1, setLine1] = useState("");
  const [city, setCity] = useState("");
  const [draftOpen, setDraftOpen] = useState(false);
  const [createdOpen, setCreatedOpen] = useState(false);
  const [invalidOpen, setInvalidOpen] = useState(false);

  const publish = () => {
    if (!(name.trim() && line1.trim() && city.trim())) {
      setInvalidOpen(true);
      return;
    }
    setCreatedOpen(true);
  };

  return (
    <>
      <main className="p-4 lg:p-6 w-full mx-auto max-w-full">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <Link
              to={all_routes.customerAddresses}
              className="header-icon-btn"
              aria-label="بازگشت"
            >
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">
                Add Address
              </h1>
              <p className="text-[12px] mt-0.5 text-tertiary">
                New shipping or billing address for Diane Whitfield
              </p>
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
              <h2 className="font-display font-bold text-[14px] mb-4">
                تماس
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                    {"Full Name "}
                    <span className="text-danger-600">*</span>
                  </label>{" "}
                  <input
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                    تلفن
                  </label>{" "}
                  <input
                    type="text"
                    placeholder="+1 (555) 000-0000"
                    className="w-full field-control"
                  />
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                آدرس
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                    {"Address Line 1 "}
                    <span className="text-danger-600">*</span>
                  </label>{" "}
                  <input
                    type="text"
                    value={line1}
                    onChange={(event) => setLine1(event.target.value)}
                    placeholder="Street address"
                    className="w-full field-control"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                    Address Line 2
                  </label>{" "}
                  <input
                    type="text"
                    placeholder="Apartment, suite, unit… (optional)"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                    {"City "}
                    <span className="text-danger-600">*</span>
                  </label>{" "}
                  <input
                    type="text"
                    value={city}
                    onChange={(event) => setCity(event.target.value)}
                    placeholder="شهر"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                    State / Province
                  </label>{" "}
                  <input
                    type="text"
                    placeholder="State / Province"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                    Postal Code
                  </label>{" "}
                  <input
                    type="text"
                    placeholder="ZIP / Postal code"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label
                    className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary"
                    htmlFor="addressAdd_1"
                  >
                    {"Country "}
                    <span className="text-danger-600">*</span>
                  </label>{" "}
                  <Select
                    inputId="addressAdd_1"
                    options={[
                      { value: "United States", label: "United States" },
                      { value: "United Kingdom", label: "United Kingdom" },
                      { value: "Canada", label: "Canada" },
                      { value: "Australia", label: "Australia" },
                    ]}
                    defaultValue={"United States"}
                  />
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Delivery Notes
              </h2>
              <textarea
                rows={3}
                placeholder="Gate codes, landmark, drop-off instructions…"
                className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none bg-sunken-bordered"
              />
            </div>
          </div>
          <div className="space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">
                Address Type
              </h2>
              <div className="space-y-2">
                <label className="radio-option flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer bg-sunken">
                  <input
                    type="radio"
                    name="adType"
                    className="accent-primary"
                    defaultChecked
                  />
                  <span className="text-[12.5px] font-medium">خانه</span>
                </label>{" "}
                <label className="radio-option flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer bg-sunken">
                  <input
                    type="radio"
                    name="adType"
                    className="accent-primary"
                  />
                  <span className="text-[12.5px] font-medium">Work</span>
                </label>{" "}
                <label className="radio-option flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer bg-sunken">
                  <input
                    type="radio"
                    name="adType"
                    className="accent-primary"
                  />
                  <span className="text-[12.5px] font-medium">سایر</span>
                </label>
              </div>
            </div>
            <div className="surface-card p-5 space-y-3">
              <h2 className="font-display font-bold text-[13px]">Usage</h2>
              <label className="flex items-center gap-2.5 text-[12.5px]">
                <input
                  type="checkbox"
                  className="size-4 rounded accent-primary"
                  defaultChecked
                />
                <span>Set as default shipping address</span>
              </label>{" "}
              <label className="flex items-center gap-2.5 text-[12.5px]">
                <input
                  type="checkbox"
                  className="size-4 rounded accent-primary"
                />
                <span>Also use as billing address</span>
              </label>
            </div>
            <div className="surface-card p-4 u-background-color-primary-50_border-color-color-primary-200">
              <p className="flex items-center gap-2 text-[12.5px] font-semibold u-color-color-primary-700">
                <i className="icon-sparkle text-[13px]" />
                AI Suggestion
              </p>
              <p className="text-[11.5px] mt-1.5 text-secondary">
                Diane's last 3 orders shipped to San Francisco, CA — consider
                matching city/state to speed up checkout.
              </p>
            </div>
          </div>
        </div>
      </main>
      <div className="sticky bottom-0 z-40 border-t bg-raised-border-color">
        <div className="px-4 lg:px-6 py-4 flex items-center justify-between gap-2">
          <Link
            to={all_routes.customerAddresses}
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
              ذخیره به‌عنوان پیش‌نویس
            </button>{" "}
            <button
              type="button"
              className="btn btn-primary !text-[12.5px]"
              onClick={publish}
            >
              <i className="icon-check text-[13px]" />
              Save Address
            </button>
          </div>
        </div>
      </div>
      <DraftSavedModal
        open={draftOpen}
        onClose={() => setDraftOpen(false)}
        message="This address has been saved as a draft. You can finish it anytime from Addresses."
        goLabel="Go to Addresses"
        goTo={all_routes.customerAddresses}
      />
      <PublishSuccessModal
        open={createdOpen}
        onClose={() => setCreatedOpen(false)}
        title="Address saved"
        message="The new address has been added to Diane Whitfield's account."
        viewLabel="View Addresses"
        viewTo={all_routes.customerAddresses}
        addAnotherLabel="Add Another"
        addAnotherTo={all_routes.addressAdd}
      />
      <ValidationErrorModal
        open={invalidOpen}
        onClose={() => setInvalidOpen(false)}
        message="Please fill in the name, address line 1, and city before continuing."
      />
    </>
  );
};

export default AddressAdd;
