import { useId } from "react";
import Modal from "./Modal";

interface ValidationErrorModalProps {
  open: boolean;
  onClose: () => void;
  message: string;
  title?: string;
}

const ValidationErrorModal = ({
  open,
  onClose,
  message,
  title = "Missing required fields",
}: ValidationErrorModalProps) => {
  const id = useId();
  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy={id}
      dialogClassName="!max-w-[380px] p-6 flex flex-col items-center text-center"
    >
      <span className="grid place-items-center size-14 rounded-full mb-3 badge-solid-danger">
        <i className="icon-alert-triangle text-[22px]" />
      </span>
      <p id={id} className="font-display font-bold text-[15px]">
        {title}
      </p>
      <p className="text-[12.5px] mt-1.5 u-color-text-tertiary">{message}</p>
      <button
        type="button"
        className="btn btn-primary !text-[12.5px] w-full mt-5"
        onClick={onClose}
      >
        متوجه شدم
      </button>
    </Modal>
  );
};

export default ValidationErrorModal;
