import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Breadcrumb from "../../components/breadcrumb/breadcrumb";
import ConfirmDeleteModal, { type DeleteRequest } from "../../components/modal/ConfirmDeleteModal";
import { DataTableLength, DataTablePagination } from "../../components/data-table/DataTableControls";
import ImageWithBasePath from "../../components/image-with-base-path";
import AsyncEntitySelect from "../../components/select/AsyncEntitySelect";
import Tooltip from "../../components/tooltip/Tooltip";
import { apiAssetUrl, apiDelete, apiGet, apiPostWithProgress } from "../../core/api/apiClient";
import { getSession } from "../../core/auth/authService";
import FactoryCatalogUploadModal, { type CatalogUploadPayload } from "./modals/factoryCatalogUploadModal";
import { useClickOriginDialog } from "../../hooks/useClickOriginDialog";

type Factory = {
  id: number;
  name: string;
  logoUrl?: string | null;
};

type FactoryCatalogFile = {
  id: number;
  factoryId: number;
  factoryName: string;
  title: string;
  originalName: string;
  fileUrl: string;
  mimeType: "application/pdf" | "image/jpeg" | string;
  fileSize: number;
  uploadedBy: string;
  createdAt: string;
  updatedAt: string;
};

type FactoryCount = { factoryId: number; count: number };

