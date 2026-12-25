import { useState } from "react";
import { useRowList } from "../../../hooks/useRowList";
import DraftSavedModal from "../../../components/modal/DraftSavedModal";
import PublishResultModal from "../../../components/modal/PublishResultModal";
import type { PublishResult } from "../../../components/modal/PublishResultModal";
import { Link } from "react-router-dom";
import DatePicker from "../../../components/date-picker/DatePicker";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";

const GoalAdd = () => {
  const rows = useRowList(1);
  const [name, setName] = useState("");
  const [draftOpen, setDraftOpen] = useState(false);
  const [result, setResult] = useState<PublishResult | null>(null);

  const publish = () => {
    const errors: string[] = [];
    if (!name.trim()) errors.push("Goal Name is required.");
    setResult(
      errors.length
        ? { published: false, errors }
        : { published: true, name: name.trim() },
    );
  };

  return (
    <>
      <main className="p-4 lg:p-6 max-w-full w-full mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <Link
              to={all_routes.reviewGoals}
              className="header-icon-btn"
              aria-label="بازگشت"
            >
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">Add Goal</h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                Set a new review/rating target for a team, product or agent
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
              <h2 className="font-display font-bold text-[14px] mb-4">
                Goal Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    {"Goal Name "}
                    <span className="u-color-color-danger-600">*</span>
                  </label>{" "}
                  <input
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="e.g. Improve average CSAT to 4.6"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label
                    className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary"
                    htmlFor="goalAdd_1"
                  >
                    Metric
                  </label>{" "}
                  <Select
                    inputId="goalAdd_1"
                    options={[
                      { value: "Average Rating", label: "Average Rating" },
                      { value: "Response Rate", label: "Response Rate" },
                      { value: "Response Time", label: "Response Time" },
                      { value: "Resolution Rate", label: "Resolution Rate" },
                      { value: "NPS Score", label: "NPS Score" },
                    ]}
                    defaultValue={"Average Rating"}
                  />
                </div>
                <div>
                  <label
                    className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary"
                    htmlFor="goalAdd_2"
                  >
                    مالک
                  </label>{" "}
                  <Select
                    inputId="goalAdd_2"
                    options={[
                      { value: "Support Team", label: "Support Team" },
                      { value: "Sales Team", label: "Sales Team" },
                      { value: "Product Team", label: "Product Team" },
                      { value: "Individual Agent", label: "Individual Agent" },
                    ]}
                    defaultValue={"Support Team"}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Target Value
                  </label>{" "}
                  <input
                    type="text"
                    placeholder="e.g. 4.6"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Due Date
                  </label>
                  <DatePicker />
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                توضیحات
              </h2>
              <textarea
                rows={4}
                placeholder="Explain why this goal matters and how progress will be tracked…"
                className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle"
              />
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Milestones
              </h2>
              <div className="space-y-3">
                {rows.ids.map((id) => (
                  <div
                    key={id}
                    className="flex items-center gap-2.5 p-3 rounded-lg u-background-surface-sunken"
                  >
                    <input
                      type="text"
                      placeholder="Milestone label"
                      className="flex-1 py-2 px-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-raised_border-1px-solid-border-subtle"
                    />{" "}
                    <input
                      type="text"
                      placeholder="مقدار"
                      className="w-28 py-2 px-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-raised_border-1px-solid-border-subtle"
                    />
                    <button
                      type="button"
                      className="header-icon-btn !size-8 u-color-color-danger-600"
                      onClick={() => rows.remove(id)}
                      aria-label="حذف"
                    >
                      <i className="icon-circle-minus text-[14px]" />
                    </button>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={rows.add}
                className="btn btn-outline !text-[11.5px] !py-1.5 mt-3"
              >
                <i className="icon-plus text-[12px]" />
                Add Milestone
              </button>
            </div>
          </div>
          {/* Right rail */}
          <div className="space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">
                وضعیت
              </h2>
              <div className="space-y-2">
                <label className="radio-option flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken">
                  <input
                    type="radio"
                    name="goalStatus"
                    className="u-accent-color-color-primary-600"
                    defaultChecked
                  />{" "}
                  <span className="text-[12.5px] font-medium">فعال</span>
                </label>{" "}
                <label className="radio-option flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken">
                  <input
                    type="radio"
                    name="goalStatus"
                    className="u-accent-color-color-primary-600"
                  />{" "}
                  <span className="text-[12.5px] font-medium">پیش‌نویس</span>
                </label>
              </div>
            </div>
            <div className="surface-card p-4 u-background-color-primary-50_border-color-color-primary-200">
              <p className="flex items-center gap-2 text-[12.5px] font-semibold u-color-color-primary-700">
                <i className="icon-sparkle text-[13px]" />
                AI Suggestion
              </p>
              <p className="text-[11.5px] mt-1.5 u-color-text-secondary">
                Goals with at least 2 milestones are 31% more likely to be hit
                on time.
              </p>
            </div>
          </div>
        </div>
      </main>
      <div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle">
        <div className="mx-auto p-4 flex items-center justify-between gap-2">
          <Link
            to={all_routes.reviewGoals}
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
              Create Goal
            </button>
          </div>
        </div>
      </div>
      <DraftSavedModal
        open={draftOpen}
        onClose={() => setDraftOpen(false)}
        message="Your progress has been saved. You can come back and finish this goal anytime."
        goLabel="Go to Goals"
        goTo={all_routes.reviewGoals}
      />
      <PublishResultModal
        result={result}
        onClose={() => setResult(null)}
        onAddAnother={() => {
          setResult(null);
          setName("");
        }}
        successTitle="Goal created"
        successMessage={(n) => `"${n}" has been added to your review goals.`}
        failTitle="Can't create yet"
        failMessage="Please fix the following before creating this goal:"
        viewLabel="View Goals"
        viewTo={all_routes.reviewGoals}
        addAnotherLabel="Add Another"
      />
    </>
  );
};

export default GoalAdd;
