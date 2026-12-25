import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../../components/image-with-base-path";
import { all_routes } from "../../../routes/all_routes";
import { SCHEDULE_STATS, SCHEDULE_TIMELINE } from "./doctorScheduleData";

const DoctorSchedule = () => {
  return (
    <>
      <Breadcrumb title="زمان‌بندی" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex items-center gap-3">
          <Link to={all_routes.doctorProfile} className="header-icon-btn" aria-label="بازگشت">
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">زمان‌بندی</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              Dr. Amara Chen · Today, Jul 21, 2026
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {SCHEDULE_STATS.map((stat) => (
            <div key={stat.label} className="surface-card p-4">
              <p className="text-[11px] text-[var(--text-tertiary)]">{stat.label}</p>
              <p className="text-[19px] font-bold mt-0.5">{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="surface-card !p-0 overflow-hidden">
          <div className="p-4 border-b flex items-center justify-between [border-color:var(--border-subtle)]">
            <h2 className="font-display font-bold text-[14px]">Today's Timeline</h2>
            <Link to={all_routes.appointments} className="text-[11.5px] font-semibold text-[var(--color-primary-600)]">
              مشاهده همه
            </Link>
          </div>
          <div className="p-4 grid grid-cols-[64px_1fr] gap-x-3">
            {SCHEDULE_TIMELINE.map((entry, index) => {
              const isLast = index === SCHEDULE_TIMELINE.length - 1;
              return (
                <div key={entry.time} className="contents">
                  <div className="text-[11px] font-semibold pt-3 text-[var(--text-tertiary)]">{entry.time}</div>
                  <div
                    className={`relative ${isLast ? "ps-4 [border-inline-start:2px_solid_transparent]" : "pb-4 ps-4 [border-inline-start:2px_solid_var(--border-subtle)]"}`}
                  >
                    {entry.kind === "appointment" ? (
                      <div className={`rounded-lg p-3 flex items-center gap-3 ${entry.bg}`}>
                        <ImageWithBasePath
                          src={entry.patientPhoto ?? ""}
                          className="size-8 rounded-full object-cover"
                          alt={`${entry.patientName} patient photo`}
                        />
                        <div className="flex-1">
                          <p className="text-[12.5px] font-semibold">{entry.patientName}</p>
                          <p className="text-[11px] text-[var(--text-tertiary)]">{entry.note}</p>
                        </div>
                        <span className={entry.statusBadgeClass}>{entry.statusLabel}</span>
                      </div>
                    ) : (
                      <div className={`rounded-lg p-3 ${entry.bg}`}>
                        <p className="text-[12.5px] font-semibold flex items-center gap-2">
                          {entry.labelIcon && <i className={`${entry.labelIcon} text-[12px] text-[var(--text-tertiary)]`} />}
                          {entry.label}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </>
  );
};

export default DoctorSchedule;
