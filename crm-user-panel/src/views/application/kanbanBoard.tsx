import AiPrefillNotice from "../../components/ai/AiPrefillNotice";
import { useClickOriginDialog } from "../../hooks/useClickOriginDialog";
import { useCallback, useEffect, useMemo, useRef, useState, type DragEvent, type FormEvent } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import DatePicker from "../../components/date-picker/DatePicker";
import Select from "../../components/select/Select";
import TimePicker from "../../components/time-picker/TimePicker";
import { validateTaskForm, type TaskFormField, type TaskFormErrors } from "./components/taskFormValidation";
import Breadcrumb from "../../components/breadcrumb/breadcrumb";
import { apiGet, apiPatch, apiPost } from "../../core/api/apiClient";
import { taskPayloadColor, taskDisplayColor } from "./taskColors";
import TaskPriorityField from "./components/TaskPriorityField";
import TaskTypeField, { TaskTypeLabel, type TypedTask, type TaskTypeDefinition } from "./components/TaskTypeField";
import { TaskAssigneeField, TaskReassignment, type TaskPerson, type TaskAssignmentOptions } from "./components/TaskAssignment";

type BoardStatus = "backlog" | "todo" | "in_progress" | "review" | "testing" | "completed";
type Task = TypedTask & {
  id: string;
  title: string;
  description: string | null;
  startAt: string;
  endAt: string | null;
  boardStatus?: BoardStatus | null;
  color?: string | null;
  completedAt: string | null;
  completionStatus?: string | null;
  priority: string | null;
  createdByUserId: string;
  assignedUserId: string;
  customer?: { firstName?: string; lastName?: string } | null;
  assignedUser?: { firstName?: string; familyName?: string; mobile?: string } | null;
};
type TaskListResponse = { items: Task[]; total: number };
type TaskOptions = TaskAssignmentOptions & { definitions?: TaskTypeDefinition[] };

const STATUSES: { id: BoardStatus; title: string; hint: string; tone: string }[] = [
  { id: "backlog", title: "صف انتظار", hint: "در صف بررسی", tone: "bg-[#475569]" },
  { id: "todo", title: "برای انجام", hint: "آماده شروع", tone: "bg-[#1e567b]" },
  { id: "in_progress", title: "در حال انجام", hint: "در دست اقدام", tone: "bg-[#925c0e]" },
  { id: "review", title: "در انتظار تأیید", hint: "منتظر تأیید", tone: "bg-[#7040a0]" },
  { id: "testing", title: "آماده تکمیل", hint: "در انتظار ثبت تکمیل", tone: "bg-[#146553]" },
  { id: "completed", title: "تکمیل‌شده", hint: "پایان‌یافته", tone: "bg-[#166534]" },
];
const validStatus = (value?: string | null): BoardStatus =>
  STATUSES.find((item) => item.id === value)?.id || "backlog";
const statusOf = (task: Task): BoardStatus =>
  task.completedAt && task.completionStatus !== "failed"
    ? "completed"
    : validStatus(task.boardStatus === "completed" ? "todo" : task.boardStatus);
const FIELD_IDS = { title: "board-task-title", date: "board-task-date", time: "task-start-time" } as const;
const priorityLabel: Record<string, string> = { low: "کم", medium: "متوسط", high: "زیاد", urgent: "فوری" };
const priorityBadgeClass: Record<string, string> = { low: "bg-green-100 text-green-800", medium: "bg-yellow-100 text-yellow-800", high: "bg-orange-100 text-orange-800", urgent: "bg-red-100 text-red-800" };
const statusOptions = STATUSES.map(({ id, title }) => ({ value: id, label: title }));
const friendlyDate = (value?: string | null) =>
  value ? new Date(value).toLocaleDateString("fa-IR-u-ca-persian", { timeZone: "Asia/Tehran", month: "long", day: "numeric" }) : "";

async function allTasks(): Promise<Task[]> {
  const result: Task[] = [];
  for (let page = 1; page <= 100; page++) {
    const batch = await apiGet<TaskListResponse>("/tasks", { page, limit: 100 });
    result.push(...(batch.items || []));
    if (!batch.items?.length || result.length >= batch.total) return result;
  }
  throw new Error("تعداد وظایف بیش از ظرفیت بارگذاری صفحه است.");
}

