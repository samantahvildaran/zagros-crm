import { useState } from "react";
import { Link } from "react-router-dom";
import DraftSavedModal from "../../../components/modal/DraftSavedModal";
import PublishResultModal, { type PublishResult } from "../../../components/modal/PublishResultModal";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";

const COURSES = ["UX Design Fundamentals", "Data Analysis with Python", "Product Management 101"];
const CATEGORIES = ["General Discussion", "Q&A", "Assignment Help", "Announcements"];
const toOptions = (values: string[]) => values.map((value) => ({ value, label: value }));

const ForumTopicAdd = () => {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [course, setCourse] = useState(COURSES[0]);
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [status, setStatus] = useState<"Published" | "Draft">("Published");
  const [pinToTop, setPinToTop] = useState(false);
  const [allowReplies, setAllowReplies] = useState(true);
  const [draftOpen, setDraftOpen] = useState(false);
  const [publishResult, setPublishResult] = useState<PublishResult | null>(null);

  const saveDraft = () => {
    setStatus("Draft");
    setDraftOpen(true);
  };

  const publish = () => {
    if (!title.trim() || !body.trim()) {
      setPublishResult({ published: false, errors: ["Please enter a title and a message before posting this topic."] });
      return;
    }
    setStatus("Published");
    setPublishResult({ published: true, name: title });
  };

  const resetForm = () => {
    setTitle("");
    setBody("");
    setCourse(COURSES[0]);
    setCategory(CATEGORIES[0]);
    setStatus("Published");
    setPinToTop(false);
    setAllowReplies(true);
    setPublishResult(null);
  };

  return (
    <>
      <main className="p-4 lg:p-6 max-w-full w-full mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <Link to={all_routes.lmsForums} className="header-icon-btn" aria-label="بازگشت">
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">New Topic</h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">Start a new discussion thread</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-4 items-start">
          <div className="space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">Topic Details</h2>
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    عنوان<span className="u-color-color-danger-600">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Struggling with Module 4 assignment"
                    className="w-full field-control"
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    پیام<span className="u-color-color-danger-600">*</span>
                  </label>
                  <textarea
                    rows={6}
                    placeholder="Share the details of your question or discussion topic…"
                    className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle"
                    value={body}
                    onChange={(event) => setBody(event.target.value)}
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">دوره</label>
                    <Select aria-label="دوره" options={toOptions(COURSES)} value={course} onChange={(value) => setCourse(value ?? COURSES[0])} />
                  </div>
                  <div>
                    <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">دسته‌بندی</label>
                    <Select aria-label="دسته‌بندی" options={toOptions(CATEGORIES)} value={category} onChange={(value) => setCategory(value ?? CATEGORIES[0])} />
                  </div>
                </div>
              </div>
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
                    name="topicStatus"
                    className="u-accent-color-color-primary-600"
                    checked={status === "Published"}
                    onChange={() => setStatus("Published")}
                  />
                  <span className="text-[12.5px] font-medium">Published</span>
                </label>
                <label className="radio-option flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken">
                  <input
                    type="radio"
                    name="topicStatus"
                    className="u-accent-color-color-primary-600"
                    checked={status === "Draft"}
                    onChange={() => setStatus("Draft")}
                  />
                  <span className="text-[12.5px] font-medium">پیش‌نویس</span>
                </label>
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">Options</h2>
              <div className="space-y-2.5">
                <label className="flex items-center justify-between text-[12.5px] font-medium">
                  <span>Pin to top</span>
                  <input
                    type="checkbox"
                    className="size-4 rounded u-accent-color-color-primary-600"
                    checked={pinToTop}
                    onChange={(event) => setPinToTop(event.target.checked)}
                  />
                </label>
                <label className="flex items-center justify-between text-[12.5px] font-medium">
                  <span>Allow replies</span>
                  <input
                    type="checkbox"
                    className="size-4 rounded u-accent-color-color-primary-600"
                    checked={allowReplies}
                    onChange={(event) => setAllowReplies(event.target.checked)}
                  />
                </label>
              </div>
            </div>

            <div className="surface-card p-4 u-background-color-primary-50_border-color-color-primary-200">
              <p className="flex items-center gap-2 text-[12.5px] font-semibold u-color-color-primary-700">
                <i className="icon-sparkle text-[13px]" />
                پیشنهادهای هوش مصنوعی
              </p>
              <p className="text-[11.5px] mt-1.5 u-color-text-secondary">Topics with a clear question in the title get 3x more replies.</p>
            </div>
          </div>
        </div>
      </main>

      <div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle">
        <div className="mx-auto p-4 flex items-center justify-between gap-2">
          <Link to={all_routes.lmsForums} className="btn btn-outline !text-[12.5px] order-last ms-auto">
            انصراف
          </Link>
          <div className="flex items-center gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={saveDraft}>
              <i className="icon-save text-[13px]" />
              ذخیره به‌عنوان پیش‌نویس
            </button>
            <button type="button" className="btn btn-primary !text-[12.5px]" onClick={publish}>
              <i className="icon-check text-[13px]" />
              Post Topic
            </button>
          </div>
        </div>
      </div>

      <DraftSavedModal
        open={draftOpen}
        onClose={() => setDraftOpen(false)}
        message="Your progress has been saved. You can come back and finish this topic anytime."
        goLabel="Go to Forums"
        goTo={all_routes.lmsForums}
        iconClassName="u-background-color-primary-100_color-color-primary-700"
      />
      <PublishResultModal
        result={publishResult}
        onClose={() => setPublishResult(null)}
        onAddAnother={resetForm}
        successTitle="Topic posted"
        successMessage={(name) => `"${name}" has been posted to the forum.`}
        failTitle="Can't post this topic yet"
        failMessage="Please fix the issues below and try again."
        viewLabel="View Forums"
        viewTo={all_routes.lmsForums}
        addAnotherLabel="Add Another"
      />
    </>
  );
};

export default ForumTopicAdd;
