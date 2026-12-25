import { useId } from "react";
import { Link } from "react-router-dom";
import Modal from "./Modal";

const DIALOG_CLASS = "!max-w-[420px] p-5 text-center";
const ICON_CHIP = "grid place-items-center size-12 rounded-full mx-auto mb-3";
const BUTTON = "btn btn-primary !text-[12.5px] mt-4 w-full justify-center";

interface BaseProps {
  open: boolean;
  onClose: () => void;
  title: string;
  message: string;
  // The icon chip's tint classes.
  iconClassName?: string;
}

// The compact add-form dialogs: an icon chip, an h3, one line of copy, one full-width button.

export const CompactDraftSavedModal = ({
  open,
  onClose,
  title,
  message,
  iconClassName = "bg-success-soft",
}: BaseProps) => {
  const id = useId();
  return (
    <Modal open={open} onClose={onClose} labelledBy={id} dialogClassName={DIALOG_CLASS}>
      <span className={`${ICON_CHIP} ${iconClassName}`}>
        <i className="icon-check text-[20px]" />
      </span>
      <h3 id={id} className="font-display font-bold text-[15px]">
        {title}
      </h3>
      <p className="text-[12.5px] mt-1.5 text-tertiary">{message}</p>
      <button type="button" className={BUTTON} onClick={onClose}>
        ادامه
      </button>
    </Modal>
  );
};

interface SuccessProps extends BaseProps {
  linkLabel: string;
  linkTo: string;
}

export const CompactSuccessModal = ({
  open,
  onClose,
  title,
  message,
  linkLabel,
  linkTo,
  iconClassName = "bg-success-soft",
}: SuccessProps) => {
  const id = useId();
  return (
    <Modal open={open} onClose={onClose} labelledBy={id} dialogClassName={DIALOG_CLASS}>
      <span className={`${ICON_CHIP} ${iconClassName}`}>
        <i className="icon-check-circle-2 text-[20px]" />
      </span>
      <h3 id={id} className="font-display font-bold text-[15px]">
        {title}
      </h3>
      <p className="text-[12.5px] mt-1.5 text-tertiary">{message}</p>
      <Link to={linkTo} className={BUTTON}>
        {linkLabel}
      </Link>
    </Modal>
  );
};

export const CompactValidationModal = ({
  open,
  onClose,
  title,
  message,
  iconClassName = "bg-danger-soft",
}: BaseProps) => {
  const id = useId();
  return (
    <Modal open={open} onClose={onClose} labelledBy={id} dialogClassName={DIALOG_CLASS}>
      <span className={`${ICON_CHIP} ${iconClassName}`}>
        <i className="icon-triangle-alert text-[20px]" />
      </span>
      <h3 id={id} className="font-display font-bold text-[15px]">
        {title}
      </h3>
      <p className="text-[12.5px] mt-1.5 text-tertiary">{message}</p>
      <button type="button" className={BUTTON} onClick={onClose}>
        متوجه شدم
      </button>
    </Modal>
  );
};
