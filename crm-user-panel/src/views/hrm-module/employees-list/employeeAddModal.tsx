import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";
import Modal from "../../../components/modal/Modal";

interface DialogProps {
  open: boolean;
  onClose: () => void;
}

export const EmployeeDraftSavedModal = ({ open, onClose }: DialogProps) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[380px] p-5 text-center">
      <div className="size-12 rounded-full grid place-items-center mx-auto u-background-color-info-100_color-color-info-600">
        <i className="icon-save text-[20px]" />
      </div>
      <h2 className="font-display font-bold text-[15px] mt-3">
        پیش‌نویس ذخیره شد
      </h2>
      <p className="text-[12.5px] mt-1 u-color-text-tertiary">
        You can resume onboarding this employee anytime from Drafts.
      </p>
      <button
        type="button"
        className="btn btn-primary !text-[12.5px] w-full mt-4"
        onClick={onClose}
      >
        باشه
      </button>
  </Modal>
);

export const EmployeeCreatedModal = ({ open, onClose }: DialogProps) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[380px] p-5 text-center">
      <div className="size-12 rounded-full grid place-items-center mx-auto u-background-color-success-100_color-color-success-600">
        <i className="icon-check-circle text-[20px]" />
      </div>
      <h2 className="font-display font-bold text-[15px] mt-3">
        Employee Added
      </h2>
      <p className="text-[12.5px] mt-1 u-color-text-tertiary">
        The new team member has been onboarded successfully.
      </p>
      <Link
        to={all_routes.employeesList}
        className="btn btn-primary !text-[12.5px] w-full mt-4"
      >
        Go to Employees
      </Link>
  </Modal>
);
