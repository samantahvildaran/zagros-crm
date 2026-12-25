import { useClickOriginDialog } from "../../hooks/useClickOriginDialog";
import { useCallback, useEffect, useMemo, useState, type DragEvent, type FormEvent } from "react";
import Breadcrumb from "../../components/breadcrumb/breadcrumb";
import DatePicker from "../../components/date-picker/DatePicker";
import TimePicker from "../../components/time-picker/TimePicker";
import { validateTaskForm, type TaskFormField, type TaskFormErrors } from "./components/taskFormValidation";
import { apiGet, apiPatch, apiPost } from "../../core/api/apiClient";
import { taskPayloadColor, taskDisplayColor } from "./taskColors";
import TaskPriorityField from "./components/TaskPriorityField";
import TaskTypeField, { TaskTypeLabel, type TypedTask, type TaskTypeDefinition } from "./components/TaskTypeField";
import { TaskAssigneeField, TaskReassignment, type TaskPerson, type TaskAssignmentOptions } from "./components/TaskAssignment";

type Task = TypedTask & {
  id: string;
  title: string;
  description?: string | null;
  startAt: string;
  endAt?: string | null;
  priority?: string | null;
  color?: string | null;
  boardStatus?: string | null;
  completedAt?: string | null;
  createdByUserId: string;
  assignedUserId: string;
};
type TaskList = { items: Task[]; total: number };
type TaskOptions = TaskAssignmentOptions & { definitions?: TaskTypeDefinition[] };
type JDate = { jy: number; jm: number; jd: number };
type TaskGroup = { key: string; date: JDate; tasks: Task[] };
const FIELD_IDS = { title: "calendar-task-title", date: "calendar-task-date", time: "calendar-task-time" } as const;
const MONTH_NAMES = ["فروردین", "اردیبهشت", "خرداد", "تیر", "مرداد", "شهریور", "مهر", "آبان", "آذر", "دی", "بهمن", "اسفند"];
const WEEK_NAMES = ["شنبه", "یکشنبه", "دوشنبه", "سه‌شنبه", "چهارشنبه", "پنجشنبه", "جمعه"];
const persianFormatter = new Intl.DateTimeFormat("en-US-u-ca-persian", {
  year: "numeric", month: "numeric", day: "numeric", timeZone: "Asia/Tehran",
});
const persian = (date: Date): JDate => {
  const parts = persianFormatter.formatToParts(date);
  const part = (name: string) => Number(parts.find((p) => p.type === name)?.value ?? "0");
  return { jy: part("year"), jm: part("month"), jd: part("day") };
};
const fa = (num: number, useGrouping = true) => num.toLocaleString("fa-IR", { useGrouping });
const isSameMonth = (date: JDate, year: number, month: number) => date.jy === year && date.jm === month;
const monthStart = (year: number, month: number): Date => {
  // Gregorian March 20 of the matching Persian year is within ~a month of Farvardin 1.
  const probe = new Date(year + 621, 2, 20, 12);
  probe.setDate(probe.getDate() + (month - 1) * 30);
  for (let i = -45; i <= 45; i += 1) {
    const test = new Date(probe);
    test.setDate(test.getDate() + i);
    const day = persian(test);
    if (day.jy === year && day.jm === month && day.jd === 1) return test;
  }
  throw new Error("تاریخ شمسی معتبر نیست");
};
const nextMonth = (year: number, month: number) => month === 12 ? [year + 1, 1] as const : [year, month + 1] as const;
const friendlyTime = (date: string) => new Date(date).toLocaleTimeString("fa-IR", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Tehran" });
const detailDate = (date: string) => new Date(date).toLocaleDateString("fa-IR-u-ca-persian", { timeZone: "Asia/Tehran" });
const dayIndicator = (items: Task[]) => {
  const completed = items.filter((task) => Boolean(task.completedAt)).length;
  if (completed === items.length) return { solid: "bg-emerald-500", pulse: "bg-emerald-300" };
  if (completed > 0) return { solid: "bg-amber-400", pulse: "bg-amber-200" };
  return { solid: "bg-red-500", pulse: "bg-red-300" };
};

async function fetchAllTasks(): Promise<Task[]> {
  const rows: Task[] = [];
  for (let page = 1; page <= 100; page++) {
    const response = await apiGet<TaskList>("/tasks", { page, limit: 100 });
    const batch = response.items ?? [];
    rows.push(...batch);
    if (!batch.length || rows.length >= response.total) return rows;
  }
  throw new Error("تعداد وظایف بیش از ظرفیت بارگذاری است");
}

export default function TaskCalendar() {
  const { captureDialogOrigin, animateDialog, closeDialog } = useClickOriginDialog();
  const today = persian(new Date());
  const [year, setYear] = useState(today.jy);
  const [month, setMonth] = useState(today.jm);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [userId, setUserId] = useState("");
  const [users, setUsers] = useState<TaskPerson[]>([]);
  const [assigneeId, setAssigneeId] = useState("");
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState("");
  const [error, setError] = useState("");
  const [hoverDay, setHoverDay] = useState<number | null>(null);
  const [selectedDay, setSelectedDay] = useState<number | null>(today.jd);
  const [popupDay, setPopupDay] = useState<number | null>(null);
  const [popupTask, setPopupTask] = useState<Task | null>(null);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Task | null>(null);
  const [title, setTitle] = useState("");
  const [taskTypes, setTaskTypes] = useState<TaskTypeDefinition[]>([]);
  const [taskTypeId, setTaskTypeId] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("medium");
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [startTime, setStartTime] = useState("09:00");
  const [fieldErrors, setFieldErrors] = useState<TaskFormErrors>({});
  const clearFieldError = (field: TaskFormField) => {
    setFieldErrors((current) => current[field] ? { ...current, [field]: undefined } : current);
  };
  const [savingTask, setSavingTask] = useState(false);

  const reload = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [rows, options] = await Promise.all([fetchAllTasks(), apiGet<TaskOptions>("/tasks/options")]);
      setTasks(rows);
      setUserId(options.currentUserId || "");
      setUsers(options.users || []);
      setTaskTypes(options.definitions || []);
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : "دریافت تقویم ناموفق بود");
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => { void reload(); }, [reload]);

  const { cells, byDay } = useMemo(() => {
    const start = monthStart(year, month);
    const [ny, nm] = nextMonth(year, month);
    const end = monthStart(ny, nm);
    const count = Math.round((end.getTime() - start.getTime()) / 86_400_000);
    const leading = (start.getDay() + 1) % 7;
    const list = [...Array.from({ length: leading }, () => null as number | null), ...Array.from({ length: count }, (_, i) => i + 1)];
    while (list.length % 7) list.push(null);
    const map = new Map<number, Task[]>();
    for (const task of tasks) {
      const date = persian(new Date(task.endAt || task.startAt));
      if (!isSameMonth(date, year, month)) continue;
      map.set(date.jd, [...(map.get(date.jd) ?? []), task]);
    }
    for (const list of map.values()) list.sort((a, b) => new Date(a.endAt || a.startAt).getTime() - new Date(b.endAt || b.startAt).getTime());
    return { cells: list, byDay: map };
  }, [year, month, tasks]);

  const allTaskGroups = useMemo<TaskGroup[]>(() => {
    const groups = new Map<string, TaskGroup>();
    for (const task of tasks) {
      const date = persian(new Date(task.endAt || task.startAt));
      const key = `${date.jy}-${String(date.jm).padStart(2, "0")}-${String(date.jd).padStart(2, "0")}`;
      const group = groups.get(key) ?? { key, date, tasks: [] };
      group.tasks.push(task);
      groups.set(key, group);
    }
    return [...groups.values()]
      .map((group) => ({ ...group, tasks: [...group.tasks].sort((a, b) => new Date(a.endAt || a.startAt).getTime() - new Date(b.endAt || b.startAt).getTime()) }))
      .sort((a, b) => a.key.localeCompare(b.key));
  }, [tasks]);

  const changeMonth = (change: number) => {
    const raw = year * 12 + month - 1 + change;
    setYear(Math.floor(raw / 12));
    setMonth(raw % 12 + 1);
    setSelectedDay(null);
    setPopupDay(null);
    setPopupTask(null);
    setSelectedTask(null);
  };

  const moveTask = async (id: string, day: number) => {
    const task = tasks.find((row) => row.id === id);
    if (!task || busyId) return;
    if (task.createdByUserId !== userId) {
      setError("فقط ایجادکننده وظیفه می‌تواند تاریخ آن را تغییر دهد");
      return;
    }
    const current = new Date(task.endAt || task.startAt);
    const currentDay = persian(current);
    if (isSameMonth(currentDay, year, month) && currentDay.jd === day) return;
    const target = monthStart(year, month);
    target.setDate(target.getDate() + day - 1);
    const next = new Date(target);
    next.setHours(current.getHours(), current.getMinutes(), current.getSeconds(), current.getMilliseconds());
    setBusyId(id);
    setError("");
    try {
      const updated = await apiPatch<Task>(`/tasks/${encodeURIComponent(id)}`, {
        // The task has a single execution date/time, not a separate end time.
        startAt: next.toISOString(), endAt: next.toISOString(),
      });
      setTasks((items) => items.map((item) => item.id === id ? updated : item));
      setSelectedTask((old) => old?.id === id ? updated : old);
      setSelectedDay(day);
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : "جابه‌جایی وظیفه ذخیره نشد");
    } finally { setBusyId(""); }
  };

  const dropTask = (event: DragEvent<HTMLElement>, day: number) => {
    event.preventDefault();
    setHoverDay(null);
    const id = event.dataTransfer.getData("text/plain");
    if (id) void moveTask(id, day);
  };

  const openCreateForDay = (day: number) => {
    const target = monthStart(year, month);
    target.setDate(target.getDate() + day - 1);
    setSelectedDay(day);
    setEditing(null);
    setFieldErrors({});
    setTaskTypeId("");
    setTitle("");
    setDescription("");
    setPriority("medium");
    setAssigneeId("");
    setStartDate(target);
    setStartTime("09:00");
    setFormOpen(true);
  };
  const openCreateForCurrentContext = () => {
    const fallbackDay = isSameMonth(today, year, month) ? today.jd : 1;
    openCreateForDay(selectedDay ?? fallbackDay);
  };

  const beginEdit = (task: Task) => {
    const local = new Date(task.endAt || task.startAt);
    setEditing(task);
    setTitle(task.title);
    setDescription(task.description || "");
    setTaskTypeId(task.activityTypeDefinitionId || "");
    setPriority(task.priority || "medium");
    setAssigneeId(task.assignedUserId);
    setStartDate(local);
    setStartTime(`${String(local.getHours()).padStart(2, "0")}:${String(local.getMinutes()).padStart(2, "0")}`);
    setFieldErrors({});
    setPopupDay(null); setPopupTask(null); setSelectedTask(null);
    setFormOpen(true);
  };

  const submitTask = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (savingTask) return;
    const errors = validateTaskForm(title, startDate, startTime);
    if (Object.keys(errors).length) {
      setFieldErrors(errors);
      const firstField = (Object.keys(errors) as TaskFormField[])[0];
      const fieldIds = FIELD_IDS;
      const targetId = firstField ? fieldIds[firstField] : undefined;
      if (targetId) document.getElementById(targetId)?.focus();
      return;
    }
    setFieldErrors({});
    if (!startDate) return;
    const [hours, minutes] = startTime.split(":").map(Number);
    const scheduledAt = new Date(startDate);
    scheduledAt.setHours(Number.isFinite(hours) ? hours : 9, Number.isFinite(minutes) ? minutes : 0, 0, 0);
    setSavingTask(true);
    setError("");
    try {
      const data = {
        title: title.trim(),
        activityTypeDefinitionId: taskTypeId || null,
        description: description.trim(),
        priority,
        color: taskPayloadColor(priority),
        assignedUserId: assigneeId || userId || undefined,
        startAt: scheduledAt.toISOString(),
        endAt: scheduledAt.toISOString(),
      };
      const updated = editing
        ? await apiPatch<Task>(`/tasks/${encodeURIComponent(editing.id)}`, data)
        : await apiPost<Task>("/tasks", data);
      setTasks((items) => editing ? items.map((task) => task.id === editing.id ? updated : task) : [...items, updated]);
      setEditing(null);
      closeDialog(() => setFormOpen(false));
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : "ذخیره وظیفه ناموفق بود");
    } finally {
      setSavingTask(false);
    }
  };

  const popupTasks = popupDay ? byDay.get(popupDay) ?? [] : [];
  const assignedTaskUpdated = (updated: Task) => {
    const visible = updated.createdByUserId === userId || updated.assignedUserId === userId;
    setTasks((items) => visible ? items.map((task) => task.id === updated.id ? updated : task) : items.filter((task) => task.id !== updated.id));
    setSelectedTask((task) => task?.id === updated.id ? (visible ? updated : null) : task);
    setPopupTask((task) => task?.id === updated.id ? (visible ? updated : null) : task);
  };
  const totalMonth = Array.from(byDay.values()).reduce((sum, items) => sum + items.length, 0);

  return (
    <>
      <Breadcrumb title="تقویم" />
      <main onClickCapture={captureDialogOrigin} dir="rtl" className="w-full max-w-full space-y-4 p-4 lg:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div><h1 className="font-display text-[19px] font-bold">تقویم وظایف</h1><p className="mt-1 text-[12px] u-color-text-tertiary">برنامه‌های واقعی و وظایف ارجاع‌شده؛ جابه‌جایی تاریخ وظایف شخصی با کشیدن کارت</p></div>
          <div className="flex flex-wrap items-center gap-2">
            <button className="btn btn-outline !text-[12px]" onClick={() => void reload()} disabled={loading || Boolean(busyId)}><i className="icon-refresh-cw ml-1" />بروزرسانی</button>
            <button type="button" className="btn btn-primary !text-[12px]" onClick={openCreateForCurrentContext}><i className="icon-plus ml-1" />وظیفه جدید</button>
          </div>
        </div>
        {error && <div role="alert" className="rounded-lg border border-red-300 bg-red-50 px-3 py-2 text-[12px] text-red-700">{error}</div>}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,290px)_minmax(0,1fr)] xl:grid-cols-[minmax(0,320px)_minmax(0,1fr)] lg:items-start">
          <section className="surface-card order-2 min-w-0 p-4 lg:order-1 lg:sticky lg:top-4 lg:max-h-[calc(100dvh-110px)] lg:overflow-y-auto">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-[13px] font-bold">همه وظایف</h2>
            </div>
            {loading ? <p className="text-[12px] u-color-text-tertiary">در حال بارگذاری...</p> : allTaskGroups.length === 0 ? <p className="text-[12px] u-color-text-tertiary">هنوز وظیفه‌ای ثبت نشده است.</p> : (
              <div className="space-y-4">
                {allTaskGroups.map((group) => <div key={group.key}>
                  <div className="mb-2 flex items-center gap-2 text-[11px] font-semibold u-color-text-tertiary"><span className="h-px flex-1 u-background-border-subtle" /><span>{fa(group.date.jd)} {MONTH_NAMES[group.date.jm - 1]} {fa(group.date.jy, false)}</span><span className="h-px flex-1 u-background-border-subtle" /></div>
                  <div className="space-y-2">
                    {group.tasks.map((task) => <button
                      key={task.id}
                      type="button"
                      onClick={() => setSelectedTask(task)}
                      className={`block w-full rounded-lg border border-r-4 bg-white p-3 text-right transition-[box-shadow,filter] hover:shadow-sm ${taskDisplayColor(task.id, task.color, task.priority).card} ${selectedTask?.id === task.id ? "ring-2 ring-[var(--color-success-400)]/60" : ""}`}
                      style={{ borderColor: taskDisplayColor(task.id, task.color, task.priority).tint, borderRightColor: taskDisplayColor(task.id, task.color, task.priority).stripe }}
                    >
                      <span className="block break-words text-[12.5px] font-semibold text-[var(--text-primary)]">{task.title}</span>
                      <span className="mt-2 flex flex-row-reverse flex-wrap items-center justify-end gap-2 text-[11px] text-[var(--text-secondary)]"><i className="icon-clock" />{friendlyTime(task.endAt || task.startAt)}{task.completedAt ? " · تکمیل‌شده" : ""}</span>
                    </button>)}
                  </div>
                </div>)}
              </div>
            )}
          </section>
          <div className="surface-card order-1 min-w-0 overflow-hidden lg:order-2">
          <header className="flex flex-wrap items-center justify-between gap-3 border-b p-3" style={{ borderColor: "var(--border-subtle)" }}>
            <div className="flex items-center gap-2"><button type="button" className="btn btn-outline !text-[12px]" onClick={() => changeMonth(-1)}>ماه قبل</button><button type="button" className="btn btn-outline !text-[12px]" onClick={() => { const d = persian(new Date()); setYear(d.jy); setMonth(d.jm); setSelectedDay(d.jd); }}>امروز</button><button type="button" className="btn btn-outline !text-[12px]" onClick={() => changeMonth(1)}>ماه بعد</button></div>
            <div className="text-[15px] font-bold">{MONTH_NAMES[month - 1]} {fa(year, false)} <span className="mr-2 text-[11px] font-normal u-color-text-tertiary">{fa(totalMonth)} وظیفه</span></div>
          </header>
          <div className="grid grid-cols-7">
            {WEEK_NAMES.map((label) => <div key={label} className="border-b border-l px-1 py-2 text-center text-[10px] font-semibold !text-white sm:text-[12px]" style={{ backgroundColor: "var(--color-primary-600)", color: "#fff", borderColor: "rgba(255, 255, 255, 0.18)" }}>{label}</div>)}
            {cells.map((day, index) => {
              const list = day ? byDay.get(day) ?? [] : [];
              const isToday = day && isSameMonth(today, year, month) && today.jd === day;
              return (
                <div key={`${index}-${day ?? "empty"}`} data-day={day ?? undefined}
                  onDragOver={(event) => { if (day) { event.preventDefault(); setHoverDay(day); } }}
                  onDragLeave={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node)) setHoverDay(null); }}
                  onDrop={(event) => { if (day) dropTask(event, day); }}
                  onClick={() => { if (day) { openCreateForDay(day); } }}
                  className={`relative min-h-[76px] min-w-0 border-b border-l p-1.5 transition sm:min-h-[116px] sm:p-2 ${day ? "cursor-pointer hover:bg-[var(--surface-sunken)]" : "u-background-surface-sunken"} ${hoverDay === day && day ? "ring-2 ring-inset ring-blue-400" : ""} ${selectedDay === day && day ? "bg-blue-500/5" : ""}`}
                  style={{ borderColor: "var(--border-subtle)" }}
                >
                  {day && <><div className="flex items-center justify-between gap-1"><span className={`grid size-6 place-items-center rounded-md text-[11px] font-semibold ${isToday ? "bg-blue-600 text-white" : "u-color-text-secondary"}`}>{fa(day)}</span>{list.length > 0 && <button
                    type="button"
                    aria-label={`نمایش وظایف روز ${fa(day)} ${MONTH_NAMES[month - 1]}`}
                    onClick={(event) => { event.stopPropagation(); setSelectedDay(day); setPopupDay(day); setSelectedTask(null); }}
                    className="relative grid size-9 place-items-center rounded-full transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  ><span aria-hidden="true" className={`pointer-events-none absolute inset-0 rounded-full animate-[task-day-pulse_1.8s_ease-out_infinite] ${dayIndicator(list).pulse}`} /><span className={`relative z-10 grid size-6 place-items-center rounded-full text-[10px] font-bold text-white ${dayIndicator(list).solid}`}>{fa(list.length)}</span></button>}</div>
                    <button
                      type="button"
                      aria-label={`افزودن وظیفه برای روز ${fa(day)} ${MONTH_NAMES[month - 1]}`}
                      onClick={(event) => { event.stopPropagation(); openCreateForDay(day); }}
                      className="absolute bottom-1.5 right-1.5 grid size-6 place-items-center rounded-full border border-[var(--border-subtle)] bg-[var(--color-neutral-200)] text-[var(--color-neutral-700)] transition-colors hover:bg-[var(--color-neutral-300)] dark:bg-[var(--color-neutral-700)] dark:text-[var(--color-neutral-100)] dark:hover:bg-[var(--color-neutral-600)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 sm:bottom-2 sm:right-2 sm:size-7"
                    ><i aria-hidden="true" className="icon-plus text-[13px]" /></button>
                  </>}
                </div>
              );
            })}
          </div>
          </div>
        </div>
        {popupDay !== null && <div className="fixed inset-0 z-[9998] flex items-center justify-center bg-black/50 p-4" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) closeDialog(() => { setPopupDay(null); setPopupTask(null); }) }}><section dir="rtl" ref={animateDialog} role="dialog" aria-modal="true" aria-label="وظایف روز" className="surface-card w-full max-w-md p-5">
          <div className="grid min-h-[36px] min-w-0 grid-cols-[36px_minmax(0,1fr)] items-center gap-2" dir="rtl"><button type="button" className="header-icon-btn !m-0 shrink-0" onClick={() => closeDialog(() => { setPopupDay(null); setPopupTask(null); })} aria-label="بستن پنجره وظایف روز"><i className="icon-x" /></button><h2 className="min-w-0 break-words !text-right text-[15px] font-bold">{popupTask ? popupTask.title : `وظایف روز ${fa(popupDay)} ${MONTH_NAMES[month - 1]}`}</h2></div>
          {popupTask ? <div className="mt-4 text-[12px] u-color-text-secondary">
            <TaskTypeLabel task={popupTask} />
            <p>تاریخ: {detailDate(popupTask.endAt || popupTask.startAt)} · {friendlyTime(popupTask.endAt || popupTask.startAt)}</p>
            <p className="mt-3 whitespace-pre-wrap">{popupTask.description || "توضیحی ثبت نشده است"}</p>
            <div className="mt-4 flex items-center gap-2"><span>وضعیت:</span><span>{popupTask.completedAt ? "تکمیل‌شده" : "انجام‌نشده"}</span><span className="inline-block h-3.5 w-3.5 rounded-full" style={{ backgroundColor: taskDisplayColor(popupTask.id, popupTask.color, popupTask.priority).hex }} /></div>
            <button type="button" className="btn btn-outline mt-5 !text-[12px]" onClick={() => setPopupTask(null)}>بازگشت به فهرست روز</button>
            <TaskReassignment task={popupTask} users={users} currentUserId={userId} onAssigned={assignedTaskUpdated} footerActions={popupTask.createdByUserId === userId && <button type="button" className="btn btn-primary !text-[12px]" onClick={() => closeDialog(() => beginEdit(popupTask))}>ویرایش</button>} />
          </div> : popupTasks.length ? <div className="mt-4 max-h-[60vh] space-y-2 overflow-y-auto">{popupTasks.map((task) => <button
            key={task.id}
            type="button"
            onClick={() => setPopupTask(task)}
            className={`block w-full rounded-lg border border-r-4 bg-white p-3 text-right transition-[box-shadow,filter] hover:shadow-sm ${taskDisplayColor(task.id, task.color, task.priority).card}`}
            style={{ borderColor: taskDisplayColor(task.id, task.color, task.priority).tint, borderRightColor: taskDisplayColor(task.id, task.color, task.priority).stripe }}
          ><span className="block break-words text-[12.5px] font-semibold text-[var(--text-primary)]">{task.title}</span><span className="mt-2 flex flex-row-reverse flex-wrap items-center justify-end gap-2 text-[11px] text-[var(--text-secondary)]"><i className="icon-clock" />{friendlyTime(task.endAt || task.startAt)}{task.completedAt ? " · تکمیل‌شده" : " · انجام‌نشده"}</span></button>)}</div> : <p className="mt-4 text-[12px] u-color-text-tertiary">وظیفه‌ای در این روز ثبت نشده است.</p>}
        </section></div>}
        {formOpen && <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 p-4" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget && !savingTask) closeDialog(() => setFormOpen(false)); }}><div ref={animateDialog} role="dialog" aria-modal="true" aria-label="ثبت وظیفه" className="surface-card max-h-[90vh] w-full max-w-lg overflow-y-auto p-5" dir="rtl">
          <div className="mb-4 grid min-h-[36px] min-w-0 grid-cols-[36px_minmax(0,1fr)] items-center gap-2" dir="rtl"><button type="button" className="header-icon-btn !m-0 shrink-0" disabled={savingTask} onClick={() => { if (!savingTask) closeDialog(() => setFormOpen(false)); }} aria-label="بستن فرم وظیفه"><i className="icon-x" /></button><h2 className="min-w-0 break-words !text-right text-[16px] font-bold">{editing ? "ویرایش وظیفه" : "وظیفه جدید"}</h2></div>
          <form noValidate onSubmit={(event) => void submitTask(event)} className="space-y-3">
            {error && <p role="alert" className="break-words text-[12px] u-color-color-danger-600">{error}</p>}
            <div className="text-[12px]">
              <label className="mb-1 block" htmlFor="calendar-task-title">عنوان وظیفه <span className="u-color-color-danger-600">*</span></label>
              <input id="calendar-task-title" className={`field-control w-full ${fieldErrors.title ? "!border-[var(--color-danger-500)]" : ""}`} maxLength={200} required aria-invalid={Boolean(fieldErrors.title)} aria-describedby={fieldErrors.title ? "calendar-task-title-error" : undefined} value={title} onChange={(event) => { setTitle(event.target.value); clearFieldError("title"); }} />
              {fieldErrors.title && <p id="calendar-task-title-error" role="alert" className="mt-1.5 text-[11.5px] u-color-color-danger-600">{fieldErrors.title}</p>}
            </div>
            <TaskTypeField definitions={taskTypes} current={editing} value={taskTypeId} onChange={setTaskTypeId} disabled={loading || savingTask} inputId="calendar-task-type" />
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="text-[12px]">
                <label className="mb-1 block" htmlFor="calendar-task-date">تاریخ انجام <span className="u-color-color-danger-600">*</span></label>
                <DatePicker id="calendar-task-date" calendar="jalali" dateFormat="Y-m-d" hasError={Boolean(fieldErrors.date)} className="field-control w-full" placeholder="انتخاب تاریخ شمسی" value={startDate} onChange={(dates) => { setStartDate(dates[0] ?? null); clearFieldError("date"); }} aria-describedby={fieldErrors.date ? "calendar-task-date-error" : undefined} />
                {fieldErrors.date && <p id="calendar-task-date-error" role="alert" className="mt-1.5 text-[11.5px] u-color-color-danger-600">{fieldErrors.date}</p>}
              </div>
              <div className="text-[12px]">
                <label className="mb-1 block" htmlFor="calendar-task-time">ساعت انجام <span className="u-color-color-danger-600">*</span></label>
                <TimePicker id="calendar-task-time" time24hr timeFormat="H:i" className={`field-control w-full ${fieldErrors.time ? "!border-[var(--color-danger-500)]" : ""}`} value={startTime} onChange={(_dates, timeString) => { setStartTime(timeString); clearFieldError("time"); }} placeholder="انتخاب ساعت" aria-invalid={Boolean(fieldErrors.time)} aria-describedby={fieldErrors.time ? "calendar-task-time-error" : undefined} />
                {fieldErrors.time && <p id="calendar-task-time-error" role="alert" className="mt-1.5 text-[11.5px] u-color-color-danger-600">{fieldErrors.time}</p>}
              </div>
            </div>
            <TaskPriorityField value={priority} onChange={setPriority} disabled={savingTask} />
            <TaskAssigneeField users={users} currentUserId={userId} value={assigneeId} onChange={setAssigneeId} disabled={loading || savingTask} inputId="calendar-task-assignee" />
            <label className="block text-[12px]">توضیحات <textarea className="field-control mt-1 min-h-[88px] w-full" maxLength={5000} value={description} onChange={(event) => setDescription(event.target.value)} /></label>
            <div className="flex gap-2 pt-2"><button className="btn btn-primary" disabled={savingTask} type="submit">{savingTask ? "در حال ذخیره..." : "ذخیره"}</button><button type="button" className="btn btn-outline" disabled={savingTask} onClick={() => closeDialog(() => setFormOpen(false))}>انصراف</button></div>
          </form>
        </div></div>}
        {selectedTask && <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 p-4" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) closeDialog(() => setSelectedTask(null)); }}><section dir="rtl" ref={animateDialog} role="dialog" aria-modal="true" aria-label="جزئیات وظیفه" className="surface-card w-full max-w-md p-5">
          <div className="grid min-h-[36px] min-w-0 grid-cols-[36px_minmax(0,1fr)] items-center gap-2" dir="rtl"><button type="button" className="header-icon-btn !m-0 shrink-0" onClick={() => closeDialog(() => setSelectedTask(null))} aria-label="بستن پنجره جزئیات وظیفه"><i className="icon-x" /></button><h2 className="min-w-0 break-words !text-right text-[15px] font-bold">{selectedTask.title}</h2></div>
          <TaskTypeLabel task={selectedTask} />
          <p className="mt-3 text-[12px] u-color-text-secondary">تاریخ: {detailDate(selectedTask.endAt || selectedTask.startAt)} · {friendlyTime(selectedTask.endAt || selectedTask.startAt)}</p>
          {selectedTask.description && <p className="mt-3 whitespace-pre-wrap text-[12px] u-color-text-secondary">{selectedTask.description}</p>}
          <TaskReassignment
            task={selectedTask}
            users={users}
            currentUserId={userId}
            onAssigned={assignedTaskUpdated}
            footerActions={<>{selectedTask.createdByUserId === userId && <button type="button" className="btn btn-primary !text-[12px]" onClick={() => closeDialog(() => beginEdit(selectedTask))}>ویرایش</button>}<button type="button" className="btn btn-outline !text-[12px]" onClick={() => closeDialog(() => setSelectedTask(null))}>بستن</button></>}
          />
        </section></div>}
      </main>
    </>
  );
}
