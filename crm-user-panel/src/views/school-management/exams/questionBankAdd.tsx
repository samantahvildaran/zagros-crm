import { useId, useState } from "react";
import { Link } from "react-router-dom";
import Modal from "../../../components/modal/Modal";
import PublishResultModal, { type PublishResult } from "../../../components/modal/PublishResultModal";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";

const DraftSavedModal = ({ open, onClose }: { open: boolean; onClose: () => void }) => {
  const id = useId();
  return (
    <Modal open={open} onClose={onClose} labelledBy={id} dialogClassName="!max-w-[420px] p-5 text-center">
      <span className="grid place-items-center size-12 rounded-full mx-auto mb-3 u-background-color-success-50_color-color-success-600">
        <i className="icon-check text-[20px]" />
      </span>
      <h3 id={id} className="font-display font-bold text-[15px]">
        پیش‌نویس ذخیره شد
      </h3>
      <p className="text-[12.5px] mt-1.5 u-color-text-tertiary">Your question draft has been saved.</p>
      <button type="button" className="btn btn-primary !text-[12.5px] mt-4 w-full justify-center" onClick={onClose}>
        ادامه
      </button>
    </Modal>
  );
};

const QUESTION_TYPES = ["Multiple Choice", "True/False", "Short Answer", "Essay"];
const DIFFICULTIES = ["Easy", "Medium", "Hard"];
const toOptions = (values: string[]) => values.map((value) => ({ value, label: value }));

const emptyForm = () => ({
  text: "",
  type: QUESTION_TYPES[0],
  topic: "",
  options: ["", "", ""],
  correctOption: 0,
  explanation: "",
  status: "Published" as "Published" | "Draft",
  difficulty: "Medium",
});

