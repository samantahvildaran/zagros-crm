import { useId } from "react";
import { Link } from "react-router-dom";
import Modal from "./Modal";

interface DraftSavedModalProps {
  open: boolean;
  onClose: () => void;
  message: string;
  // The primary button's link back to the list ("Go to Orders").
  goLabel: string;
  goTo: string;
  // The icon chip's classes (the pages style it differently).
  iconClassName?: string;
}

// The add forms' "Draft saved" dialog.
const DraftSavedModal = ({
  open,
  onClose,
  message,
  goLabel,
  goTo,
  iconClassName = "badge-solid-primary",
}: DraftSavedModalProps) => {
  const id = useId();
  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy={id}
      dialogClassName="!max-w-[360px] p-6 flex flex-col items-center text-center"
    >
      <span className={`grid place-items-center size-11 rounded-full mb-4 ${iconClassName}`}>
        <i className="icon-save text-[18px]" />
      </span>
      <p id={id} className="font-display font-bold text-[15px]">
        Draft saved
      </p>
      <p className="text-[12.5px] mt-1.5 u-color-text-tertiary">{message}</p>
      <div className="flex items-center gap-2 w-full mt-5">
        <button type="button" className="btn btn-outline !text-[12.5px] flex-1" onClick={onClose}>
          Keep Editing
        </button>
        <Link to={goTo} className="btn btn-primary !text-[12.5px] flex-1 justify-center">
          {goLabel}
        </Link>
      </div>
    </Modal>
  );
};

export default DraftSavedModal;
