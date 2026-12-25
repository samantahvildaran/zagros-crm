import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import DatePicker from "../../../components/date-picker/DatePicker";
import Select from "../../../components/select/Select";
import TimePicker from "../../../components/time-picker/TimePicker";
import WizardSteps from "../../../components/wizard/WizardSteps";
import { useWizard } from "../../../hooks/useWizard";
import { all_routes } from "../../../routes/all_routes";

const toOptions = (values: string[]) => values.map((value) => ({ value, label: value }));
const TRIP_OPTIONS = toOptions(["London Business Trip", "Bali Team Retreat"]);
const TRAVELER_OPTIONS = toOptions(["Renee Foster", "Marcus Lee"]);

const LABEL =
  "text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary";

type Activity = { id: string; name: string; time: string };

const INITIAL_ACTIVITIES: Activity[] = [
  { id: "A-1", name: "Client Meeting — Whitfield Partners", time: "10:00" },
  { id: "A-2", name: "Lunch with Marketing Team", time: "13:00" },
];

const ItineraryAdd = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [trip, setTrip] = useState(TRIP_OPTIONS[0].value);
  const [traveler, setTraveler] = useState(TRAVELER_OPTIONS[0].value);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [activities, setActivities] = useState(INITIAL_ACTIVITIES);
  const wizard = useWizard(3, () => navigate(all_routes.itinerariesList));

  const addActivity = () =>
    setActivities((current) => [
      ...current,
      { id: `A-${Date.now()}`, name: "", time: "" },
    ]);

  return (
    <>
      <Breadcrumb title="ایجاد برنامه سفر" />
      <main className="p-4 lg:p-6 w-full mx-auto max-w-full">
        <div className="flex items-center gap-3 mb-4">
          <Link
            to={all_routes.itinerariesList}
            className="header-icon-btn"
            aria-label="بازگشت"
          >
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">ایجاد برنامه سفر</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              Build a day-by-day travel plan
            </p>
          </div>
        </div>

        {/* ============ Step Indicator ============ */}
        <div className="mb-5">
          <WizardSteps
            wizard={wizard}
            labels={["Basics", "Activities", "Review"]}
          />
        </div>

        {/* ============ Step 1: Basics ============ */}
        <div className={wizard.step === 1 ? "" : "hidden"}>
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">
              Itinerary Basics
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className={LABEL} htmlFor="itineraryName">
                  Itinerary Name
                </label>
                <input
                  type="text"
                  id="itineraryName"
                  placeholder="e.g. London Business Itinerary"
                  className="w-full field-control"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                />
              </div>
              <div>
                <label className={LABEL} htmlFor="itineraryTrip">
                  Linked Trip
                </label>
                <Select
                  inputId="itineraryTrip"
                  options={TRIP_OPTIONS}
                  value={trip}
                  onChange={(value) => setTrip(value ?? TRIP_OPTIONS[0].value)}
                />
              </div>
              <div>
                <label className={LABEL} htmlFor="itineraryTraveler">
                  Traveler
                </label>
                <Select
                  inputId="itineraryTraveler"
                  options={TRAVELER_OPTIONS}
                  value={traveler}
                  onChange={(value) => setTraveler(value ?? TRAVELER_OPTIONS[0].value)}
                />
              </div>
              <div>
                <label className={LABEL} htmlFor="itineraryStartDate">
                  تاریخ شروع
                </label>
                <DatePicker
                  id="itineraryStartDate"
                  value={startDate}
                  onChange={(_dates, dateStr) => setStartDate(dateStr)}
                />
              </div>
              <div>
                <label className={LABEL} htmlFor="itineraryEndDate">
                  تاریخ پایان
                </label>
                <DatePicker
                  id="itineraryEndDate"
                  value={endDate}
                  onChange={(_dates, dateStr) => setEndDate(dateStr)}
                />
              </div>
            </div>
          </div>
        </div>

        {/* ============ Step 2: Activities ============ */}
        <div className={wizard.step === 2 ? "" : "hidden"}>
          <div className="surface-card p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-[14px]">فعالیت‌ها</h2>
              <button
                type="button"
                className="btn btn-ghost !text-[12px] !py-1.5"
                onClick={addActivity}
              >
                <i className="icon-copy-plus text-[12px]" />
                Add Activity
              </button>
            </div>
            <div className="space-y-2.5">
              {activities.map((activity) => (
                <div
                  key={activity.id}
                  className="activity-row flex items-center gap-2.5 p-3 rounded-lg u-background-surface-sunken"
                >
                  <i className="icon-grip-vertical text-[13px] u-color-text-tertiary" />
                  <input
                    type="text"
                    placeholder="Activity name"
                    className="activity-name flex-1 bg-transparent text-[12.5px] outline-none"
                    value={activity.name}
                    onChange={(event) =>
                      setActivities((current) =>
                        current.map((entry) =>
                          entry.id === activity.id
                            ? { ...entry, name: event.target.value }
                            : entry,
                        ),
                      )
                    }
                  />
                  <TimePicker
                    className="activity-time py-1.5 px-2 rounded-md text-[12px] outline-none u-background-surface-base_border-1px-solid-border-subtle w-28"
                    value={activity.time}
                    onChange={(_dates, timeStr) =>
                      setActivities((current) =>
                        current.map((entry) =>
                          entry.id === activity.id
                            ? { ...entry, time: timeStr }
                            : entry,
                        ),
                      )
                    }
                  />
                  <button
                    type="button"
                    className="header-icon-btn !size-7 activity-row-remove"
                    onClick={() =>
                      setActivities((current) =>
                        current.filter((entry) => entry.id !== activity.id),
                      )
                    }
                    aria-label="بستن"
                  >
                    <i className="icon-x text-[12px]" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ============ Step 3: Review & Sharing ============ */}
        <div className={`${wizard.step === 3 ? "" : "hidden "}space-y-4`}>
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">
              Review &amp; Confirm
            </h2>
            <div className="space-y-4">
              <div>
                <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 u-color-text-tertiary">
                  Itinerary Basics
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[12.5px]">
                  {[
                    ["Itinerary Name", name],
                    ["Linked Trip", trip],
                    ["Traveler", traveler],
                    ["Dates", `${startDate || "—"} – ${endDate || "—"}`],
                  ].map(([label, value]) => (
                    <div key={label}>
                      <p className="u-color-text-tertiary">{label}</p>
                      <p className="font-semibold">{value || "—"}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="pt-4 border-t u-border-color-border-subtle">
                <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 u-color-text-tertiary">
                  فعالیت‌ها
                </p>
                <div className="space-y-2 text-[12.5px]">
                  {activities.length ? (
                    activities.map((activity) => (
                      <div
                        key={activity.id}
                        className="flex items-center justify-between p-2.5 rounded-lg u-background-surface-sunken"
                      >
                        <span>{activity.name.trim() || "Untitled activity"}</span>
                        <span className="font-semibold">{activity.time || "—"}</span>
                      </div>
                    ))
                  ) : (
                    <p className="u-color-text-tertiary">No activities added.</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">اشتراک‌گذاری</h2>
            <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
              <span className="text-[12.5px] font-medium">
                Allow collaborators to edit this itinerary
              </span>
              <label className="toggle-switch">
                <input type="checkbox" id="itineraryAllowEdit" />
                <span className="toggle-track" />
                <span className="toggle-thumb" />
              </label>
            </div>
          </div>
        </div>
      </main>

      <div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle">
        <div className="px-4 lg:px-6 py-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Link
              to={all_routes.itinerariesList}
              className="btn btn-outline !text-[12.5px] order-last ms-auto"
            >
              انصراف
            </Link>
            <button
              type="button"
              className={`btn btn-outline !text-[12.5px]${wizard.isFirst ? " hidden" : ""}`}
              onClick={wizard.back}
            >
              <i className="icon-arrow-left text-[13px]" />
              بازگشت
            </button>
          </div>
          <div className="flex items-center gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px]">
              ذخیره پیش‌نویس
            </button>
            <button
              type="button"
              className="btn btn-primary !text-[12.5px]"
              onClick={wizard.next}
            >
              {wizard.isLast ? (
                <>
                  <i className="icon-check text-[13px]" />
                  Create Itinerary
                </>
              ) : (
                <>
                  ادامه
                  <i className="icon-arrow-right text-[13px]" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ItineraryAdd;
