import { useEffect, useMemo, useState, type MouseEvent } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import { HSOverlay } from "../../utils/preline";
import Breadcrumb from "../../components/breadcrumb/breadcrumb";
import ConfirmDeleteModal, { type DeleteRequest } from "../../components/modal/ConfirmDeleteModal";
import NotesModal, { type NoteFormValues, type NotePriority } from "./modals/notesModal";
import { noteColor } from "./noteColors";
import { apiDelete, apiGet, apiPatch, apiPost } from "../../core/api/apiClient";

type ApiNote = {
  id: string;
  title: string;
  body: string | null;
  color: string;
  tags: string[];
  archivedAt: string | null;
  deletedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

type Note = {
  id: string;
  priority: NotePriority;
  color: string;
  title: string;
  description: string;
  starred?: boolean;
  deleted?: boolean;
  tags: string[];
};

const PRIORITY_BADGE: Record<NotePriority, string> = {
  Low: "badge-success",
  Medium: "badge-warning",
  High: "badge-danger",
};

const PRIORITY_FA: Record<NotePriority, string> = {
  Low: "کم",
  Medium: "متوسط",
  High: "زیاد",
};

type Filter = "All" | "Starred" | "Trash" | "Draft" | NotePriority;

const FOLDERS: { name: Exclude<Filter, NotePriority>; label: string; icon: string }[] = [
  { name: "Starred", label: "ستاره‌دار", icon: "icon-star" },
  { name: "Trash", label: "حذف‌شده‌ها", icon: "icon-trash-2" },
  { name: "Draft", label: "پیش‌نویس", icon: "icon-edit" },
];
const LABELS: { name: NotePriority; label: string; dot: string }[] = [
  { name: "Low", label: "کم", dot: "u-background-color-success-600" },
  { name: "Medium", label: "متوسط", dot: "u-background-color-warning-500" },
  { name: "High", label: "زیاد", dot: "u-background-color-danger-600" },
];
const EMPTY_TEXT: Record<Filter, string> = {
  All: "برای شروع یک یادداشت اضافه کنید.",
  Starred: "یادداشت‌های مهم را ستاره‌دار کنید تا اینجا نمایش داده شوند.",
  Trash: "یادداشت حذف‌شده‌ای وجود ندارد.",
  Draft: "یادداشت پیش‌نویسی وجود ندارد.",
  Low: "یادداشتی با اولویت کم وجود ندارد.",
  Medium: "یادداشتی با اولویت متوسط وجود ندارد.",
  High: "یادداشتی با اولویت زیاد وجود ندارد.",
};

const SIDEBAR_ITEM = "flex items-center gap-2 px-3 py-2 rounded-lg text-[12.5px]";
const itemTone = (active: boolean) => (active ? "font-semibold badge-soft badge-primary" : "u-color-text-secondary");
const MENU_ITEM =
  "flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]";

const priorityTag = (priority: NotePriority) => `priority:${priority.toLowerCase()}`;

const apiToNote = (row: ApiNote): Note => {
  const tags = Array.isArray(row.tags) ? row.tags : [];
  const priority: NotePriority = tags.includes("priority:high")
    ? "High"
    : tags.includes("priority:medium")
      ? "Medium"
      : "Low";

  return {
    id: row.id,
    priority,
    color: row.color,
    title: row.title,
    description: row.body || "",
    starred: tags.includes("starred"),
    deleted: Boolean(row.deletedAt),
    tags,
  };
};

const formTags = (values: NoteFormValues, current: string[] = []) => {
  const retained = current.filter(
    (tag) =>
      tag === "starred" ||
      tag === "draft" ||
      !tag.startsWith("priority:") &&
      !tag.startsWith("created:") &&
      !tag.startsWith("due:") &&
      !tag.startsWith("assignee:"),
  );
  return [...retained, priorityTag(values.priority as NotePriority)].filter(Boolean);
};

const Notes = () => {
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const preparedAction = (location.state as { aiSuggestedAction?: { type?: string; payload?: Record<string, unknown> } } | null)?.aiSuggestedAction;
  const suggestedNote = preparedAction?.type === 'CREATE_NOTE' ? preparedAction.payload : null;
  const [prefilledNote, setPrefilledNote] = useState<NoteFormValues | null>(null);
  const [notes, setNotes] = useState<Note[]>([]);
  const [filter, setFilter] = useState<Filter>("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState<{
    key: number;
    id: string;
    values: NoteFormValues;
  } | null>(null);
  const [deleteRequest, setDeleteRequest] = useState<DeleteRequest | null>(null);

  const loadNotes = async (nextFilter: Filter = filter) => {
    setLoading(true);
    setError("");
    try {
      const scope = nextFilter === "Trash" ? "deleted" : "active";
      const response = await apiGet<{ items: ApiNote[]; total: number }>("/notes", { scope, page: 1, limit: 100 });
      setNotes((response.items || []).map(apiToNote));
    } catch (e) {
      setNotes([]);
      setError(e instanceof Error ? e.message : "دریافت یادداشت‌ها ناموفق بود.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (searchParams.get('create') !== '1' || !suggestedNote) return;
    const title = typeof suggestedNote.title === 'string' ? suggestedNote.title.slice(0, 250) : '';
    const description = typeof suggestedNote.body === 'string' ? suggestedNote.body.slice(0, 20000) : '';
    const color = typeof suggestedNote.color === 'string' && ['#6366F1','#EC4899','#06B6D4','#F97316','#22C55E','#A855F7'].includes(suggestedNote.color) ? suggestedNote.color : '#F97316';
    const priority = suggestedNote.priority === 'high' ? 'High' : suggestedNote.priority === 'medium' ? 'Medium' : suggestedNote.priority === 'low' ? 'Low' : '';
    setPrefilledNote({ title, description, color, priority });
    setSearchParams((params) => { params.delete('create'); return params; }, { replace: true });
  }, [searchParams, suggestedNote, setSearchParams]);

  useEffect(() => {
    if (!prefilledNote) return;
    // Open only after the prefilling state has reached the existing modal.
    HSOverlay.open('#notes-add-modal');
  }, [prefilledNote]);

  useEffect(() => {
    void loadNotes(filter);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter === "Trash"]);

  const visible = useMemo(
    () =>
      notes.filter((note) => {
        if (filter === "All" || filter === "Trash") return true;
        if (filter === "Starred") return note.starred;
        if (filter === "Draft") return note.tags.includes("draft");
        return note.priority === filter;
      }),
    [filter, notes],
  );

  const selectFilter = (next: Filter) => (event: MouseEvent) => {
    event.preventDefault();
    setFilter(next);
  };

  const toggleStar = async (note: Note) => {
    const tags = note.starred ? note.tags.filter((tag) => tag !== "starred") : [...note.tags, "starred"];
    setNotes((list) => list.map((item) => (item.id === note.id ? { ...item, starred: !note.starred, tags } : item)));
    try {
      await apiPatch(`/notes/${note.id}`, { tags });
    } catch (e) {
      setError(e instanceof Error ? e.message : "ذخیره تغییرات ناموفق بود.");
      void loadNotes();
    }
  };

  const openEdit = (note: Note) => (event: MouseEvent) => {
    event.preventDefault();
    setEditing({
      key: Date.now(),
      id: note.id,
      values: {
        title: note.title,
        priority: note.priority,
        color: noteColor(note.id, note.color).value,
        description: note.description,
      },
    });
    HSOverlay.open("#edit-modal");
  };

  const askDelete = (note: Note) => (event: MouseEvent) => {
    event.preventDefault();
    setDeleteRequest({
      title: "حذف یادداشت؟",
      message: "یادداشت به بخش حذف‌شده‌ها منتقل می‌شود و بعداً قابل بازیابی است.",
      onConfirm: async () => {
        try {
          await apiDelete(`/notes/${note.id}`);
          setNotes((list) => list.filter((item) => item.id !== note.id));
        } catch (e) {
          setError(e instanceof Error ? e.message : "حذف یادداشت ناموفق بود.");
        }
      },
    });
  };

  const restoreNote = async (note: Note) => {
    try {
      await apiPost(`/notes/${note.id}/restore`, {});
      setNotes((list) => list.filter((item) => item.id !== note.id));
    } catch (e) {
      setError(e instanceof Error ? e.message : "بازیابی یادداشت ناموفق بود.");
    }
  };

  const createNote = async (values: NoteFormValues): Promise<boolean> => {
    try {
      setError('');
      const row = await apiPost<ApiNote>("/notes", {
        title: values.title.trim(), body: values.description.trim(),
        color: values.color, tags: formTags(values),
      });
      if (!row || typeof row.id !== 'string' || !row.id) throw new Error('ثبت یادداشت توسط سرور تأیید نشد. قبل از تلاش دوباره فهرست یادداشت‌ها را بررسی کنید.');
      setNotes((list) => [apiToNote(row), ...list]);
      setPrefilledNote(null);
      HSOverlay.close("#notes-add-modal");
      return true;
    } catch (e) {
      setError(e instanceof Error ? e.message : "ایجاد یادداشت ناموفق بود.");
      return false;
    }
  };

  const saveNote = async (values: NoteFormValues) => {
    if (!editing) return;
    const current = notes.find((note) => note.id === editing.id);
    try {
      const row = await apiPatch<ApiNote>(`/notes/${editing.id}`, {
        title: values.title.trim(),
        body: values.description.trim(),
        color: values.color,
        tags: formTags(values, current?.tags || []),
      });
      setNotes((list) => list.map((note) => (note.id === editing.id ? apiToNote(row) : note)));
      HSOverlay.close("#edit-modal");
    } catch (e) {
      setError(e instanceof Error ? e.message : "ویرایش یادداشت ناموفق بود.");
    }
  };

  return (
    <>
      <Breadcrumb title="یادداشت‌ها" />
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full" dir="rtl">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display font-bold text-[21px]">یادداشت‌ها</h1>
            <p className="text-[12.5px] mt-1 u-color-text-tertiary">
              {`${notes.length.toLocaleString("fa-IR")} یادداشت در ۳ سطح اولویت`}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" className="btn btn-primary !text-[12.5px]" data-hs-overlay="#notes-add-modal">
              <i className="icon-plus text-[13px]" />
              افزودن یادداشت
            </button>
          </div>
        </div>
        {error ? (
          <div className="surface-card p-3 text-[12px] u-color-color-danger-600">{error}</div>
        ) : null}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="xl:col-span-3">
            <div className="surface-card p-4">
              <div className="space-y-1 mb-4">
                <Link
                  to="#"
                  className={`flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-[12.5px] ${itemTone(filter === "All")}`}
                  aria-current={filter === "All" || undefined}
                  onClick={selectFilter("All")}
                >
                  <span className="inline-flex items-center gap-2">
                    <i className="icon-list-checks text-[14px]" /> همه یادداشت‌ها
                  </span>
                  <span className="grid place-items-center size-5 rounded-full text-[10px] font-semibold u-background-color-danger-600_color-fff">
                    {notes.length.toLocaleString("fa-IR")}
                  </span>
                </Link>
                {FOLDERS.map((folder) => (
                  <Link
                    key={folder.name}
                    to="#"
                    className={`${SIDEBAR_ITEM} ${itemTone(filter === folder.name)}`}
                    aria-current={filter === folder.name || undefined}
                    onClick={selectFilter(folder.name)}
                  >
                    <i className={`${folder.icon} text-[14px]`} /> {folder.label}
                  </Link>
                ))}
              </div>
              <div className="pt-3 border-t u-border-color-border-subtle">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-[11.5px] font-semibold uppercase tracking-wide u-color-text-tertiary">اولویت‌ها</p>
                </div>
                <div className="space-y-1">
                  {LABELS.map((label) => (
                    <Link
                      key={label.name}
                      to="#"
                      className={`${SIDEBAR_ITEM} ${itemTone(filter === label.name)}`}
                      aria-current={filter === label.name || undefined}
                      onClick={selectFilter(label.name)}
                    >
                      <span className={`size-2 rounded-full ${label.dot}`} /> {label.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="xl:col-span-9">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {loading ? (
                <div className="surface-card sm:col-span-2 lg:col-span-3 py-16 text-center text-[12.5px] u-color-text-tertiary">
                  در حال دریافت یادداشت‌ها...
                </div>
              ) : null}
              {!loading && visible.map((note) => (
                <div
                  key={note.id}
                  className="surface-card is-interactive border-r-4 p-4 animate-rise-in"
                  style={{ borderRightColor: noteColor(note.id, note.color).value }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="flex items-center gap-2">
                      <span
                        className="size-2.5 rounded-full"
                        style={{ backgroundColor: noteColor(note.id, note.color).value }}
                        title={`رنگ ${noteColor(note.id, note.color).label}`}
                      />
                      <span className={`badge-soft ${PRIORITY_BADGE[note.priority]}`}>{PRIORITY_FA[note.priority]}</span>
                    </span>
                    <div className="hs-dropdown [--placement:bottom-end] relative z-10">
                      <button
                        type="button"
                        className="hs-dropdown-toggle header-icon-btn !size-7"
                        aria-haspopup="menu"
                        aria-expanded="false"
                        aria-label="گزینه‌های بیشتر"
                      >
                        <i className="icon-more-vertical text-[14px]" />
                      </button>
                      <div
                        className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 transition-[opacity,margin] duration hidden mt-1 w-40 surface-card !p-1.5 z-[60]"
                        role="menu"
                        aria-orientation="vertical"
                      >
                        {filter === "Trash" ? (
                          <button type="button" className={`${MENU_ITEM} w-full`} onClick={() => void restoreNote(note)}>
                            <i className="icon-rotate-ccw text-[13px]" /> بازیابی
                          </button>
                        ) : (
                          <>
                            <Link className={MENU_ITEM} to="#" onClick={openEdit(note)}>
                              <i className="icon-edit text-[13px]" /> ویرایش
                            </Link>
                            <Link className={`${MENU_ITEM} u-color-color-danger-600`} to="#" onClick={askDelete(note)}>
                              <i className="icon-trash-2 text-[13px]" /> حذف
                            </Link>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                  <p className="text-[13px] font-semibold mb-1">{note.title}</p>
                  <p className="text-[12.5px] mb-3 u-color-text-tertiary">{note.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      {filter !== "Trash" ? (
                        <>
                          <button
                            type="button"
                            className="header-icon-btn !size-6 fav-icon"
                            aria-label="ستاره‌دار"
                            aria-pressed={!!note.starred}
                            onClick={() => void toggleStar(note)}
                          >
                            <i className={`icon-star text-[13px]${note.starred ? " u-color-color-warning-500" : ""}`} />
                          </button>
                          <button
                            type="button"
                            className="header-icon-btn !size-6"
                            aria-label="حذف"
                            onClick={askDelete(note)}
                          >
                            <i className="icon-trash-2 text-[13px]" />
                          </button>
                        </>
                      ) : null}
                    </div>
                    <span className="grid place-items-center size-6 rounded-full border u-border-color-border-subtle text-[10px] font-semibold u-background-surface-sunken" title="یادداشت شخصی">
                      <i className="icon-user text-[11px]" />
                    </span>
                  </div>
                </div>
              ))}
              {!loading && visible.length === 0 && (
                <div className="surface-card sm:col-span-2 lg:col-span-3 flex flex-col items-center justify-center text-center py-16 px-4">
                  <span className="grid place-items-center size-14 rounded-full mb-3 u-background-surface-sunken text-[var(--text-tertiary)]">
                    <i className="icon-sticky-note text-[22px]" />
                  </span>
                  <p className="font-display font-bold text-[14px]">یادداشتی نیست</p>
                  <p className="text-[12.5px] mt-1 u-color-text-tertiary">{EMPTY_TEXT[filter]}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <NotesModal onCancel={() => setPrefilledNote(null)} editing={editing} initialSuggestion={prefilledNote} onCreate={createNote} onSave={(values) => void saveNote(values)} />
      <ConfirmDeleteModal request={deleteRequest} onClose={() => setDeleteRequest(null)} />
    </>
  );
};

export default Notes;
