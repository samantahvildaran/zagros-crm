import { useId } from "react";
import Modal from "../../../components/modal/Modal";
import Select from "../../../components/select/Select";

const FIELD_LABEL =
  "text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 block u-color-text-tertiary";
const CHOICE_LABEL =
  "flex items-center gap-2 text-[12.5px] font-medium p-2 rounded-lg cursor-pointer u-background-surface-sunken";

const toOptions = (values: string[]) =>
  values.map((value) => ({ value, label: value }));

interface ScheduleReviewModalProps {
  open: boolean;
  onClose: () => void;
}

const ScheduleReviewModal = ({ open, onClose }: ScheduleReviewModalProps) => {
  const id = useId();
  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy={id}
      dialogClassName="!max-w-[560px] p-5"
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 id={id} className="font-display font-bold text-[15px]">
            Schedule Performance Review
          </h2>
          <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
            Set up a new review cycle for an employee
          </p>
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
      <div className="space-y-4 max-h-[65vh] overflow-y-auto scroll-thin pe-1">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label className={FIELD_LABEL} htmlFor="scheduleReview_employee">
              Employee <span className="u-color-color-danger-500">*</span>
            </label>
            <Select
              inputId="scheduleReview_employee"
              options={toOptions([
                "Jordan Blake",
                "Priya Nair",
                "Marcus Lee",
                "Ahmed Hassan",
                "Elena Petrova",
              ])}
              defaultValue="Jordan Blake"
            />
          </div>
          <div>
            <label className={FIELD_LABEL} htmlFor="scheduleReview_reviewer">
              بازبین<span className="u-color-color-danger-500">*</span>
            </label>
            <Select
              inputId="scheduleReview_reviewer"
              options={toOptions(["Alex Turner", "Sofia Reyes"])}
              defaultValue="Alex Turner"
            />
          </div>
          <div>
            <label className={FIELD_LABEL} htmlFor="scheduleReview_cycle">
              Review Cycle
            </label>
            <Select
              inputId="scheduleReview_cycle"
              options={toOptions([
                "2026 Mid-Year",
                "2026 Annual",
                "Q3 Check-in",
              ])}
              defaultValue="2026 Mid-Year"
            />
          </div>
          <div>
            <label className={FIELD_LABEL} htmlFor="scheduleReview_due">
              Due Date
            </label>
            <input
              id="scheduleReview_due"
              type="text"
              placeholder="Aug 15, 2026"
              className="w-full field-control"
            />
          </div>
        </div>
        <div>
          <label className={FIELD_LABEL}>Review Type</label>
          <div className="grid grid-cols-3 gap-2">
            {["Self", "Manager", "360°"].map((type) => (
              <label key={type} className={CHOICE_LABEL}>
                <input
                  type="radio"
                  name="reviewType"
                  defaultChecked={type === "Self"}
                  className="size-4 u-accent-color-color-primary-600"
                />
                {type}
              </label>
            ))}
          </div>
        </div>
        <div>
          <label className={FIELD_LABEL}>Competencies to Evaluate</label>
          <div className="flex flex-wrap gap-1.5">
            {["Communication", "Leadership", "Execution"].map((competency) => (
              <span
                key={competency}
                className="badge-soft badge-primary !text-[11px]"
              >
                {competency} <i className="icon-x text-[9px] ms-1" />
              </span>
            ))}
            <button
              type="button"
              className="badge-soft !text-[11px] u-background-surface-sunken_color-text-tertiary"
            >
              <i className="icon-plus text-[9px] me-1" />
              افزودن
            </button>
          </div>
        </div>
        <div>
          <label className={FIELD_LABEL} htmlFor="scheduleReview_notes">
            Notes for Reviewer
          </label>
          <textarea
            id="scheduleReview_notes"
            rows={3}
            placeholder="Any context or focus areas for this review&hellip;"
            className="w-full field-control"
          />
        </div>
        <label className="flex items-center gap-2 text-[12.5px] font-medium cursor-pointer">
          <input
            type="checkbox"
            defaultChecked
            className="size-4 rounded u-accent-color-color-primary-600"
          />
          Notify employee and reviewer by email
        </label>
      </div>
      <div className="flex items-center justify-end gap-2 mt-5 pt-4 border-t u-border-color-border-subtle">
        <button
          type="button"
          className="btn btn-ghost !text-[12.5px] order-last ms-auto"
          onClick={onClose}
        >
          انصراف
        </button>
        <button
          type="button"
          className="btn btn-primary !text-[12.5px]"
          onClick={onClose}
        >
          <i className="icon-calendar-check text-[13px]" />
          Schedule Review
        </button>
      </div>
    </Modal>
  );
};

export default ScheduleReviewModal;
