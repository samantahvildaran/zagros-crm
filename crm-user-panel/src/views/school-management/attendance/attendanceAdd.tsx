import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import DatePicker from "../../../components/date-picker/DatePicker";
import Select from "../../../components/select/Select";
import TimePicker from "../../../components/time-picker/TimePicker";
import { all_routes } from "../../../routes/all_routes";
import { ATTENDANCE_EMPLOYEES, ATTENDANCE_STATUS_OPTIONS } from "./attendanceData";

const toOptions = (values: string[]) => values.map((value) => ({ value, label: value }));
const EMPLOYEE_OPTIONS = toOptions(ATTENDANCE_EMPLOYEES);
const STATUS_OPTIONS = toOptions(ATTENDANCE_STATUS_OPTIONS);

const emptyForm = () => ({
  employee: "",
  date: "21-07-2026",
  status: "Present",
  checkIn: "09:00",
  checkOut: "18:00",
  reason: "",
});

const AttendanceAdd = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState(emptyForm());
  const set = <K extends keyof ReturnType<typeof emptyForm>>(key: K, value: ReturnType<typeof emptyForm>[K]) =>
    setForm((current) => ({ ...current, [key]: value }));

  return (
    <>
      <main className="p-4 lg:p-6 w-full mx-auto max-w-full">
        <div className="flex items-center gap-3 mb-4">
          <Link to={all_routes.attendanceList} className="header-icon-btn" aria-label="بازگشت">
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">Mark Attendance</h1>
            <p className="text-[12px] mt-0.5 text-tertiary">Manually record attendance for an employee</p>
          </div>
        </div>
        <form className="space-y-4">
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">Entry Details</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                  Employee
                </label>
                <Select
                  aria-label="Employee"
                  options={EMPLOYEE_OPTIONS}
                  value={form.employee || null}
                  onChange={(value) => set("employee", value ?? "")}
                />
              </div>
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                  تاریخ
                </label>
                <DatePicker value={form.date} onChange={(_dates, dateStr) => set("date", dateStr)} />
              </div>
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                  وضعیت
                </label>
                <Select
                  aria-label="وضعیت"
                  options={STATUS_OPTIONS}
                  value={form.status}
                  onChange={(value) => set("status", value ?? "Present")}
                />
              </div>
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                  Check In
                </label>
                <TimePicker value={form.checkIn} onChange={(_dates, dateStr) => set("checkIn", dateStr)} />
              </div>
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                  Check Out
                </label>
                <TimePicker value={form.checkOut} onChange={(_dates, dateStr) => set("checkOut", dateStr)} />
              </div>
            </div>
          </div>
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">Reason for Manual Entry</h2>
            <textarea
              rows={3}
              placeholder="e.g. Biometric device offline…"
              className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none bg-sunken-bordered"
              value={form.reason}
              onChange={(event) => set("reason", event.target.value)}
            />
          </div>
        </form>
      </main>
      <div className="sticky bottom-0 z-40 border-t bg-raised-border-color">
        <div className="px-4 lg:px-6 py-4 flex items-center justify-between gap-2">
          <Link to={all_routes.attendanceList} className="btn btn-outline !text-[12.5px] order-last ms-auto">
            انصراف
          </Link>
          <button
            type="button"
            className="btn btn-primary !text-[12.5px]"
            onClick={() => navigate(all_routes.attendanceList)}
          >
            <i className="icon-check text-[13px]" />
            Save Entry
          </button>
        </div>
      </div>
    </>
  );
};

export default AttendanceAdd;
