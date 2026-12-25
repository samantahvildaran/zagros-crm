import { useRef, useState } from "react";
import type { EventDropArg, EventInput, EventMountArg } from "@fullcalendar/core";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin, { type EventResizeDoneArg } from "@fullcalendar/interaction";
import FullCalendar from "@fullcalendar/react";
import { HSOverlay } from "../../utils/preline";
import Breadcrumb from "../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../components/image-with-base-path";
import ConfirmDeleteModal, { type DeleteRequest } from "../../components/modal/ConfirmDeleteModal";
import CalendarModal, { type EventFormValues } from "./modals/calendarModal";

type EventColors = { backgroundColor: string; borderColor: string; textColor: string };
type EventDetails = { category?: string; location?: string; description?: string; participants?: string[] };
type CalendarEvent = EventInput & EventColors & { id: string; title: string; extendedProps?: EventDetails };

// Colours for added events, in turn.
const PALETTE: EventColors[] = [
  { backgroundColor: "#EEF2FF", borderColor: "#6366F1", textColor: "#4338CA" },
  { backgroundColor: "#FCE7F3", borderColor: "#EC4899", textColor: "#BE185D" },
  { backgroundColor: "#ECFEFF", borderColor: "#06B6D4", textColor: "#0E7490" },
  { backgroundColor: "#FFF7ED", borderColor: "#F97316", textColor: "#9A3412" },
  { backgroundColor: "#F0FDF4", borderColor: "#22C55E", textColor: "#15803D" },
  { backgroundColor: "#FAF5FF", borderColor: "#A855F7", textColor: "#7E22CE" },
];

const DEFAULT_DESCRIPTION =
  "An in company training workshop focused on enhancing employee skills through practical, hands on learning.";

// "YYYY-MM-DD" for today plus `days`.
const dayFromToday = (days: number) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().split("T")[0];
};

// Weekly Sync and Project Demo exist twice (all-day and timed); month view shows only the all-day copy.
const seedEvents = (): CalendarEvent[] => [
  { id: "ev-1", title: "Team Hall YT", start: dayFromToday(0), ...PALETTE[0] },
  {
    id: "ev-2",
    title: "Training Workshop",
    start: `${dayFromToday(1)}T09:30:00`,
    end: `${dayFromToday(1)}T10:30:00`,
    ...PALETTE[1],
  },
  { id: "ev-3", title: "Wellness Session", start: dayFromToday(2), ...PALETTE[2] },
  { id: "ev-4", title: "Team Activity", start: dayFromToday(3), ...PALETTE[3] },
  { id: "ev-5", title: "Weekly Sync", start: dayFromToday(4), allDay: true, ...PALETTE[4] },
  {
    id: "ev-6",
    title: "Weekly Sync",
    start: `${dayFromToday(4)}T09:00:00`,
    end: `${dayFromToday(4)}T10:00:00`,
    ...PALETTE[4],
  },
  { id: "ev-7", title: "Project Demo", start: dayFromToday(5), allDay: true, ...PALETTE[5] },
  {
    id: "ev-8",
    title: "Project Demo",
    start: `${dayFromToday(5)}T09:00:00`,
    end: `${dayFromToday(5)}T10:30:00`,
    ...PALETTE[5],
  },
];

// The day of `date` at the clock time of `time` (or midnight).
const atTime = (date: Date, time: Date | null) => {
  const result = new Date(date);
  result.setHours(time ? time.getHours() : 0, time ? time.getMinutes() : 0, 0, 0);
  return result;
};

const toEventFields = (values: EventFormValues) => {
  const date = values.date as Date;
  return {
    title: values.title.trim(),
    start: atTime(date, values.startTime),
    end: values.startTime && values.endTime ? atTime(date, values.endTime) : undefined,
    allDay: !values.startTime,
    extendedProps: {
      category: values.category ?? undefined,
      location: values.location.trim(),
      description: values.description.trim(),
      participants: values.participants,
    },
  };
};

const styleEvent = (info: EventMountArg) => {
  const { event, el, view } = info;
  if (
    view.type === "dayGridMonth" &&
    !event.allDay &&
    (event.title === "Weekly Sync" || event.title === "Project Demo")
  ) {
    el.style.display = "none";
    return;
  }
  el.style.backgroundColor = event.backgroundColor;
  el.style.borderColor = event.borderColor;
  el.style.color = event.textColor;
  el.style.borderRadius = "6px";
  el.style.cursor = "grab";
  const frame = el.querySelector<HTMLElement>(".fc-event-main");
  if (frame) {
    frame.style.padding = "2px 4px";
    frame.style.fontWeight = "600";
  }
};

