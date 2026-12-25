import { useId, useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import FlatpickrInput from "../../../components/date-picker/FlatpickrInput";
import DraftSavedModal from "../../../components/modal/DraftSavedModal";
import PublishResultModal, { type PublishResult } from "../../../components/modal/PublishResultModal";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";

const LABEL = "text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary";
const options = (values: string[]) => values.map((value) => ({ value, label: value }));
const ASSIGNEES = options(["Me", "Aisha Khan", "David Park", "Maria Gomez", "Unassigned"]);
const PRIORITIES = options(["Low", "Medium", "High", "Urgent"]);
const BOARDS = options(["General", "Sales", "Marketing", "Operations"]);
const DATE_OPTIONS = { dateFormat: "d-m-Y" };

const TasksAdd = () => {
  const id = useId();
  const [title, setTitle] = useState("");
  // Each subtask row's key; at least one row stays.
  const [subtasks, setSubtasks] = useState([1]);
  const [draftOpen, setDraftOpen] = useState(false);
  const [result, setResult] = useState<PublishResult | null>(null);
  const [showErrors, setShowErrors] = useState(false);
  const [formKey, setFormKey] = useState(0);

  const titleMissing = !title.trim();

  const create = () => {
    setShowErrors(titleMissing);
    setResult(
      titleMissing
        ? { published: false, errors: ["Task Title is required."] }
        : { published: true, name: title.trim() },
    );
  };

  const addAnother = () => {
    setResult(null);
    setTitle("");
    setSubtasks([1]);
    setShowErrors(false);
    setFormKey((current) => current + 1);
  };

  return (
    <>
      <Breadcrumb title="Add Task" />
      <main key={formKey} className="p-4 lg:p-6 max-w-full w-full mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <Link to={all_routes.tasks} className="header-icon-btn" aria-label="بازگشت">
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">Add Task</h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">Create a new task and assign it to your team</p>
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
              <h2 className="font-display font-bold text-[14px] mb-4">Task Details</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className={LABEL} htmlFor={`${id}-title`}>
                    Task Title <span className="u-color-color-danger-600">*</span>
                  </label>
                  <input
                    type="text"
                    id={`${id}-title`}
                    placeholder="e.g. Follow up with vendor on invoice #4521"
                    className={`w-full field-control${showErrors && titleMissing ? " !border-danger-500" : ""}`}
                    aria-invalid={(showErrors && titleMissing) || undefined}
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={LABEL} htmlFor={`${id}-description`}>
                    توضیحات
                  </label>
                  <textarea
                    id={`${id}-description`}
                    rows={3}
                    placeholder="Add more detail about this task…"
                    className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle"
                  />
                </div>
                <div>
                  <label className={LABEL} htmlFor={`${id}-assignee`}>
                    مسئول
                  </label>
                  <Select inputId={`${id}-assignee`} options={ASSIGNEES} defaultValue="Me" />
                </div>
                <div>
                  <label className={LABEL} htmlFor={`${id}-priority`}>
                    اولویت
                  </label>
                  <Select inputId={`${id}-priority`} options={PRIORITIES} defaultValue="Medium" />
                </div>
                <div>
                  <label className={LABEL} htmlFor={`${id}-due`}>
                    Due Date
                  </label>
                  <div className="relative">
                    <FlatpickrInput
                      id={`${id}-due`}
                      className="w-full field-control pe-9"
                      placeholder="dd-mm-yyyy"
                      options={DATE_OPTIONS}
                    />
                    <i className="icon-calendar absolute top-1/2 -translate-y-1/2 end-3 text-[13px] u-color-text-tertiary pointer-events-none" />
                  </div>
                </div>
                <div>
                  <label className={LABEL} htmlFor={`${id}-board`}>
                    Project / Board
                  </label>
                  <Select inputId={`${id}-board`} options={BOARDS} defaultValue="General" />
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display font-bold text-[14px]">Subtasks</h2>
                <button
                  type="button"
                  className="btn btn-outline !text-[11.5px] !py-1.5"
                  onClick={() => setSubtasks((current) => [...current, current[current.length - 1] + 1])}
                >
                  <i className="icon-plus text-[12px]" />
                  Add Subtask
                </button>
              </div>
              <div className="space-y-3">
                {subtasks.map((row, index) => (
                  <div key={row} className="flex items-center gap-2.5 p-3 rounded-lg u-background-surface-sunken">
                    <input
                      type="checkbox"
                      className="size-4 rounded u-accent-color-color-primary-600"
                      aria-label={`Subtask ${index + 1} done`}
                    />
                    <input
                      type="text"
                      placeholder="Subtask description"
                      aria-label={`Subtask ${index + 1}`}
                      className="flex-1 py-2 px-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-raised_border-1px-solid-border-subtle"
                    />
                    <button
                      type="button"
                      className="header-icon-btn !size-8 u-color-color-danger-600"
                      aria-label="حذف"
                      onClick={() =>
                        setSubtasks((current) =>
                          current.length > 1 ? current.filter((item) => item !== row) : current,
                        )
                      }
                    >
                      <i className="icon-circle-minus text-[14px]" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">وضعیت</h2>
              <div className="space-y-2">
                <label className="radio-option flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken">
                  <input type="radio" name="taskStatus" defaultChecked className="u-accent-color-color-primary-600" />
                  <span className="text-[12.5px] font-medium">کارها</span>
                </label>
                <label className="radio-option flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken">
                  <input type="radio" name="taskStatus" className="u-accent-color-color-primary-600" />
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
                Tasks with a due date are completed 3x more often than those without.
              </p>
            </div>
          </div>
        </div>
      </main>

      <div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle">
        <div className="mx-auto p-4 flex items-center justify-between gap-2">
          <Link to={all_routes.tasks} className="btn btn-outline !text-[12.5px] order-last ms-auto">
            انصراف
          </Link>
          <div className="flex items-center gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setDraftOpen(true)}>
              <i className="icon-save text-[13px]" />
              ذخیره به‌عنوان پیش‌نویس
            </button>
            <button type="button" className="btn btn-primary !text-[12.5px]" onClick={create}>
              <i className="icon-check text-[13px]" />
              Create Task
            </button>
          </div>
        </div>
      </div>

      <DraftSavedModal
        open={draftOpen}
        onClose={() => setDraftOpen(false)}
        message="Your progress has been saved. You can come back and finish this task anytime."
        goLabel="Go to Tasks"
        goTo={all_routes.tasks}
      />
      <PublishResultModal
        result={result}
        onClose={() => setResult(null)}
        onAddAnother={addAnother}
        successTitle="Task created"
        successMessage={(value) => `"${value}" has been added to your task list.`}
        failTitle="Can't create yet"
        failMessage="Please fix the following before creating this task:"
        viewLabel="View Tasks"
        viewTo={all_routes.tasks}
      />
    </>
  );
};

export default TasksAdd;
