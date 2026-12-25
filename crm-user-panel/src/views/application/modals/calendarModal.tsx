import { useState, type ReactNode } from "react";
import FlatpickrInput from "../../../components/date-picker/FlatpickrInput";
import MultiSelect from "../../../components/select/MultiSelect";
import Select from "../../../components/select/Select";

export type EventFormValues = {
  title: string;
  category: string | null;
  date: Date | null;
  startTime: Date | null;
  endTime: Date | null;
  location: string;
  participants: string[];
  description: string;
};

const EMPTY_EVENT_FORM: EventFormValues = {
  title: "",
  category: null,
  date: null,
  startTime: null,
  endTime: null,
  location: "",
  participants: [],
  description: "",
};

const toOptions = (values: string[]) => values.map((value) => ({ value, label: value }));
const CATEGORY_OPTIONS = toOptions(["Deadline", "Interview", "Business Trip", "Client Call", "Presentation"]);
const PARTICIPANT_OPTIONS = toOptions([
  "Jack Michalak",
  "Ryan Cooper",
  "Daniel Kim",
  "Sarah Johnson",
  "Edward Peltonn",
]);

const DATE_OPTIONS = { dateFormat: "d M, Y" };
const TIME_OPTIONS = { enableTime: true, noCalendar: true, dateFormat: "H:i" };

const FIELD = "w-full px-3 py-2 rounded-lg text-[12.5px] outline-none bg-sunken-bordered";
const ICON_FIELD = "w-full ps-9 pe-3 py-2 rounded-lg text-[12.5px] outline-none bg-sunken-bordered";
const LABEL = "text-[12.5px] font-semibold mb-1 inline-block";
const INVALID = " !border-danger-500";
const COLUMN = "lg:col-span-6 md:col-span-6 sm:col-span-6 col-span-12";

