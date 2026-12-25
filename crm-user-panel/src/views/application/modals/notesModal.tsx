import { useState, type ReactNode } from "react";
import Select from "../../../components/select/Select";
import { HSOverlay } from "../../../utils/preline";
import { NOTE_COLORS } from "../noteColors";

export type NotePriority = "Low" | "Medium" | "High";

export type NoteFormValues = {
  title: string;
  priority: NotePriority | "";
  color: string;
  description: string;
};

const EMPTY_NOTE_FORM: NoteFormValues = {
  title: "",
  priority: "",
  color: NOTE_COLORS[0].value,
  description: "",
};

const PRIORITY_OPTIONS = [
  { value: "Low", label: "کم" },
  { value: "Medium", label: "متوسط" },
  { value: "High", label: "زیاد" },
];
const OVERLAY =
  "hs-overlay hs-overlay-open:opacity-100 hs-overlay-open:duration-300 hidden size-full fixed top-0 start-0 z-80 opacity-0 overflow-x-hidden transition-all overflow-y-auto pointer-events-none";
const FIELD =
  "w-full px-3 py-2 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle";
const LABEL = "text-[12.5px] font-semibold mb-1 inline-block";
const INVALID = " !border-danger-500";

const NoteOverlay = ({ id, title, children, onCancel }: { id: string; title: string; children: ReactNode; onCancel?: () => void }) => (
  <div id={id} className={OVERLAY} role="dialog" tabIndex={-1} aria-labelledby={`${id}-title`}>
    <div className="min-h-screen flex items-center justify-center px-4 py-6">
      <div className="max-w-[520px] w-full mx-auto">
        <div className="surface-card p-5">
          <div className="flex items-center justify-between mb-5">
            <h2 id={`${id}-title`} className="font-display font-bold text-[15px]">
              {title}
            </h2>
            <button type="button" className="header-icon-btn" onClick={() => { HSOverlay?.close(`#${id}`); onCancel?.(); }} aria-label="بستن">
              <i className="icon-x text-[15px]" />
            </button>
          </div>
          {children}
        </div>
      </div>
    </div>
  </div>
);

type NoteFormProps = {
  overlayId: string;
  // Prefix for the field ids ("note" for Add, "edit-note" for Edit).
  idPrefix: string;
  initial: NoteFormValues;
  submitLabel: string;
  onSubmit: (values: NoteFormValues) => void | Promise<boolean>;
  onCancel?: () => void;
};

const NoteForm = ({ overlayId, idPrefix, initial, submitLabel, onSubmit, onCancel }: NoteFormProps) => {
  const [values, setValues] = useState(initial);
  const [showErrors, setShowErrors] = useState(false);
  const set = <K extends keyof NoteFormValues>(key: K, value: NoteFormValues[K]) =>
    setValues((current) => ({ ...current, [key]: value }));

  // Title, priority, and color make the card.
  const titleMissing = !values.title.trim();
  const priorityMissing = !values.priority;

  const [submitting, setSubmitting] = useState(false);
  const submit = async () => {
    if (submitting) return;
    if (titleMissing || priorityMissing) { setShowErrors(true); return; }
    setSubmitting(true);
    try {
      const success = await onSubmit(values);
      if (success === false) return;
      setShowErrors(false);
      setValues(initial);
    } finally { setSubmitting(false); }
  };

  const id = (name: string) => `${idPrefix}-${name}`;
  const invalid = (missing: boolean) => (showErrors && missing ? INVALID : "");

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
          className={`${FIELD}${invalid(titleMissing)}`}
          aria-invalid={(showErrors && titleMissing) || undefined}
          value={values.title}
          onChange={(event) => set("title", event.target.value)}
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
          onChange={(priority) => set("priority", (priority ?? "") as NotePriority | "")}
          hasError={showErrors && priorityMissing}
        />
      </div>
      <div>
        <span id={id("color-label")} className={LABEL}>رنگ یادداشت</span>
        <div role="radiogroup" aria-labelledby={id("color-label")} className="flex flex-wrap items-center gap-3">
          {NOTE_COLORS.map((tone) => (
            <button
              key={tone.value}
              type="button"
              role="radio"
              aria-checked={values.color === tone.value}
              aria-label={tone.label}
              title={tone.label}
              onClick={() => set("color", tone.value)}
              className={`flex h-8 w-8 items-center justify-center rounded-full border-2 transition-shadow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 ${values.color === tone.value ? "border-white ring-2 ring-blue-500 ring-offset-2 dark:ring-offset-[#171717]" : "border-transparent hover:ring-2 hover:ring-gray-300"}`}
              style={{ backgroundColor: tone.value }}
            >
              {values.color === tone.value ? <i aria-hidden="true" className="icon-check text-[13px] text-white" /> : null}
            </button>
          ))}
        </div>
      </div>
      <div>
        <label htmlFor={id("description")} className={LABEL}>
          توضیحات
        </label>
        <textarea
          id={id("description")}
          rows={4}
          className="w-full text-[12.5px] px-3 py-2 outline-none resize-none rounded-lg block u-background-surface-sunken_border-1px-solid-border-subtle"
          value={values.description}
          onChange={(event) => set("description", event.target.value)}
        />
      </div>
      <div className="flex items-center justify-between gap-3 mt-5">
        <button type="button" className="btn btn-outline !text-[12.5px] order-last ms-auto" onClick={() => { HSOverlay?.close(`#${overlayId}`); setShowErrors(false); setValues(initial); onCancel?.(); }}>
          انصراف
        </button>
        <button type="submit" className="btn btn-primary !text-[12.5px]">
          {submitting ? 'در حال ثبت...' : submitLabel}
        </button>
      </div>
    </form>
  );
};

type NotesModalProps = {
  // The note being edited; the key changes per Edit click so the form refills.
  editing: { key: number; values: NoteFormValues } | null;
  onCreate: (values: NoteFormValues) => Promise<boolean>;
  onSave: (values: NoteFormValues) => void;
  initialSuggestion?: NoteFormValues | null;
  onCancel?: () => void;
};

// The page closes them after a save; the delete confirmation is the shared ConfirmDeleteModal.
const NotesModal = ({ editing, onCreate, onSave, initialSuggestion, onCancel }: NotesModalProps) => (
  <>
    <NoteOverlay id="notes-add-modal" title="افزودن یادداشت" onCancel={onCancel}>
      <NoteForm
        key={initialSuggestion ? `ai-${initialSuggestion.title}-${initialSuggestion.description}` : 'manual-note'}
        overlayId="notes-add-modal"
        idPrefix="note"
        initial={initialSuggestion ?? EMPTY_NOTE_FORM}
        submitLabel="ایجاد جدید"
        onSubmit={onCreate}
        onCancel={onCancel}
      />
    </NoteOverlay>
    <NoteOverlay id="edit-modal" title="ویرایش یادداشت">
      <NoteForm
        key={editing?.key ?? "none"}
        overlayId="edit-modal"
        idPrefix="edit-note"
        initial={editing?.values ?? EMPTY_NOTE_FORM}
        submitLabel="ذخیره تغییرات"
        onSubmit={onSave}
      />
    </NoteOverlay>
  </>
);

export default NotesModal;
