import { useId, useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";
import NoticeModal, { type Notice } from "../shared/noticeModal";

const LABEL = "text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary";
const options = (values: string[]) => values.map((value) => ({ value, label: value }));
const RULE_FIELDS = options(["Lifetime Value", "Order Count", "Last Purchase", "Location", "Marketing Opt-in"]);
const RULE_OPERATORS = options(["is greater than", "is less than", "equals", "contains"]);

const DRAFT_SAVED: Notice = {
  tone: "u-background-color-success-50_color-color-success-600",
  icon: "icon-check",
  title: "Draft Saved",
  message: "Your segment draft has been saved.",
  action: { label: "Continue" },
};
const CREATED: Notice = {
  tone: "u-background-color-success-50_color-color-success-600",
  icon: "icon-check-circle-2",
  title: "Segment Created",
  message: "Customers matching your rules are being added to this segment.",
  action: { label: "Back to Segments", to: all_routes.customerSegments },
};
const NAME_REQUIRED: Notice = {
  tone: "u-background-color-danger-50_color-color-danger-600",
  icon: "icon-triangle-alert",
  title: "Missing Required Fields",
  message: "Please enter a segment name before creating it.",
  action: { label: "Got It" },
};

const SegmentAdd = () => {
  const id = useId();
  const [name, setName] = useState("");
  const [showError, setShowError] = useState(false);
  // Each rule row's key; a new row starts from the default field and operator.
  const [rules, setRules] = useState([1]);
  const [notice, setNotice] = useState<Notice | null>(null);

  const nameMissing = !name.trim();

  const createSegment = () => {
    setShowError(nameMissing);
    setNotice(nameMissing ? NAME_REQUIRED : CREATED);
  };

  return (
    <>
      <Breadcrumb title="بخش جدید" />
      <main className="p-4 lg:p-6 space-y-4 w-full mx-auto pb-24 max-w-full">
        <div className="flex items-center gap-3">
          <Link to={all_routes.customerSegments} className="header-icon-btn" aria-label="بازگشت">
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">بخش جدید</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">گروهی از مشتریان را بر اساس قواعد تعریف کنید</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-4">
          <div className="space-y-4">
            <div className="surface-card p-5 space-y-4">
              <h2 className="font-display font-bold text-[14px]">جزئیات بخش</h2>
              <div>
                <label className={LABEL} htmlFor={`${id}-name`}>
                  Segment Name <span className="u-color-color-danger-500">*</span>
                </label>
                <input
                  type="text"
                  id={`${id}-name`}
                  placeholder="e.g. High-Value Repeat Buyers"
                  className={`w-full field-control${showError && nameMissing ? " !border-danger-500" : ""}`}
                  aria-invalid={(showError && nameMissing) || undefined}
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                />
              </div>
              <div>
                <label className={LABEL} htmlFor={`${id}-description`}>
                  توضیحات
                </label>
                <textarea
                  id={`${id}-description`}
                  rows={2}
                  placeholder="What is this segment used for?"
                  className="w-full p-3 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                />
              </div>
            </div>

            <div className="surface-card p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-display font-bold text-[14px]">Rules</h2>
                <button
                  type="button"
                  className="btn btn-outline !text-[11.5px] !py-1.5"
                  onClick={() => setRules((current) => [...current, current[current.length - 1] + 1])}
                >
                  <i className="icon-plus text-[12px]" />
                  Add Rule
                </button>
              </div>
              <div className="space-y-2.5">
                {rules.map((rule, index) => (
                  <div key={rule} className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <Select aria-label={`Rule ${index + 1} field`} options={RULE_FIELDS} defaultValue="Lifetime Value" />
                    <Select
                      aria-label={`Rule ${index + 1} condition`}
                      options={RULE_OPERATORS}
                      defaultValue="is greater than"
                    />
                    <input
                      type="text"
                      placeholder="مقدار"
                      aria-label={`Rule ${index + 1} value`}
                      className="field-control"
                    />
                  </div>
                ))}
              </div>
              <p className="text-[11px] u-color-text-tertiary">
                Customers matching <b>all</b> rules will be added to this segment.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="surface-card p-5 space-y-3">
              <h2 className="font-display font-bold text-[13px]">وضعیت</h2>
              <label className="flex items-center gap-2.5 text-[12.5px]">
                <input
                  type="radio"
                  name="segStatus"
                  defaultChecked
                  className="size-4 u-accent-color-color-primary-600"
                />
                <span>فعال</span>
              </label>
              <label className="flex items-center gap-2.5 text-[12.5px]">
                <input type="radio" name="segStatus" className="size-4 u-accent-color-color-primary-600" />
                <span>پیش‌نویس</span>
              </label>
            </div>
            <div className="surface-card p-5 space-y-3">
              <h2 className="font-display font-bold text-[13px]">به‌روزرسانی خودکار</h2>
              <label className="flex items-center justify-between text-[12.5px] font-medium cursor-pointer">
                <span>به‌روزرسانی روزانهٔ بخش</span>
                <input type="checkbox" defaultChecked className="size-4 rounded u-accent-color-color-primary-600" />
              </label>
            </div>
            <div className="surface-card p-4 flex gap-2.5 u-background-color-mix-in-oklab-color-primary-500-6-surface-ra">
              <i className="icon-sparkles text-[15px] shrink-0 mt-0.5 u-color-color-primary-600" />
              <p className="text-[11.5px] u-color-text-secondary">
                Tip: Segments with 2-3 rules tend to be more actionable for targeted campaigns than very broad or very
                narrow ones.
              </p>
            </div>
          </div>
        </div>
      </main>

      <div className="sticky bottom-0 z-40 border-t px-4 lg:px-6 py-3 u-background-surface-raised_border-color-border-subtle">
        <div className="flex items-center justify-between max-w-[1600px] mx-auto">
          <Link to={all_routes.customerSegments} className="btn btn-outline !text-[12.5px] order-last ms-auto">
            انصراف
          </Link>
          <div className="flex items-center gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setNotice(DRAFT_SAVED)}>
              <i className="icon-save text-[13px]" />
              ذخیره پیش‌نویس
            </button>
            <button type="button" className="btn btn-primary !text-[12.5px]" onClick={createSegment}>
              <i className="icon-check text-[13px]" />
              Create Segment
            </button>
          </div>
        </div>
      </div>

      <NoticeModal notice={notice} onClose={() => setNotice(null)} />
    </>
  );
};

export default SegmentAdd;
