import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ExportModal from "../../../components/import-export/ExportModal";
import { useState } from "react";
import { all_routes } from "../../../routes/all_routes";

const HISTORY = [
  {
    id: "H-1",
    dot: "badge-solid-success",
    title: "Payment confirmed via Visa ****9021",
    time: "Jul 15, 2026, 2:20 PM",
  },
  {
    id: "H-2",
    dot: "badge-solid-info",
    title: "Seat changed from 12C to 4A",
    time: "Jul 20, 2026, 9:00 AM",
  },
  {
    id: "H-3",
    dot: "badge-solid-neutral",
    title: "Booking created",
    time: "Jul 15, 2026, 2:15 PM",
  },
];

const BookingHistory = () => {
  const [exportOpen, setExportOpen] = useState(false);

  return (
    <>
      <Breadcrumb title="Booking History" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              to={all_routes.bookingDetails}
              className="header-icon-btn"
              aria-label="بازگشت"
            >
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">
                Booking History
              </h1>
              <p className="text-[12px] mt-0.5 text-tertiary">
                BK-7712 &middot; Renee Foster
              </p>
            </div>
          </div>
          <button
            type="button"
            className="btn btn-outline !text-[12.5px]"
            onClick={() => setExportOpen(true)}
          >
            <i className="icon-file-down text-[13px]" />
            Export Logs
          </button>
        </div>

        <div className="surface-card p-5">
          <div className="timeline-rail">
            {HISTORY.map((entry, index) => (
              <div
                key={entry.id}
                className={`relative ps-4${index < HISTORY.length - 1 ? " pb-4" : ""}`}
              >
                <span className={`timeline-dot ${entry.dot}`} />
                <p className="text-[12.5px] font-semibold">{entry.title}</p>
                <p className="text-[11px] text-tertiary">{entry.time}</p>
              </div>
            ))}
          </div>
        </div>
      </main>

      <ExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        entity="Booking History"
      />
    </>
  );
};

export default BookingHistory;