const QuestionBankAdd = () => {
  const [form, setForm] = useState(emptyForm());
  const [draftOpen, setDraftOpen] = useState(false);
  const [publishResult, setPublishResult] = useState<PublishResult | null>(null);
  const set = <K extends keyof ReturnType<typeof emptyForm>>(key: K, value: ReturnType<typeof emptyForm>[K]) =>
    setForm((current) => ({ ...current, [key]: value }));

  const setOption = (index: number, value: string) =>
    setForm((current) => ({ ...current, options: current.options.map((option, i) => (i === index ? value : option)) }));
  const addOption = () => setForm((current) => ({ ...current, options: [...current.options, ""] }));

  const saveDraft = () => {
    set("status", "Draft");
    setDraftOpen(true);
  };

  const publish = () => {
    if (!form.text.trim() || !form.topic.trim()) {
      setPublishResult({ published: false, errors: [] });
      return;
    }
    set("status", "Published");
    setPublishResult({ published: true, name: form.topic });
  };

  const optionLabel = (index: number) => String.fromCharCode(65 + index);

  return (
    <>
      <main className="p-4 lg:p-6 space-y-4 w-full mx-auto pb-24 max-w-full">
        {/* ============ Header ============ */}
        <div className="flex items-center gap-3">
          <Link to={all_routes.questionBank} className="header-icon-btn" aria-label="بازگشت">
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">Add Question</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">Add a reusable question to the library</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-4">
          {/* ============ Main Form ============ */}
          <div className="space-y-4">
            <div className="surface-card p-5 space-y-4">
              <h2 className="font-display font-bold text-[14px]">Question</h2>
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  Question Text <span className="u-color-color-danger-500">*</span>
                </label>
                <textarea
                  rows={3}
                  placeholder="e.g. What problem do compound components solve?"
                  className="w-full p-3 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                  value={form.text}
                  onChange={(event) => set("text", event.target.value)}
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Question Type <span className="u-color-color-danger-500">*</span>
                  </label>
                  <Select
                    aria-label="Question Type"
                    options={toOptions(QUESTION_TYPES)}
                    value={form.type}
                    onChange={(value) => set("type", value ?? QUESTION_TYPES[0])}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Topic <span className="u-color-color-danger-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. React"
                    className="w-full field-control"
                    value={form.topic}
                    onChange={(event) => set("topic", event.target.value)}
                  />
                </div>
              </div>
              {form.type === "Multiple Choice" && (
                <div className="space-y-2.5">
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Answer Options
                  </label>
                  <div className="space-y-2">
                    {form.options.map((option, index) => (
                      <div key={index} className="flex items-center gap-2.5">
                        <input
                          type="radio"
                          name="correctOption"
                          className="size-4 shrink-0 u-accent-color-color-success-600"
                          checked={form.correctOption === index}
                          onChange={() => set("correctOption", index)}
                        />
                        <input
                          type="text"
                          placeholder={`Option ${optionLabel(index)}`}
                          className="flex-1 py-2 px-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                          value={option}
                          onChange={(event) => setOption(index, event.target.value)}
                        />
                      </div>
                    ))}
                  </div>
                  <button type="button" className="btn btn-outline !text-[11.5px] !py-1.5" onClick={addOption}>
                    <i className="icon-plus text-[12px]" />
                    Add Option
                  </button>
                  <p className="text-[11px] u-color-text-tertiary">Select the radio next to the correct answer.</p>
                </div>
              )}
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  Explanation
                </label>
                <textarea
                  rows={2}
                  placeholder="Explain the correct answer (shown after submission)…"
                  className="w-full p-3 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                  value={form.explanation}
                  onChange={(event) => set("explanation", event.target.value)}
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
                  name="qStatus"
                  className="size-4 u-accent-color-color-primary-600"
                  checked={form.status === "Published"}
                  onChange={() => set("status", "Published")}
                />
                <span>Published to library</span>
              </label>
              <label className="flex items-center gap-2.5 text-[12.5px]">
                <input
                  type="radio"
                  name="qStatus"
                  className="size-4 u-accent-color-color-primary-600"
                  checked={form.status === "Draft"}
                  onChange={() => set("status", "Draft")}
                />
                <span>Draft — needs review</span>
              </label>
            </div>
            <div className="surface-card p-5 space-y-3">
              <h2 className="font-display font-bold text-[13px]">سختی</h2>
              <Select
                aria-label="سختی"
                options={toOptions(DIFFICULTIES)}
                value={form.difficulty}
                onChange={(value) => set("difficulty", value ?? "Medium")}
              />
            </div>
            <div className="surface-card p-4 flex gap-2.5 u-background-color-mix-in-oklab-color-primary-500-6-surface-ra">
              <i className="icon-sparkles text-[15px] shrink-0 mt-0.5 u-color-color-primary-600" />
              <p className="text-[11.5px] u-color-text-secondary">
                Tip: Well-tagged questions are easier to reuse across multiple quizzes and assessments.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* ============ Sticky Action Footer ============ */}
      <div className="sticky bottom-0 z-40 border-t px-4 lg:px-6 py-3 u-background-surface-raised_border-color-border-subtle">
        <div className="flex items-center justify-between max-w-[1600px] mx-auto">
          <Link to={all_routes.questionBank} className="btn btn-outline !text-[12.5px] order-last ms-auto">
            انصراف
          </Link>
          <div className="flex items-center gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={saveDraft}>
              <i className="icon-save text-[13px]" />
              ذخیره پیش‌نویس
            </button>
            <button type="button" className="btn btn-primary !text-[12.5px]" onClick={publish}>
              <i className="icon-check text-[13px]" />
              Add Question
            </button>
          </div>
        </div>
      </div>

      <DraftSavedModal open={draftOpen} onClose={() => setDraftOpen(false)} />
      <PublishResultModal
        result={publishResult}
        onClose={() => setPublishResult(null)}
        onAddAnother={() => setForm(emptyForm())}
        successTitle="Question Added"
        successMessage={() => "The question is now available in the library."}
        failTitle="Missing Required Fields"
        failMessage="Please enter question text and a topic before adding it to the library."
        viewLabel="Back to Library"
        viewTo={all_routes.questionBank}
        addAnotherLabel="Add Another"
      />
    </>
  );
};

export default QuestionBankAdd;
