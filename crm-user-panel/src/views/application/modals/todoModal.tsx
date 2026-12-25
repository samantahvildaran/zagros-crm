import { useState, type ReactNode } from "react";
import FlatpickrInput from "../../../components/date-picker/FlatpickrInput";
import Select from "../../../components/select/Select";

export type TaskStatus = "Pending" | "In Progress" | "Completed" | "On Hold";
export type TaskPriority = "Low" | "Medium" | "High";

// Dates are kept in the table's format ("20 Jun 2025").
export type TaskFormValues = {
  title: string;
  status: TaskStatus | "";
  priority: TaskPriority | "";
  created: string;
  due: string;
  description: string;
  assignee: string;
};

const EMPTY_TASK_FORM: TaskFormValues = {
  title: "",
  status: "",
  priority: "",
  created: "",
  due: "",
  description: "",
  assignee: "",
};

const toOptions = (values: string[]) => values.map((value) => ({ value, label: value }));
const STATUS_OPTIONS = toOptions(["Pending", "In Progress", "Completed", "On Hold"]);
const PRIORITY_OPTIONS = toOptions(["Low", "Medium", "High"]);
const ASSIGNEE_OPTIONS = toOptions(["Alexander Kenn", "Gabriella White", "Christopher Rey", "Penelope Ton"]);
const DATE_OPTIONS = { dateFormat: "d M, Y" };
const TABLE_DATE_FORMAT = "d M Y";

const FIELD =
  "w-full px-3 py-2 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle";
const DATE_FIELD =
  "w-full px-3 py-2 rounded-lg text-[12.5px] outline-none pe-9 u-background-surface-sunken_border-1px-solid-border-subtle";
const LABEL = "text-[12.5px] font-semibold mb-1 inline-block";
const INVALID = " !border-danger-500";

const TaskOverlay = ({ id, title, children }: { id: string; title: string; children: ReactNode }) => (
  <div
    id={id}
    className="hs-overlay hs-overlay-open:opacity-100 hs-overlay-open:duration-300 hidden size-full fixed top-0 start-0 z-80 opacity-0 overflow-x-hidden transition-all overflow-y-auto pointer-events-none"
    role="dialog"
    tabIndex={-1}
    aria-labelledby={`${id}-title`}
  >
    <div className="min-h-screen flex items-center justify-center px-4 py-6">
      <div className="max-w-[560px] w-full mx-auto">
        <div className="surface-card pointer-events-auto p-5">
          <div className="flex items-center justify-between mb-5">
            <h2 id={`${id}-title`} className="font-display font-bold text-[15px]">
              {title}
            </h2>
            <button type="button" className="header-icon-btn" data-hs-overlay={`#${id}`} aria-label="بستن">
              <i className="icon-x text-[16px]" />
            </button>
          </div>
          {children}
        </div>
      </div>
    </div>
  </div>
);

type TaskFormProps = {
  overlayId: string;
  // Prefix for the field ids ("todo" for Add, "edit-todo" for Edit).
  idPrefix: string;
  initial: TaskFormValues;
  edit?: boolean;
  onSubmit: (values: TaskFormValues) => void;
};

