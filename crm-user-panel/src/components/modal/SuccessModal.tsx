import { useId, useState } from "react";
import Modal from "./Modal";

export type SuccessNotice = {
  title: string;
  message: string;
};

interface SuccessModalProps {
  notice: SuccessNotice | null;
  onClose: () => void;
  iconShadow?: boolean;
}

/** Open it by passing a notice; pass null to close. */
const SuccessModal = ({ notice: currentNotice, onClose, iconShadow = true }: SuccessModalProps) => {
  const titleId = useId();
  // Keep the last notice on screen while the modal fades out.
  const [notice, setNotice] = useState(currentNotice);
  if (currentNotice && currentNotice !== notice) setNotice(currentNotice);

  return (
    <Modal
      open={!!currentNotice}
      onClose={onClose}
      labelledBy={titleId}
      dialogClassName="!max-w-[360px] p-6 flex flex-col items-center text-center"
    >
      <span
        className={`grid place-items-center size-14 rounded-full mb-3 badge-solid-success${
          iconShadow ? " u-box-shadow-0-4px-14px-2px-color-mix-in-oklab-color-success-5" : ""
        }`}
      >
        <i className="icon-check text-[24px]" />
      </span>
      <p id={titleId} className="font-display font-bold text-[15px]">
        {notice?.title ?? "Done"}
      </p>
      <p className="text-[12.5px] mt-1.5 u-color-text-tertiary">{notice?.message}</p>
      <button type="button" className="btn btn-primary w-full justify-center !text-[12.5px] mt-5" onClick={onClose}>
        باشه
      </button>
    </Modal>
  );
};

export default SuccessModal;
