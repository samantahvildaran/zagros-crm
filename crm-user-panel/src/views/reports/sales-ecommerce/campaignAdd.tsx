import AmountInput from "../../../components/amount-input/AmountInput";
import { useState } from "react";
import DatePicker from "../../../components/date-picker/DatePicker";
import {
  CompactDraftSavedModal,
  CompactSuccessModal,
  CompactValidationModal,
} from "../../../components/modal/CompactDialogs";
import { Link } from "react-router-dom";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";

const CampaignAdd = () => {
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [draftOpen, setDraftOpen] = useState(false);
  const [createdOpen, setCreatedOpen] = useState(false);
  const [invalidOpen, setInvalidOpen] = useState(false);

  const publish = () => {
    if (!(name.trim() && code.trim())) {
      setInvalidOpen(true);
      return;
    }
    setCreatedOpen(true);
  };

  return (
    <>
      <main className="p-4 lg:p-6 space-y-4 w-full mx-auto pb-24 max-w-full">
        <div className="flex items-center gap-3">
          <Link
            to={all_routes.discountCouponReport}
            className="header-icon-btn"
            aria-label="بازگشت"
          >
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">New Campaign</h1>
            <p className="text-[12px] mt-0.5 text-tertiary">
              Create a discount or coupon campaign
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-4">
          <div className="space-y-4">
            <div className="surface-card p-5 space-y-4">
              <h2 className="font-display font-bold text-[14px]">
                Campaign Details
              </h2>
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                  {"Campaign Name "}
                  <span className="text-danger-500">*</span>
                </label>{" "}
                <input
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="e.g. Summer Sale 2026"
                  className="w-full field-control"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                    {"Coupon Code "}
                    <span className="text-danger-500">*</span>
                  </label>{" "}
                  <input
                    type="text"
                    value={code}
                    onChange={(event) => setCode(event.target.value)}
                    placeholder="e.g. SUMMER25"
                    className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none uppercase bg-sunken-bordered"
                  />
                </div>
                <div>
                  <label
                    className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary"
                    htmlFor="campaignAdd_1"
                  >
                    Discount Type
                  </label>{" "}
                  <Select
                    inputId="campaignAdd_1"
                    options={[
                      { value: "Percentage off", label: "Percentage off" },
                      { value: "Fixed amount off", label: "Fixed amount off" },
                      { value: "Free shipping", label: "Free shipping" },
                      { value: "Buy X get Y", label: "Buy X get Y" },
                    ]}
                    defaultValue={"Percentage off"}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                    مقدار
                  </label>{" "}
                  <input
                    type="text"
                    placeholder="e.g. 25"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                    Minimum Order Value (ریال)
                  </label>
                  <div className="relative mt-1.5">
                    <span className="absolute top-1/2 -translate-y-1/2 start-2.5 text-[12px] text-tertiary">
                      ریال
                    </span>{" "}
                    <AmountInput
                      placeholder="0.00"
                      className="w-full py-2 ps-6 pe-2.5 rounded-lg text-[12.5px] outline-none bg-sunken-bordered"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="surface-card p-5 space-y-4">
              <h2 className="font-display font-bold text-[14px]">
                Schedule & Limits
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                    تاریخ شروع
                  </label>{" "}
                  <DatePicker
                    dateFormat="M j, Y"
                    placeholder="انتخاب تاریخ"
                    icon={null}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                    تاریخ پایان
                  </label>{" "}
                  <DatePicker
                    dateFormat="M j, Y"
                    placeholder="انتخاب تاریخ"
                    icon={null}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                    Total Redemption Limit
                  </label>{" "}
                  <input
                    type="number"
                    placeholder="e.g. 500"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                    Per-Customer Limit
                  </label>{" "}
                  <input
                    type="number"
                    placeholder="e.g. 1"
                    className="w-full field-control"
                  />
                </div>
              </div>
            </div>
            <div className="surface-card p-5 space-y-4">
              <h2 className="font-display font-bold text-[14px]">
                Eligibility
              </h2>
              <div>
                <label
                  className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary"
                  htmlFor="campaignAdd_2"
                >
                  Applies To
                </label>{" "}
                <Select
                  inputId="campaignAdd_2"
                  options={[
                    { value: "All products", label: "All products" },
                    {
                      value: "Specific categories",
                      label: "Specific categories",
                    },
                    { value: "Specific products", label: "Specific products" },
                    {
                      value: "Specific customer segment",
                      label: "Specific customer segment",
                    },
                  ]}
                  defaultValue={"All products"}
                />
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <div className="surface-card p-5 space-y-3">
              <h2 className="font-display font-bold text-[13px]">وضعیت</h2>
              <label className="flex items-center gap-2.5 text-[12.5px]">
                <input
                  type="radio"
                  name="campStatus"
                  className="size-4 accent-primary"
                  defaultChecked
                />{" "}
                <span>فعال</span>
              </label>{" "}
              <label className="flex items-center gap-2.5 text-[12.5px]">
                <input
                  type="radio"
                  name="campStatus"
                  className="size-4 accent-primary"
                />{" "}
                <span>زمان‌بندی‌شده</span>
              </label>{" "}
              <label className="flex items-center gap-2.5 text-[12.5px]">
                <input
                  type="radio"
                  name="campStatus"
                  className="size-4 accent-primary"
                />{" "}
                <span>پیش‌نویس</span>
              </label>
            </div>
            <div className="surface-card p-4 flex gap-2.5 u-background-color-mix-in-oklab-color-primary-500-6-surface-ra">
              <i className="icon-sparkles text-[15px] shrink-0 mt-0.5 text-primary-600" />
              <p className="text-[11.5px] text-secondary">
                Tip: Campaigns with a minimum order value see 18% higher average
                order value than unrestricted coupons.
              </p>
            </div>
          </div>
        </div>
      </main>
      <div className="sticky bottom-0 z-40 border-t px-4 lg:px-6 py-3 bg-raised-border-color">
        <div className="flex items-center justify-between max-w-[1600px] mx-auto">
          <Link
            to={all_routes.discountCouponReport}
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
              Create Campaign
            </button>
          </div>
        </div>
      </div>
      <CompactDraftSavedModal
        open={draftOpen}
        onClose={() => setDraftOpen(false)}
        title="پیش‌نویس ذخیره شد"
        message="Your campaign draft has been saved."
      />
      <CompactSuccessModal
        open={createdOpen}
        onClose={() => setCreatedOpen(false)}
        title="Campaign Created"
        message="Your discount campaign is now live."
        linkLabel="Back to Report"
        linkTo={all_routes.discountCouponReport}
      />
      <CompactValidationModal
        open={invalidOpen}
        onClose={() => setInvalidOpen(false)}
        title="فیلدهای الزامی تکمیل نشده‌اند"
        message="Please enter a campaign name and coupon code before creating this campaign."
      />
    </>
  );
};

export default CampaignAdd;
