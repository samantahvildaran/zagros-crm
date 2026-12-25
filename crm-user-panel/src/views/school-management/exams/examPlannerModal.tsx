import Modal from "../../../components/modal/Modal";
import type { ScheduledExam } from "./examPlannerData";

interface HallTicketModalProps {
  exam: ScheduledExam | null;
  onClose: () => void;
}

export const HallTicketModal = ({ exam, onClose }: HallTicketModalProps) => (
  <Modal open={!!exam} onClose={onClose} dialogClassName="!max-w-[420px] p-5">
    <div className="flex items-center justify-between mb-4">
      <h2 className="font-display font-bold text-[15px]">Hall Ticket</h2>
      <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
        <i className="icon-x text-[16px]" />
      </button>
    </div>
    <div className="surface-card p-5 u-border-1-5px-dashed-border-default">
      <div className="flex items-center justify-between pb-4 mb-4 border-b u-border-color-border-subtle">
        <div>
          <p className="font-display font-bold text-[14px]">Examination Hall Ticket</p>
          <p className="text-[11.5px] u-color-text-tertiary">
            {exam?.subject} · {exam?.dateLabel}
          </p>
        </div>
        <i className="icon-ticket-check text-[22px] u-color-color-primary-500" />
      </div>
      <div className="grid grid-cols-2 gap-4 text-[12.5px]">
        <div>
          <p className="u-color-text-tertiary">Student</p>
          <p className="font-semibold mt-0.5">Emma Whitfield</p>
        </div>
        <div>
          <p className="u-color-text-tertiary">Roll #</p>
          <p className="font-semibold mt-0.5">4821</p>
        </div>
        <div>
          <p className="u-color-text-tertiary">Hall</p>
          <p className="font-semibold mt-0.5">{exam?.hall}, Seat 14</p>
        </div>
        <div>
          <p className="u-color-text-tertiary">زمان</p>
          <p className="font-semibold mt-0.5">{exam?.timeLabel}</p>
        </div>
      </div>
    </div>
    <button type="button" className="btn btn-primary !text-[12.5px] w-full mt-4" onClick={() => window.print()}>
      <i className="icon-download text-[13px]" />
      دانلود PDF
    </button>
  </Modal>
);
