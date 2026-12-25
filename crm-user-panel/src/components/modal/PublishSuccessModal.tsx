import { useId } from "react";
import { Link } from "react-router-dom";
import Modal from "./Modal";

interface PublishSuccessModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  message: string;
  viewLabel: string;
  viewTo: string;
  addAnotherLabel: string;
  addAnotherTo: string;
  onAddAnother?: () => void;
  addAnotherFirst?: boolean;
}

const PublishSuccessModal = ({
  open,
  onClose,
  title,
  message,
  viewLabel,
  viewTo,
  addAnotherLabel,
  addAnotherTo,
  onAddAnother,
  addAnotherFirst = false,
}: PublishSuccessModalProps) => {
  const id = useId();
  const viewAction = (
    <Link to={viewTo} onClick={onClose} className="btn btn-outline !text-[12.5px] flex-1 justify-center">
      {viewLabel}
    </Link>
  );
  const addAnotherAction = onAddAnother ? (
    <button type="button" onClick={onAddAnother} className="btn btn-primary !text-[12.5px] flex-1 justify-center">
      {addAnotherLabel}
    </button>
  ) : (
    <Link to={addAnotherTo} onClick={onClose} className="btn btn-primary !text-[12.5px] flex-1 justify-center">
      {addAnotherLabel}
    </Link>
  );
  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy={id}
      dialogClassName="!max-w-[380px] p-6 flex flex-col items-center text-center"
    >
      <span className="grid place-items-center size-14 rounded-full mb-3 badge-solid-success u-box-shadow-0-4px-14px-2px-color-mix-in-oklab-color-success-5">
        <i className="icon-check text-[24px]" />
      </span>
      <p id={id} className="font-display font-bold text-[15px]">
        {title}
      </p>
      <p className="text-[12.5px] mt-1.5 u-color-text-tertiary">{message}</p>
      <div className="flex items-center gap-2 w-full mt-5" dir="rtl">
        {addAnotherFirst ? (
          <>
            {addAnotherAction}
            {viewAction}
          </>
        ) : (
          <>
            {viewAction}
            {addAnotherAction}
          </>
        )}
      </div>
    </Modal>
  );
};

export default PublishSuccessModal;