const POPUP_AVATAR =
  "w-6 h-6 inline-flex items-center justify-center hover:-translate-y-[0.188rem] hover:z-1 transition-transform duration-150 ease-in-out -me-3.5 rounded-full border";

const EventDetailsPopup = ({
  event,
  onClose,
  onEdit,
  onDelete,
}: {
  event: CalendarEvent;
  onClose: () => void;
  onEdit: () => void;
  onDelete: () => void;
}) => {
  const start = new Date(event.start as string | Date);
  return (
    <div
      className="fc-event-popup fixed z-[9999] top-0 left-0 size-full overflow-x-hidden overflow-y-auto flex items-center justify-center p-4 backdrop-blur-sm flex-wrap"
      style={{ background: "rgb(15 23 42 / 0.5)" }}
      role="dialog"
      aria-modal="true"
      aria-label="جزئیات رویداد"
      onMouseDown={(mouseEvent) => mouseEvent.target === mouseEvent.currentTarget && onClose()}
      onKeyDown={(keyEvent) => keyEvent.key === "Escape" && onClose()}
    >
      <div className="max-w-[400px] min-w-[300px] w-full surface-card p-5">
        <div
          className="flex justify-between items-center mb-4 pb-4 border-b"
          style={{ borderColor: "var(--border-subtle)" }}
        >
          <h4 className="font-display font-bold text-[15px]">جزئیات رویداد</h4>
          <button type="button" className="popup-close header-icon-btn" aria-label="بستن" onClick={onClose} autoFocus>
            <i className="icon-x text-[16px]" />
          </button>
        </div>
        <div className="mb-4 pb-4 border-b" style={{ borderColor: "var(--border-subtle)" }}>
          <p className="font-semibold text-[13px] mb-2">{event.title}</p>
          <p className="mb-4 text-[12.5px]" style={{ color: "var(--text-tertiary)" }}>
            {event.extendedProps?.description || DEFAULT_DESCRIPTION}
          </p>
          <p className="flex items-center gap-2 mb-3 text-[12.5px]">
            <i className="icon-calendar text-[14px]" />
            <span>
              {start.toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
            </span>
          </p>
          <p className="flex items-center gap-2 mb-3 text-[12.5px]">
            <i className="icon-clock text-[14px]" />
            {event.allDay ? "All Day" : start.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
          </p>
          <p className="flex items-center gap-2 text-[12.5px]">
            <i className="icon-map-pin text-[14px]" />
            {event.extendedProps?.location || "Room 2A"}
          </p>
        </div>
        <div className="flex justify-between items-center">
          <div className="avatar-list-stacked">
            {[27, 28, 29].map((n, index) => (
              <ImageWithBasePath
                key={n}
                src={`assets/img/avatar/avatar-${n}.jpg`}
                alt={["JS", "AR", "KM"][index]}
                className={POPUP_AVATAR}
                style={{ borderColor: "var(--border-subtle)" }}
              />
            ))}
            <span
              className="w-6 h-6 inline-flex items-center justify-center hover:-translate-y-[0.188rem] text-[12px] -me-3.5 rounded-full border"
              style={{ background: "var(--surface-sunken)", borderColor: "var(--border-subtle)" }}
            >
              {" 1+ "}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="popup-edit header-icon-btn !size-7"
              aria-label="Edit event"
              onClick={onEdit}
            >
              <i className="icon-pencil-line text-[13px]" />
            </button>
            <button
              type="button"
              className="popup-delete header-icon-btn !size-7"
              style={{ color: "var(--color-danger-600)" }}
              aria-label="Delete event"
              onClick={onDelete}
            >
              <i className="icon-trash-2 text-[13px]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const Calendar = () => {
  const calendarRef = useRef<FullCalendar>(null);
  const paletteIndex = useRef(0);
  const [events, setEvents] = useState(seedEvents);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [editing, setEditing] = useState<{ key: string; id: string; values: EventFormValues } | null>(null);
  const [deleteRequest, setDeleteRequest] = useState<DeleteRequest | null>(null);

  const selected = events.find((event) => event.id === selectedId);

  const updateEvent = (id: string, changes: Partial<CalendarEvent>) =>
    setEvents((list) => list.map((event) => (event.id === id ? { ...event, ...changes } : event)));

  // Drag and resize: keep FullCalendar's new dates.
  const moveEvent = (info: EventDropArg | EventResizeDoneArg) =>
    updateEvent(info.event.id, {
      start: info.event.start ?? undefined,
      end: info.event.end ?? undefined,
      allDay: info.event.allDay,
    });

  const addEvent = (values: EventFormValues) => {
    const colors = PALETTE[paletteIndex.current++ % PALETTE.length];
    setEvents((list) => [...list, { id: `ev-${Date.now()}`, ...colors, ...toEventFields(values) }]);
    HSOverlay.close("#add-event");
  };

  const startEdit = (event: CalendarEvent) => {
    const start = new Date(event.start as string | Date);
    const end = event.end ? new Date(event.end as string | Date) : null;
    setEditing({
      key: `${event.id}-${Date.now()}`,
      id: event.id,
      values: {
        title: event.title,
        category: event.extendedProps?.category ?? null,
        date: start,
        startTime: event.allDay ? null : start,
        endTime: event.allDay ? null : end,
        location: event.extendedProps?.location ?? "",
        participants: event.extendedProps?.participants ?? [],
        description: event.extendedProps?.description ?? "",
      },
    });
    setSelectedId(null);
    HSOverlay.open("#edit-event");
  };

  const saveEdit = (values: EventFormValues) => {
    if (!editing) return;
    updateEvent(editing.id, toEventFields(values));
    HSOverlay.close("#edit-event");
  };

  const askDelete = (event: CalendarEvent) => {
    setSelectedId(null);
    setDeleteRequest({
      title: "Delete event?",
      message: `"${event.title}" will be removed from the calendar.`,
      onConfirm: () => setEvents((list) => list.filter((item) => item.id !== event.id)),
    });
  };

  return (
    <>
      <Breadcrumb title="تقویم" />
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        {/* ============ Page Title Area ============ */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display font-bold text-[21px]">تقویم</h1>
            <p className="text-[12.5px] mt-1 text-tertiary">Track meetings, deadlines and events in one place</p>
          </div>
        </div>
        {/* ============ Calendar ============ */}
        <div className="grid grid-cols-1 calendar-wrapper">
          <div className="surface-card p-5">
            <div id="calendar" style={{ overflow: "hidden" }}>
              <FullCalendar
                ref={calendarRef}
                plugins={[dayGridPlugin, interactionPlugin]}
                initialView="dayGridMonth"
                height={648}
                contentHeight={620}
                handleWindowResize
                expandRows
                eventDisplay="block"
                events={events}
                editable
                eventStartEditable
                eventDurationEditable
                dayMaxEvents
                eventDrop={moveEvent}
                eventResize={moveEvent}
                customButtons={{
                  fcToday: { text: "Today", click: () => calendarRef.current?.getApi().today() },
                  addEvent: { text: "+ New Event", click: () => HSOverlay.open("#add-event") },
                }}
                eventClick={(info) => {
                  info.jsEvent.preventDefault();
                  setSelectedId(info.event.id);
                }}
                headerToolbar={{
                  start: "prev,title,next",
                  center: "dayGridMonth,dayGridWeek,dayGridDay",
                  end: "fcToday addEvent",
                }}
                views={{
                  dayGridMonth: { displayEventTime: false, dayMaxEvents: true },
                  dayGridWeek: { displayEventTime: true },
                  dayGridDay: { displayEventTime: true },
                }}
                eventDidMount={styleEvent}
              />
            </div>
          </div>
        </div>
      </main>
      <CalendarModal
        onAdd={addEvent}
        editing={editing && { key: editing.key, values: editing.values }}
        onSave={saveEdit}
      />
      {selected && (
        <EventDetailsPopup
          event={selected}
          onClose={() => setSelectedId(null)}
          onEdit={() => startEdit(selected)}
          onDelete={() => askDelete(selected)}
        />
      )}
      <ConfirmDeleteModal request={deleteRequest} onClose={() => setDeleteRequest(null)} />
    </>
  );
};

export default Calendar;
