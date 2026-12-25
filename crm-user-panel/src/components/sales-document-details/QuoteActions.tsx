import { useId, useState } from "react";
import { Link } from "react-router-dom";
import { apiDelete, apiPatch } from "../../core/api/apiClient";
import Modal from "../modal/Modal";
import ConfirmDeleteModal from "../modal/ConfirmDeleteModal";
import { canReviseQuote } from "../../utils/quoteWorkflow";

export default function QuoteActions({ id, status, archivedAt, canArchive = false, onDeleted, onArchiveChanged, menu = false, onError }: { id: number; status?: string; archivedAt?: string | null; canArchive?: boolean; onDeleted: () => void; onArchiveChanged?: () => void; menu?: boolean; onError?: (message: string) => void }) {
  const titleId = useId();
  const [archiveConfirm, setArchiveConfirm] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const revisable = !archivedAt && canReviseQuote(status);
  if (!revisable && !archivedAt && !canArchive) return null;
  const archive = async () => {
    if (busy) return;
    setBusy(true); setError(""); onError?.("");
    try {
      await apiPatch(`/sales/quotes/${id}/${archivedAt ? "restore" : "archive"}`, {});
      setArchiveConfirm(false); (onArchiveChanged || onDeleted)();
    } catch (reason) {
      const message = reason instanceof Error ? reason.message : "تغییر بایگانی ناموفق بود.";
      setError(message); onError?.(message);
    } finally { setBusy(false); }
  };
  const remove = async () => {
    if (busy) return;
    setBusy(true); setError(""); onError?.("");
    try { await apiDelete(`/sales/quotes/${id}`); onDeleted(); }
    catch (reason) { const message = reason instanceof Error ? reason.message : "حذف پیش‌فاکتور ناموفق بود."; setError(message); onError?.(message); }
    finally { setBusy(false); }
  };
  const actionClass = menu ? "flex w-full items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]" : "btn btn-outline !text-[11.5px]";
  return <div data-document-control className={menu ? "space-y-0.5" : "flex flex-wrap gap-2 items-center"}>
    {revisable ? <><Link to={`/quotation-edit/${id}`} className={actionClass}>{menu ? <i aria-hidden="true" className="icon-pencil text-[13px]" /> : null}ویرایش و ارسال</Link>
    <button type="button" disabled={busy} className={`${actionClass} u-color-color-danger-600`} onClick={() => setConfirm(true)}>{menu ? <i aria-hidden="true" className="icon-trash-2 text-[13px]" /> : null}{busy ? "در حال حذف…" : "حذف"}</button></> : null}
    {archivedAt || canArchive ? <button type="button" disabled={busy} className={actionClass} onClick={() => { setError(""); setArchiveConfirm(true); }}>
      <i aria-hidden="true" className={`${archivedAt ? "icon-archive-restore" : "icon-archive"} text-[13px]`} />
      {archivedAt ? "بازگردانی از بایگانی" : "بایگانی"}
    </button> : null}
    <Modal open={archiveConfirm} onClose={() => { if (!busy) setArchiveConfirm(false); }} labelledBy={titleId} dialogClassName="!max-w-[400px] p-6" >
      <h2 id={titleId} className="font-display font-bold text-[15px]">{archivedAt ? "بازگردانی پیش‌فاکتور" : "بایگانی پیش‌فاکتور"}</h2>
      <p className="mt-2 text-[12.5px] u-color-text-tertiary">{archivedAt ? "پیش‌فاکتور با وضعیت قبلی به لیست فعال بازگردد؟" : "پیش‌فاکتور به بایگانی منتقل شود؟ اطلاعات و وضعیت تأیید آن حفظ می‌شود."}</p>
      {error ? <p role="alert" className="mt-2 text-[12px] u-color-color-danger-600">{error}</p> : null}
      <div className="flex gap-3 mt-5">
        <button type="button" disabled={busy} className="btn btn-primary" onClick={() => void archive()}>{busy ? "در حال ذخیره…" : archivedAt ? "بازگردانی" : "بایگانی"}</button>
        <button type="button" disabled={busy} className="btn btn-outline" onClick={() => setArchiveConfirm(false)}>انصراف</button>
      </div>
    </Modal>
    {error ? <p role="alert" className="text-[12px] u-color-color-danger-600">{error}</p> : null}
    <ConfirmDeleteModal request={confirm ? { title: "حذف پیش‌فاکتور؟", message: "این پیش‌فاکتور حذف خواهد شد.", onConfirm: () => void remove() } : null} onClose={() => setConfirm(false)} />
  </div>;
}
