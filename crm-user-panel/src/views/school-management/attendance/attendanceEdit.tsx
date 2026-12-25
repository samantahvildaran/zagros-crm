import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Select from "../../../components/select/Select";
import TimePicker from "../../../components/time-picker/TimePicker";
import { all_routes } from "../../../routes/all_routes";
import { ATTENDANCE_EDIT_STATUS_OPTIONS } from "./attendanceData";

const STATUS_OPTIONS = ATTENDANCE_EDIT_STATUS_OPTIONS.map((value) => ({ value, label: value }));

const AttendanceEdit = () => {
  const navigate = useNavigate();
  const [checkIn, setCheckIn] = useState("09:41");
  const [checkOut, setCheckOut] = useState("18:10");
  const [status, setStatus] = useState("Late");
  const [reason, setReason] = useState("Delayed due to a traffic incident on the commute.");

  return (
    <>
      <main className="p-4 lg:p-6 max-w-full mx-auto w-full">
        <div className="flex items-center gap-3 mb-4">
          <Link to={all_routes.attendanceDetails} className="header-icon-btn" aria-label="بازگشت">
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">Regularize Attendance</h1>
            <p className="text-[12px] mt-0.5 text-tertiary">Jordan Blake · Jul 17, 2026</p>
          </div>
        </div>
        <form className="space-y-4">
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">Recorded Times</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                  Check In
                </label>
                <TimePicker value={checkIn} onChange={(_dates, dateStr) => setCheckIn(dateStr)} />
              </div>
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                  Check Out
                </label>
                <TimePicker value={checkOut} onChange={(_dates, dateStr) => setCheckOut(dateStr)} />
              </div>
              <div className="sm:col-span-2">
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                  وضعیت
                </label>
                <Select
                  aria-label="وضعیت"
                  options={STATUS_OPTIONS}
                  value={status}
                  onChange={(value) => setStatus(value ?? "Late")}
                />
              </div>
            </div>
          </div>
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">Regularization Reason</h2>
            <textarea
              rows={3}
              placeholder="Explain the reason for late arrival…"
              className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none bg-sunken-bordered"
              value={reason}
              onChange={(event) => setReason(event.target.value)}
            />
          </div>
        </form>
      </main>
      <div className="sticky bottom-0 z-40 border-t bg-raised-border-color">
        <div className="px-4 lg:px-6 py-4 flex items-center justify-between gap-2">
          <Link to={all_routes.attendanceDetails} className="btn btn-outline !text-[12.5px] order-last ms-auto">
            انصراف
          </Link>
          <button
            type="button"
            className="btn btn-primary !text-[12.5px]"
            onClick={() => navigate(all_routes.attendanceDetails)}
          >
            <i className="icon-check text-[13px]" />
            ذخیره تغییرات
          </button>
        </div>
      </div>
    </>
  );
};

export default AttendanceEdit;
