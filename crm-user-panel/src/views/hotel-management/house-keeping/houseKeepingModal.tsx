import { useState } from "react";
import { Link } from "react-router-dom";
import Modal from "../../../components/modal/Modal";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";

const toOptions = (values: string[]) => values.map((value) => ({ value, label: value }));

const TASKS = [
  "Room 118 — Discharge Clean",
  "Room 306 — Turndown Service",
  "Room 214 — Standard Clean",
  "Room 402 — Discharge Clean",
  "Room 108 — Restock Minibar",
];
const TASK_OPTIONS = toOptions(TASKS);
const STAFF = ["Maria G.", "Elena V.", "James O.", "Aisha K."];
const STAFF_OPTIONS = toOptions(STAFF);

interface OverlayProps {
  open: boolean;
  onClose: () => void;
}

export const ScheduleModal = ({ open, onClose }: OverlayProps) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[420px] p-5">
    <div className="flex items-center justify-between mb-4">
      <h2 className="font-display font-bold text-[15px]">
        <i className="icon-calendar-days text-[15px] me-1.5" />
        Today's Schedule
      </h2>
      <button
        type="button"
        className="header-icon-btn !size-8"
        onClick={onClose}
        aria-label="بستن"
      >
        <i className="icon-x text-[13px]" />
      </button>
    </div>
    <div className="space-y-2.5 max-h-[300px] overflow-y-auto scroll-thin">
      <div className="flex items-center justify-between p-2.5 rounded-lg u-background-surface-sunken">
        <div className="flex items-center gap-2.5">
          <img
            src="assets/img/avatar/avatar-03.jpg"
            className="size-8 rounded-full"
            alt="Maria G. profile photo"
          />
          <div>
            <p className="font-semibold text-[12.5px]">Maria G.</p>
            <p className="text-[11px] u-color-text-tertiary">
              2nd Floor · Rooms 200–220
            </p>
          </div>
        </div>
        <span className="text-[11px] font-medium u-color-text-tertiary">
          7 AM – 3 PM
        </span>
      </div>
      <div className="flex items-center justify-between p-2.5 rounded-lg u-background-surface-sunken">
        <div className="flex items-center gap-2.5">
          <img
            src="assets/img/avatar/avatar-12.jpg"
            className="size-8 rounded-full"
            alt="Elena V. profile photo"
          />
          <div>
            <p className="font-semibold text-[12.5px]">Elena V.</p>
            <p className="text-[11px] u-color-text-tertiary">
              5th Floor · Rooms 500–520
            </p>
          </div>
        </div>
        <span className="text-[11px] font-medium u-color-text-tertiary">
          7 AM – 3 PM
        </span>
      </div>
      <div className="flex items-center justify-between p-2.5 rounded-lg u-background-surface-sunken">
        <div className="flex items-center gap-2.5">
          <img
            src="assets/img/avatar/avatar-15.jpg"
            className="size-8 rounded-full"
            alt="James O. profile photo"
          />
          <div>
            <p className="font-semibold text-[12.5px]">James O.</p>
            <p className="text-[11px] u-color-text-tertiary">
              3rd Floor · Rooms 300–328
            </p>
          </div>
        </div>
        <span className="text-[11px] font-medium u-color-text-tertiary">
          2 PM – 10 PM
        </span>
      </div>
      <div className="flex items-center justify-between p-2.5 rounded-lg u-background-surface-sunken">
        <div className="flex items-center gap-2.5">
          <img
            src="assets/img/avatar/avatar-08.jpg"
            className="size-8 rounded-full"
            alt="Aisha K. profile photo"
          />
          <div>
            <p className="font-semibold text-[12.5px]">Aisha K.</p>
            <p className="text-[11px] u-color-text-tertiary">
              4th Floor · Rooms 400–420
            </p>
          </div>
        </div>
        <span className="text-[11px] font-medium u-color-text-tertiary">
          7 AM – 3 PM
        </span>
      </div>
    </div>
    <button
      type="button"
      className="btn btn-outline w-full justify-center !text-[12.5px] mt-4"
      onClick={onClose}
    >
      بستن
    </button>
  </Modal>
);

export const StaffAssignmentModal = ({ open, onClose }: OverlayProps) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[420px] p-5">
    <div className="flex items-center justify-between mb-4">
      <h3 className="font-display font-bold text-[15px]">
        <i className="icon-user-check text-[15px] me-1.5" />
        Assign Staff
      </h3>
      <button
        type="button"
        className="header-icon-btn !size-8"
        onClick={onClose}
        aria-label="بستن"
      >
        <i className="icon-x text-[13px]" />
      </button>
    </div>
    <div className="space-y-3.5">
      <div>
        <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 block u-color-text-tertiary">
          Task / Room
        </label>
    <Select aria-label="Task / Room" options={TASK_OPTIONS} defaultValue={TASKS[0]} />
      </div>
      <div>
        <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 block u-color-text-tertiary">
          اختصاص به
        </label>
    <Select aria-label="Assigned To" options={STAFF_OPTIONS} defaultValue={STAFF[0]} />
      </div>
      <div>
        <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 block u-color-text-tertiary">
          Note
        </label>
        <textarea
          rows={2}
          placeholder="Optional instructions…"
          className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle"
          defaultValue={""}
        />
      </div>
    </div>
    <div className="flex items-center gap-2 mt-5">
      <button
        type="button"
        className="btn btn-outline flex-1 justify-center !text-[12.5px] order-last ms-auto"
        onClick={onClose}
      >
        انصراف
      </button>
      <button
        type="button"
        className="btn btn-primary flex-1 justify-center !text-[12.5px]"
        onClick={onClose}
      >
        <i className="icon-check text-[13px]" />
        اختصاص
      </button>
    </div>
  </Modal>
);

export type TaskCreateResult = { created: true; room: string } | { created: false } | null;

// The Add Task form's result dialog: the missing-room warning, or the success message.
export const TaskCreateModal = ({
  result,
  onClose,
}: {
  result: TaskCreateResult;
  onClose: () => void;
}) => {
  // Keep the last result on screen while the dialog fades out.
  const [shown, setShown] = useState(result);
  if (result && result !== shown) setShown(result);
  const ok = shown?.created === true;

  return (
    <Modal
      open={!!result}
      onClose={onClose}
      dialogClassName="!max-w-[380px] p-6 flex flex-col items-center text-center"
    >
      <span
        className="grid place-items-center size-11 rounded-full mb-4"
        style={
          ok
            ? { background: "var(--color-success-100)", color: "var(--color-success-700)" }
            : { background: "var(--color-danger-100)", color: "var(--color-danger-700)" }
        }
      >
        <i className={`${ok ? "icon-check" : "icon-triangle-alert"} text-[18px]`} />
      </span>
      <p className="font-display font-bold text-[15px]">
        {ok ? "Task created" : "Can't create yet"}
      </p>
      <p className="text-[12.5px] mt-1.5 u-color-text-tertiary">
        {shown?.created
          ? `"${shown.room}" has been added to the task board.`
          : "Room / Location is required."}
      </p>
      {ok ? (
        <div className="flex items-center gap-2 w-full mt-5">
          <Link
            to={all_routes.housekeepingTaskBoard}
            className="btn btn-primary !text-[12.5px] flex-1 justify-center"
          >
            Go to Board
          </Link>
        </div>
      ) : (
        <button
          type="button"
          className="btn btn-outline w-full justify-center !text-[12.5px] mt-5"
          onClick={onClose}
        >
          باشه
        </button>
      )}
    </Modal>
  );
};
