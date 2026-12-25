import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";
import { ACTIVITIES, OWNER_OPTIONS, PRIORITY_OPTIONS, TYPE_FILTERS, TYPE_OPTIONS } from "./activitiesData";

const BREAKDOWN = [
  { label: "Calls", icon: "icon-phone text-[13px] text-primary-600", count: 42 },
  { label: "Meetings", icon: "icon-video text-[13px] text-info-600", count: 18 },
  { label: "Tasks", icon: "icon-list-todo text-[13px] u-color-color-accent-600", count: 64 },
  { label: "Emails", icon: "icon-mail text-[13px] text-success-600", count: 96 },
];

const UPCOMING = ["Renewal call · Tomorrow, 9 AM", "QBR · Jul 24, 2 PM"];

const Activities = () => {
  const [type, setType] = useState("All Types");
  const [owner, setOwner] = useState("All Owners");
  const [priority, setPriority] = useState("All Priorities");
  const [todayOnly, setTodayOnly] = useState(false);

  const typeFilter = TYPE_FILTERS[type];
  const visible = ACTIVITIES.filter(
    (activity) =>
      (!typeFilter || activity.type === typeFilter) &&
      (owner === "All Owners" || activity.owner === owner) &&
      (priority === "All Priorities" || activity.priority === priority) &&
      (!todayOnly || activity.today),
  );

  return (
    <>
      <Breadcrumb title="فعالیت‌ها" />
      <main className="p-4 lg:p-6 space-y-6 w-full max-w-full">
        {/* ============ Page Title ============ */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display font-bold text-[21px]">فعالیت‌ها</h1>
            <p className="text-[12.5px] mt-1 text-tertiary">All calls, meetings, tasks and notes in one timeline</p>
          </div>
          <Link to={all_routes.activityAdd} className="btn btn-primary !text-[12.5px]">
            <i className="icon-plus text-[13px]" />
            ثبت فعالیت
          </Link>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          {/* ============ Filters + Timeline ============ */}
          <div className="xl:col-span-8 space-y-4">
            <div className="surface-card p-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <Select
                  aria-label="نوع"
                  options={TYPE_OPTIONS}
                  value={type}
                  onChange={(value) => setType(value ?? "All Types")}
                />
                <Select
                  aria-label="مالک"
                  options={OWNER_OPTIONS}
                  value={owner}
                  onChange={(value) => setOwner(value ?? "All Owners")}
                />
                <Select
                  aria-label="اولویت"
                  options={PRIORITY_OPTIONS}
                  value={priority}
                  onChange={(value) => setPriority(value ?? "All Priorities")}
                />
                <button
                  type="button"
                  className={`btn ${todayOnly ? "btn-primary" : "btn-outline"} !text-[12.5px] ms-auto`}
                  aria-pressed={todayOnly}
                  onClick={() => setTodayOnly((current) => !current)}
                >
                  <i className="icon-calendar text-[13px]" />
                  امروز
                </button>
              </div>
            </div>

            <div className="surface-card p-5">
              {visible.length > 0 ? (
                <div className="step-rail">
                  {visible.map((activity, index) => (
                    <div
                      key={activity.id}
                      className={`flex items-start gap-3${index < visible.length - 1 ? " pb-5" : ""}`}
                    >
                      <span className={`icon-chip ${activity.chip} size-8 shrink-0`}>
                        <i className={`${activity.icon} text-[13px]`} />
                      </span>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <p className="text-[12.5px] font-semibold">{activity.title}</p>
                          <span className={`badge-soft ${activity.badge.className} !text-[10px]`}>
                            {activity.badge.label}
                          </span>
                        </div>
                        <p className="text-[11.5px] mt-0.5 text-tertiary">{activity.detail}</p>
                        <p className="text-[11px] mt-1 text-tertiary">{activity.when}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-6 flex flex-col items-center text-center">
                  <span className="grid place-items-center size-14 rounded-2xl mb-4 u-background-surface-sunken">
                    <i className="icon-inbox text-[24px] u-color-text-tertiary" />
                  </span>
                  <h3 className="font-display font-bold text-[15px]">No activities found</h3>
                  <p className="text-[12.5px] mt-1 max-w-sm u-color-text-tertiary">
                    Try another type, owner or priority, or turn off Today.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* ============ Right Rail ============ */}
          <div className="xl:col-span-4 space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">Activity Breakdown</h2>
              <div className="space-y-2.5">
                {BREAKDOWN.map((row) => (
                  <div key={row.label} className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-[12.5px]">
                      <i className={row.icon} />
                      {row.label}
                    </span>
                    <span className="text-[12px] font-semibold">{row.count}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">پیش‌رو</h2>
              <div className="space-y-3">
                {UPCOMING.map((item) => (
                  <div key={item} className="flex items-center gap-2.5 text-[12.5px]">
                    <i className="icon-calendar-days text-[13px] text-tertiary" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default Activities;