type CatalogPage = {
  data: FactoryCatalogFile[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
  summary: {
    totalFiles: number;
    factoryCount: number;
    pdfCount: number;
    jpgCount: number;
    imageCount: number;
  };
  factoryCounts: FactoryCount[];
};

type QuickFactory = {
  id: number;
  name: string;
  logoUrl?: string | null;
  count: number;
};

type CatalogView = "all" | "factories" | "pdf" | "image" | "recent";

const NAV: Array<{ key: CatalogView; label: string; icon: string }> = [
  { key: "all", label: "همه کاتالوگ‌ها", icon: "icon-folders" },
  { key: "factories", label: "کارخانه‌ها", icon: "icon-building-2" },
  { key: "pdf", label: "فایل‌های PDF", icon: "icon-file-text" },
  { key: "image", label: "فایل‌های تصویری", icon: "icon-image" },
  { key: "recent", label: "اخیراً بارگذاری‌شده", icon: "icon-history" },
];

const MENU_ITEM =
  "flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] w-full text-start";
const CHIPS = ["is-info", "is-success", "is-neutral"];
const TONES = [
  "u-color-color-info-500",
  "u-color-color-danger-500",
  "u-color-color-success-500",
  "u-color-color-warning-500",
];

const fa = (value: number) => Number(value || 0).toLocaleString("fa-IR");

const formatBytes = (value: number) => {
  const bytes = Number(value || 0);
  if (bytes < 1024) return `${fa(bytes)} بایت`;
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toLocaleString("fa-IR", { maximumFractionDigits: 1 })} کیلوبایت`;
  }
  return `${(bytes / (1024 * 1024)).toLocaleString("fa-IR", { maximumFractionDigits: 1 })} مگابایت`;
};

const dateText = (value?: string | null) => {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "—"
    : new Intl.DateTimeFormat("fa-IR", {
        year: "numeric",
        month: "short",
        day: "numeric",
      }).format(date);
};

const ItemMenu = ({
  deleting,
  onDelete,
}: {
  deleting: boolean;
  onDelete: () => void;
}) => {
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const placeMenu = useCallback(() => {
    const button = buttonRef.current;
    if (!button) return;

    const rect = button.getBoundingClientRect();
    const width = 176;
    const left = Math.max(8, Math.min(window.innerWidth - width - 8, rect.right - width));
    const roomBelow = window.innerHeight - rect.bottom;
    const estimatedHeight = 52;
    const top = roomBelow >= estimatedHeight + 12
      ? rect.bottom + 6
      : Math.max(8, rect.top - estimatedHeight - 6);

    setPosition({ top, left });
  }, []);

  useEffect(() => {
    if (!open) return;

    const closeOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (buttonRef.current?.contains(target) || menuRef.current?.contains(target)) return;
      setOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const closeOnViewportChange = () => setOpen(false);

    document.addEventListener("mousedown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    window.addEventListener("resize", closeOnViewportChange);
    window.addEventListener("scroll", closeOnViewportChange, true);

    return () => {
      document.removeEventListener("mousedown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("resize", closeOnViewportChange);
      window.removeEventListener("scroll", closeOnViewportChange, true);
    };
  }, [open]);

  const toggle = () => {
    if (!open) placeMenu();
    setOpen((value) => !value);
  };

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        className="header-icon-btn !size-7"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="گزینه‌های بیشتر"
        onClick={toggle}
      >
        <i className="icon-more-vertical text-[13px]" />
      </button>

      {open && typeof document !== "undefined"
        ? createPortal(
            <div
              ref={menuRef}
              className="surface-card !p-1.5 w-44 shadow-lg"
              role="menu"
              aria-orientation="vertical"
              dir="rtl"
              style={{
                position: "fixed",
                top: position.top,
                left: position.left,
                zIndex: 9999,
              }}
            >
              <button
                type="button"
                className={`${MENU_ITEM} u-color-color-danger-600`}
                disabled={deleting}
                role="menuitem"
                onClick={() => {
                  setOpen(false);
                  onDelete();
                }}
              >
                <i className={`${deleting ? "icon-loader" : "icon-trash-2"} text-[13px]`} />
                {deleting ? "در حال حذف…" : "حذف کاتالوگ"}
              </button>
            </div>,
            document.body,
          )
        : null}
    </>
  );
};

const FactoryCatalog = () => {
  const { captureDialogOrigin, animateDialog, closeDialog } = useClickOriginDialog();
  const session = getSession();
  const [factories, setFactories] = useState<Factory[]>([]);
  const [rows, setRows] = useState<FactoryCatalogFile[]>([]);
  const [summary, setSummary] = useState<CatalogPage["summary"]>({
    totalFiles: 0,
    factoryCount: 0,
    pdfCount: 0,
    jpgCount: 0,
    imageCount: 0,
  });
  const [factoryCounts, setFactoryCounts] = useState<FactoryCount[]>([]);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [factoryId, setFactoryId] = useState<number | null>(null);
  const [activeView, setActiveView] = useState<CatalogView>("all");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(15);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [uploadOpen, setUploadOpen] = useState(false);
  const [downloadingId, setDownloadingId] = useState<number | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [deleteRequest, setDeleteRequest] = useState<DeleteRequest | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedSearch(search.trim()), 300);
    return () => window.clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    apiGet<Factory[]>("/catalog/factories")
      .then((result) => setFactories(Array.isArray(result) ? result : []))
      .catch((reason: unknown) => {
        setError(reason instanceof Error ? reason.message : "دریافت کارخانه‌ها ناموفق بود.");
      });
  }, []);

  const loadCatalogs = useCallback(
    async (targetPage = page) => {
      setLoading(true);
      setError("");
      try {
        const result = await apiGet<CatalogPage>("/catalog/factory-catalogs", {
          q: debouncedSearch || undefined,
          factoryId: factoryId || undefined,
          fileType: activeView === "pdf" || activeView === "image" ? activeView : undefined,
          recent: activeView === "recent" ? true : undefined,
          page: targetPage,
          limit: pageSize,
        });
        setRows(Array.isArray(result?.data) ? result.data : []);
        setTotal(Number(result?.total || 0));
        setSummary(
          result?.summary || {
            totalFiles: 0,
            factoryCount: 0,
            pdfCount: 0,
            jpgCount: 0,
    imageCount: 0,
          },
        );
        setFactoryCounts(Array.isArray(result?.factoryCounts) ? result.factoryCounts : []);
      } catch (reason: unknown) {
        setRows([]);
        setError(reason instanceof Error ? reason.message : "دریافت کاتالوگ‌های کارخانه ناموفق بود.");
      } finally {
        setLoading(false);
      }
    },
    [activeView, debouncedSearch, factoryId, page, pageSize],
  );

  useEffect(() => {
    setPage(1);
  }, [activeView, debouncedSearch, factoryId, pageSize]);

  useEffect(() => {
    void loadCatalogs(page);
  }, [loadCatalogs, page]);

  const counts = useMemo(
    () => new Map<number, number>(factoryCounts.map((item) => [item.factoryId, item.count] as const)),
    [factoryCounts],
  );

  const quickFactories = useMemo<QuickFactory[]>(() => {
    const mapped = factories
      .map((factory) => {
        const count = counts.get(factory.id) || 0;
        return {
          id: factory.id,
          name: factory.name,
          logoUrl: factory.logoUrl,
          count,
        };
      })
      .sort((a, b) => b.count - a.count);

    return activeView === "factories"
      ? mapped
      : mapped.filter((item) => item.count > 0).slice(0, 3);
  }, [activeView, counts, factories]);

  const recent = useMemo(() => rows.slice(0, 4), [rows]);

  const downloadCatalog = async (row: FactoryCatalogFile) => {
    if (downloadingId !== null) return;
    setDownloadingId(row.id);
    setError("");
    let objectUrl: string | null = null;
    try {
      const response = await fetch(apiAssetUrl(row.fileUrl));
      if (!response.ok) {
        throw new Error(response.status === 404 ? "فایل کاتالوگ یافت نشد." : "دانلود کاتالوگ ناموفق بود.");
      }
      const blob = await response.blob();
      objectUrl = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = objectUrl;
      anchor.download = row.originalName;
      document.body.appendChild(anchor);
      try {
        anchor.click();
      } finally {
        anchor.remove();
      }
    } catch (reason: unknown) {
      setError(reason instanceof Error ? reason.message : "دانلود کاتالوگ ناموفق بود.");
    } finally {
      if (objectUrl) {
        const url = objectUrl;
        window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
      }
      setDownloadingId(null);
    }
  };

  const deleteCatalog = async (row: FactoryCatalogFile) => {
    setDeletingId(row.id);
    setError("");
    try {
      await apiDelete(`/catalog/factory-catalogs/${row.id}`);
      const nextPage = rows.length === 1 && page > 1 ? page - 1 : page;
      if (nextPage !== page) setPage(nextPage);
      else await loadCatalogs(nextPage);
    } catch (reason: unknown) {
      setError(reason instanceof Error ? reason.message : "حذف کاتالوگ ناموفق بود.");
    } finally {
      setDeletingId(null);
    }
  };

  const removeCatalog = (row: FactoryCatalogFile) => {
    setDeleteRequest({
      title: "حذف کاتالوگ؟",
      message: `کاتالوگ «${row.title}» از کارخانه «${row.factoryName}» حذف می‌شود و این عملیات قابل بازگشت نیست.`,
      onConfirm: () => void deleteCatalog(row),
    });
  };

  const uploadCatalog = async (payload: CatalogUploadPayload) => {
    const { factoryId, title, file, uploadId, signal, onProgress } = payload;
    const chunkSize = 1024 * 1024;
    const totalChunks = Math.ceil(file.size / chunkSize);
    let index = payload.nextIndex;
    let finished = false;
    while (index < totalChunks) {
      if (signal.aborted) throw new Error("بارگذاری متوقف شد. برای ادامه دوباره روی دکمه بزنید.");
      const start = index * chunkSize;
      const part = file.slice(start, Math.min(start + chunkSize, file.size), file.type);
      const form = new FormData();
      form.append("uploadId", uploadId);
      form.append("index", String(index));
      form.append("totalChunks", String(totalChunks));
      form.append("factoryId", String(factoryId));
      form.append("title", title.trim());
      form.append("fileSize", String(file.size));
      form.append("mimeType", file.type);
      form.append("originalName", file.name);
      form.append("file", part, file.name);
      const uploadIndex = index;
      const response = await apiPostWithProgress<{
        nextIndex: number;
        totalChunks: number;
        complete: boolean;
        catalog?: FactoryCatalogFile;
      }>("/catalog/factory-catalogs/upload-chunk", form, {
        signal,
        onProgress: (loaded) => onProgress(Math.min(99, (start + Math.min(loaded, part.size)) / file.size * 100), uploadIndex),
      });
      const next = Number(response?.nextIndex);
      if (!Number.isInteger(next) || next <= index || next > totalChunks) {
        throw new Error("پاسخ سرور برای ادامه بارگذاری معتبر نیست. دوباره تلاش کنید.");
      }
      index = next;
      onProgress(Math.min(index * chunkSize, file.size) / file.size * 100, index, index === totalChunks);
      if (response.complete) { finished = true; break; }
    }
    if (!finished) throw new Error("تأیید نهایی ذخیره فایل از سرور دریافت نشد. دوباره تلاش کنید.");
    setActiveView("factories");
    setFactoryId(factoryId);
    setPage(1);
    await loadCatalogs(1);
  };

  const userName = [session?.user.firstName, session?.user.lastName].filter(Boolean).join(" ") || "کاربر";
  const userMeta = session?.user.email || session?.user.role || "پنل فروش";

  return (
    <>
      <Breadcrumb title="کاتالوگ کارخانه‌ها" />
      <main onClickCapture={captureDialogOrigin} className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full" dir="rtl">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display font-bold text-[21px]">کاتالوگ کارخانه‌ها</h1>
            <p className="text-[12.5px] mt-1 u-color-text-tertiary">
              {loading
                ? "در حال دریافت کاتالوگ‌ها…"
                : `${fa(summary.totalFiles)} کاتالوگ از ${fa(summary.factoryCount)} کارخانه`}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => {
                setActiveView("factories");
                setFactoryId(null);
                setSearch("");
                setPage(1);
              }}
            >
              <i className="icon-building-2 text-[13px]" />
              همه کارخانه‌ها
            </button>
            <button type="button" className="btn btn-primary !text-[12.5px]" onClick={() => setUploadOpen(true)}>
              <i className="icon-upload text-[13px]" />
              افزودن کاتالوگ
            </button>
          </div>
        </div>

        {error ? <div className="surface-card p-4 text-[12px] u-color-color-danger-600">{error}</div> : null}

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="xl:col-span-3 space-y-4">
            <div className="surface-card p-4">
              <div className="flex items-center gap-2 pb-4 border-b mb-4 u-border-color-border-subtle">
                <ImageWithBasePath
                  src={session?.user.avatar || "assets/img/avatar/avatar-03.jpg"}
                  className="size-10 rounded-full border shrink-0 u-border-color-border-subtle"
                  alt={userName}
                />
                <div className="min-w-0">
                  <p className="text-[12.5px] font-semibold truncate mb-0">{userName}</p>
                  <p className="text-[11px] truncate mb-0 u-color-text-tertiary">{userMeta}</p>
                </div>
              </div>
              <div className="space-y-1">
                {NAV.map((item) => {
                  const isActive = activeView === item.key;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => {
                        setActiveView(item.key);
                        setFactoryId(null);
                        setPage(1);
                      }}
                      className={`flex items-center gap-2 px-3 py-2 rounded-lg text-[12.5px] w-full text-start transition ${
                        isActive ? "font-semibold badge-soft badge-primary" : "u-color-text-secondary hover:bg-[var(--surface-sunken)]"
                      }`}
                      aria-pressed={isActive}
                    >
                      <i className={item.icon} />
                      {item.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 pt-4 border-t u-border-color-border-subtle space-y-2">
                <div className="flex items-center justify-between text-[11px] u-color-text-tertiary">
                  <span>PDF</span>
                  <span>{fa(summary.pdfCount)}</span>
                </div>
                <div className="flex items-center justify-between text-[11px] u-color-text-tertiary">
                  <span>تصاویر</span>
                  <span>{fa(summary.imageCount ?? summary.jpgCount)}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="xl:col-span-9 space-y-4">
            <div>
              <h2 className="text-[13px] font-display font-bold mb-3">{activeView === "factories" ? "کارخانه‌ها" : "دسترسی سریع"}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {quickFactories.map((factory) => (
                  <div
                    key={factory.id}
                    className={`surface-card p-4 flex flex-col items-center gap-3 ${factoryId === factory.id ? "ring-1 ring-[var(--color-primary-500)]" : ""}`}
                  >
                    {factory.logoUrl ? <ImageWithBasePath src={apiAssetUrl(factory.logoUrl)} alt={factory.name} className="h-16 w-full object-contain" /> : <span role="img" aria-label={factory.name} title={factory.name} className="grid size-16 place-items-center rounded-lg u-background-surface-sunken u-color-color-primary-600"><i aria-hidden="true" className="icon-building-2 text-[28px]" /></span>}
                    <p className="text-[12px] u-color-text-secondary">{fa(factory.count)} کاتالوگ</p>
                    <button type="button" className="btn btn-outline w-full !text-[12px]" aria-label={`مشاهده همه کاتالوگ‌های ${factory.name}`} onClick={() => { setActiveView("factories"); setFactoryId(factory.id); setPage(1); }}>
                      <i aria-hidden="true" className="icon-eye text-[13px]" />مشاهده همه
                    </button>
                  </div>
                ))}
                {!loading && quickFactories.length === 0 ? (
                  <div className="surface-card p-4 text-[12px] u-color-text-tertiary sm:col-span-3">
                    هنوز کاتالوگی برای کارخانه‌ها ثبت نشده است.
                  </div>
                ) : null}
              </div>
            </div>

            <div>
              <h2 className="text-[13px] font-display font-bold mb-3">کاتالوگ‌های اخیر</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {recent.map((file, index) => {
                  const isPdf = file.mimeType === "application/pdf" || file.originalName.toLowerCase().endsWith(".pdf");
                  return (
                    <a
                      key={file.id}
                      href={apiAssetUrl(file.fileUrl)}
                      target="_blank"
                      rel="noreferrer"
                      className="surface-card p-4 block"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <span className={`icon-chip ${CHIPS[index % CHIPS.length]} size-9`}>
                          <i className={`${isPdf ? "icon-file-text" : "icon-image"} text-[16px]`} />
                        </span>
                        <span className="text-[10.5px] u-color-text-tertiary">{isPdf ? "PDF" : file.mimeType === "image/webp" ? "WebP" : file.mimeType === "image/png" ? "PNG" : "JPG"}</span>
                      </div>
                      <p className="text-[12.5px] font-semibold mb-1 truncate" title={file.title}>{file.title}</p>
                      <div className="flex items-center justify-between gap-2 text-[11px] u-color-text-tertiary">
                        <span className="truncate">{file.factoryName}</span>
                        <span className="shrink-0">{formatBytes(file.fileSize)}</span>
                      </div>
                    </a>
                  );
                })}
                {!loading && recent.length === 0 ? (
                  <div className="surface-card p-4 text-[12px] u-color-text-tertiary col-span-2 sm:col-span-4">
                    کاتالوگی برای نمایش وجود ندارد.
                  </div>
                ) : null}
              </div>
            </div>

            <div className="surface-card !p-0 overflow-hidden">
              <div className="flex flex-col items-start gap-3 p-4 pb-3">
                  <h2 className="text-[13px] font-display font-bold mb-0">
                    {activeView === "pdf"
                      ? "فایل‌های PDF"
                      : activeView === "image"
                        ? "فایل‌های تصویری"
                        : activeView === "recent"
                          ? "اخیراً بارگذاری‌شده"
                          : activeView === "factories"
                            ? factoryId
                              ? `کاتالوگ‌های ${factories.find((item) => item.id === factoryId)?.name || "کارخانه"}`
                              : "کاتالوگ‌های کارخانه‌ها"
                            : "همه کاتالوگ‌ها"}
                  </h2>
                <div className="flex w-full flex-col sm:flex-row gap-2 sm:max-w-[520px]">
                  <label className="relative flex-1">
                    <i className="icon-search absolute top-1/2 -translate-y-1/2 start-3 text-[13px] u-color-text-tertiary" />
                    <input
                      type="search"
                      value={search}
                      onChange={(event) => setSearch(event.target.value)}
                      placeholder="جستجو در کاتالوگ‌ها..."
                      aria-label="جستجو در کاتالوگ‌ها"
                      className="w-full rounded-lg border u-border-color-border-subtle bg-transparent py-2 ps-9 pe-3 text-[12px] outline-none"
                    />
                  </label>
                  <AsyncEntitySelect
                    entity="factory"
                    value={factoryId == null ? null : String(factoryId)}
                    selectedLabel={factoryId ? factories.find((factory) => factory.id === factoryId)?.name : null}
                    onChange={(value) => { setFactoryId(value ? Number(value) : null); setPage(1); }}
                    placeholder="همه کارخانه‌ها"
                    isClearable
                    className="w-full sm:w-[185px]"
                    aria-label="فیلتر کارخانه"
                  />
                </div>
              </div>

              <div className="overflow-x-auto scroll-thin">
                <table className="data-table w-full min-w-[840px]">
                  <thead>
                    <tr>
                      <th scope="col">نام کاتالوگ</th>
                      <th scope="col">کارخانه</th>
                      <th scope="col">فرمت / حجم</th>
                      <th scope="col">آخرین تغییر</th>
                      <th scope="col">نام فایل</th>
                      <th className="w-px whitespace-nowrap" scope="col">عملیات</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((row, index) => {
                      const isPdf = row.mimeType === "application/pdf" || row.originalName.toLowerCase().endsWith(".pdf");
                      return (
                        <tr key={row.id}>
                          <td>
                            <a
                              href={apiAssetUrl(row.fileUrl)}
                              target="_blank"
                              rel="noreferrer"
                              className="flex items-center gap-2"
                            >
                              <i className={`${isPdf ? "icon-file-text" : "icon-image"} text-[14px] ${TONES[index % TONES.length]}`} />
                              <span className="font-medium text-[12.5px]">{row.title}</span>
                            </a>
                          </td>
                          <td className="u-color-text-tertiary">{row.factoryName}</td>
                          <td className="u-color-text-tertiary">{isPdf ? "PDF" : row.mimeType === "image/webp" ? "WebP" : row.mimeType === "image/png" ? "PNG" : "JPG"} · {formatBytes(row.fileSize)}</td>
                          <td className="u-color-text-tertiary">{dateText(row.updatedAt || row.createdAt)}</td>
                          <td className="u-color-text-tertiary max-w-[240px]">
                            <span className="block truncate" title={row.originalName}>{row.originalName}</span>
                          </td>
                          <td>
                            <div className="flex items-center gap-1.5 whitespace-nowrap">
                              <Tooltip label="مشاهده">
                                <a
                                  href={apiAssetUrl(row.fileUrl)}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="header-icon-btn !size-8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary-500)]"
                                  aria-label={`مشاهده کاتالوگ ${row.title}`}
                                >
                                  <i className="icon-eye text-[15px]" aria-hidden="true" />
                                </a>
                              </Tooltip>
                              <Tooltip label={downloadingId === row.id ? "در حال دانلود…" : "دانلود"}>
                                <button
                                  type="button"
                                  onClick={() => void downloadCatalog(row)}
                                  disabled={downloadingId !== null}
                                  aria-busy={downloadingId === row.id}
                                  className="header-icon-btn !size-8 disabled:opacity-50 disabled:cursor-wait focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary-500)]"
                                  aria-label={`دانلود کاتالوگ ${row.title}`}
                                >
                                  <i className={`${downloadingId === row.id ? "icon-loader animate-spin" : "icon-download"} text-[15px]`} aria-hidden="true" />
                                </button>
                              </Tooltip>
                              <ItemMenu
                                deleting={deletingId === row.id}
                                onDelete={() => void removeCatalog(row)}
                              />
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                    {!loading && rows.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="text-center u-color-text-tertiary py-8">
                          کاتالوگی مطابق فیلتر فعلی ثبت نشده است.
                        </td>
                      </tr>
                    ) : null}
                    {loading ? (
                      <tr>
                        <td colSpan={6} className="text-center u-color-text-tertiary py-8">در حال دریافت کاتالوگ‌ها…</td>
                      </tr>
                    ) : null}
                  </tbody>
                </table>
              </div>

              <div className="p-4 border-t u-border-color-border-subtle flex flex-wrap items-center justify-between gap-3">
                <DataTableLength value={pageSize} onChange={(value) => { setPageSize(value); setPage(1); }} />
                <DataTablePagination page={page} totalPages={Math.max(1, Math.ceil(total / pageSize))} onChange={setPage} />
              </div>
            </div>
          </div>
        </div>
      </main>

      <FactoryCatalogUploadModal
        open={uploadOpen}
        factories={factories}
        initialFactoryId={factoryId}
        dialogRef={animateDialog}
        onClose={() => closeDialog(() => setUploadOpen(false))}
        onSubmit={uploadCatalog}
      />
      <ConfirmDeleteModal
        request={deleteRequest}
        onClose={() => setDeleteRequest(null)}
      />
    </>
  );
};

export default FactoryCatalog;
