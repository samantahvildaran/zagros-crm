import { useId } from "react";
import Modal from "../../../components/modal/Modal";

interface DeleteEntryModalProps {
  open: boolean;
  onClose: () => void;
}

export const DeleteEntryModal = ({ open, onClose }: DeleteEntryModalProps) => {
  const id = useId();
  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy={id}
      dialogClassName="!max-w-[380px] p-6 flex flex-col items-center text-center"
    >
      <span className="grid place-items-center size-12 rounded-full mb-3 badge-solid-danger">
        <i className="icon-triangle-alert text-[20px]" />
      </span>
      <p id={id} className="font-display font-bold text-[15px]">
        Delete this entry?
      </p>
      <p className="text-[12.5px] mt-1.5 u-color-text-tertiary">
        The chatbot will stop using this entry to answer conversations. This
        action cannot be undone.
      </p>
      <div className="flex items-center gap-2 w-full mt-5">
        <button
          type="button"
          className="btn btn-outline !text-[12.5px] flex-1"
          onClick={onClose}
        >
          Keep Entry
        </button>
        <button
          type="button"
          className="btn !text-[12.5px] flex-1 justify-center text-white u-background-color-danger-600"
          onClick={onClose}
        >
          Delete Entry
        </button>
      </div>
    </Modal>
  );
};

export default DeleteEntryModal;
