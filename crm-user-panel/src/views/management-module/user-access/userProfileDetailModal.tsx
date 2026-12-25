import { useId } from "react";
import Modal from "../../../components/modal/Modal";
import Select from "../../../components/select/Select";

interface DialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export const EditRoleModal = ({ open, onClose, onConfirm }: DialogProps) => {
  const id = useId();
  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy={id}
      dialogClassName="!max-w-[400px] p-5"
    >
      <div className="flex items-center justify-between mb-4">
        <h2 id={id} className="font-display font-bold text-[15px]">
          Edit Role &amp; Access
        </h2>
        <button
          type="button"
          className="header-icon-btn"
          onClick={onClose}
          aria-label="بستن"
        >
          <i className="icon-x text-[16px]" />
        </button>
      </div>
      <div className="space-y-3">
        <div>
          <label
            className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary"
            htmlFor="useraccess_editRole_role"
          >
            Primary Role
          </label>
          <Select
            inputId="useraccess_editRole_role"
            options={[
              { value: "Finance Manager", label: "Finance Manager" },
              { value: "Finance Analyst", label: "Finance Analyst" },
              { value: "Accounts Payable", label: "Accounts Payable" },
              { value: "Administrator", label: "Administrator" },
            ]}
            defaultValue="Finance Manager"
          />
        </div>
        <div>
          <label
            className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary"
            htmlFor="useraccess_editRole_department"
          >
            واحد
          </label>
          <Select
            inputId="useraccess_editRole_department"
            options={[
              { value: "Finance", label: "Finance" },
              { value: "Operations", label: "Operations" },
              { value: "Human Resources", label: "Human Resources" },
              { value: "Engineering", label: "Engineering" },
            ]}
            defaultValue="Finance"
          />
        </div>
        <label className="flex items-center gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            defaultChecked
            className="size-4 rounded u-accent-color-color-primary-600"
          />
          <span className="text-[12.5px] font-medium">
            Allow invoice approval
          </span>
        </label>
        <label className="flex items-center gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            defaultChecked
            className="size-4 rounded u-accent-color-color-primary-600"
          />
          <span className="text-[12.5px] font-medium">
            Allow transfer approval
          </span>
        </label>
      </div>
      <div className="flex items-center gap-2 w-full mt-5">
        <button
          type="button"
          className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto"
          onClick={onClose}
        >
          انصراف
        </button>
        <button
          type="button"
          className="btn btn-primary !text-[12.5px] flex-1"
          onClick={onConfirm}
        >
          <i className="icon-check text-[13px]" />
          ذخیره تغییرات
        </button>
      </div>
    </Modal>
  );
};

export const RevokeSessionModal = ({
  open,
  onClose,
  onConfirm,
}: DialogProps) => {
  const id = useId();
  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy={id}
      dialogClassName="!max-w-[380px] p-6 flex flex-col items-center text-center"
    >
      <span className="grid place-items-center size-12 rounded-full mb-3 badge-solid-warning">
        <i className="icon-monitor-smartphone text-[20px]" />
      </span>
      <p id={id} className="font-display font-bold text-[15px]">
        Revoke this session?
      </p>
      <p className="text-[12.5px] mt-1.5 u-color-text-tertiary">
        Sofia Reyes will be signed out of iPhone 15 Pro immediately and will
        need to sign in again.
      </p>
      <div className="flex items-center gap-2 w-full mt-5">
        <button
          type="button"
          className="btn btn-outline !text-[12.5px] flex-1"
          onClick={onClose}
        >
          Keep Session
        </button>
        <button
          type="button"
          className="btn !text-[12.5px] flex-1 justify-center text-white u-background-color-warning-600"
          onClick={onConfirm}
        >
          لغو دسترسی
        </button>
      </div>
    </Modal>
  );
};

export const SuspendAccountModal = ({
  open,
  onClose,
  onConfirm,
}: DialogProps) => {
  const id = useId();
  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy={id}
      dialogClassName="!max-w-[380px] p-6 flex flex-col items-center text-center"
    >
      <span className="grid place-items-center size-12 rounded-full mb-3 badge-solid-warning">
        <i className="icon-ban text-[20px]" />
      </span>
      <p id={id} className="font-display font-bold text-[15px]">
        Suspend this account?
      </p>
      <p className="text-[12.5px] mt-1.5 u-color-text-tertiary">
        Sofia Reyes will lose access immediately. All active sessions will be
        revoked. This can be reversed later.
      </p>
      <div className="flex items-center gap-2 w-full mt-5">
        <button
          type="button"
          className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto"
          onClick={onClose}
        >
          انصراف
        </button>
        <button
          type="button"
          className="btn !text-[12.5px] flex-1 justify-center text-white u-background-color-warning-600"
          onClick={onConfirm}
        >
          Suspend
        </button>
      </div>
    </Modal>
  );
};

export const DeleteUserModal = ({ open, onClose, onConfirm }: DialogProps) => {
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
        Delete this user?
      </p>
      <p className="text-[12.5px] mt-1.5 u-color-text-tertiary">
        This will permanently remove Sofia Reyes and revoke all access,
        sessions, and API tokens. This action cannot be undone.
      </p>
      <div className="flex items-center gap-2 w-full mt-5">
        <button
          type="button"
          className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto"
          onClick={onClose}
        >
          انصراف
        </button>
        <button
          type="button"
          className="btn !text-[12.5px] flex-1 justify-center text-white u-background-color-danger-600"
          onClick={onConfirm}
        >
          Delete User
        </button>
      </div>
    </Modal>
  );
};
