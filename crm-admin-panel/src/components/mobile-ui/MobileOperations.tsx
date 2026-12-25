"use client";

import {
  AlertCircle,
  Check,
  CheckCircle2,
  ChevronLeft,
  CircleX,
  Clock3,
  FileText,
  FileUp,
  Flag,
  ImageIcon,
  Plus,
  RefreshCw,
  Trash2,
  X,
} from "lucide-react";
import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  gregorianToJalali,
  jalaliToGregorian,
} from "@/components/ui/JalaliDatePicker";
import MobileJalaliDatePicker from "./MobileJalaliDatePicker";
import TaskDetailSheet from "./MobileTaskDetails";
import { dateTime, personName, taskStatus, type Task } from "./mobile-task";
import MobileSkeleton from "./MobileSkeleton";

type UserOption = {
  id: string;
  firstName?: string;
  familyName?: string;
  mobile?: string;
  avatar?: string | null;
};

type UploadStatus = "pending" | "uploading" | "success" | "error" | "deleting";

type UploadItem = {
  id: string;
  file: File;
  previewUrl: string;
  progress: number;
  status: UploadStatus;
  error?: string;
  attachmentId?: string;
};

const MAX_FILES = 5;
const MAX_FILE_BYTES = 10 * 1024 * 1024;

const isoToday = () => new Date().toISOString().slice(0, 10);
const isoTomorrow = () =>
  new Date(Date.now() + 86400000).toISOString().slice(0, 10);

const jalaliToday = () => {
  const date = new Date();
  const jalali = gregorianToJalali(
    date.getFullYear(),
    date.getMonth() + 1,
    date.getDate(),
  );
  return `${jalali.year}-${String(jalali.month).padStart(2, "0")}-${String(
    jalali.day,
  ).padStart(2, "0")}`;
};

const jalaliToIso = (value: string) => {
  const [year, month, day] = value.split("-").map(Number);
  const gregorian = jalaliToGregorian(year, month, day);
  return `${gregorian.year}-${String(gregorian.month).padStart(2, "0")}-${String(
    gregorian.day,
  ).padStart(2, "0")}`;
};

const fullName = (user?: UserOption | null) =>
  user
    ? `${user.firstName || ""} ${user.familyName || ""}`
        .replace(/\s+/g, " ")
        .trim() ||
      user.mobile ||
      "بدون نام"
    : "بدون نام";

const fa = (value: number) => new Intl.NumberFormat("fa-IR").format(value);

const fileSize = (bytes: number) => {
  if (bytes < 1024) return `${fa(bytes)} B`;
  if (bytes < 1024 * 1024) return `${fa(Math.round(bytes / 1024))} KB`;
  const mb = Math.round((bytes / (1024 * 1024)) * 10) / 10;
  return `${new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 1 }).format(mb)} MB`;
};

const uploadStatusText = (item: UploadItem) => {
  if (item.status === "uploading") return `در حال آپلود ${fa(item.progress)}٪`;
  if (item.status === "success") return "آپلود شد";
  if (item.status === "deleting") return "در حال حذف...";
  if (item.status === "error") return item.error || "آپلود ناموفق";
  return "آماده آپلود";
};

function UserAvatar({
  user,
  small = false,
}: {
  user?: UserOption | null;
  small?: boolean;
}) {
  return (
    <span className={`reference-user-avatar ${small ? "small" : ""}`}>
      {user?.avatar ? (
        <img src={user.avatar} alt="" />
      ) : (
        <span>{user?.firstName?.[0] || "م"}</span>
      )}
    </span>
  );
}

