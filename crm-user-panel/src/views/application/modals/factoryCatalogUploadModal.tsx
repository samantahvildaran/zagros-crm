import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import AsyncEntitySelect from "../../../components/select/AsyncEntitySelect";
import { apiDelete } from "../../../core/api/apiClient";

type Factory = { id: number; name: string };

export type CatalogUploadPayload = {
  factoryId: number;
  title: string;
  file: File;
  uploadId: string;
  nextIndex: number;
  onProgress: (percent: number, nextIndex: number, verifying?: boolean) => void;
  signal: AbortSignal;
};

type Props = {
  open: boolean;
  factories: Factory[];
  initialFactoryId?: number | null;
  onClose: () => void;
  dialogRef: (node: HTMLDivElement | null) => void;
  onSubmit: (payload: CatalogUploadPayload) => Promise<void>;
};

const OVERLAY = "size-full fixed top-0 start-0 z-80 overflow-x-hidden transition-all overflow-y-auto bg-black/30";
const TILE = "rounded-lg p-6 flex flex-col items-center justify-center gap-3 cursor-pointer transition u-background-surface-sunken_border-1px-solid-border-subtle";
const MAX_FILE_SIZE = 20 * 1024 * 1024;
const ALLOWED = new Map<string, string>([
  [".pdf", "application/pdf"], [".jpg", "image/jpeg"], [".jpeg", "image/jpeg"],
  [".png", "image/png"], [".webp", "image/webp"],
]);
// crypto.randomUUID is unavailable on some HTTP LAN origins (e.g. 192.168.x.x).
// getRandomValues is supported on these origins and provides the required random bytes.
const createUploadId = () => {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes, value => value.toString(16).padStart(2, "0")).join("");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
};
const formatMB = (bytes: number) => (bytes / 1024 / 1024).toLocaleString("fa-IR", { maximumFractionDigits: 1 });