const TaskForm = ({ overlayId, idPrefix, initial, edit = false, onSubmit }: TaskFormProps) => {
  const [values, setValues] = useState(initial);
  const [showErrors, setShowErrors] = useState(false);
  const set = <K extends keyof TaskFormValues>(key: K, value: TaskFormValues[K]) =>
    setValues((current) => ({ ...current, [key]: value }));

  // What the table shows is required; the due date and assignee aren't shown there.
  const missing = {
    title: !values.title.trim(),
    status: !values.status,
    priority: !values.priority,
    created: !values.created,
  };

  const submit = () => {
    if (Object.values(missing).some(Boolean)) {
      setShowErrors(true);
      return;
    }
    onSubmit(values);
    setShowErrors(false);
    setValues(initial);
  };

  const id = (name: string) => `${idPrefix}-${name}`;
  const invalid = (field: keyof typeof missing) => showErrors && missing[field];
  const fieldClass = (base: string, field: keyof typeof missing) => `${base}${invalid(field) ? INVALID : ""}`;

  const dateField = (field: "created" | "due", label: string) => (
    <div>
      <label htmlFor={id(field)} className={LABEL}>
        {label} <span className="u-color-color-danger-600">*</span>
      </label>
      <div className="relative">
        <FlatpickrInput
          id={id(field)}
          placeholder="dd/mm/yyyy"
          className={field === "created" ? fieldClass(DATE_FIELD, "created") : DATE_FIELD}
          aria-invalid={(field === "created" && invalid("created")) || undefined}
          options={DATE_OPTIONS}
          value={values[field] || null}
          valueFormat={TABLE_DATE_FORMAT}
          onChange={([date], _dateStr, fp) => set(field, date ? fp.formatDate(date, TABLE_DATE_FORMAT) : "")}
        />
        <i className="icon-calendar absolute end-3 top-1/2 -translate-y-1/2 text-[14px] u-color-text-tertiary" />
      </div>
    </div>
  );

  return (
    <form
      className="space-y-4"
      onSubmit={(event) => {
        event.preventDefault();
        submit();
      }}
    >
      <div>
        <label htmlFor={id("title")} className={LABEL}>
          عنوان<span className="u-color-color-danger-600">*</span>
        </label>
        <input
          id={id("title")}
          type="text"
          className={fieldClass(FIELD, "title")}
          aria-invalid={invalid("title") || undefined}
          value={values.title}
          onChange={(event) => set("title", event.target.value)}
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label htmlFor={id("status")} className={LABEL}>
            وضعیت<span className="u-color-color-danger-600">*</span>
          </label>
          <Select
            inputId={id("status")}
            options={STATUS_OPTIONS}
            value={values.status || null}
            onChange={(status) => set("status", (status ?? "") as TaskStatus | "")}
            hasError={invalid("status")}
          />
        </div>
        <div>
          <label htmlFor={id("priority")} className={LABEL}>
            اولویت<span className="u-color-color-danger-600">*</span>
          </label>
          <Select
            inputId={id("priority")}
            options={PRIORITY_OPTIONS}
            value={values.priority || null}
            onChange={(priority) => set("priority", (priority ?? "") as TaskPriority | "")}
            hasError={invalid("priority")}
          />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {dateField("created", "Created Date")}
        {dateField("due", "Due Date")}
      </div>
      <div>
        <label htmlFor={id("description")} className={LABEL}>
          توضیحات
        </label>
        <textarea
          id={id("description")}
          rows={4}
          className="w-full px-3 py-2 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle"
          value={values.description}
          onChange={(event) => set("description", event.target.value)}
        />
      </div>
      <div>
        <label htmlFor={id("assignee")} className={LABEL}>
          Select Assignee <span className="u-color-color-danger-600">*</span>
        </label>
        <Select
          inputId={id("assignee")}
          options={ASSIGNEE_OPTIONS}
          value={values.assignee || null}
          onChange={(assignee) => set("assignee", assignee ?? "")}
        />
      </div>
      <div className="flex items-center justify-between gap-3 mt-5">
        <button type="button" className="btn btn-outline !text-[12.5px]" data-hs-overlay={`#${overlayId}`}>
          {edit && <i className="icon-x text-[13px]" />}
          Cancel
        </button>
        <button type="submit" className="btn btn-primary !text-[12.5px]">
          {edit && <i className="icon-check text-[13px]" />}
          {edit ? "Save Changes" : "Create New"}
        </button>
      </div>
    </form>
  );
};

type TodoModalProps = {
  // The task being edited; the key changes per Edit click so the form refills.
  editing: { key: number; values: TaskFormValues } | null;
  onCreate: (values: TaskFormValues) => void;
  onSave: (values: TaskFormValues) => void;
  onConfirmDelete: () => void;
};

// The page opens and closes them with HSOverlay.
const TodoModal = ({ editing, onCreate, onSave, onConfirmDelete }: TodoModalProps) => (
  <>
    {/* ============ Add Task Modal ============ */}
    <TaskOverlay id="todo-add-modal" title="Add To Do">
      <TaskForm overlayId="todo-add-modal" idPrefix="todo" initial={EMPTY_TASK_FORM} onSubmit={onCreate} />
    </TaskOverlay>
    {/* ============ Edit Task Modal ============ */}
    <TaskOverlay id="todo-edit-modal" title="Edit To Do">
      <TaskForm
        key={editing?.key ?? "none"}
        overlayId="todo-edit-modal"
        idPrefix="edit-todo"
        initial={editing?.values ?? EMPTY_TASK_FORM}
        edit
        onSubmit={onSave}
      />
    </TaskOverlay>
    {/* ============ Delete Confirmation Modal ============ */}
    <div
      id="todo-delete-modal"
      className="hs-overlay hidden size-full fixed top-0 start-0 z-[80] overflow-x-hidden overflow-y-auto pointer-events-none"
      role="dialog"
      tabIndex={-1}
      aria-labelledby="todo-delete-title"
    >
      <div className="hs-overlay-open:mt-7 hs-overlay-open:opacity-100 hs-overlay-open:duration-500 mt-0 opacity-0 ease-out transition-all sm:max-w-sm sm:w-full m-3 max-w-[300px]! mx-auto pointer-events-auto min-h-screen flex items-center justify-center">
        <div className="surface-card p-6 flex flex-col">
          <div className="size-10 rounded-xl flex items-center justify-center mx-auto u-background-color-danger-100">
            <i className="icon-trash-2 text-[18px] u-color-color-danger-600" />
          </div>
          <div className="my-5 text-center">
            <p id="todo-delete-title" className="font-display font-bold text-[14px] mb-1">
              Delete Confirmation
            </p>
            <p className="text-[12.5px] u-color-text-tertiary">Are you sure you want to delete this task?</p>
          </div>
          <div className="flex flex-col gap-2">
            <button
              type="button"
              id="todo-delete-confirm-btn"
              className="btn !text-[12.5px] w-full u-background-color-danger-600_color-fff"
              onClick={onConfirmDelete}
            >
              Yes, Delete
            </button>
            <button
              type="button"
              className="btn btn-outline !text-[12.5px] w-full order-last ms-auto"
              data-hs-overlay="#todo-delete-modal"
            >
              انصراف
            </button>
          </div>
        </div>
      </div>
    </div>
  </>
);

export default TodoModal;
