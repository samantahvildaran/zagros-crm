import { useState } from "react";
import DatePicker from "../../../components/date-picker/DatePicker";
import FilterDrawer from "../../../components/filter-drawer/FilterDrawer";
import FilterRangeSlider from "../../../components/filter-drawer/FilterRangeSlider";
import { type FilterDrawerState } from "../../../components/filter-drawer/useFilterDrawer";
import Modal from "../../../components/modal/Modal";
import Select from "../../../components/select/Select";
import { ATTENDANCE_FILTERS, LEAVE_TYPES, REGULARIZE_REASONS } from "./attendanceData";

const SECTION_TITLE =
  "flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wide mb-2.5 text-tertiary";
const CHECK_LABEL = "flex items-center gap-2 text-[12.5px] font-medium p-2 rounded-lg cursor-pointer bg-sunken";
const CHECK_INPUT = "filter-check size-4 rounded accent-primary";
const toOptions = (values: string[]) => values.map((value) => ({ value, label: value }));

interface AttendanceFilterDrawerProps {
  open: boolean;
  onClose: () => void;
  filters: FilterDrawerState;
  resultCount: number;
}

export const AttendanceFilterDrawer = ({ open, onClose, filters, resultCount }: AttendanceFilterDrawerProps) => (
  <FilterDrawer open={open} onClose={onClose} filters={filters} resultCount={resultCount}>
    <div className="surface-card p-3.5">
      <p className={SECTION_TITLE}>
        <i className="icon-toggle-right text-[12px]" />
        Attendance Status
      </p>
      <div className="grid grid-cols-2 gap-2">
        {ATTENDANCE_FILTERS.checks!.Status.options.map((status) => (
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
        <i className="icon-building-2 text-[12px]" />
        واحد
      </p>
      <Select
        aria-label="واحد"
        options={toOptions(ATTENDANCE_FILTERS.selects!.department.options)}
        value={filters.values.selects.department}
        onChange={(value) => filters.setSelect("department", value ?? "All Departments")}
      />
    </div>

    <FilterRangeSlider
      label="Hours Worked"
      icon="icon-clock"
      min={ATTENDANCE_FILTERS.ranges!.hours.min}
      max={ATTENDANCE_FILTERS.ranges!.hours.max}
      value={filters.values.ranges.hours}
      onChange={(value) => filters.setRange("hours", value)}
    />
  </FilterDrawer>
);

interface RegularizeEntryModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: () => void;
}

export const RegularizeEntryModal = ({ open, onClose, onSubmit }: RegularizeEntryModalProps) => {
  const [date, setDate] = useState("17-07-2026");
  const [reason, setReason] = useState(REGULARIZE_REASONS[0]);
  const [comments, setComments] = useState("");

  return (
    <Modal open={open} onClose={onClose} dialogClassName="!max-w-[400px] p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display font-bold text-[15px]">Regularize Entry</h2>
        <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
          <i className="icon-x text-[16px]" />
        </button>
      </div>
      <div className="space-y-3">
        <div>
          <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
            تاریخ
          </label>
          <DatePicker value={date} onChange={(_dates, dateStr) => setDate(dateStr)} />
        </div>
        <div>
          <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
            دلیل
          </label>
          <Select aria-label="دلیل" options={toOptions(REGULARIZE_REASONS)} value={reason} onChange={(value) => setReason(value ?? REGULARIZE_REASONS[0])} />
        </div>
        <div>
          <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
            نظرات
          </label>
          <textarea
            rows={3}
            placeholder="Add supporting details…"
            className="w-full field-control"
            value={comments}
            onChange={(event) => setComments(event.target.value)}
          />
        </div>
      </div>
      <div className="flex items-center gap-2 w-full mt-5">
        <button type="button" className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto" onClick={onClose}>
          انصراف
        </button>
        <button
          type="button"
          className="btn btn-primary !text-[12.5px] flex-1"
          onClick={() => {
            onSubmit();
            onClose();
          }}
        >
          <i className="icon-check text-[13px]" />
          Submit
        </button>
      </div>
    </Modal>
  );
};

interface ApplyLeaveModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: () => void;
}

export const ApplyLeaveModal = ({ open, onClose, onSubmit }: ApplyLeaveModalProps) => {
  const [leaveType, setLeaveType] = useState(LEAVE_TYPES[0]);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  return (
    <Modal open={open} onClose={onClose} dialogClassName="!max-w-[400px] p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display font-bold text-[15px]">Apply Leave</h2>
        <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
          <i className="icon-x text-[16px]" />
        </button>
      </div>
      <div className="space-y-3">
        <div>
          <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
            نوع مرخصی
          </label>
          <Select
            aria-label="نوع مرخصی"
            options={toOptions(LEAVE_TYPES)}
            value={leaveType}
            onChange={(value) => setLeaveType(value ?? LEAVE_TYPES[0])}
          />
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          <div>
            <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
              از
            </label>
            <DatePicker value={from} onChange={(_dates, dateStr) => setFrom(dateStr)} />
          </div>
          <div>
            <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
              به
            </label>
            <DatePicker value={to} onChange={(_dates, dateStr) => setTo(dateStr)} />
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2 w-full mt-5">
        <button type="button" className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto" onClick={onClose}>
          انصراف
        </button>
        <button
          type="button"
          className="btn btn-primary !text-[12.5px] flex-1"
          onClick={() => {
            onSubmit();
            onClose();
          }}
        >
          <i className="icon-calendar-plus text-[13px]" />
          Submit Request
        </button>
      </div>
    </Modal>
  );
};

interface FlagAnomalyModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export const FlagAnomalyModal = ({ open, onClose, onConfirm }: FlagAnomalyModalProps) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[380px] p-6 flex flex-col items-center text-center">
    <span className="grid place-items-center size-12 rounded-full mb-3 badge-solid-danger">
      <i className="icon-flag text-[20px]" />
    </span>
    <p className="font-display font-bold text-[15px]">Flag this record for review?</p>
    <p className="text-[12.5px] mt-1.5 u-color-text-tertiary">
      This will notify HR to review Jordan Blake&apos;s attendance record for anomalies.
    </p>
    <div className="flex items-center gap-2 w-full mt-5">
      <button type="button" className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto" onClick={onClose}>
        انصراف
      </button>
      <button
        type="button"
        className="btn !text-[12.5px] flex-1 justify-center text-white u-background-color-danger-600"
        onClick={() => {
          onConfirm();
          onClose();
        }}
      >
        Flag Record
      </button>
    </div>
  </Modal>
);
