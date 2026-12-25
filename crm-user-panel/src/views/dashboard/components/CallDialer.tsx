import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import Modal from "../../../components/modal/Modal";
import { apiGet, apiPost } from "../../../core/api/apiClient";
import { normalizeDialNumber } from "../../../utils/callHistory";

type VoipStatus = {
  configured: boolean; enabled: boolean; canCall: boolean;
  name: string | null; extensions: string[];
  lastConnectionStatus: "not_tested" | "connected" | "failed";
  message: string;
};
const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0", "#"];
const letters = ["", "ABC", "DEF", "GHI", "JKL", "MNO", "PQRS", "TUV", "WXYZ", "", "+", ""];

export default function CallDialer({ number, onNumberChange, inputRef }: {
  number: string; onNumberChange: (value: string) => void; inputRef: RefObject<HTMLDivElement | null>;
}) {
  const [result, setResult] = useState<{ key: number; status?: VoipStatus; error?: string } | null>(null);
  const [retry, setRetry] = useState(0);
  const [open, setOpen] = useState(false);
  const [extension, setExtension] = useState("");
  const [calling, setCalling] = useState(false);
  const [notice, setNotice] = useState("");
  const [callError, setCallError] = useState("");
  const callLock = useRef(false);
  const current = result?.key === retry ? result : null;
  const status = current?.status;
  const enabled = status?.configured && status.enabled && status.canCall;

  useEffect(() => {
    let active = true;
    apiGet<VoipStatus>("/voip/status").then(status => { if (active) setResult({ key: retry, status }); })
      .catch(e => { if (active) setResult({ key: retry, error: e instanceof Error ? e.message : "دریافت وضعیت تماس ناموفق بود." }); });
    return () => { active = false; };
  }, [retry]);

  const prepareCall = useCallback(() => {
    setCallError(""); setNotice("");
    if (!/^[0-9+*#]{2,32}$/.test(number) || calling) return;
    if (!enabled) {
      window.location.href = `tel:${encodeURIComponent(number)}`;
      return;
    }
    setExtension(status?.extensions[0] || "");
    setOpen(true);
  }, [enabled, number, calling, status]);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (event.defaultPrevented || event.ctrlKey || event.altKey || event.metaKey || open || calling
        || target?.closest('input, textarea, select, [contenteditable="true"], [role="dialog"], [role="combobox"]')) return;
      // Other keyboard-operated controls retain Enter/Backspace behavior.
      const inDialer = target?.closest('[aria-label="شماره‌گیر تماس"]');
      const digit = /^Numpad[0-9]$/.test(event.code) ? event.code.slice(-1)
        : /^[0-9۰-۹٠-٩+*#]$/.test(event.key) ? normalizeDialNumber(event.key) : "";
      if (/^[0-9+*#]$/.test(digit)) {
        event.preventDefault(); onNumberChange(normalizeDialNumber(number + digit));
      } else if (event.key === "Backspace" && (!target?.closest('button, a, summary') || inDialer)) {
        event.preventDefault(); onNumberChange(number.slice(0, -1));
      } else if ((event.key === "Enter" || event.code === "NumpadEnter") && !target?.closest('button, a, summary')) {
        event.preventDefault(); prepareCall();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [number, onNumberChange, open, calling, prepareCall]);
  const submitCall = async () => {
    if (callLock.current || !enabled) return;
    if (!/^[0-9]{1,20}$/.test(extension)) { setCallError("داخلی معتبر وارد کنید."); return; }
    if (status?.extensions.length && !status.extensions.includes(extension)) { setCallError("داخلی مجاز را انتخاب کنید."); return; }
    callLock.current = true; setCalling(true); setCallError("");
    try {
      const response = await apiPost<{ success: boolean; queued: boolean; message: string }>("/voip/call", { extension, destination: number });
      if (!response.success || !response.queued) throw new Error(response.message || "درخواست تماس پذیرفته نشد.");
      setNotice(response.message || "درخواست تماس ثبت شد؛ ابتدا داخلی شما زنگ می‌خورد."); setOpen(false);
    } catch (e) { setCallError(e instanceof Error ? e.message : "برقراری تماس ناموفق بود."); }
    finally { callLock.current = false; setCalling(false); }
  };
  const connectionLabel = !current ? "در حال بررسی…" : current.error ? "خطا در دریافت وضعیت" : enabled ? status?.lastConnectionStatus === "connected" ? "متصل" : "آماده تماس" : status?.configured ? "غیرفعال" : "تنظیم نشده";

  return <section className="surface-card !p-0 overflow-hidden min-w-0" aria-label="شماره‌گیر تماس">
    <header className="p-4 border-b u-border-color-border-subtle flex items-start justify-between gap-2">
      <div><h2 className="font-display font-bold text-[14px]">شماره‌گیر</h2><p className="text-[11px] mt-1 u-color-text-tertiary">{enabled ? status?.name || "تماس از داخلی شما" : "تماس با برنامه تلفن دستگاه"}</p></div>
      <span className={`badge-soft ${enabled ? "badge-success" : "badge-neutral"} shrink-0`}>{connectionLabel}</span>
    </header>
    <div className="p-4">
      {current?.error ? <p role="alert" className="text-[11px] u-color-color-danger-600 mb-2">{current.error}</p> : null}
      {status && !enabled ? <p className="text-[11px] u-color-text-tertiary mb-2">{status.message}</p> : null}
      <div ref={inputRef} dir="ltr" tabIndex={0} role="group" aria-label="شماره مقصد تماس"
        className="h-[76px] w-full flex items-center justify-center border-b u-border-color-border-subtle outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary-600)] rounded-sm px-1">
        <span aria-live="polite" aria-atomic="true" className={`w-full text-center break-all leading-tight font-semibold tracking-wide ${number.length > 18 ? "text-[20px]" : "text-[28px]"}`}>
          {number ? number.replace(/[0-9]/g, digit => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)]) : <span className="text-[13px] font-normal u-color-text-tertiary">شماره تماس</span>}
        </span>
      </div>
      <div dir="ltr" className="grid grid-cols-3 gap-2.5 max-w-[230px] mx-auto my-4">
        {keys.map((key, index) => <button key={key} type="button" aria-label={`رقم ${key}`} disabled={calling} onClick={() => onNumberChange(normalizeDialNumber(number + key))}
          className="mx-auto size-14 rounded-full border u-border-color-border-subtle u-background-surface-sunken flex flex-col items-center justify-center hover:brightness-95 disabled:opacity-50">
          <span className="font-bold text-[21px] leading-6">{/^[0-9]$/.test(key) ? Number(key).toLocaleString("fa-IR") : key}</span><span className="text-[8px] h-3 tracking-widest u-color-text-tertiary">{letters[index]}</span>
        </button>)}
      </div>
      <div className="flex justify-center items-center gap-4">
        <button type="button" className="header-icon-btn !size-10" aria-label="پاک کردن آخرین رقم" disabled={!number || calling} onClick={() => onNumberChange(number.slice(0, -1))}><i className="icon-delete text-[18px]" aria-hidden="true" /></button>
        <button type="button" aria-label={enabled ? "شروع تماس" : "باز کردن برنامه تلفن"} className="btn btn-primary !rounded-full !size-14 !p-0" disabled={!/^[0-9+*#]{2,32}$/.test(number) || calling} onClick={prepareCall}><i className="icon-phone text-[22px]" aria-hidden="true" /></button>
        <button type="button" className="header-icon-btn !size-10" aria-label="تازه‌سازی وضعیت شماره‌گیر" disabled={!current || calling} onClick={() => setRetry(value => value + 1)}><i className="icon-refresh-cw text-[16px]" aria-hidden="true" /></button>
      </div>
      {notice ? <p role="status" className="text-[11px] mt-3 u-color-color-success-600">{notice}</p> : null}
    </div>
    <Modal open={open} onClose={() => { if (!calling) setOpen(false); }} labelledBy="dashboard-call-title" dialogClassName="!max-w-[420px] p-5">
      <h2 id="dashboard-call-title" className="font-bold text-[16px] mb-3">برقراری تماس</h2>
      <p className="text-[12px] mb-4">شماره مقصد: <span dir="ltr" className="inline-block font-semibold">{number}</span></p>
      <label className="block text-[12px]">داخلی شما
        {status?.extensions.length ? <select className="form-select w-full mt-2" value={extension} disabled={calling} onChange={e => setExtension(e.target.value)}>{status.extensions.map(value => <option key={value} value={value}>{value}</option>)}</select>
          : <input type="text" inputMode="numeric" dir="ltr" className="form-control w-full mt-2" maxLength={20} value={extension} disabled={calling} onChange={e => setExtension(normalizeDialNumber(e.target.value).replace(/\D/g, "").slice(0, 20))} />}
      </label>
      <p className="text-[11px] mt-3 u-color-text-tertiary">ابتدا داخلی شما زنگ می‌خورد؛ پس از پاسخ، شماره مقصد گرفته می‌شود.</p>
      {callError ? <p role="alert" className="text-[12px] mt-3 u-color-color-danger-600">{callError}</p> : null}
      <div className="flex gap-2 mt-5"><button type="button" className="btn btn-primary" disabled={calling || !extension} onClick={() => void submitCall()}>{calling ? "در حال ثبت درخواست…" : "برقراری تماس"}</button><button type="button" className="btn btn-outline" disabled={calling} onClick={() => setOpen(false)}>انصراف</button></div>
    </Modal>
  </section>;
}
