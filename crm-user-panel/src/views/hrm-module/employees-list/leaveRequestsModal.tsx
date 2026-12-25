import { useId, useState } from "react";
import FilterDrawer from "../../../components/filter-drawer/FilterDrawer";
import type { FilterDrawerState } from "../../../components/filter-drawer/useFilterDrawer";
import Modal from "../../../components/modal/Modal";
import { LEAVE_FILTERS } from "./leaveRequestsFilters";

const SECTION_TITLE =
  "flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wide mb-2.5 u-color-text-tertiary";
const CHECK_LABEL =
  "flex items-center gap-2 text-[12.5px] font-medium p-2 rounded-lg cursor-pointer u-background-surface-sunken";
const CHECK_INPUT =
  "filter-check size-4 rounded u-accent-color-color-primary-600";

interface LeaveFilterDrawerProps {
  open: boolean;
  onClose: () => void;
  filters: FilterDrawerState;
  resultCount: number;
}

export const LeaveFilterDrawer = ({
  open,
  onClose,
  filters,
  resultCount,
}: LeaveFilterDrawerProps) => {
  // The template leaves this pair out of its filter toolkit (it is not a
  // `.range-slider`), so it does not feed the chips or the active count.
  const [min, setMin] = useState(1);
  const [max, setMax] = useState(60);

  return (
    <FilterDrawer
      open={open}
      onClose={onClose}
      filters={filters}
      resultCount={resultCount}
      showChips={false}
    >
      <div className="surface-card p-3.5">
        <p className={SECTION_TITLE}>
          <i className="icon-toggle-right text-[12px]" />
          وضعیت
        </p>
        <div className="grid grid-cols-2 gap-2">
          {LEAVE_FILTERS.checks.Status.options.map((status) => (
            <label key={status} className={CHECK_LABEL}>
              <input
                type="checkbox"
                className={CHECK_INPUT}
                checked={filters.isChecked("Status", status)}
                onChange={() => filters.toggleCheck("Status", status)}
              />
              {status}
            </label>
          ))}
        </div>
      </div>
      <div className="surface-card p-3.5">
        <p className={SECTION_TITLE}>
          <i className="icon-list-tree text-[12px]" />
          نوع مرخصی
        </p>
        <div className="grid grid-cols-2 gap-2">
          {LEAVE_FILTERS.checks["Leave Type"].options.map((type) => (
            <label key={type} className={CHECK_LABEL}>
              <input
                type="checkbox"
                className={CHECK_INPUT}
                checked={filters.isChecked("Leave Type", type)}
                onChange={() => filters.toggleCheck("Leave Type", type)}
              />
              {type}
            </label>
          ))}
        </div>
      </div>
      <div className="surface-card p-3.5">
        <p className={SECTION_TITLE}>
          <i className="icon-calendar-days text-[12px]" />
          Days Requested
        </p>
        <div className="flex items-center gap-2">
          <input
            type="number"
            min={1}
            max={60}
            aria-label="Minimum days requested"
            className="w-full field-control"
            value={min}
            onChange={(event) => setMin(Number(event.target.value) || 0)}
          />
          <span className="text-[12px] u-color-text-tertiary">to</span>
          <input
            type="number"
            min={1}
            max={60}
            aria-label="Maximum days requested"
            className="w-full field-control"
            value={max}
            onChange={(event) => setMax(Number(event.target.value) || 0)}
          />
        </div>
      </div>
    </FilterDrawer>
  );
};

export type LeaveAction = { approve: boolean; name: string };

interface LeaveActionModalProps {
  action: LeaveAction | null;
  onClose: () => void;
  onConfirm: (action: LeaveAction) => void;
}

/** One dialog retargeted between Approve and Reject, as §leave-requests-list.js does. */
export const LeaveActionModal = ({
  action,
  onClose,
  onConfirm,
}: LeaveActionModalProps) => {
  const id = useId();
  // Keep the last action on screen while the dialog fades out.
  const [shown, setShown] = useState(action);
  if (action && action !== shown) setShown(action);
  const approve = shown?.approve ?? true;

  return (
    <Modal
      open={!!action}
      onClose={onClose}
      labelledBy={id}
      dialogClassName="!max-w-[360px] p-6 flex flex-col items-center text-center"
    >
      <span
        className="grid place-items-center size-11 rounded-full mb-4"
        style={{
          background: approve
            ? "var(--color-success-100)"
            : "var(--color-danger-100)",
          color: approve
            ? "var(--color-success-700)"
            : "var(--color-danger-700)",
        }}
      >
        <i className={`${approve ? "icon-check" : "icon-x"} text-[18px]`} />
      </span>
      <p id={id} className="font-display font-bold text-[15px] mb-1">
        {approve ? "Approve leave request?" : "Reject leave request?"}
      </p>
      <p className="text-[12.5px] mb-4 u-color-text-tertiary">
        {approve
          ? `${shown?.name}'s leave request will be approved and marked accordingly.`
          : `${shown?.name}'s leave request will be rejected.`}
      </p>
      <div className="flex items-center gap-2 w-full">
        <button
          type="button"
          className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto"
          onClick={onClose}
        >
          انصراف
        </button>
        <button
          type="button"
          className="btn !text-[12.5px] flex-1"
          style={{
            background: approve
              ? "var(--color-success-600)"
              : "var(--color-danger-600)",
            color: "#fff",
          }}
          onClick={() => action && onConfirm(action)}
        >
          {approve ? "Approve" : "Reject"}
        </button>
      </div>
    </Modal>
  );
};
