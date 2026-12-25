import { useState } from "react";
import { Link } from "react-router-dom";
import DatePicker from "../../../components/date-picker/DatePicker";
import DraftSavedModal from "../../../components/modal/DraftSavedModal";
import PublishResultModal, { type PublishResult } from "../../../components/modal/PublishResultModal";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";

const COURSES = ["UX Design Fundamentals", "Data Analysis with Python", "Product Management 101"];
const COURSE_OPTIONS = COURSES.map((value) => ({ value, label: value }));

const PollAdd = () => {
  const [question, setQuestion] = useState("");
  const [course, setCourse] = useState(COURSES[0]);
  const [options, setOptions] = useState(["", ""]);
  const [status, setStatus] = useState<"Open Now" | "Draft">("Open Now");
  const [closesOn, setClosesOn] = useState("");
  const [allowMultiple, setAllowMultiple] = useState(false);
  const [showResultsAfterVoting, setShowResultsAfterVoting] = useState(true);
  const [draftOpen, setDraftOpen] = useState(false);
  const [publishResult, setPublishResult] = useState<PublishResult | null>(null);

  const setOption = (index: number, value: string) =>
    setOptions((current) => current.map((option, i) => (i === index ? value : option)));
  const addOption = () => setOptions((current) => [...current, ""]);
  const removeOption = (index: number) => setOptions((current) => current.filter((_, i) => i !== index));

  const saveDraft = () => {
    setStatus("Draft");
    setDraftOpen(true);
  };

  const publish = () => {
    if (!question.trim() || options.filter((option) => option.trim()).length < 2) {
      setPublishResult({ published: false, errors: ["Please enter a question and at least two answer options."] });
      return;
    }
    setStatus("Open Now");
    setPublishResult({ published: true, name: question });
  };

  const resetForm = () => {
    setQuestion("");
    setCourse(COURSES[0]);
    setOptions(["", ""]);
    setStatus("Open Now");
    setClosesOn("");
    setAllowMultiple(false);
    setShowResultsAfterVoting(true);
    setPublishResult(null);
  };

  return (
    <>
      <main className="p-4 lg:p-6 max-w-full w-full mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <Link to={all_routes.lmsPolls} className="header-icon-btn" aria-label="بازگشت">
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">Create Poll</h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">Get quick feedback from your learners</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-4 items-start">
          <div className="space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">Poll Question</h2>
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  Question <span className="u-color-color-danger-600">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Which topic should we cover next?"
                  className="w-full field-control"
                  value={question}
                  onChange={(event) => setQuestion(event.target.value)}
                />
              </div>
              <div className="mt-4">
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">دوره</label>
                <Select aria-label="دوره" options={COURSE_OPTIONS} value={course} onChange={(value) => setCourse(value ?? COURSES[0])} />
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">Answer Options</h2>
              <div className="space-y-2.5">
                {options.map((option, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <input
                      type="text"
                      placeholder={`Option ${index + 1}`}
                      className="w-full field-control"
                      value={option}
                      onChange={(event) => setOption(index, event.target.value)}
                    />
                    <button
                      type="button"
                      className="header-icon-btn !size-8"
                      aria-label="Remove option"
                      onClick={() => removeOption(index)}
                    >
                      <i className="icon-x text-[12px]" />
                    </button>
                  </div>
                ))}
              </div>
              <button type="button" className="btn btn-outline !text-[12px] mt-3" onClick={addOption}>
                <i className="icon-plus text-[12px]" />
                Add Option
              </button>
            </div>
          </div>

          {/* Right rail */}
          <div className="space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">وضعیت</h2>
              <div className="space-y-2">
                <label className="radio-option flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken">
                  <input
                    type="radio"
                    name="pollStatus"
                    className="u-accent-color-color-primary-600"
                    checked={status === "Open Now"}
                    onChange={() => setStatus("Open Now")}
                  />
                  <span className="text-[12.5px] font-medium">Open Now</span>
                </label>
                <label className="radio-option flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken">
                  <input
                    type="radio"
                    name="pollStatus"
                    className="u-accent-color-color-primary-600"
                    checked={status === "Draft"}
                    onChange={() => setStatus("Draft")}
                  />
                  <span className="text-[12.5px] font-medium">پیش‌نویس</span>
                </label>
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">تنظیمات</h2>
              <div className="space-y-3">
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Closes On
                  </label>
                  <DatePicker value={closesOn} onChange={(_dates, dateStr) => setClosesOn(dateStr)} />
                </div>
                <label className="flex items-center justify-between text-[12.5px] font-medium">
                  <span>Allow multiple choices</span>
                  <input
                    type="checkbox"
                    className="size-4 rounded u-accent-color-color-primary-600"
                    checked={allowMultiple}
                    onChange={(event) => setAllowMultiple(event.target.checked)}
                  />
                </label>
                <label className="flex items-center justify-between text-[12.5px] font-medium">
                  <span>Show results after voting</span>
                  <input
                    type="checkbox"
                    className="size-4 rounded u-accent-color-color-primary-600"
                    checked={showResultsAfterVoting}
                    onChange={(event) => setShowResultsAfterVoting(event.target.checked)}
                  />
                </label>
              </div>
            </div>

            <div className="surface-card p-4 u-background-color-primary-50_border-color-color-primary-200">
              <p className="flex items-center gap-2 text-[12.5px] font-semibold u-color-color-primary-700">
                <i className="icon-sparkle text-[13px]" />
                پیشنهادهای هوش مصنوعی
              </p>
              <p className="text-[11.5px] mt-1.5 u-color-text-secondary">Polls with 2-4 answer options get the highest response rates.</p>
            </div>
          </div>
        </div>
      </main>

      <div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle">
        <div className="mx-auto p-4 flex items-center justify-between gap-2">
          <Link to={all_routes.lmsPolls} className="btn btn-outline !text-[12.5px] order-last ms-auto">
            انصراف
          </Link>
          <div className="flex items-center gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={saveDraft}>
              <i className="icon-save text-[13px]" />
              ذخیره به‌عنوان پیش‌نویس
            </button>
            <button type="button" className="btn btn-primary !text-[12.5px]" onClick={publish}>
              <i className="icon-check text-[13px]" />
              Launch Poll
            </button>
          </div>
        </div>
      </div>

      <DraftSavedModal
        open={draftOpen}
        onClose={() => setDraftOpen(false)}
        message="Your progress has been saved. You can come back and finish this poll anytime."
        goLabel="Go to Polls"
        goTo={all_routes.lmsPolls}
        iconClassName="u-background-color-primary-100_color-color-primary-700"
      />
      <PublishResultModal
        result={publishResult}
        onClose={() => setPublishResult(null)}
        onAddAnother={resetForm}
        successTitle="Poll launched"
        successMessage={(name) => `"${name}" is now live for your learners.`}
        failTitle="Can't launch this poll yet"
        failMessage="Please fix the issues below and try again."
        viewLabel="View Polls"
        viewTo={all_routes.lmsPolls}
        addAnotherLabel="Add Another"
      />
    </>
  );
};

export default PollAdd;
