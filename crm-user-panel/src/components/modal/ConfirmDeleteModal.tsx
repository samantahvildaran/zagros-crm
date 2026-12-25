import { useId, useState } from "react";
import Modal from "./Modal";

export type DeleteRequest = {
  title?: string;
  message?: string;
  // Runs when the user confirms, before the modal closes.
  onConfirm: () => void | Promise<void>;
};

interface ConfirmDeleteModalProps {
  request: DeleteRequest | null;
  onClose: () => void;
}

/** Open it by passing a request; pass null to close. */
const ConfirmDeleteModal = ({ request: currentRequest, onClose }: ConfirmDeleteModalProps) => {
  const titleId = useId();
  // Keep the last copy on screen while the modal fades out.
  const [request, setRequest] = useState(currentRequest);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  if (currentRequest && currentRequest !== request) { setRequest(currentRequest); setError(""); }
  const confirm = async () => {
    if (!currentRequest || busy) return;
    setBusy(true);
    setError("");
    try { await currentRequest.onConfirm(); onClose(); }
    catch (reason) { setError(reason instanceof Error ? reason.message : "عملیات حذف انجام نشد. دوباره تلاش کنید."); }
    finally { setBusy(false); }
  };

  return (
    <Modal
      open={!!currentRequest}
      onClose={onClose}
      labelledBy={titleId}
      dialogClassName="!max-w-[360px] p-6 flex flex-col items-center text-center"
    >
      <span className="grid place-items-center size-14 rounded-full mb-3 bg-[color-mix(in_oklab,var(--color-danger-500)_15%,transparent)] text-[var(--color-danger-600)]">
        <i className="icon-trash-2 text-[22px]" />
      </span>
      <p id={titleId} className="font-display font-bold text-[15px]">
        {request?.title ?? "Delete Item?"}
      </p>
      <p className="text-[12.5px] mt-1.5 u-color-text-tertiary">
        {request?.message ?? "This action cannot be undone."}
      </p>
      {error ? <p role="alert" className="w-full mt-3 text-[12px] u-color-color-danger-600">{error}</p> : null}
      <div className="flex items-center gap-3 w-full mt-5">
        <button type="button" className="btn btn-outline w-full justify-center !text-[12.5px] order-last ms-auto" onClick={onClose} disabled={busy}>
          انصراف
        </button>
        <button type="button" className="btn btn-danger w-full justify-center !text-[12.5px]" onClick={() => void confirm()} disabled={busy}>
          {busy ? "در حال انجام…" : "حذف"}
        </button>
      </div>
    </Modal>
  );
};

export default ConfirmDeleteModal;
