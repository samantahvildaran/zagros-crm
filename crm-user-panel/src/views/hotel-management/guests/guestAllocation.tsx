import { useState } from "react";
import { Link } from "react-router-dom";
import DatePicker from "../../../components/date-picker/DatePicker";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";
import { availableRoomsData } from "./guestAllocationData";

const ROOM_OPTIONS = availableRoomsData.map((room) => ({ value: room.label, label: room.label }));

const GuestAllocation = () => {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [room, setRoom] = useState(ROOM_OPTIONS[0]?.value ?? "");

  return (
    <>
      <main className="p-4 lg:p-6 max-w-full mx-auto w-full">
        <div className="flex items-center gap-3 mb-4">
          <Link to={all_routes.reservationTimeline} className="header-icon-btn" aria-label="بازگشت">
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">رزرو جدید</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">Allocate a guest to an available room</p>
          </div>
        </div>

        <form className="space-y-4">
          <div className="surface-card p-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  Guest Name
                </label>
                <input type="text" placeholder="e.g. Renee Foster" className="w-full field-control" />
              </div>
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  Check-in Date
                </label>
                <DatePicker
                  value={checkIn}
                  onChange={(_dates, dateStr) => setCheckIn(dateStr)}
                  className="w-full field-control pe-9"
                />
              </div>
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  Check-out Date
                </label>
                <DatePicker
                  value={checkOut}
                  onChange={(_dates, dateStr) => setCheckOut(dateStr)}
                  className="w-full field-control pe-9"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  Available Room
                </label>
                <Select
                  aria-label="Available Room"
                  options={ROOM_OPTIONS}
                  value={room}
                  onChange={(value) => setRoom(value ?? ROOM_OPTIONS[0]?.value ?? "")}
                />
              </div>
            </div>
          </div>
        </form>
      </main>

      <div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle">
        <div className="px-4 lg:px-6 py-4 flex items-center justify-between gap-2">
          <Link to={all_routes.reservationTimeline} className="btn btn-outline !text-[12.5px] order-last ms-auto">
            انصراف
          </Link>
          <button type="button" className="btn btn-primary !text-[12.5px]">
            <i className="icon-check text-[13px]" />
            Confirm Reservation
          </button>
        </div>
      </div>
    </>
  );
};

export default GuestAllocation;
