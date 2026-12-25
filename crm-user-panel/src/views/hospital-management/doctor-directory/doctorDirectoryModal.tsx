import { useId } from "react";
import Modal from "../../../components/modal/Modal";

interface ScheduleModalProps {
  open: boolean;
  onClose: () => void;
}

const SCHEDULE_APPOINTMENTS = [
  { name: "R. Danso", note: "Follow-up", room: "Room 304", time: "2:30 PM" },
  { name: "T. Wexler", note: "New consultation", room: "Room 304", time: "3:15 PM" },
  { name: "N. Osei", note: "Post-op review", room: "Room 304", time: "4:00 PM" },
  { name: "M. Quist", note: "Follow-up", room: "Room 304", time: "4:45 PM" },
];

export const ScheduleModal = ({ open, onClose }: ScheduleModalProps) => {
  const id = useId();
  return (
    <Modal open={open} onClose={onClose} labelledBy={id} dialogClassName="!max-w-[420px] p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 id={id} className="font-display font-bold text-[15px]">
          <i className="icon-calendar-days text-[15px] me-1.5" />
          Dr. Chen&apos;s Schedule
        </h3>
        <button type="button" className="header-icon-btn !size-8" aria-label="بستن" onClick={onClose}>
          <i className="icon-x text-[13px]" />
        </button>
      </div>
      <div className="space-y-2.5 max-h-[300px] overflow-y-auto scroll-thin">
        {SCHEDULE_APPOINTMENTS.map((appointment) => (
          <div
            key={`${appointment.name}-${appointment.time}`}
            className="flex items-center justify-between p-2.5 rounded-lg u-background-surface-sunken"
          >
            <div>
              <p className="font-semibold text-[12.5px]">
                {appointment.name} · {appointment.note}
              </p>
              <p className="text-[11px] u-color-text-tertiary">{appointment.room}</p>
            </div>
            <span className="text-[11px] font-medium u-color-text-tertiary">{appointment.time}</span>
          </div>
        ))}
      </div>
      <button type="button" className="btn btn-outline w-full justify-center !text-[12.5px] mt-4" onClick={onClose}>
        بستن
      </button>
    </Modal>
  );
};

interface AvailabilityModalProps {
  open: boolean;
  onClose: () => void;
}

const WEEKLY_AVAILABILITY = [
  { day: "Mon – Wed", hours: "8:00 AM – 4:00 PM", closed: false },
  { day: "Thu – Fri", hours: "10:00 AM – 6:00 PM", closed: false },
  { day: "Saturday", hours: "9:00 AM – 1:00 PM", closed: false },
  { day: "Sunday", hours: "Closed", closed: true },
];

export const AvailabilityModal = ({ open, onClose }: AvailabilityModalProps) => {
  const id = useId();
  return (
    <Modal open={open} onClose={onClose} labelledBy={id} dialogClassName="!max-w-[400px] p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 id={id} className="font-display font-bold text-[15px]">
          <i className="icon-clock text-[15px] me-1.5" />
          Weekly Availability
        </h3>
        <button type="button" className="header-icon-btn !size-8" aria-label="بستن" onClick={onClose}>
          <i className="icon-x text-[13px]" />
        </button>
      </div>
      <div className="space-y-2 text-[12.5px]">
        {WEEKLY_AVAILABILITY.map((item) => (
          <div key={item.day} className="flex items-center justify-between p-2.5 rounded-lg u-background-surface-sunken">
            <span>{item.day}</span>
            <span className={item.closed ? "font-semibold u-color-color-danger-600" : "font-semibold"}>{item.hours}</span>
          </div>
        ))}
      </div>
      <button type="button" className="btn btn-primary w-full justify-center !text-[12.5px] mt-4" onClick={onClose}>
        بستن
      </button>
    </Modal>
  );
};
