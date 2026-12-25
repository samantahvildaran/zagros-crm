import { useState } from "react";
import ImageWithBasePath from "../../../components/image-with-base-path";
import Modal from "../../../components/modal/Modal";
import {
  ASSIGNMENTS,
  ATTENDANCE_ROSTER,
  TIMETABLE,
  TIMETABLE_LEGEND,
  type AttendanceMark,
  type AttendanceRosterEntry,
} from "./classWorkspaceData";

interface PanelModalProps {
  open: boolean;
  onClose: () => void;
}

export const TimetableModal = ({ open, onClose }: PanelModalProps) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[680px] !p-0 overflow-hidden">
    <div className="relative p-5 bg-cover bg-center u-background-linear-gradient-135deg-color-primary-700-color-pr">
      <div className="relative flex items-center justify-between">
        <div>
          <h2 className="font-display font-bold text-[16px] u-color-fff">Weekly Timetable</h2>
          <p className="text-[12px] mt-0.5 u-color-rgb-255-255-255-0-72">Grade 10-A · 5 periods daily · Mon–Fri</p>
        </div>
        <button
          type="button"
          className="header-icon-btn !text-white/70 hover:!text-white hover:!bg-white/10"
          aria-label="بستن"
          onClick={onClose}
        >
          <i className="icon-x text-[16px]" />
        </button>
      </div>
      <div className="relative flex flex-wrap items-center gap-1.5 mt-4">
        {TIMETABLE_LEGEND.map((entry, index) => (
          <span
            key={entry.label}
            className={`flex items-center gap-1.5 text-[10.5px] font-semibold u-color-fff${index > 0 ? " ms-2" : ""}`}
          >
            <span className={`size-2 rounded-full ${entry.colorClass}`} />
            {entry.label}
          </span>
        ))}
      </div>
    </div>
    <div className="p-4 grid grid-cols-5 gap-2.5 max-h-[420px] overflow-y-auto scroll-thin u-background-surface-sunken">
      {TIMETABLE.map((column) => (
        <div key={column.day} className="space-y-2">
          <p className="text-[10.5px] font-bold uppercase tracking-wide text-center u-color-text-tertiary pb-1">
            {column.day}
          </p>
          {column.periods.map((period) => (
            <div key={period.time} className="surface-card !p-2 text-center">
              <p className="text-[9.5px] u-color-text-tertiary">{period.time}</p>
              <p className={`text-[11px] font-semibold mt-0.5 ${period.colorClass}`}>{period.subject}</p>
            </div>
          ))}
        </div>
      ))}
    </div>
  </Modal>
);

interface AssignmentsModalProps extends PanelModalProps {
  onNewAssignment: () => void;
}

