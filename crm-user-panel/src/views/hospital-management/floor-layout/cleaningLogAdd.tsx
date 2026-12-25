import { useId, useState } from "react";
import Select from "../../../components/select/Select";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import Modal from "../../../components/modal/Modal";
import { all_routes } from "../../../routes/all_routes";

const CLEANING_TYPES = ["Discharge Cleaning", "Terminal Clean", "Routine Clean", "Isolation Protocol Clean"];
const TEAMS = ["Housekeeping Team A", "Housekeeping Team B", "Housekeeping Team C"];
const PRIORITIES = ["Normal", "Urgent — bed needed soon"];

const DraftSavedModal = ({ open, onClose }: { open: boolean; onClose: () => void }) => {
  const id = useId();
  return (
    <Modal open={open} onClose={onClose} labelledBy={id} dialogClassName="!max-w-[420px] p-5 text-center">
      <span className="grid place-items-center size-12 rounded-full mx-auto mb-3 u-background-color-success-50_color-color-success-600">
        <i className="icon-check text-[20px]" />
      </span>
      <h3 id={id} className="font-display font-bold text-[15px]">
        پیش‌نویس ذخیره شد
      </h3>
      <p className="text-[12.5px] mt-1.5 u-color-text-tertiary">Your cleaning log draft has been saved.</p>
      <button type="button" className="btn btn-primary !text-[12.5px] mt-4 w-full justify-center" onClick={onClose}>
        ادامه
      </button>
    </Modal>
  );
};

const PublishSuccessModal = ({ open, onClose }: { open: boolean; onClose: () => void }) => {
  const id = useId();
  return (
    <Modal open={open} onClose={onClose} labelledBy={id} dialogClassName="!max-w-[420px] p-5 text-center">
      <span className="grid place-items-center size-12 rounded-full mx-auto mb-3 u-background-color-success-50_color-color-success-600">
        <i className="icon-check-circle-2 text-[20px]" />
      </span>
      <h3 id={id} className="font-display font-bold text-[15px]">
        Cleaning Logged
      </h3>
      <p className="text-[12.5px] mt-1.5 u-color-text-tertiary">The cleaning task has been added to the schedule.</p>
      <Link to={all_routes.bedCleaning} className="btn btn-primary !text-[12.5px] mt-4 w-full justify-center">
        Back to Schedule
      </Link>
    </Modal>
  );
};

const ValidationErrorModal = ({ open, onClose }: { open: boolean; onClose: () => void }) => {
  const id = useId();
  return (
    <Modal open={open} onClose={onClose} labelledBy={id} dialogClassName="!max-w-[420px] p-5 text-center">
      <span className="grid place-items-center size-12 rounded-full mx-auto mb-3 u-background-color-danger-50_color-color-danger-600">
        <i className="icon-triangle-alert text-[20px]" />
      </span>
      <h3 id={id} className="font-display font-bold text-[15px]">
        فیلدهای الزامی تکمیل نشده‌اند
      </h3>
      <p className="text-[12.5px] mt-1.5 u-color-text-tertiary">
        Please enter a bed/room and ward before logging this cleaning task.
      </p>
      <button type="button" className="btn btn-primary !text-[12.5px] mt-4 w-full justify-center" onClick={onClose}>
        متوجه شدم
      </button>
    </Modal>
  );
};

