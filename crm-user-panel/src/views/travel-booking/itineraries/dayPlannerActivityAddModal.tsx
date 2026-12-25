import { useId } from "react";
import { Link } from "react-router-dom";
import Modal from "../../../components/modal/Modal";
import { all_routes } from "../../../routes/all_routes";

interface DialogProps {
  open: boolean;
  onClose: () => void;
}

const DIALOG_CLASS = "!max-w-[420px] p-5 text-center";

export const ActivityDraftSavedModal = ({ open, onClose }: DialogProps) => {
  const id = useId();
  return (
    <Modal open={open} onClose={onClose} labelledBy={id} dialogClassName={DIALOG_CLASS}>
      <span className="grid place-items-center size-12 rounded-full mx-auto mb-3 u-background-color-success-50_color-color-success-600">
        <i className="icon-check text-[20px]" />
      </span>
      <h3 id={id} className="font-display font-bold text-[15px]">
        پیش‌نویس ذخیره شد
      </h3>
      <p className="text-[12.5px] mt-1.5 u-color-text-tertiary">
        Your activity draft has been saved.
      </p>
      <button
        type="button"
        className="btn btn-primary !text-[12.5px] mt-4 w-full justify-center"
        onClick={onClose}
      >
        ادامه
      </button>
    </Modal>
  );
};

export const ActivityLoggedModal = ({ open, onClose }: DialogProps) => {
  const id = useId();
  return (
    <Modal open={open} onClose={onClose} labelledBy={id} dialogClassName={DIALOG_CLASS}>
      <span className="grid place-items-center size-12 rounded-full mx-auto mb-3 u-background-color-success-50_color-color-success-600">
        <i className="icon-check-circle-2 text-[20px]" />
      </span>
      <h3 id={id} className="font-display font-bold text-[15px]">
        Activity Logged
      </h3>
      <p className="text-[12.5px] mt-1.5 u-color-text-tertiary">
        The activity has been added to the timeline.
      </p>
      <Link
        to={all_routes.dayPlanner}
        className="btn btn-primary !text-[12.5px] mt-4 w-full justify-center"
      >
        Back to Activities
      </Link>
    </Modal>
  );
};

export const SubjectRequiredModal = ({ open, onClose }: DialogProps) => {
  const id = useId();
  return (
    <Modal open={open} onClose={onClose} labelledBy={id} dialogClassName={DIALOG_CLASS}>
      <span className="grid place-items-center size-12 rounded-full mx-auto mb-3 u-background-color-danger-50_color-color-danger-600">
        <i className="icon-triangle-alert text-[20px]" />
      </span>
      <h3 id={id} className="font-display font-bold text-[15px]">
        Subject Required
      </h3>
      <p className="text-[12.5px] mt-1.5 u-color-text-tertiary">
        Please enter a subject before logging this activity.
      </p>
      <button
        type="button"
        className="btn btn-primary !text-[12.5px] mt-4 w-full justify-center"
        onClick={onClose}
      >
        متوجه شدم
      </button>
    </Modal>
  );
};