const KanbanBoard = () => {
  const { captureDialogOrigin, animateDialog, closeDialog } = useClickOriginDialog();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [currentUserId, setCurrentUserId] = useState("");
  const [users, setUsers] = useState<TaskPerson[]>([]);
  const [assigneeId, setAssigneeId] = useState("");
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [dragged, setDragged] = useState<string | null>(null);
  const [hovered, setHovered] = useState<BoardStatus | null>(null);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Task | null>(null);
  const [formOpen, setFormOpen] = useState(false);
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
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const aiSuggestionId = useRef<string | null>(null);
  const [aiReviewFields, setAiReviewFields] = useState<string[]>([]);
  const [editing, setEditing] = useState<Task | null>(null);

  const reload = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [items, options] = await Promise.all([allTasks(), apiGet<TaskOptions>("/tasks/options")]);
      setTasks(items);
      setCurrentUserId(options.currentUserId || "");
      setUsers(options.users || []);
      setTaskTypes(options.definitions || []);
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : "دریافت وظایف انجام نشد");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void reload(); }, [reload]);

  useEffect(() => {
    const requested = searchParams.get("task");
    if (!requested || loading) return;
    const task = tasks.find((item) => item.id === requested);
    if (task) setSelected(task);
    setSearchParams((params) => { params.delete("task"); return params; }, { replace: true });
  }, [searchParams, tasks, loading, setSearchParams]);

  useEffect(() => {
    if (searchParams.get("create") !== "1") return;
    const requested = searchParams.get("date");
    const parsed = requested && /^\d{4}-\d{2}-\d{2}$/.test(requested) ? new Date(`${requested}T12:00:00`) : new Date();
    setEditing(null);
    setFieldErrors({});
    setAssigneeId("");
    setTaskTypeId("");
    const suggested = (location.state as { aiSuggestedAction?: { type?: string; payload?: { title?: string; description?: string; priority?: string; startAt?: string; assignedUserId?: string; activityTypeDefinitionId?: string } } } | null)?.aiSuggestedAction;
    const aiPayload = suggested?.type === 'CREATE_TASK' ? suggested.payload : undefined;
    aiSuggestionId.current = aiPayload ? ((location.state as { aiSuggestionId?: string } | null)?.aiSuggestionId || null) : null;
    setAiReviewFields(aiPayload ? ((location.state as { aiReviewFields?: string[] } | null)?.aiReviewFields || []) : []);
    setTitle((aiPayload?.title || '').slice(0, 200)); setDescription((aiPayload?.description || '').slice(0, 4000));
    // The backend provides a validated value or an explicitly disclosed planning default.
    setPriority(['low', 'medium', 'high', 'urgent'].includes(aiPayload?.priority || '') ? aiPayload!.priority! : 'medium');
    setTaskTypeId(aiPayload?.activityTypeDefinitionId || '');
    setAssigneeId(aiPayload?.assignedUserId || '');
    const suggestedDate = aiPayload?.startAt ? new Date(aiPayload.startAt) : null;
    const taskDate = suggestedDate && !Number.isNaN(suggestedDate.getTime()) ? suggestedDate : parsed;
    setStartDate(Number.isNaN(taskDate.getTime()) ? new Date() : taskDate);
    setStartTime(suggestedDate && !Number.isNaN(suggestedDate.getTime())
      ? `${String(suggestedDate.getHours()).padStart(2, '0')}:${String(suggestedDate.getMinutes()).padStart(2, '0')}` : '09:00');
    setFormOpen(true);
    setSearchParams((params) => { params.delete("create"); params.delete("date"); return params; }, { replace: true });
  }, [searchParams, setSearchParams, location.state]);

  const filtered = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();
    return query ? tasks.filter((task) => `${task.title} ${task.description || ""}`.toLocaleLowerCase().includes(query)) : tasks;
  }, [tasks, search]);

  const columns = useMemo(
    () => STATUSES.map((status) => ({ ...status, cards: filtered.filter((task) => statusOf(task) === status.id) })),
    [filtered],
  );

  const changeStatus = async (taskId: string, status: BoardStatus) => {
    const task = tasks.find((row) => row.id === taskId);
    if (!task || statusOf(task) === status || savingId) return;
    if (status === "completed" && task.assignedUserId !== currentUserId) {
      setError("فقط مسئول فعلی وظیفه می‌تواند آن را تکمیل کند.");
      return;
    }
    setSavingId(taskId);
    setError("");
    const previous = tasks;
    setTasks((rows) => rows.map((row) => row.id === taskId ? {
      ...row,
      boardStatus: status,
      completedAt: status === "completed" ? (row.completedAt || new Date().toISOString()) : null,
      completionStatus: status === "completed" ? "done" : null,
    } : row));
    try {
      const updated = await apiPatch<Task>(`/tasks/${encodeURIComponent(taskId)}/board-status`, { status });
      setTasks((rows) => rows.map((row) => row.id === taskId ? updated : row));
      setSelected((row) => row?.id === taskId ? updated : row);
    } catch (failure) {
      setTasks(previous);
      setError(failure instanceof Error ? failure.message : "تغییر وضعیت ذخیره نشد");
    } finally {
      setSavingId(null);
    }
  };

  const onDragStart = (event: DragEvent<HTMLElement>, taskId: string) => {
    if (savingId) { event.preventDefault(); return; }
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", taskId);
    setDragged(taskId);
  };
  const onDrop = (event: DragEvent<HTMLDivElement>, status: BoardStatus) => {
    event.preventDefault();
    const id = event.dataTransfer.getData("text/plain") || dragged;
    setDragged(null);
    setHovered(null);
    if (id) void changeStatus(id, status);
  };

  const beginCreate = () => {
    aiSuggestionId.current = null;
    setEditing(null);
    setFieldErrors({});
    setAssigneeId("");
    setTaskTypeId("");
    setTitle(""); setDescription(""); setPriority("medium");
    setStartDate(new Date());
    setStartTime("09:00");
    setFormOpen(true);
  };
  const beginEdit = (task: Task) => {
    aiSuggestionId.current = null;
    setEditing(task);
    setTaskTypeId(task.activityTypeDefinitionId || "");
    setFieldErrors({});
    setAssigneeId(task.assignedUserId);
    setTitle(task.title); setDescription(task.description || ""); setPriority(task.priority || "medium");
    // در این فرم تنها یک زمان برای انجام وظیفه انتخاب می‌شود.
    // برای وظایف قدیمی که بازه زمانی داشته‌اند، موعد انجام را از endAt بخوان.
    const local = new Date(task.endAt || task.startAt);
    setStartDate(local);
    setStartTime(`${String(local.getHours()).padStart(2, "0")}:${String(local.getMinutes()).padStart(2, "0")}`);
    setSelected(null);
    setFormOpen(true);
  };
  const submitForm = async (event: FormEvent) => {
    event.preventDefault();
    if (savingId) return;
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
    setSavingId(editing?.id || "new");
    setError("");
    try {
      const selectedDate = new Date(startDate);
      const [hour, minute] = startTime.split(":").map(Number);
      selectedDate.setHours(hour, minute, 0, 0);
      if (Number.isNaN(selectedDate.getTime())) throw new Error("تاریخ انجام معتبر نیست");
      // API مشترک وظایف startAt/endAt دارد. این فرم فقط «زمان انجام» دارد؛
      // هر دو فیلد یکسان ارسال می‌شوند تا endAt قدیمی در ویرایش باقی نماند.
      const scheduledAt = selectedDate.toISOString();
      const data = {
        title: title.trim(),
        activityTypeDefinitionId: taskTypeId || null,
        description: description.trim(),
        priority,
        color: taskPayloadColor(priority),
        assignedUserId: assigneeId || currentUserId || undefined,
        startAt: scheduledAt,
        endAt: scheduledAt,
      };
      if (editing) {
        const updated = await apiPatch<Task>(`/tasks/${encodeURIComponent(editing.id)}`, data);
        setTasks((rows) => rows.map((row) => row.id === editing.id ? updated : row));
      } else {
        const created = await apiPost<Task>("/tasks", data);
        if (!created || typeof created.id !== 'string' || !created.id) throw new Error('ثبت وظیفه توسط سرور تأیید نشد؛ پیش از ثبت دوباره فهرست وظایف را بررسی کنید.');
        setTasks((rows) => [...rows, created]);
        if (aiSuggestionId.current && created.id) {
          await apiPost('/ai/suggestion-decisions', { suggestionKey: aiSuggestionId.current, status: 'accepted', feedback: `CREATE_TASK:${created.id}` })
            .catch(() => setError('وظیفه ثبت شد، اما ثبت ارتباط آن با پیشنهاد AI ناموفق بود.'));
          aiSuggestionId.current = null;
        }
      }
      closeDialog(() => setFormOpen(false));
      setEditing(null);
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : "ذخیره وظیفه ناموفق بود");
    } finally { setSavingId(null); }
  };

  return (
    <>
      <Breadcrumb title="کارهای من" />
      <main onClickCapture={captureDialogOrigin} className="w-full max-w-full space-y-5 p-4 lg:p-6" dir="rtl">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div><h1 className="font-display text-[20px] font-bold">کارهای من</h1><p className="mt-1 text-[12px] u-color-text-tertiary">وضعیت واقعی وظایف شخصی و ارجاع‌شده؛ برای تغییر وضعیت کارت را به ستون دلخواه بکشید.</p></div>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => void reload()} disabled={loading || Boolean(savingId)}><i className="icon-refresh-cw ml-1" />بروزرسانی</button>
            <button type="button" className="btn btn-primary !text-[12.5px]" onClick={beginCreate}><i className="icon-plus ml-1" />وظیفه جدید</button>
          </div>
        </header>
        <div className="surface-card p-3 flex items-center gap-3">
          <div className="panel-search relative min-w-0 flex-1">
            <i aria-hidden="true" className="icon-search absolute start-3 top-1/2 -translate-y-1/2 text-[14px] u-color-text-tertiary pointer-events-none" />
            <input type="search" className="panel-search-input form-control !h-[38px] !ps-9 !pe-3 w-full" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="جستجو در وظایف..." aria-label="جستجو در وظایف" />
          </div>
          <span className="shrink-0 whitespace-nowrap text-[11px] u-color-text-tertiary">{filtered.length.toLocaleString("fa-IR")} وظیفه</span>
        </div>
        {error && <div role="alert" className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-[12px] text-red-700">{error}</div>}
        <div className="overflow-x-auto pb-3 scroll-thin">
          <div className="flex min-w-[1380px] items-start gap-3" id="kanbanBoard">
            {columns.map((column) => (
              <section className="kanban-col min-w-[215px] flex-1" key={column.id}>
                <header className={`mb-2.5 flex items-center justify-between rounded-lg px-3 py-1 !shadow-none ${column.tone}`}>
                  <h2 className="text-[13px] font-bold !text-white leading-5">
                    {column.title} · <span className="tabular-nums">{column.cards.length.toLocaleString("fa-IR")}</span>
                  </h2>
                </header>
                <div
                  className={`kanban-list min-h-[220px] space-y-2.5 rounded-xl p-2 transition-colors ${hovered === column.id ? "is-drop-target" : ""}`}
                  onDragOver={(event) => { event.preventDefault(); event.dataTransfer.dropEffect = "move"; setHovered(column.id); }}
                  onDragLeave={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node)) setHovered(null); }}
                  onDrop={(event) => onDrop(event, column.id)}
                  aria-label={`ستون ${column.title}`}
                >
                  {loading && column.cards.length === 0 ? <div className="animate-pulse rounded-lg p-6 u-background-surface-sunken" /> : null}
                  {!loading && !column.cards.length ? <div className="rounded-lg border border-dashed p-4 text-center text-[11px] u-color-text-tertiary" style={{ borderColor: "var(--border-subtle)" }}>وظیفه‌ای در این وضعیت نیست</div> : null}
                  {column.cards.map((task) => (
                    <article
                      key={task.id}
                      draggable={!savingId}
                      onDragStart={(event) => onDragStart(event, task.id)}
                      onDragEnd={() => { setDragged(null); setHovered(null); }}
                      className={`surface-card cursor-grab border-r-4 bg-white p-3.5 text-right transition-[box-shadow,filter] hover:shadow-sm active:cursor-grabbing ${dragged === task.id ? "is-dragging" : ""} ${savingId === task.id ? "opacity-60" : ""} ${taskDisplayColor(task.id, task.color, task.priority).card}`}
                      style={{ borderColor: taskDisplayColor(task.id, task.color, task.priority).tint, borderRightColor: taskDisplayColor(task.id, task.color, task.priority).stripe }}
                    >
                      <button type="button" className="w-full break-words text-right text-[13px] font-semibold text-[var(--text-primary)]" onClick={() => setSelected(task)}>{task.title}</button>
                      <TaskTypeLabel task={task} />
                      {task.description && <p className="mt-2 line-clamp-2 break-words text-right text-[11px] text-[var(--text-secondary)]">{task.description}</p>}
                      <div className="mt-3 flex flex-wrap items-center justify-end gap-1.5 text-right">
                        {task.priority && <span className={`inline-flex items-center rounded-full px-2 py-1 text-[10px] font-semibold ${priorityBadgeClass[task.priority] || "bg-slate-100 text-slate-700"}`}>اولویت {priorityLabel[task.priority] || task.priority}</span>}
                        {task.createdByUserId !== currentUserId && <span className="inline-flex items-center rounded-full bg-sky-100 px-2 py-1 text-[10px] font-semibold text-sky-700">ارجاع‌شده</span>}
                        {column.id === "completed" && <span className="inline-flex items-center rounded-full bg-emerald-100 px-2 py-1 text-[10px] font-semibold text-emerald-700">انجام شد</span>}
                      </div>
                      <div className="mt-3 flex flex-row-reverse items-center justify-between text-[10.5px] text-[var(--text-secondary)]">
                        <span>{friendlyDate(task.endAt || task.startAt)}</span><span>{task.assignedUser?.firstName || ""} {task.assignedUser?.familyName || ""}</span>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
        {selected && <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 p-4" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) closeDialog(() => setSelected(null)); }}><div ref={animateDialog} role="dialog" aria-modal="true" aria-label="جزئیات وظیفه" className="surface-card max-h-[90vh] w-full max-w-lg overflow-auto p-5" dir="rtl">
          <div className="grid min-h-[36px] min-w-0 grid-cols-[36px_minmax(0,1fr)] items-center gap-2" dir="rtl"><button type="button" className="header-icon-btn !m-0 shrink-0" onClick={() => closeDialog(() => setSelected(null))} aria-label="بستن پنجره جزئیات وظیفه"><i className="icon-x" /></button><h2 className="min-w-0 break-words !text-right text-[16px] font-bold">{selected.title}</h2></div>
          <TaskTypeLabel task={selected} />
          <p className="mt-4 whitespace-pre-wrap text-[12.5px] u-color-text-secondary">{selected.description || "توضیحی ثبت نشده است"}</p>
          <div className="mt-4 space-y-2 text-[12px] u-color-text-secondary"><p>تاریخ انجام: {friendlyDate(selected.endAt || selected.startAt)}</p><p>وضعیت: {STATUSES.find((s) => s.id === statusOf(selected))?.title}</p><p className="flex items-center gap-2">رنگ اولویت: <span className="inline-block h-3.5 w-3.5 rounded-full" style={{ backgroundColor: taskDisplayColor(selected.id, selected.color, selected.priority).hex }} /></p></div>
          <div className="mt-5 text-[12px] font-semibold">
            <label className="mb-2 block" htmlFor="task-board-status">تغییر وضعیت</label>
            <Select
              inputId="task-board-status"
              className="w-full"
              options={statusOptions}
              value={statusOf(selected)}
              isDisabled={Boolean(savingId)}
              isSearchable={false}
              onChange={(value) => { if (value) void changeStatus(selected.id, value as BoardStatus); }}
            />
          </div>
          <TaskReassignment
            task={selected}
            users={users}
            currentUserId={currentUserId}
            onAssigned={(updated) => { const visible = updated.createdByUserId === currentUserId || updated.assignedUserId === currentUserId; setTasks((rows) => visible ? rows.map((row) => row.id === updated.id ? updated : row) : rows.filter((row) => row.id !== updated.id)); setSelected(visible ? updated : null); }}
            footerActions={<>
              {selected.createdByUserId === currentUserId && <button type="button" className="btn btn-primary" onClick={() => closeDialog(() => beginEdit(selected))}>ویرایش</button>}
              <button type="button" className="btn btn-outline !text-[12px]" onClick={() => closeDialog(() => setSelected(null))}>بستن</button>
            </>}
          />
        </div></div>}
        {formOpen && <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 p-4" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget && !savingId) closeDialog(() => setFormOpen(false)); }}><div ref={animateDialog} role="dialog" aria-modal="true" aria-label="ثبت وظیفه" className="surface-card max-h-[90vh] w-full max-w-lg overflow-y-auto p-5" dir="rtl">
          <div className="mb-4 grid min-h-[36px] min-w-0 grid-cols-[36px_minmax(0,1fr)] items-center gap-2" dir="rtl"><button type="button" className="header-icon-btn !m-0 shrink-0" disabled={Boolean(savingId)} onClick={() => closeDialog(() => setFormOpen(false))} aria-label="بستن فرم وظیفه"><i className="icon-x" /></button><h2 className="min-w-0 break-words !text-right text-[16px] font-bold">{editing ? "ویرایش وظیفه" : "وظیفه جدید"}</h2></div>
          <form noValidate onSubmit={(event) => void submitForm(event)} className="space-y-3">
            <AiPrefillNotice fields={aiReviewFields} />
            {error && <p role="alert" className="break-words text-[12px] u-color-color-danger-600">{error}</p>}
            <div className="text-[12px]">
              <label className="mb-1 block" htmlFor="board-task-title">عنوان وظیفه <span className="u-color-color-danger-600">*</span></label>
              <input id="board-task-title" className={`field-control w-full ${fieldErrors.title ? "!border-[var(--color-danger-500)]" : ""}`} maxLength={200} required aria-invalid={Boolean(fieldErrors.title)} aria-describedby={fieldErrors.title ? "board-task-title-error" : undefined} value={title} onChange={(event) => { setTitle(event.target.value); clearFieldError("title"); }} />
              {fieldErrors.title && <p id="board-task-title-error" role="alert" className="mt-1.5 text-[11.5px] u-color-color-danger-600">{fieldErrors.title}</p>}
            </div>
            <TaskTypeField definitions={taskTypes} current={editing} value={taskTypeId} onChange={setTaskTypeId} disabled={loading || Boolean(savingId)} inputId="board-task-type" />
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="text-[12px]">
                <label className="mb-1 block" htmlFor="board-task-date">تاریخ انجام <span className="u-color-color-danger-600">*</span></label>
                <DatePicker id="board-task-date" calendar="jalali" dateFormat="Y-m-d" hasError={Boolean(fieldErrors.date)} className="field-control w-full" placeholder="انتخاب تاریخ شمسی" value={startDate} onChange={(dates) => { setStartDate(dates[0] ?? null); clearFieldError("date"); }} aria-describedby={fieldErrors.date ? "board-task-date-error" : undefined} />
                {fieldErrors.date && <p id="board-task-date-error" role="alert" className="mt-1.5 text-[11.5px] u-color-color-danger-600">{fieldErrors.date}</p>}
              </div>
              <div className="text-[12px]">
                <label className="mb-1 block" htmlFor="task-start-time">ساعت انجام <span className="u-color-color-danger-600">*</span></label>
                <TimePicker
                  id="task-start-time"
                  time24hr
                  timeFormat="H:i"
                  className={`field-control w-full ${fieldErrors.time ? "!border-[var(--color-danger-500)]" : ""}`}
                  value={startTime}
                  onChange={(_dates, timeString) => { setStartTime(timeString); clearFieldError("time"); }}
                  placeholder="انتخاب ساعت"
                  aria-invalid={Boolean(fieldErrors.time)}
                  aria-describedby={fieldErrors.time ? "board-task-time-error" : undefined}
                />
                {fieldErrors.time && <p id="board-task-time-error" role="alert" className="mt-1.5 text-[11.5px] u-color-color-danger-600">{fieldErrors.time}</p>}
              </div>
            </div>
            <TaskPriorityField value={priority} onChange={setPriority} disabled={Boolean(savingId)} />
            <TaskAssigneeField users={users} currentUserId={currentUserId} value={assigneeId} onChange={setAssigneeId} disabled={loading || Boolean(savingId)} inputId="board-task-assignee" />
            <label className="block text-[12px]">توضیحات <textarea className="field-control mt-1 min-h-[88px] w-full" maxLength={5000} value={description} onChange={(event) => setDescription(event.target.value)} /></label>
            <div className="flex gap-2 pt-2"><button className="btn btn-primary" disabled={Boolean(savingId)} type="submit">{savingId ? "در حال ذخیره..." : "ذخیره"}</button><button type="button" className="btn btn-outline" disabled={Boolean(savingId)} onClick={() => closeDialog(() => setFormOpen(false))}>انصراف</button></div>
          </form>
        </div></div>}
      </main>
    </>
  );
};
export default KanbanBoard;