const CleaningLogAdd = () => {
  const [bed, setBed] = useState("");
  const [ward, setWard] = useState("");
  const [cleaningType, setCleaningType] = useState(CLEANING_TYPES[0]);
  const [team, setTeam] = useState(TEAMS[0]);
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState<"In Progress" | "Ready / Completed">("In Progress");
  const [priority, setPriority] = useState(PRIORITIES[0]);
  const [draftOpen, setDraftOpen] = useState(false);
  const [publishOpen, setPublishOpen] = useState(false);
  const [validationOpen, setValidationOpen] = useState(false);

  const logCleaning = () => {
    if (!bed.trim() || !ward.trim()) {
      setValidationOpen(true);
      return;
    }
    setPublishOpen(true);
  };

  return (
    <>
      <Breadcrumb title="Log Cleaning" />
      <main className="p-4 lg:p-6 space-y-4 w-full mx-auto pb-24 max-w-full">
        <div className="flex items-center gap-3">
          <Link to={all_routes.bedCleaning} className="header-icon-btn" aria-label="بازگشت">
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">Log Cleaning</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">Record a bed turnover or sanitation task</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-4">
          <div className="space-y-4">
            <div className="surface-card p-5 space-y-4">
              <h2 className="font-display font-bold text-[14px]">Cleaning Task</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Bed / Room <span className="u-color-color-danger-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Bed 304"
                    className="w-full field-control"
                    value={bed}
                    onChange={(event) => setBed(event.target.value)}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Ward <span className="u-color-color-danger-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Cardiology Ward"
                    className="w-full field-control"
                    value={ward}
                    onChange={(event) => setWard(event.target.value)}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="cleaningLogAdd_1">
                    Cleaning Type
                  </label>
                  <Select
                    inputId="cleaningLogAdd_1"
                    options={[
                      ...CLEANING_TYPES.map((option) => ({ value: option, label: option })),
                    ]}
                    value={cleaningType}
                    onChange={(value) => setCleaningType(value ?? "")}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="cleaningLogAdd_2">
                    Assigned Team
                  </label>
                  <Select
                    inputId="cleaningLogAdd_2"
                    options={[
                      ...TEAMS.map((option) => ({ value: option, label: option })),
                    ]}
                    value={team}
                    onChange={(value) => setTeam(value ?? "")}
                  />
                </div>
              </div>
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  یادداشت‌ها
                </label>
                <textarea
                  rows={3}
                  placeholder="Any additional notes about this cleaning task…"
                  className="w-full p-3 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="surface-card p-5 space-y-3">
              <h2 className="font-display font-bold text-[13px]">وضعیت</h2>
              <label className="flex items-center gap-2.5 text-[12.5px]">
                <input
                  type="radio"
                  name="cleanStatus"
                  className="size-4 u-accent-color-color-primary-600"
                  checked={status === "In Progress"}
                  onChange={() => setStatus("In Progress")}
                />
                <span>در حال انجام</span>
              </label>
              <label className="flex items-center gap-2.5 text-[12.5px]">
                <input
                  type="radio"
                  name="cleanStatus"
                  className="size-4 u-accent-color-color-primary-600"
                  checked={status === "Ready / Completed"}
                  onChange={() => setStatus("Ready / Completed")}
                />
                <span>Ready / Completed</span>
              </label>
            </div>

            <div className="surface-card p-5 space-y-3">
              <h2 className="font-display font-bold text-[13px]">اولویت</h2>
              <Select
                options={[
                  ...PRIORITIES.map((option) => ({ value: option, label: option })),
                ]}
                value={priority}
                onChange={(value) => setPriority(value ?? "")}
              />
            </div>

            <div className="surface-card p-4 flex gap-2.5 u-background-color-mix-in-oklab-color-primary-500-6-surface-ra">
              <i className="icon-sparkles text-[15px] shrink-0 mt-0.5 u-color-color-primary-600" />
              <p className="text-[11.5px] u-color-text-secondary">
                Tip: Logging cleanings promptly keeps bed availability accurate for admissions and transfers.
              </p>
            </div>
          </div>
        </div>
      </main>

      <div className="sticky bottom-0 z-40 border-t px-4 lg:px-6 py-3 u-background-surface-raised_border-color-border-subtle">
        <div className="flex items-center justify-between max-w-[1600px] mx-auto">
          <Link to={all_routes.bedCleaning} className="btn btn-outline !text-[12.5px] order-last ms-auto">
            انصراف
          </Link>
          <div className="flex items-center gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setDraftOpen(true)}>
              <i className="icon-save text-[13px]" />
              ذخیره پیش‌نویس
            </button>
            <button type="button" className="btn btn-primary !text-[12.5px]" onClick={logCleaning}>
              <i className="icon-check text-[13px]" />
              Log Cleaning
            </button>
          </div>
        </div>
      </div>

      <DraftSavedModal open={draftOpen} onClose={() => setDraftOpen(false)} />
      <PublishSuccessModal open={publishOpen} onClose={() => setPublishOpen(false)} />
      <ValidationErrorModal open={validationOpen} onClose={() => setValidationOpen(false)} />
    </>
  );
};

export default CleaningLogAdd;
