import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import Select from "../../../components/select/Select";
import WizardSteps from "../../../components/wizard/WizardSteps";
import { useWizard } from "../../../hooks/useWizard";
import { all_routes } from "../../../routes/all_routes";

const TRIP_TYPE_OPTIONS = ["Business", "Leisure", "Group"].map((value) => ({
  value,
  label: value,
}));

type Traveler = { id: string; name: string };

const TripAdd = () => {
  const navigate = useNavigate();
  const [tripName, setTripName] = useState("");
  const [destination, setDestination] = useState("");
  const [tripType, setTripType] = useState("Business");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [travelers, setTravelers] = useState<Traveler[]>([{ id: "T-1", name: "" }]);
  const wizard = useWizard(3, () => navigate(all_routes.tripsList));

  const addTraveler = () =>
    setTravelers((current) => [...current, { id: `T-${Date.now()}`, name: "" }]);

  return (
    <>
      <Breadcrumb title="Create Trip" />
      <main className="p-4 lg:p-6 space-y-5 w-full mx-auto max-w-full">
        <div className="flex items-center gap-3">
          <Link
            to={all_routes.tripsList}
            className="header-icon-btn"
            aria-label="بازگشت"
          >
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">Create Trip</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              <span className="flex items-center gap-1.5">
                <i className="icon-check text-[11px] u-color-color-success-500" />
                Autosaved just now
              </span>
            </p>
          </div>
        </div>
        {/* ============ Step Indicator ============ */}
        <WizardSteps wizard={wizard} labels={["Trip Info", "Travelers", "Review"]} />
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-4">
          {/* ============ Main Form ============ */}
          <div className="space-y-4">
            {/* ============ Step 1: Trip Info ============ */}
            <div className={wizard.step === 1 ? "" : "hidden"}>
              <div className="surface-card p-5 lg:p-6 space-y-5">
                <h2 className="font-display font-bold text-[14px]">
                  Trip Information
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                      Trip Name{" "}
                      <span className="u-color-color-danger-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="tripName"
                      value={tripName}
                      onChange={(event) => setTripName(event.target.value)}
                      placeholder="e.g. Paris Product Summit"
                      className="w-full field-control"
                    />
                  </div>
                  <div>
                    <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                      مقصد
                    </label>
                    <input
                      type="text"
                      id="tripDestination"
                      value={destination}
                      onChange={(event) => setDestination(event.target.value)}
                      placeholder="City, Country"
                      className="w-full field-control"
                    />
                  </div>
                  <div>
                    <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                      Trip Type
                    </label>
                    <Select

                      inputId="tripType"

                      options={TRIP_TYPE_OPTIONS}

                      value={tripType}

                      onChange={(value) => setTripType(value ?? "Business")}

                    />
                  </div>
                  <div>
                    <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                      تاریخ شروع
                    </label>
                    <input
                      type="text"
                      id="tripStartDate"
                      value={startDate}
                      onChange={(event) => setStartDate(event.target.value)}
                      placeholder="Jul 22, 2026"
                      className="w-full field-control"
                    />
                  </div>
                  <div>
                    <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                      تاریخ پایان
                    </label>
                    <input
                      type="text"
                      id="tripEndDate"
                      value={endDate}
                      onChange={(event) => setEndDate(event.target.value)}
                      placeholder="Jul 26, 2026"
                      className="w-full field-control"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Trip Purpose
                  </label>
                  <div className="mt-1.5 rounded-lg overflow-hidden u-border-1px-solid-border-subtle">
                    <div className="flex items-center gap-1 p-1.5 border-b u-background-surface-sunken_border-color-border-subtle">
                      <button
                        type="button"
                        className="header-icon-btn !size-7"
                        aria-label="پررنگ"
                      >
                        <i className="icon-bold text-[12px]" />
                      </button>
                      <button
                        type="button"
                        className="header-icon-btn !size-7"
                        aria-label="نمای فهرستی"
                      >
                        <i className="icon-list text-[12px]" />
                      </button>
                    </div>
                    <textarea
                      id="tripPurpose"
                      rows={3}
                      placeholder="Describe the purpose of this trip…"
                      className="w-full p-3 text-[12.5px] outline-none u-background-surface-raised"
                      defaultValue={""}
                    />
                  </div>
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Cover Image
                  </label>
                  <div className="flex items-center justify-center p-6 rounded-lg border-2 border-dashed text-center mt-1.5 u-border-color-border-default">
                    <div>
                      <i className="icon-image-plus text-[22px] u-color-text-tertiary" />
                      <p className="text-[11.5px] mt-1.5 u-color-text-tertiary">
                        Upload a cover photo for this trip
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* ============ Step 2: Travelers ============ */}
            <div className={wizard.step === 2 ? "" : "hidden"}>
              <div className="surface-card p-5 lg:p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-display font-bold text-[14px]">
                    مسافران
                  </h2>
                  <button
                    type="button"
                    className="btn btn-outline !text-[11.5px] !py-1.5"
                    onClick={addTraveler}
                  >
                    <i className="icon-plus text-[12px]" />
                    Add Traveler
                  </button>
                </div>
                <div className="space-y-2.5">
                  {travelers.map((traveler) => (
                    <div
                      key={traveler.id}
                      className="traveler-row flex items-center gap-2.5 p-3 rounded-lg u-background-surface-sunken"
                    >
                      <input
                        type="text"
                        placeholder="Traveler name or email"
                        className="traveler-name flex-1 py-2 px-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-raised_border-1px-solid-border-subtle"
                        value={traveler.name}
                        onChange={(event) =>
                          setTravelers((current) =>
                            current.map((entry) =>
                              entry.id === traveler.id
                                ? { ...entry, name: event.target.value }
                                : entry,
                            ),
                          )
                        }
                      />
                      <button
                        type="button"
                        className="header-icon-btn !size-8 u-color-color-danger-600 traveler-row-remove"
                        onClick={() =>
                          setTravelers((current) =>
                            current.filter((entry) => entry.id !== traveler.id),
                          )
                        }
                        aria-label="حذف"
                      >
                        <i className="icon-circle-minus text-[14px]" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            {/* ============ Step 3: Review ============ */}
            <div className={wizard.step === 3 ? "" : "hidden"}>
              <div className="surface-card p-5 lg:p-6">
                <h2 className="font-display font-bold text-[14px] mb-4">
                  Review &amp; Confirm
                </h2>
                <div className="space-y-4">
                  <div>
                    <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 u-color-text-tertiary">
                      Trip Information
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[12.5px]">
                      {[
                        ["Trip Name", tripName],
                        ["Destination", destination],
                        ["Trip Type", tripType],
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
                      مسافران
                    </p>
                    <div className="space-y-2 text-[12.5px]">
                      {travelers.length ? (
                        travelers.map((traveler) => (
                          <div
                            key={traveler.id}
                            className="p-2.5 rounded-lg u-background-surface-sunken"
                          >
                            {traveler.name.trim() || "Unnamed traveler"}
                          </div>
                        ))
                      ) : (
                        <p className="u-color-text-tertiary">No travelers added.</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* ============ Right Rail ============ */}
          <div className="space-y-4">
            <div className="surface-card p-5 space-y-3">
              <h2 className="font-display font-bold text-[13px]">
                Trip Preview
              </h2>
              <div className="flex items-center gap-3">
                <span className="icon-chip is-primary size-10 shrink-0">
                  <i className="icon-map-pin text-[16px]" />
                </span>
                <div className="min-w-0">
                  <p className="text-[12.5px] font-semibold truncate">
                    Paris Product Summit
                  </p>
                  <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                    Paris, France
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-[11.5px] u-color-text-tertiary">
                <i className="icon-calendar text-[12px]" />
                <span>Jul 22 – Jul 26, 2026</span>
              </div>
              <span className="badge-soft badge-primary !text-[11px]">
                کسب‌وکار
              </span>
            </div>
            <div className="surface-card p-5 space-y-2.5">
              <h2 className="font-display font-bold text-[13px]">
                Estimated Budget
              </h2>
              <div className="space-y-1.5 text-[12px]">
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">پروازها</span>
                  <span className="font-semibold">$480</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">هتل</span>
                  <span className="font-semibold">$620</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">Food</span>
                  <span className="font-semibold">$210</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">فعالیت‌ها</span>
                  <span className="font-semibold">$150</span>
                </div>
              </div>
              <div className="flex items-center justify-between pt-2 border-t text-[12.5px] u-border-color-border-subtle">
                <span className="font-semibold">مجموع</span>
                <span className="font-bold u-color-color-primary-600">
                  $1,460
                </span>
              </div>
            </div>
            <div className="surface-card p-5 space-y-2.5">
              <h2 className="font-display font-bold text-[13px]">
                Trip Checklist
              </h2>
              <label className="flex items-center gap-2.5 text-[12.5px]">
                <input
                  type="checkbox"
                  defaultChecked
                  className="size-4 u-accent-color-color-primary-600"
                />
                <span>Passport valid</span>
              </label>
              <label className="flex items-center gap-2.5 text-[12.5px]">
                <input
                  type="checkbox"
                  className="size-4 u-accent-color-color-primary-600"
                />
                <span>Visa arranged</span>
              </label>
              <label className="flex items-center gap-2.5 text-[12.5px]">
                <input
                  type="checkbox"
                  className="size-4 u-accent-color-color-primary-600"
                />
                <span>Travel insurance</span>
              </label>
              <label className="flex items-center gap-2.5 text-[12.5px]">
                <input
                  type="checkbox"
                  className="size-4 u-accent-color-color-primary-600"
                />
                <span>Flights booked</span>
              </label>
            </div>
            <div className="surface-card p-4 flex gap-2.5 u-background-color-mix-in-oklab-color-primary-500-6-surface-ra">
              <i className="icon-sparkles text-[15px] shrink-0 mt-0.5 u-color-color-primary-600" />
              <p className="text-[11.5px] u-color-text-secondary">
                Tip: Add travelers early so everyone can confirm availability
                before dates are locked in.
              </p>
            </div>
          </div>
        </div>
      </main>
      <div className="sticky bottom-0 z-40 border-t px-4 lg:px-6 py-3 u-background-surface-raised_border-color-border-subtle">
        <div className="flex items-center justify-between max-w-[1200px] mx-auto">
          <div className="flex items-center gap-2">
            <Link
              to={all_routes.tripsList}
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
              <i className="icon-save text-[13px]" />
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
                  Create Trip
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

export default TripAdd;