const FactoryCatalogUploadModal = ({ open, factories, initialFactoryId, onClose, onSubmit, dialogRef }: Props) => {
  const [factoryId, setFactoryId] = useState("");
  const [title, setTitle] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [progress, setProgress] = useState(0);
  const [nextIndex, setNextIndex] = useState(0);
  const [verifying, setVerifying] = useState(false);
  const [interrupted, setInterrupted] = useState(false);
  const uploadIdRef = useRef("");
  const abortRef = useRef<AbortController | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setFactoryId(initialFactoryId ? String(initialFactoryId) : "");
    setTitle(""); setFile(null); setError("");
    setProgress(0); setNextIndex(0); setVerifying(false); setInterrupted(false);
    uploadIdRef.current = createUploadId();
  }, [open, initialFactoryId]);

  useEffect(() => {
    if (!file) { setPreviewUrl(""); return; }
    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [file]);

  const fileLabel = useMemo(() => file?.name || "انتخاب فایل کاتالوگ", [file]);
  if (!open) return null;

  const releasePreviousUpload = () => {
    if (uploadIdRef.current && (nextIndex > 0 || interrupted || progress > 0)) {
      void apiDelete(`/catalog/factory-catalogs/upload-session/${uploadIdRef.current}`).catch(() => undefined);
    }
  };
  const dismiss = () => { if (saving) return; releasePreviousUpload(); onClose(); };
  const resetUpload = () => {
    releasePreviousUpload();
    uploadIdRef.current = createUploadId();
    setNextIndex(0); setProgress(0); setVerifying(false); setInterrupted(false); setError("");
  };

  const selectFile = (candidate?: File) => {
    if (!candidate || saving) return;
    const extension = candidate.name.toLowerCase().match(/\.[^.]+$/)?.[0] || "";
    if (ALLOWED.get(extension) !== candidate.type) {
      resetUpload(); setFile(null);
      setError("فرمت فایل معتبر نیست؛ فقط PDF، JPG، PNG یا WebP انتخاب کنید.");
      return;
    }
    if (!candidate.size || candidate.size > MAX_FILE_SIZE) {
      resetUpload(); setFile(null);
      setError("حجم فایل باید بیشتر از صفر و حداکثر ۲۰ مگابایت باشد.");
      return;
    }
    resetUpload();
    setFile(candidate);
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (saving) return;
    if (!factoryId) { setError("کارخانه را انتخاب کنید."); return; }
    if (!file) { setError("فایل کاتالوگ را انتخاب کنید."); return; }
    const controller = new AbortController();
    abortRef.current = controller;
    setSaving(true); setError(""); setInterrupted(false); setVerifying(false);
    try {
      await onSubmit({
        factoryId: Number(factoryId), title, file,
        uploadId: uploadIdRef.current,
        nextIndex,
        signal: controller.signal,
        onProgress: (percentage, lastConfirmed, processing) => {
          setProgress(Math.max(0, Math.min(100, percentage)));
          setNextIndex(lastConfirmed);
          setVerifying(Boolean(processing));
        },
      });
      onClose();
    } catch (reason: unknown) {
      setError(reason instanceof Error ? reason.message : "بارگذاری ناموفق بود. دوباره تلاش کنید.");
      setInterrupted(true);
    } finally {
      setSaving(false); setVerifying(false); abortRef.current = null;
    }
  };

  return (
    <div className={OVERLAY} role="dialog" tabIndex={-1} aria-modal="true" aria-labelledby="factory-catalog-upload-title" dir="rtl">
      <div className="min-h-screen flex items-center justify-center px-4 py-8">
        <div ref={dialogRef} className="max-w-[560px] w-full mx-auto">
          <form className="surface-card p-6" onSubmit={(event) => void submit(event)}>
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 id="factory-catalog-upload-title" className="font-display font-bold text-[15px] mb-0">افزودن کاتالوگ</h2>
                <p className="text-[11px] u-color-text-tertiary mt-1 mb-0">کارخانه را انتخاب کنید و فایل کاتالوگ را بارگذاری کنید.</p>
              </div>
              <button type="button" className="header-icon-btn" onClick={dismiss} disabled={saving} aria-label="بستن">
                <i className="icon-x text-[16px]" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label htmlFor="factory-catalog-factory" className="text-[12.5px] font-semibold mb-1.5 inline-block">
                  کارخانه <span className="u-color-color-danger-600">*</span>
                </label>
                <AsyncEntitySelect
                  inputId="factory-catalog-factory" entity="factory" value={factoryId || null}
                  selectedLabel={factoryId ? factories.find((factory) => String(factory.id) === factoryId)?.name : null}
                  onChange={(value) => { setFactoryId(value || ""); if (nextIndex > 0 || interrupted) resetUpload(); }}
                  placeholder="انتخاب کارخانه" isDisabled={saving} aria-label="انتخاب کارخانه"
                />
              </div>
              <div>
                <label htmlFor="factory-catalog-title" className="text-[12.5px] font-semibold mb-1.5 inline-block">
                  عنوان کاتالوگ <span className="text-[10.5px] u-color-text-tertiary">(اختیاری)</span>
                </label>
                <input id="factory-catalog-title" type="text" value={title}
                  onChange={(event) => { setTitle(event.target.value); if (nextIndex > 0 || interrupted) resetUpload(); }}
                  maxLength={160} disabled={saving} placeholder="مثلاً کاتالوگ پاییز ۱۴۰۵"
                  className="w-full px-3 py-2 text-[12.5px] rounded-lg outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                />
              </div>
              <div>
                <span className="text-[12.5px] font-semibold mb-1.5 inline-block">
                  فایل کاتالوگ <span className="u-color-color-danger-600">*</span>
                </span>
                <button type="button" disabled={saving} className={`${TILE} w-full min-h-[135px] disabled:cursor-default`}
                  onClick={() => fileInputRef.current?.click()}>
                  <span className="grid place-items-center size-12 rounded-lg surface-card">
                    <i className={`${file ? "icon-file-check" : "icon-upload"} text-[22px]`} />
                  </span>
                  <p className="text-[12.5px] font-semibold mb-0 text-center max-w-full break-all">{fileLabel}</p>
                  <p className="text-[10.5px] mb-0 u-color-text-tertiary">
                    {file ? `${formatMB(file.size)} مگابایت · برای تغییر فایل کلیک کنید` : "PDF، JPG، PNG یا WebP · حداکثر ۲۰ مگابایت"}
                  </p>
                </button>
                <input ref={fileInputRef} type="file" accept=".pdf,.jpg,.jpeg,.png,.webp,application/pdf,image/jpeg,image/png,image/webp"
                  className="hidden" aria-label="انتخاب فایل کاتالوگ"
                  onChange={(event) => { selectFile(event.target.files?.[0]); event.target.value = ""; }} />
                {previewUrl && file && (
                  <div className="mt-3 rounded-lg border u-border-color-border-subtle overflow-hidden">
                    <div className="flex items-center justify-between gap-2 px-3 py-2 text-[11px] font-semibold border-b u-border-color-border-subtle">
                      <span>پیش‌نمایش فایل</span>
                      <a href={previewUrl} target="_blank" rel="noopener noreferrer" className="u-color-text-secondary">مشاهده بزرگ‌تر</a>
                    </div>
                    {file.type === "application/pdf"
                      ? <iframe sandbox="" title="پیش‌نمایش کاتالوگ PDF" src={previewUrl} className="w-full h-52 bg-white" />
                      : <div className="flex justify-center p-2"><img src={previewUrl} alt="پیش‌نمایش تصویر کاتالوگ" className="max-h-52 w-auto max-w-full object-contain" /></div>}
                  </div>
                )}
              </div>
            </div>

            {(saving || progress > 0) && file && (
              <div className="mt-4" aria-live="polite">
                <div className="flex items-center justify-between text-[11.5px] mb-2">
                  <span>{verifying ? "در حال بررسی و ذخیره کاتالوگ…" : saving ? "در حال بارگذاری…" : interrupted ? "بارگذاری متوقف شد؛ امکان ادامه وجود دارد." : "پیشرفت بارگذاری"}</span>
                  <span dir="ltr">{Math.round(progress).toLocaleString("fa-IR")}%</span>
                </div>
                <div className="h-2 rounded-full overflow-hidden u-background-surface-sunken_border-1px-solid-border-subtle" role="progressbar"
                  aria-label="پیشرفت بارگذاری" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)}>
                  <div className="h-full rounded-full bg-[var(--color-primary-500)] transition-[width] duration-150" style={{ width: `${progress}%` }} />
                </div>
                {saving && <button type="button" className="text-[11px] mt-2 u-color-text-secondary" onClick={() => abortRef.current?.abort()}>توقف بارگذاری</button>}
              </div>
            )}

            {error && <div role="alert" className="mt-4 rounded-lg p-3 text-[11.5px] border border-red-200 bg-red-50 text-red-700">
              <div className="flex items-start gap-2"><i className="icon-alert-circle text-[14px]" /> <span>{error}</span></div>
              {interrupted && nextIndex > 0 && <p className="mt-1 mb-0">بخش‌های دریافت‌شده محفوظ هستند؛ برای ادامه «تلاش مجدد» را بزنید.</p>}
            </div>}

            <div className="flex items-center justify-between gap-3 mt-5 pt-4 border-t u-border-color-border-subtle">
              <button type="button" className="btn btn-outline !text-[12.5px] order-last ms-auto" onClick={dismiss} disabled={saving}>انصراف</button>
              <button type="submit" className="btn btn-primary !text-[12.5px]" disabled={saving}>
                <i className={`${saving ? "icon-loader animate-spin" : interrupted ? "icon-refresh-cw" : "icon-upload"} text-[13px]`} />
                {saving ? "در حال بارگذاری…" : interrupted ? "تلاش مجدد" : "ثبت کاتالوگ"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default FactoryCatalogUploadModal;