export default function MobileOperations() {
  const [view, setView] = useState<"list" | "new">("list");
  const [tasks, setTasks] = useState<Task[]>([]);
  const [users, setUsers] = useState<UserOption[]>([]);
  const [linked, setLinked] = useState(true);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("high");
  const [assignee, setAssignee] = useState("");
  const [managerOpen, setManagerOpen] = useState(false);
  const [managerClosing, setManagerClosing] = useState(false);
  const [managerSearch, setManagerSearch] = useState("");
  const [start, setStart] = useState(jalaliToday());
  const [end, setEnd] = useState(jalaliToday());
  const [uploadItems, setUploadItems] = useState<UploadItem[]>([]);
  const [createdTaskId, setCreatedTaskId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{
    title?: string;
    assignee?: string;
  }>({});
  const [taskTab, setTaskTab] = useState<"active" | "completed">("active");
  const [detailTask, setDetailTask] = useState<Task | null>(null);
  const [optionsLoaded, setOptionsLoaded] = useState(false);
  const [tasksLoaded, setTasksLoaded] = useState(false);

  const fileInput = useRef<HTMLInputElement>(null);
  const managerTimer = useRef<number | null>(null);
  const uploadItemsRef = useRef<UploadItem[]>([]);
  const previewUrls = useRef(new Set<string>());
  const activeUploads = useRef(new Map<string, XMLHttpRequest>());

  const updateUploadItems = (
    updater: (items: UploadItem[]) => UploadItem[],
  ) => {
    setUploadItems((current) => {
      const next = updater(current);
      uploadItemsRef.current = next;
      return next;
    });
  };

  const loadTasks = async () => {
    try {
      const response = await fetch(
        `/mobile/api/tasks?completion=${taskTab === "active" ? "open" : "done"}&from=${isoToday()}&to=${isoTomorrow()}&limit=50`,
        { cache: "no-store" },
      );
      const data = await response.json().catch(() => ({}));
      if (response.ok) {
        setLinked(data?.linked !== false);
        setTasks(Array.isArray(data?.items) ? data.items : []);
      }
    } finally {
      setTasksLoaded(true);
    }
  };

  const loadOptions = async () => {
    try {
      const response = await fetch("/mobile/api/tasks?options=1", {
        cache: "no-store",
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) return;
      const list = Array.isArray(data?.users) ? data.users : [];
      setUsers(list);
      setLinked(data?.linked !== false);
      if (!assignee && list[0]?.id) setAssignee(list[0].id);
    } finally {
      setOptionsLoaded(true);
    }
  };

  useEffect(() => {
    void loadOptions();
    return () => {
      if (managerTimer.current) window.clearTimeout(managerTimer.current);
      activeUploads.current.forEach((xhr) => xhr.abort());
      activeUploads.current.clear();
      previewUrls.current.forEach((url) => URL.revokeObjectURL(url));
      previewUrls.current.clear();
    };
  }, []);

  useEffect(() => {
    void loadTasks();
  }, [taskTab]);

  const closeManager = () => {
    if (!managerOpen || managerClosing) return;
    setManagerClosing(true);
    managerTimer.current = window.setTimeout(() => {
      setManagerOpen(false);
      setManagerClosing(false);
      managerTimer.current = null;
    }, 170);
  };

  const openManager = () => {
    setManagerClosing(false);
    setManagerOpen(true);
  };

  const selected = users.find((user) => user.id === assignee);
  const filteredUsers = useMemo(() => {
    const query = managerSearch.trim().toLowerCase();
    return users.filter((user) =>
      !query
        ? true
        : `${fullName(user)} ${user.mobile || ""}`
            .toLowerCase()
            .includes(query),
    );
  }, [users, managerSearch]);

  const visibleUsers = users.slice(0, 5);

  const addFiles = (selectedFiles: File[]) => {
    setError("");
    const current = uploadItemsRef.current;
    const remaining = Math.max(0, MAX_FILES - current.length);

    if (!remaining) {
      setError(`حداکثر ${fa(MAX_FILES)} فایل می‌توانید اضافه کنید.`);
      return;
    }

    const accepted = selectedFiles.slice(0, remaining).map((file) => {
      const previewUrl = URL.createObjectURL(file);
      previewUrls.current.add(previewUrl);
      const tooLarge = file.size > MAX_FILE_BYTES;
      return {
        id: crypto.randomUUID(),
        file,
        previewUrl,
        progress: 0,
        status: tooLarge ? ("error" as const) : ("pending" as const),
        error: tooLarge ? "حجم فایل بیشتر از ۱۰ مگابایت است" : undefined,
      };
    });

    updateUploadItems((items) => [...items, ...accepted]);

    if (selectedFiles.length > remaining) {
      setError(`فقط ${fa(MAX_FILES)} فایل اول اضافه شد.`);
    }
  };

  const onFileInput = (event: React.ChangeEvent<HTMLInputElement>) => {
    addFiles(Array.from(event.target.files || []));
    event.target.value = "";
  };

  const revokePreview = (url: string) => {
    if (!previewUrls.current.has(url)) return;
    URL.revokeObjectURL(url);
    previewUrls.current.delete(url);
  };

  const removeLocalItem = (id: string) => {
    const item = uploadItemsRef.current.find((entry) => entry.id === id);
    if (item) revokePreview(item.previewUrl);
    updateUploadItems((items) => items.filter((entry) => entry.id !== id));
  };

  const removeUploadItem = async (item: UploadItem) => {
    const active = activeUploads.current.get(item.id);
    if (active) {
      active.abort();
      activeUploads.current.delete(item.id);
      removeLocalItem(item.id);
      return;
    }

    if (!createdTaskId || !item.attachmentId) {
      removeLocalItem(item.id);
      return;
    }

    updateUploadItems((items) =>
      items.map((entry) =>
        entry.id === item.id
          ? { ...entry, status: "deleting", error: undefined }
          : entry,
      ),
    );

    try {
      const response = await fetch(
        `/mobile/api/tasks/attachment?id=${encodeURIComponent(createdTaskId)}&attachmentId=${encodeURIComponent(item.attachmentId)}`,
        { method: "DELETE" },
      );
      const data = await response.json().catch(() => ({}));
      if (!response.ok)
        throw new Error(data?.message || "حذف فایل انجام نشد");
      removeLocalItem(item.id);
    } catch (cause) {
      updateUploadItems((items) =>
        items.map((entry) =>
          entry.id === item.id
            ? {
                ...entry,
                status: "success",
                error:
                  cause instanceof Error ? cause.message : "حذف فایل انجام نشد",
              }
            : entry,
        ),
      );
    }
  };

  const uploadOne = (taskId: string, item: UploadItem) =>
    new Promise<boolean>((resolve) => {
      if (item.file.size > MAX_FILE_BYTES) {
        updateUploadItems((items) =>
          items.map((entry) =>
            entry.id === item.id
              ? {
                  ...entry,
                  status: "error",
                  error: "حجم فایل بیشتر از ۱۰ مگابایت است",
                }
              : entry,
          ),
        );
        resolve(false);
        return;
      }

      const xhr = new XMLHttpRequest();
      activeUploads.current.set(item.id, xhr);

      updateUploadItems((items) =>
        items.map((entry) =>
          entry.id === item.id
            ? { ...entry, status: "uploading", progress: 1, error: undefined }
            : entry,
        ),
      );

      xhr.open(
        "POST",
        `/mobile/api/tasks/attachment?id=${encodeURIComponent(taskId)}`,
      );
      xhr.withCredentials = true;

      xhr.upload.onprogress = (event) => {
        if (!event.lengthComputable) return;
        const progress = Math.min(
          99,
          Math.max(1, Math.round((event.loaded / event.total) * 100)),
        );
        updateUploadItems((items) =>
          items.map((entry) =>
            entry.id === item.id ? { ...entry, progress } : entry,
          ),
        );
      };

      xhr.onload = () => {
        activeUploads.current.delete(item.id);
        let data: any = {};
        try {
          data = JSON.parse(xhr.responseText || "{}");
        } catch {
          data = {};
        }

        if (xhr.status >= 200 && xhr.status < 300) {
          const attachments = Array.isArray(data?.attachments)
            ? data.attachments
            : [];
          const latest = [...attachments]
            .reverse()
            .find(
              (attachment: any) =>
                String(attachment?.name || "") === item.file.name &&
                Number(attachment?.size || 0) === item.file.size,
            );

          updateUploadItems((items) =>
            items.map((entry) =>
              entry.id === item.id
                ? {
                    ...entry,
                    status: "success",
                    progress: 100,
                    error: undefined,
                    attachmentId: latest?.id
                      ? String(latest.id)
                      : entry.attachmentId,
                  }
                : entry,
            ),
          );
          resolve(true);
          return;
        }

        updateUploadItems((items) =>
          items.map((entry) =>
            entry.id === item.id
              ? {
                  ...entry,
                  status: "error",
                  progress: Math.min(entry.progress, 99),
                  error: data?.message || "آپلود فایل انجام نشد",
                }
              : entry,
          ),
        );
        resolve(false);
      };

      xhr.onerror = () => {
        activeUploads.current.delete(item.id);
        updateUploadItems((items) =>
          items.map((entry) =>
            entry.id === item.id
              ? {
                  ...entry,
                  status: "error",
                  error: "ارتباط هنگام آپلود قطع شد",
                }
              : entry,
          ),
        );
        resolve(false);
      };

      xhr.onabort = () => {
        activeUploads.current.delete(item.id);
        resolve(false);
      };

      const formData = new FormData();
      formData.append("file", item.file, item.file.name);
      xhr.send(formData);
    });

  const uploadQueue = async (taskId: string, ids?: string[]) => {
    const snapshot = uploadItemsRef.current.filter((item) => {
      if (ids?.length && !ids.includes(item.id)) return false;
      return item.status === "pending" || item.status === "error";
    });

    if (!snapshot.length) {
      return uploadItemsRef.current.every((item) => item.status === "success");
    }

    let allOk = true;
    for (const item of snapshot) {
      if (item.file.size > MAX_FILE_BYTES) {
        allOk = false;
        continue;
      }
      const ok = await uploadOne(taskId, item);
      if (!ok) allOk = false;
    }

    return allOk;
  };

  const retryOne = async (item: UploadItem) => {
    if (!createdTaskId || saving || item.file.size > MAX_FILE_BYTES) return;
    setError("");
    await uploadOne(createdTaskId, item);
  };

  const retryFailed = async () => {
    if (!createdTaskId || saving) return;
    const retryable = uploadItemsRef.current.filter(
      (item) => item.status === "error" && item.file.size <= MAX_FILE_BYTES,
    );
    if (!retryable.length) return;

    setSaving(true);
    setError("");
    try {
      const ok = await uploadQueue(
        createdTaskId,
        retryable.map((item) => item.id),
      );
      if (ok) {
        await finishCreatedTask("فایل‌ها با موفقیت تکمیل شدند");
      } else {
        setError("بعضی فایل‌ها هنوز آپلود نشده‌اند. دوباره تلاش کنید.");
      }
    } finally {
      setSaving(false);
    }
  };

  const clearUploadItems = () => {
    activeUploads.current.forEach((xhr) => xhr.abort());
    activeUploads.current.clear();
    uploadItemsRef.current.forEach((item) => revokePreview(item.previewUrl));
    uploadItemsRef.current = [];
    setUploadItems([]);
  };

  const resetCreateForm = () => {
    setTitle("");
    setDescription("");
    clearUploadItems();
    setCreatedTaskId(null);
    setPriority("high");
    setStart(jalaliToday());
    setEnd(jalaliToday());
    setError("");
  };

  const finishCreatedTask = async (successMessage: string) => {
    setMessage(successMessage);
    setTaskTab("active");
    await loadTasks();
    await new Promise((resolve) => window.setTimeout(resolve, 350));
    resetCreateForm();
    setView("list");
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (saving) return;

    setMessage("");
    setError("");

    if (createdTaskId) {
      const failedOrPending = uploadItemsRef.current.filter(
        (item) => item.status === "pending" || item.status === "error",
      );
      if (!failedOrPending.length) {
        await finishCreatedTask("تسک با موفقیت ثبت شد");
        return;
      }

      setSaving(true);
      try {
        const ok = await uploadQueue(createdTaskId);
        if (ok) {
          await finishCreatedTask("تسک و فایل‌ها با موفقیت ثبت شدند");
        } else {
          setMessage("تسک ثبت شده و فقط تکمیل آپلود فایل‌ها باقی مانده است.");
          setError("یک یا چند فایل آپلود نشد. از «ادامه آپلود» یا تلاش مجدد هر فایل استفاده کنید.");
        }
      } finally {
        setSaving(false);
      }
      return;
    }

    const nextFieldErrors: {
      title?: string;
      assignee?: string;
    } = {};

    if (!title.trim()) {
      nextFieldErrors.title = "عنوان تسک الزامی است";
    }

    if (!assignee) {
      nextFieldErrors.assignee = "مدیر فروش را انتخاب کنید";
    }

    setFieldErrors(nextFieldErrors);

    if (Object.keys(nextFieldErrors).length) return;

    if (uploadItemsRef.current.some((item) => item.file.size > MAX_FILE_BYTES)) {
      setError("فایل‌های بزرگ‌تر از ۱۰ مگابایت را حذف یا جایگزین کنید.");
      return;
    }

    setSaving(true);
    try {
      const response = await fetch("/mobile/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim(),
          description: description.trim(),
          priority,
          startAt: new Date(`${jalaliToIso(start)}T09:00:00`).toISOString(),
          endAt: new Date(`${jalaliToIso(end)}T18:00:00`).toISOString(),
          allDay: false,
          assignedUserId: assignee,
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok)
        throw new Error(data?.message || "ثبت تسک انجام نشد");

      const taskId = String(data?.id || "");
      if (!taskId) throw new Error("شناسه تسک از سرور دریافت نشد");
      setCreatedTaskId(taskId);

      if (!uploadItemsRef.current.length) {
        await finishCreatedTask("تسک با موفقیت ثبت شد");
        return;
      }

      const allUploaded = await uploadQueue(taskId);
      if (allUploaded) {
        await finishCreatedTask("تسک و فایل‌ها با موفقیت ثبت شدند");
      } else {
        setMessage("تسک ثبت شده و فقط تکمیل آپلود فایل‌ها باقی مانده است.");
        setError("یک یا چند فایل آپلود نشد. فایل ناموفق را دوباره ارسال کنید.");
      }
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "ثبت تسک انجام نشد");
    } finally {
      setSaving(false);
    }
  };

  const successCount = uploadItems.filter((item) => item.status === "success").length;
  const failedCount = uploadItems.filter((item) => item.status === "error").length;
  const uploadingCount = uploadItems.filter((item) => item.status === "uploading").length;

  if (view === "new") {
    return (
      <section className="mobile-operations reference-page reference-task-create-page">
        <div className="reference-page-head operations-reference-head">
          <div>
            <h1>تسک جدید</h1>
          </div>

        </div>

        {!linked ? (
          <div className="reference-warning">
            حساب ادمین فعلی به کاربر فروش متناظر متصل نشده است.
          </div>
        ) : null}

        {createdTaskId ? (
          <div className="reference-upload-resume-notice">
            <CheckCircle2 size={17} />
            <div>
              <strong>خود تسک ثبت شده است</strong>
              <span>اگر آپلود قطع شود، از همین صفحه ادامه می‌دهیم و تسک تکراری ساخته نمی‌شود.</span>
            </div>
          </div>
        ) : null}

        <form
          id="mobile-task-form"
          className={`reference-task-form reference-card ${saving ? "is-saving" : ""}`}
          onSubmit={submit}
        >
          <fieldset className="reference-task-fields" disabled={Boolean(createdTaskId)}>
            <label
              className={`reference-field ${
                fieldErrors.title ? "is-invalid" : ""
              }`}
            >
              <span>عنوان تسک</span>
              <input
                value={title}
                onChange={(event) => {
                  setTitle(event.target.value);
                  setFieldErrors((current) => ({
                    ...current,
                    title: undefined,
                  }));
                }}
                placeholder="مثلاً پیگیری مشتری جدید"
              />
              {fieldErrors.title ? (
                <small className="mobile-field-warning">
                  {fieldErrors.title}
                </small>
              ) : null}
            </label>

            <label className="reference-field">
              <span>توضیحات</span>
              <textarea
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder="جزئیات تسک را بنویسید..."
                rows={3}
              />
            </label>

            <div className="reference-date-grid">
              <MobileJalaliDatePicker
                value={start}
                onChange={(value) => {
                  setStart(value);
                  if (end < value) setEnd(value);
                }}
                label="تاریخ شروع"
              />
              <MobileJalaliDatePicker
                value={end}
                onChange={setEnd}
                label="مهلت انجام"
              />
            </div>

            <div className="reference-priority-block reference-priority-full">
              <span className="reference-mini-label">
                <Flag size={13} /> اولویت
              </span>
              <div className={`reference-priority-segment is-${priority}`}>
                {(["high", "medium", "low"] as const).map((item) => (
                  <button
                    type="button"
                    key={item}
                    className={priority === item ? "active" : ""}
                    onClick={() => setPriority(item)}
                  >
                    {item === "high"
                      ? "زیاد"
                      : item === "medium"
                        ? "متوسط"
                        : "کم"}
                  </button>
                ))}
              </div>
            </div>

            <div
              className={`reference-assignee-block ${
                fieldErrors.assignee ? "is-invalid" : ""
              }`}
            >
              <div className="reference-assignee-title">
                <span>اختصاص به مدیر فروش</span>
                <small>{selected ? fullName(selected) : "انتخاب مدیر"}</small>
              </div>

              <div className="reference-avatar-row">
                {visibleUsers.map((user) => (
                  <button
                    type="button"
                    key={user.id}
                    className={`reference-avatar-button ios-press ${assignee === user.id ? "active" : ""}`}
                    onClick={() => {
                      setAssignee(user.id);
                      setFieldErrors((current) => ({
                        ...current,
                        assignee: undefined,
                      }));
                    }}
                    aria-label={fullName(user)}
                    aria-pressed={assignee === user.id}
                  >
                    <UserAvatar user={user} />
                    {assignee === user.id && <span className="mobile-assignee-check" aria-hidden="true"><Check size={11} /></span>}
                  </button>
                ))}
                <button
                  type="button"
                  className="reference-add-person ios-press"
                  onClick={openManager}
                  aria-label="انتخاب مدیر دیگر"
                >
                  <Plus size={18} />
                </button>
              </div>

              {managerOpen ? (
                <div
                  className={`reference-manager-sheet ${managerClosing ? "is-closing" : ""}`}
                >
                  <div className="reference-manager-sheet-head">
                    <strong>انتخاب مدیر فروش</strong>
                    <button type="button" onClick={closeManager}>
                      <X size={15} />
                    </button>
                  </div>
                  <input
                    className="reference-manager-search"
                    value={managerSearch}
                    onChange={(event) => setManagerSearch(event.target.value)}
                    placeholder="جستجوی مدیر فروش..."
                  />
                  <div className="reference-manager-list">
                    {filteredUsers.map((user) => (
                      <button
                        type="button"
                        key={user.id}
                        className={assignee === user.id ? "active" : ""}
                        onClick={() => {
                          setAssignee(user.id);
                          setFieldErrors((current) => ({
                            ...current,
                            assignee: undefined,
                          }));
                          closeManager();
                        }}
                      >
                        <UserAvatar user={user} small />
                        <span>{fullName(user)}</span>
                        {assignee === user.id ? <Check size={15} /> : null}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}

              {fieldErrors.assignee ? (
                <small className="mobile-field-warning">
                  {fieldErrors.assignee}
                </small>
              ) : null}
            </div>
          </fieldset>

          <section className="reference-upload-panel">
            <div className="reference-upload-head">
              <div>
                <strong>فایل‌های پیوست</strong>
                <small>تا ۵ فایل، هر فایل حداکثر ۱۰ مگابایت</small>
              </div>
              <button
                type="button"
                className="reference-upload-add ios-press"
                disabled={uploadItems.length >= MAX_FILES || saving}
                onClick={() => fileInput.current?.click()}
              >
                <Plus size={15} /> افزودن فایل
              </button>
            </div>

            <input
              ref={fileInput}
              hidden
              multiple
              type="file"
              onChange={onFileInput}
            />

            {!uploadItems.length ? (
              <button
                type="button"
                className="reference-upload-empty ios-press"
                onClick={() => fileInput.current?.click()}
              >
                <span className="reference-upload-empty-icon">
                  <FileUp size={21} />
                </span>
                <strong>فایل‌ها را انتخاب کنید</strong>
                <small>تصویر، PDF، فایل اداری و سایر فایل‌های مجاز</small>
              </button>
            ) : (
              <div className="reference-upload-list">
                {uploadItems.map((item) => {
                  const isImage = item.file.type.startsWith("image/");
                  const retryable =
                    item.status === "error" &&
                    item.file.size <= MAX_FILE_BYTES &&
                    Boolean(createdTaskId);

                  return (
                    <article
                      className={`reference-upload-item is-${item.status}`}
                      key={item.id}
                    >
                      <a
                        href={item.previewUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="reference-upload-preview"
                        aria-label={`پیش‌نمایش ${item.file.name}`}
                      >
                        {isImage ? (
                          <img src={item.previewUrl} alt="" />
                        ) : (
                          <span>
                            {item.file.type === "application/pdf" ? (
                              <FileText size={20} />
                            ) : (
                              <ImageIcon size={20} />
                            )}
                          </span>
                        )}
                      </a>

                      <div className="reference-upload-info">
                        <strong title={item.file.name}>{item.file.name}</strong>
                        <small>
                          {fileSize(item.file.size)} · {uploadStatusText(item)}
                        </small>
                        <div className="reference-upload-progress" aria-hidden="true">
                          <span
                            className={item.status === "error" ? "is-error" : ""}
                            style={{
                              width: `${
                                item.status === "success"
                                  ? 100
                                  : item.status === "pending"
                                    ? 0
                                    : item.progress
                              }%`,
                            }}
                          />
                        </div>
                        {item.error && item.status !== "success" ? (
                          <em>{item.error}</em>
                        ) : null}
                      </div>

                      <div className="reference-upload-actions">
                        {item.status === "success" ? (
                          <span className="reference-upload-done" title="آپلود شد">
                            <CheckCircle2 size={17} />
                          </span>
                        ) : null}

                        {retryable ? (
                          <button
                            type="button"
                            className="reference-upload-retry ios-press"
                            disabled={saving}
                            onClick={() => void retryOne(item)}
                            aria-label="تلاش مجدد"
                          >
                            <RefreshCw size={15} />
                          </button>
                        ) : null}

                        {item.status === "error" && !retryable ? (
                          <span className="reference-upload-error-icon">
                            <AlertCircle size={17} />
                          </span>
                        ) : null}

                        <button
                          type="button"
                          className="reference-upload-delete ios-press"
                          disabled={item.status === "deleting" || saving}
                          onClick={() => void removeUploadItem(item)}
                          aria-label={`حذف ${item.file.name}`}
                        >
                          {item.status === "deleting" ? (
                            <span className="mobile-inline-loader" />
                          ) : (
                            <Trash2 size={15} />
                          )}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            {uploadItems.length ? (
              <div className="reference-upload-summary">
                <span>
                  {createdTaskId
                    ? `${fa(successCount)} از ${fa(uploadItems.length)} فایل آپلود شده`
                    : `${fa(uploadItems.length)} فایل آماده ثبت`}
                  {uploadingCount ? ` · ${fa(uploadingCount)} در حال آپلود` : ""}
                </span>
                {createdTaskId && failedCount ? (
                  <button
                    type="button"
                    className="ios-press"
                    disabled={saving}
                    onClick={() => void retryFailed()}
                  >
                    <RefreshCw size={13} /> ادامه فایل‌های ناموفق
                  </button>
                ) : null}
              </div>
            ) : null}
          </section>

          {message ? <p className="reference-form-success">{message}</p> : null}
          {error ? <p className="reference-form-error">{error}</p> : null}

          <div className="reference-task-create-actions">
            <button
              className="reference-primary-button ios-press"
              disabled={saving || !linked}
            >
              {saving ? (
                <>
                  <span className="mobile-inline-loader light" />
                  {createdTaskId ? "در حال ادامه آپلود..." : "در حال ثبت..."}
                </>
              ) : createdTaskId ? (
                <>
                  ادامه آپلود <RefreshCw size={15} />
                </>
              ) : (
                <>
                  ثبت تسک <ChevronLeft size={16} />
                </>
              )}
            </button>

            <button
              type="button"
              className="reference-secondary-button ios-press"
              disabled={saving}
              onClick={() => {
                setError("");
                setMessage("");
                clearUploadItems();
                setCreatedTaskId(null);
                setView("list");
              }}
            >
              {createdTaskId ? "بازگشت به لیست" : "انصراف"}
            </button>
          </div>
        </form>
      </section>
    );
  }

  return (
    <section className="mobile-operations reference-page reference-task-list-page">
      {!optionsLoaded || !tasksLoaded ? <MobileSkeleton variant="operations" /> : null}
      {optionsLoaded && tasksLoaded ? <>
      <div className="reference-task-list-title">
        <div>
          <h1>تسک‌های امروز</h1>
          <p>وضعیت تسک‌های ثبت‌شده تیم</p>
        </div>
        <span>{fa(tasks.length)} مورد</span>
      </div>

      {!linked ? (
        <div className="reference-warning">
          حساب ادمین فعلی به کاربر فروش متناظر متصل نشده است.
        </div>
      ) : null}
      {message ? (
        <p className="reference-form-success reference-list-success">{message}</p>
      ) : null}

      <div
        className={`reference-segmented reference-task-tabs ${
          taskTab === "completed" ? "is-completed" : "is-active"
        }`}
      >
        <button
          type="button"
          className={taskTab === "active" ? "active" : ""}
          onClick={() => setTaskTab("active")}
        >
          فعال
        </button>
        <button
          type="button"
          className={taskTab === "completed" ? "active" : ""}
          onClick={() => setTaskTab("completed")}
        >
          تکمیل‌شده
        </button>
      </div>

      <div className="reference-task-list mobile-stagger-list">
        {tasks.length ? (
          tasks.map((task) => (
            <button
              className="reference-task-row"
              key={task.id}
              onClick={() => setDetailTask(task)}
              type="button"
              aria-label={`جزئیات وظیفه ${task.title}`}
            >
              <span
                className={`reference-task-status tone-${taskStatus(task).tone}`}
              >
                {task.completionStatus === "failed" ? (
                  <CircleX size={15} />
                ) : task.completedAt ? (
                  <Check size={15} />
                ) : (
                  <Clock3 size={15} />
                )}
              </span>
              <div>
                <strong>{task.title}</strong>
                <small>
                  {taskStatus(task).label}
                  {task.assignedUser
                    ? ` · ${personName(task.assignedUser)}`
                    : ""}
                </small>
                <small className="mobile-task-created">ایجاد: {dateTime(task.createdAt)} · {personName(task.createdByUser)}</small>
                {task.completionNote ? <p>{task.completionNote}</p> : null}
              </div>
              <ChevronLeft size={16} />
            </button>
          ))
        ) : (
          <div className="reference-empty reference-task-empty">
            موردی برای نمایش وجود ندارد.
          </div>
        )}
      </div>

      {typeof document !== "undefined"
        ? createPortal(
            <div className="reference-fab-dock" dir="rtl">
              <button
                type="button"
                className="reference-fab ios-press"
                onClick={() => {
                  setMessage("");
                  setError("");
                  setView("new");
                }}
                aria-label="تسک جدید"
              >
                <Plus size={22} />
              </button>
            </div>,
            document.body,
          )
        : null}

      {detailTask ? (
        <TaskDetailSheet
          task={detailTask}
          onClose={() => setDetailTask(null)}
        />
      ) : null}
      </> : null}
    </section>
  );
}
