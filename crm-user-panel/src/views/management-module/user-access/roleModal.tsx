import { useId, useState } from "react";
import { Link } from "react-router-dom";
import Modal from "../../../components/modal/Modal";
import { all_routes } from "../../../routes/all_routes";
import type { Role } from "./rolesData";

interface RoleModalProps {
  role: Role | null;
  onClose: () => void;
}

// The role card's detail dialog. Open by passing a role, close with null.
const RoleModal = ({ role, onClose }: RoleModalProps) => {
  const id = useId();
  // Keep the last role on screen while the dialog fades out.
  const [shown, setShown] = useState(role);
  if (role && role !== shown) setShown(role);

  return (
    <Modal
      open={!!role}
      onClose={onClose}
      labelledBy={id}
      dialogClassName="!max-w-[440px] p-5"
    >
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex items-center gap-3">
          <span className={`icon-chip size-10 ${shown?.chip ?? ""}`}>
            <i className={`${shown?.icon ?? ""} text-[17px]`} />
          </span>
          <div>
            <p id={id} className="font-display font-bold text-[15px]">
              {shown?.name}
            </p>
            <span
              className={`badge-soft !text-[10.5px] ${
                shown?.badge === "System" ? "badge-neutral" : "badge-primary"
              }`}
            >
              {shown?.badge}
            </span>
          </div>
        </div>
        <button
          type="button"
          className="header-icon-btn"
          onClick={onClose}
          aria-label="بستن"
        >
          <i className="icon-x text-[16px]" />
        </button>
      </div>
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="surface-card !p-3">
          <p className="text-[10.5px] u-color-text-tertiary">Users Assigned</p>
          <p className="text-[17px] font-display font-bold mt-0.5">
            {shown?.users}
          </p>
        </div>
        <div className="surface-card !p-3">
          <p className="text-[10.5px] u-color-text-tertiary">مجوزها</p>
          <p className="text-[17px] font-display font-bold mt-0.5">
            {shown?.perms}
          </p>
        </div>
      </div>
      <p className="text-[10.5px] font-semibold uppercase tracking-wide mb-2 u-color-text-tertiary">
        Key Permissions
      </p>
      <div className="flex flex-wrap gap-1.5 mb-4">
        {shown?.permList.split(",").map((permission) => (
          <span
            key={permission}
            className="badge-soft badge-neutral !text-[11px]"
          >
            {permission.trim()}
          </span>
        ))}
      </div>
      <div className="flex items-center justify-between pt-3 border-t u-border-color-border-subtle">
        <span className="text-[11px] u-color-text-tertiary">
          {shown?.edited}
        </span>
        <div className="flex items-center gap-2">
          <Link
            to={all_routes.roleAdd}
            className="btn btn-outline !text-[12px] !py-1.5"
          >
            <i className="icon-pencil text-[12px]" />
            Edit Role
          </Link>
          <button
            type="button"
            className="btn btn-primary !text-[12px] !py-1.5"
            onClick={onClose}
          >
            انجام‌شده
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default RoleModal;
