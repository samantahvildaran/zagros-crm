import ConfirmDeleteModal, { type DeleteRequest } from "../../../components/modal/ConfirmDeleteModal";

type EmailModalProps = {
  // Message of the bulk-action toast; null hides it.
  toast: string | null;
  deleteRequest: DeleteRequest | null;
  onDeleteClose: () => void;
};

const EmailModal = ({ toast, deleteRequest, onDeleteClose }: EmailModalProps) => (
  <>
    {/* ============ Bulk action toast ============ */}
    <div
      id="emailToast"
      role="status"
      aria-live="polite"
      className={`${toast ? "" : "hidden "}fixed bottom-5 left-1/2 -translate-x-1/2 z-[60] px-4 py-2.5 rounded-lg text-[12.5px] font-semibold u-background-surface-elevated-1f2421_color-fff_box-shadow-0-8p`}
    >
      {toast}
    </div>
    {/* ============ Delete Email Confirmation Modal ============ */}
    <ConfirmDeleteModal request={deleteRequest} onClose={onDeleteClose} />
  </>
);

export default EmailModal;
