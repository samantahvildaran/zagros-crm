import { useId, useState } from "react";
import { Link } from "react-router-dom";
import Modal from "../../../components/modal/Modal";

export type Notice = {
  // The icon circle's colour classes and the icon.
  tone: string;
  icon: string;
  title: string;
  message: string;
  // The single button: a link when `to` is set, otherwise it closes the dialog.
  action: { label: string; to?: string };
};

interface NoticeModalProps {
  notice: Notice | null;
  onClose: () => void;
  // Colour class of the message ("text-tertiary" or "u-color-text-tertiary").
  messageClassName?: string;
}

// The add forms' one-button dialogs (draft saved, created, missing fields). Pass null to close.
const NoticeModal = ({ notice, onClose, messageClassName = "u-color-text-tertiary" }: NoticeModalProps) => {
  const id = useId();
  // Keep the last notice on screen while the dialog fades out.
  const [shown, setShown] = useState(notice);
  if (notice && notice !== shown) setShown(notice);
  const button = "btn btn-primary !text-[12.5px] mt-4 w-full justify-center";

  return (
    <Modal open={!!notice} onClose={onClose} labelledBy={id} dialogClassName="!max-w-[420px] p-5 text-center">
      <span className={`grid place-items-center size-12 rounded-full mx-auto mb-3 ${shown?.tone ?? ""}`}>
        <i className={`${shown?.icon ?? ""} text-[20px]`} />
      </span>
      <h3 id={id} className="font-display font-bold text-[15px]">
        {shown?.title}
      </h3>
      <p className={`text-[12.5px] mt-1.5 ${messageClassName}`}>{shown?.message}</p>
      {shown?.action.to ? (
        <Link to={shown.action.to} className={button}>
          {shown.action.label}
        </Link>
      ) : (
        <button type="button" className={button} onClick={onClose}>
          {shown?.action.label}
        </button>
      )}
    </Modal>
  );
};

export default NoticeModal;