export const AssignmentsModal = ({ open, onClose, onNewAssignment }: AssignmentsModalProps) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[500px] !p-0 overflow-hidden">
    <div className="flex items-center justify-between p-4 border-b u-border-color-border-subtle">
      <div>
        <h2 className="font-display font-bold text-[15px]">Assignments</h2>
        <p className="text-[11px] mt-0.5 u-color-text-tertiary">Grade 10-A · 3 active · 46 submissions pending</p>
      </div>
      <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
        <i className="icon-x text-[16px]" />
      </button>
    </div>
    <div className="p-4 space-y-3 max-h-[400px] overflow-y-auto scroll-thin">
      {ASSIGNMENTS.map((assignment) => (
        <div key={assignment.title} className="surface-card !p-3.5">
          <div className="flex items-start gap-2.5">
            <span className={`icon-chip ${assignment.chipClass} size-9 shrink-0`}>
              <i className={`${assignment.icon} text-[15px]`} />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[12.5px] font-semibold truncate">{assignment.title}</p>
                <span className={`badge-soft ${assignment.dueBadgeClass} shrink-0`}>{assignment.dueLabel}</span>
              </div>
              <p className="text-[11px] mt-0.5 u-color-text-tertiary">{assignment.subject}</p>
              <div className="flex items-center gap-2 mt-2">
                <div className="h-1.5 flex-1 rounded-full overflow-hidden bg-sunken">
                  <div
                    className={`h-full rounded-full ${assignment.barColor}`}
                    style={{ width: `${(assignment.submitted / assignment.total) * 100}%` }}
                  />
                </div>
                <span className="text-[10.5px] font-semibold shrink-0 u-color-text-tertiary">
                  {assignment.submitted}/{assignment.total}
                </span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
    <div className="p-4 border-t u-border-color-border-subtle">
      <button type="button" className="btn btn-primary w-full justify-center !text-[12.5px]" onClick={onNewAssignment}>
        <i className="icon-plus text-[13px]" />
        New Assignment
      </button>
    </div>
  </Modal>
);

const MARK_ACTIVE_CLASS: Record<AttendanceMark, string> = {
  P: "bg-[var(--color-success-100)] u-color-color-success-700",
  L: "bg-[var(--color-warning-100)] u-color-color-warning-700",
  A: "bg-[var(--color-danger-100)] u-color-color-danger-700",
};
const INACTIVE_CLASS = "bg-sunken-transparent-border text-tertiary";

interface AttendanceModalProps extends PanelModalProps {
  onSave: (roster: AttendanceRosterEntry[]) => void;
}

export const AttendanceModal = ({ open, onClose, onSave }: AttendanceModalProps) => {
  const [roster, setRoster] = useState(ATTENDANCE_ROSTER);
  const counts = {
    P: roster.filter((entry) => entry.mark === "P").length,
    L: roster.filter((entry) => entry.mark === "L").length,
    A: roster.filter((entry) => entry.mark === "A").length,
  };
  const setMark = (id: string, mark: AttendanceMark) =>
    setRoster((current) => current.map((entry) => (entry.id === id ? { ...entry, mark } : entry)));

  return (
    <Modal open={open} onClose={onClose} dialogClassName="!max-w-[460px] !p-0 overflow-hidden">
      <div className="p-4 border-b u-border-color-border-subtle">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display font-bold text-[15px]">Take Attendance</h2>
            <p className="text-[11px] mt-0.5 u-color-text-tertiary">Grade 10-A · Jul 22, 2026</p>
          </div>
          <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
            <i className="icon-x text-[16px]" />
          </button>
        </div>
        <div className="flex items-center gap-2 mt-3.5">
          <div className="flex-1 rounded-lg p-2 text-center bg-[var(--color-success-50)]">
            <p className="text-[15px] font-display font-bold u-color-color-success-600">{counts.P}</p>
            <p className="text-[9.5px] font-semibold uppercase tracking-wide u-color-color-success-600">حاضر</p>
          </div>
          <div className="flex-1 rounded-lg p-2 text-center bg-[var(--color-warning-50)]">
            <p className="text-[15px] font-display font-bold u-color-color-warning-600">{counts.L}</p>
            <p className="text-[9.5px] font-semibold uppercase tracking-wide u-color-color-warning-600">دیرکرد</p>
          </div>
          <div className="flex-1 rounded-lg p-2 text-center bg-[var(--color-danger-50)]">
            <p className="text-[15px] font-display font-bold u-color-color-danger-600">{counts.A}</p>
            <p className="text-[9.5px] font-semibold uppercase tracking-wide u-color-color-danger-600">غایب</p>
          </div>
        </div>
      </div>
      <div className="p-4 space-y-2 max-h-[320px] overflow-y-auto scroll-thin">
        {roster.map((entry) => (
          <div key={entry.id} className="flex items-center justify-between gap-2 p-2.5 rounded-lg u-background-surface-sunken">
            <div className="flex items-center gap-2.5 min-w-0">
              <ImageWithBasePath src={entry.avatar} className="size-8 rounded-full object-cover shrink-0" alt={`${entry.name} profile photo`} />
              <span className="text-[12.5px] font-semibold truncate">{entry.name}</span>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              {(["P", "L", "A"] as AttendanceMark[]).map((mark) => (
                <button
                  key={mark}
                  type="button"
                  className={`px-2.5 py-1 rounded-md text-[10.5px] font-semibold ${entry.mark === mark ? MARK_ACTIVE_CLASS[mark] : INACTIVE_CLASS}`}
                  onClick={() => setMark(entry.id, mark)}
                >
                  {mark}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="p-4 border-t u-border-color-border-subtle">
        <button
          type="button"
          className="btn btn-primary w-full justify-center !text-[12.5px]"
          onClick={() => {
            onSave(roster);
            onClose();
          }}
        >
          <i className="icon-check text-[13px]" />
          Save Attendance
        </button>
      </div>
    </Modal>
  );
};
