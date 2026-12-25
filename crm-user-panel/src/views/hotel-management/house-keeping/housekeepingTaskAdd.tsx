import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";
import { TaskCreateModal, type TaskCreateResult } from "./houseKeepingModal";

const toOptions = (values: string[]) => values.map((value) => ({ value, label: value }));
const TASK_TYPE_OPTIONS = toOptions([
  "Standard Clean",
  "Deep Clean",
  "Discharge Clean",
  "Turndown Service",
  "Linen Change",
  "Restock Minibar",
]);
const PRIORITY_OPTIONS = toOptions(["Standard", "Medium", "High"]);
const ASSIGNEE_OPTIONS = toOptions([
  "Unassigned",
  "Maria G.",
  "Elena V.",
  "James O.",
  "Aisha K.",
]);

const HousekeepingTaskAdd = () => {
  const [room, setRoom] = useState("");
  const [result, setResult] = useState<TaskCreateResult>(null);

  const createTask = () =>
    setResult(room.trim() ? { created: true, room: room.trim() } : { created: false });

  return (
    <>
  <Breadcrumb title="خانه‌داری" />
  <main className="p-4 lg:p-6 max-w-full w-full mx-auto">
    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
      <div className="flex items-center gap-3">
        <Link
          to={all_routes.housekeepingTaskBoard}
          className="header-icon-btn"
          aria-label="بازگشت"
        >
          <i className="icon-arrow-left text-[15px]" />
        </Link>
        <div>
          <h1 className="font-display font-bold text-[19px]">New Task</h1>
          <p className="text-[12px] mt-0.5 u-color-text-tertiary">
            Create a new housekeeping task and assign it to staff
          </p>
        </div>
      </div>
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-4 items-start">
      <div className="space-y-4">
        <div className="surface-card p-5">
          <h2 className="font-display font-bold text-[14px] mb-4">
            Task Details
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 block u-color-text-tertiary">
                Room / Location{" "}
                <span className="u-color-color-danger-600">*</span>
              </label>
              <input
                type="text"
                id="taskRoom"
                placeholder="e.g. Room 214"
                className="w-full field-control"
                value={room}
                onChange={(event) => setRoom(event.target.value)}
              />
            </div>
            <div>
              <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 block u-color-text-tertiary">
                Task Type
              </label>
              <Select aria-label="Task Type" options={TASK_TYPE_OPTIONS} defaultValue="Standard Clean" />
            </div>
            <div>
              <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 block u-color-text-tertiary">
                اولویت
              </label>
              <Select aria-label="اولویت" options={PRIORITY_OPTIONS} defaultValue="Standard" />
            </div>
            <div>
              <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 block u-color-text-tertiary">
                Est. Time
              </label>
              <input
                type="text"
                placeholder="e.g. 30 min"
                className="w-full field-control"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 block u-color-text-tertiary">
                یادداشت‌ها
              </label>
              <textarea
                rows={3}
                placeholder="Add any special instructions…"
                className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle"
                defaultValue={""}
              />
            </div>
          </div>
        </div>
      </div>
      {/* Right rail */}
      <div className="space-y-4">
        <div className="surface-card p-5">
          <h2 className="font-display font-bold text-[13px] mb-3">اختصاص به</h2>
          <Select aria-label="اختصاص به" options={ASSIGNEE_OPTIONS} defaultValue="Unassigned" />
        </div>
        <div className="surface-card p-5">
          <h2 className="font-display font-bold text-[13px] mb-3">مرحله</h2>
          <div className="space-y-2">
            <label className="radio-option flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken">
              <input
                type="radio"
                name="taskStage"
                defaultChecked
                className="u-accent-color-color-primary-600"
              />
              <span className="text-[12.5px] font-medium">کارها</span>
            </label>
            <label className="radio-option flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken">
              <input
                type="radio"
                name="taskStage"
                className="u-accent-color-color-primary-600"
              />
              <span className="text-[12.5px] font-medium">در حال انجام</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  </main>
  <div className="sticky bottom-0 z-40 border-t bg-raised-border-color">
    <div className="mx-auto p-4 flex items-center justify-between gap-2">
      <Link
        to={all_routes.housekeepingTaskBoard}
        className="btn btn-outline !text-[12.5px] order-last ms-auto"
      >
        انصراف
      </Link>
      <button
        type="button"
        className="btn btn-primary !text-[12.5px]"
        onClick={createTask}
      >
        <i className="icon-check text-[13px]" />
        Create Task
      </button>
    </div>
  </div>
  <TaskCreateModal result={result} onClose={() => setResult(null)} />
</>
  );
}

export default HousekeepingTaskAdd
