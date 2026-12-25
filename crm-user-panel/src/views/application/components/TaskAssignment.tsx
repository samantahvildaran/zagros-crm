import { useEffect, useState, type ReactNode } from "react";
import Select from "../../../components/select/Select";
import { apiPost } from "../../../core/api/apiClient";

export type TaskPerson = { id: string; firstName?: string | null; familyName?: string | null; mobile?: string | null };
export type TaskAssignmentOptions = { currentUserId?: string | null; users?: TaskPerson[] };

type FieldProps = {
  users: TaskPerson[];
  currentUserId: string;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  inputId: string;
};

export function TaskAssigneeField({ users, currentUserId, value, onChange, disabled, inputId }: FieldProps) {
  const options = users.map((user) => ({
    value: user.id,
    label: `${[user.firstName, user.familyName].filter(Boolean).join(" ") || user.mobile || "کاربر"}${user.id === currentUserId ? " (خودم)" : ""}`,
  }));
  if (currentUserId && !options.some((option) => option.value === currentUserId)) {
    options.unshift({ value: currentUserId, label: "خودم" });
  }
  return <div className="text-[12px]">
    <label className="mb-1 block" htmlFor={inputId}>ارجاع به</label>
    <Select inputId={inputId} options={options} value={value || currentUserId} onChange={(next) => onChange(next || currentUserId)} isSearchable isDisabled={disabled} placeholder="انتخاب یا جستجوی شخص" />
  </div>;
}

export function TaskReassignment<T extends { id: string; assignedUserId: string; createdByUserId: string }>({ task, users, currentUserId, onAssigned, footerActions }: {
  task: T;
  users: TaskPerson[];
  currentUserId: string;
  onAssigned: (task: T) => void;
  /** دکمه‌های پایین پنجره را کنار «ثبت ارجاع»، در همان ردیف نمایش می‌دهد. */
  footerActions?: ReactNode;
}) {
  const [assigneeId, setAssigneeId] = useState(task.assignedUserId);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => { setAssigneeId(task.assignedUserId); setError(""); }, [task.id, task.assignedUserId]);
  const canReassign = task.createdByUserId === currentUserId || task.assignedUserId === currentUserId;
  if (!canReassign && !footerActions) return null;
  const reassign = async () => {
    if (!assigneeId || saving || assigneeId === task.assignedUserId) return;
    setSaving(true);
    setError("");
    try {
      onAssigned(await apiPost<T>(`/tasks/${encodeURIComponent(task.id)}/reassign`, { assignedUserId: assigneeId }));
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : "ارجاع وظیفه انجام نشد");
    } finally { setSaving(false); }
  };
  return <div className="mt-4 space-y-2">
    {canReassign && <TaskAssigneeField users={users} currentUserId={currentUserId} value={assigneeId} onChange={setAssigneeId} disabled={saving} inputId={`task-reassign-${task.id}`} />}
    {error && <p role="alert" className="text-[12px] u-color-color-danger-600">{error}</p>}
    <div dir="rtl" className="mt-3 flex w-full flex-wrap items-center justify-between gap-2">
      {canReassign && <button type="button" className="btn btn-primary !text-[12px] disabled:cursor-not-allowed disabled:opacity-50" disabled={saving || !assigneeId || assigneeId === task.assignedUserId} onClick={() => void reassign()}>{saving ? "در حال ارجاع…" : "ثبت ارجاع"}</button>}
      {footerActions && <div className="ms-auto flex items-center gap-2">{footerActions}</div>}
    </div>
  </div>;
}