const EventOverlay = ({ id, title, children }: { id: string; title: string; children: ReactNode }) => (
  <div
    id={id}
    className="hs-overlay hs-overlay-open:opacity-100 hs-overlay-open:duration-300 hidden size-full fixed top-0 start-0 z-80 opacity-0 overflow-x-hidden transition-all overflow-y-auto pointer-events-none"
    role="dialog"
    tabIndex={-1}
    aria-labelledby={`${id}-title`}
  >
    <div className="min-h-screen flex items-center justify-center px-4 py-6">
      <div className="max-w-[800px] w-full mx-auto">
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

type EventFormProps = {
  overlayId: string;
  // "event" for Add, "edit-event" for Edit.
  idPrefix: string;
  initial: EventFormValues;
  multipleParticipants?: boolean;
  submitLabel: string;
  // The "Add Event" dialog shows placeholders where Edit shows the event's values.
  placeholders?: { date?: string; startTime?: string; endTime?: string };
  onSubmit: (values: EventFormValues) => void;
};

const EventForm = ({
  overlayId,
  idPrefix,
  initial,
  multipleParticipants = false,
  submitLabel,
  placeholders = {},
  onSubmit,
}: EventFormProps) => {
  const [values, setValues] = useState(initial);
  const [showErrors, setShowErrors] = useState(false);
  const set = <K extends keyof EventFormValues>(key: K, value: EventFormValues[K]) =>
    setValues((current) => ({ ...current, [key]: value }));

  const titleMissing = !values.title.trim();
  const dateMissing = !values.date;

  const submit = () => {
    // Name and date are required.
    if (titleMissing || dateMissing) {
      setShowErrors(true);
      return;
    }
    onSubmit(values);
    setShowErrors(false);
    setValues(initial);
  };

  const id = (name: string) => `${idPrefix}-${name}`;

  return (
    <>
      <form onSubmit={(event) => event.preventDefault()}>
        <div className="grid md:grid-cols-12 gap-4 mb-5">
          <div className="col-span-12">
            <label htmlFor={id("name")} className={LABEL}>
              Event Name <span className="text-danger-600">*</span>
            </label>
            <input
              id={id("name")}
              type="text"
              className={`${FIELD}${showErrors && titleMissing ? INVALID : ""}`}
              aria-invalid={(showErrors && titleMissing) || undefined}
              value={values.title}
              onChange={(event) => set("title", event.target.value)}
            />
          </div>
          <div className={COLUMN}>
            <label htmlFor={id("category")} className={LABEL}>
              دسته‌بندی<span className="text-danger-600">*</span>
            </label>
            <Select
              inputId={id("category")}
              options={CATEGORY_OPTIONS}
              value={values.category}
              onChange={(value) => set("category", value)}
              placeholder="انتخاب"
              isSearchable={false}
            />
          </div>
          <div className={COLUMN}>
            <label htmlFor={id("date")} className={LABEL}>
              Event Date <span className="text-danger-600">*</span>
            </label>
            <div className="relative">
              <i className="icon-calendar absolute top-1/2 -translate-y-1/2 start-3 text-[13px] u-color-text-tertiary" />
              <FlatpickrInput
                id={id("date")}
                className={`${ICON_FIELD}${showErrors && dateMissing ? INVALID : ""}`}
                aria-invalid={(showErrors && dateMissing) || undefined}
                options={DATE_OPTIONS}
                value={values.date}
                onChange={([date]) => set("date", date ?? null)}
                placeholder={placeholders.date}
              />
            </div>
          </div>
          <div className={COLUMN}>
            <label htmlFor={id("start-time")} className={LABEL}>
              Start Time <span className="text-danger-600">*</span>
            </label>
            <div className="relative">
              <i className="icon-clock absolute top-1/2 -translate-y-1/2 start-3 text-[13px] u-color-text-tertiary" />
              <FlatpickrInput
                id={id("start-time")}
                className={ICON_FIELD}
                options={TIME_OPTIONS}
                value={values.startTime}
                onChange={([time]) => set("startTime", time ?? null)}
                placeholder={placeholders.startTime}
              />
            </div>
          </div>
          <div className={COLUMN}>
            <label htmlFor={id("end-time")} className={LABEL}>
              End Time <span className="text-danger-600">*</span>
            </label>
            <div className="relative">
              <i className="icon-clock absolute top-1/2 -translate-y-1/2 start-3 text-[13px] u-color-text-tertiary" />
              <FlatpickrInput
                id={id("end-time")}
                className={ICON_FIELD}
                options={TIME_OPTIONS}
                value={values.endTime}
                onChange={([time]) => set("endTime", time ?? null)}
                placeholder={placeholders.endTime}
              />
            </div>
          </div>
          <div className={COLUMN}>
            <label htmlFor={id("location")} className={LABEL}>
              Event Location
            </label>
            <input
              id={id("location")}
              type="text"
              className={FIELD}
              value={values.location}
              onChange={(event) => set("location", event.target.value)}
            />
          </div>
          <div className={COLUMN}>
            <label htmlFor={id("participants")} className={LABEL}>
              Participants
            </label>
            {multipleParticipants ? (
              <MultiSelect
                inputId={id("participants")}
                options={PARTICIPANT_OPTIONS}
                value={values.participants}
                onChange={(list) => set("participants", list)}
                placeholder="انتخاب"
                isClearable={false}
              />
            ) : (
              <Select
                inputId={id("participants")}
                options={PARTICIPANT_OPTIONS}
                value={values.participants[0] ?? null}
                onChange={(value) => set("participants", value ? [value] : [])}
                placeholder="انتخاب"
                isSearchable={false}
              />
            )}
          </div>
          <div className="col-span-12">
            <label htmlFor={id("description")} className={LABEL}>
              توضیحات
            </label>
            <textarea
              id={id("description")}
              className={FIELD}
              rows={3}
              placeholder=""
              value={values.description}
              onChange={(event) => set("description", event.target.value)}
            />
            <p className="text-[11.5px] mt-1 text-tertiary">Minimum 50 Characters Required</p>
          </div>
        </div>
      </form>
      <div className="flex justify-end items-center gap-2 pt-4 border-t border-color-subtle">
        <button type="button" className="btn btn-outline !text-[12.5px] order-last ms-auto" data-hs-overlay={`#${overlayId}`}>
          انصراف
        </button>
        <button type="button" className="btn btn-primary !text-[12.5px]" onClick={submit}>
          {submitLabel}
        </button>
      </div>
    </>
  );
};

type CalendarModalProps = {
  onAdd: (values: EventFormValues) => void;
  // The event being edited; `key` changes whenever a new edit starts so the form refills.
  editing: { key: string; values: EventFormValues } | null;
  onSave: (values: EventFormValues) => void;
};

const CalendarModal = ({ onAdd, editing, onSave }: CalendarModalProps) => (
  <>
    {/* Add Event Start */}
    <EventOverlay id="add-event" title="Add Event">
      <EventForm
        overlayId="add-event"
        idPrefix="event"
        initial={EMPTY_EVENT_FORM}
        submitLabel="Add Event"
        placeholders={{ date: "dd-mm-yy", startTime: "hh:mm", endTime: "hh:mm" }}
        onSubmit={onAdd}
      />
    </EventOverlay>
    {/* Add Event End */}
    {/* Edit Event Start */}
    <EventOverlay id="edit-event" title="Edit Event">
      <EventForm
        key={editing?.key ?? "none"}
        overlayId="edit-event"
        idPrefix="edit-event"
        initial={editing?.values ?? EMPTY_EVENT_FORM}
        multipleParticipants
        submitLabel="Save Changes"
        placeholders={{ startTime: "09:00" }}
        onSubmit={onSave}
      />
    </EventOverlay>
    {/* Edit Event End */}
  </>
);

export default CalendarModal;
