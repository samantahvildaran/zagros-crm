import { useId, useState } from "react";
import { Link } from "react-router-dom";
import Modal from "./Modal";

export type PublishResult = { published: true; name: string } | { published: false; errors: string[] };

interface PublishResultModalProps {
  result: PublishResult | null;
  onClose: () => void;
  // "Add Another": starts a fresh form.
  onAddAnother: () => void;
  // Copy: "Product published" / "Can't publish yet"… and the success message for a name.
  successTitle: string;
  successMessage: (name: string) => string;
  failTitle: string;
  failMessage: string;
  // The success step's link back to the list ("View Products").
  viewLabel: string;
  viewTo: string;
  // The second success button ("Add Another", "Log Another").
  addAnotherLabel?: string;
}

// The add forms' publish dialog: the validation errors with Okay, or the success message with View / Add
// Another.
const PublishResultModal = ({
  result,
  onClose,
  onAddAnother,
  successTitle,
  successMessage,
  failTitle,
  failMessage,
  viewLabel,
  viewTo,
  addAnotherLabel = "Add Another",
}: PublishResultModalProps) => {
  const id = useId();
  // Keep the last result on screen while the dialog fades out.
  const [shown, setShown] = useState(result);
  if (result && result !== shown) setShown(result);
  const ok = shown?.published === true;

  return (
    <Modal
      open={!!result}
      onClose={onClose}
      labelledBy={id}
      dialogClassName="!max-w-[380px] p-6 flex flex-col items-center text-center"
    >
      <span
        className="grid place-items-center size-11 rounded-full mb-4"
        style={
          ok
            ? { background: "var(--color-success-100)", color: "var(--color-success-700)" }
            : { background: "var(--color-danger-100)", color: "var(--color-danger-700)" }
        }
      >
        <i className={`${ok ? "icon-check" : "icon-triangle-alert"} text-[18px]`} />
      </span>
      <p id={id} className="font-display font-bold text-[15px]">
        {ok ? successTitle : failTitle}
      </p>
      <p className="text-[12.5px] mt-1.5 u-color-text-tertiary">
        {shown?.published ? successMessage(shown.name) : failMessage}
      </p>
      {shown && !shown.published && (
        <div className="w-full text-start mt-3 space-y-1.5" role="alert">
          {shown.errors.map((error) => (
            <p key={error} className="text-[12px] flex items-center gap-2 u-color-color-danger-600">
              <i className="icon-x text-[11px]" />
              {error}
            </p>
          ))}
        </div>
      )}
      {ok ? (
        <div className="flex items-center gap-2 w-full mt-5">
          <Link to={viewTo} className="btn btn-outline !text-[12.5px] flex-1 justify-center">
            {viewLabel}
          </Link>
          <button type="button" className="btn btn-primary !text-[12.5px] flex-1 justify-center" onClick={onAddAnother}>
            {addAnotherLabel}
          </button>
        </div>
      ) : (
        <button type="button" className="btn btn-primary w-full justify-center !text-[12.5px] mt-5" onClick={onClose}>
          باشه
        </button>
      )}
    </Modal>
  );
};

export default PublishResultModal;
