import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import Select from "../../../components/select/Select";
import WizardSteps from "../../../components/wizard/WizardSteps";
import { useWizard } from "../../../hooks/useWizard";
import { all_routes } from "../../../routes/all_routes";

const LABEL =
  "text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary";
const CREW_INPUT =
  "flex-1 py-2 px-2.5 text-[12.5px] outline-none u-background-surface-raised_border-1px-solid-border-subtle_bor";
const toOptions = (values: string[]) =>
  values.map((value) => ({ value, label: value }));

const AIRLINES = ["Delta", "United", "Emirates"];
const AIRCRAFT = ["Boeing 767", "Boeing 787", "Airbus A380"];

const FARE_FIELDS = [
  { key: "economy", id: "fareEconomy", label: "Economy Fare", placeholder: "$482.00" },
  { key: "premium", id: "farePremium", label: "Premium Economy Fare", placeholder: "$720.00" },
  { key: "business", id: "fareBusiness", label: "Business Fare", placeholder: "$1,850.00" },
  { key: "surcharge", id: "fareSurcharge", label: "Fuel Surcharge", placeholder: "$96.00" },
  { key: "taxes", id: "fareTaxes", label: "Airport Taxes", placeholder: "$54.40" },
  { key: "serviceFee", id: "fareServiceFee", label: "Service Fee", placeholder: "$18.00" },
] as const;

type FareKey = (typeof FARE_FIELDS)[number]["key"];
type CrewMember = { id: string; name: string; role: string };

const ReviewPair = ({ label, value }: { label: string; value: string }) => (
  <div>
    <p className="u-color-text-tertiary">{label}</p>
    <p className="font-semibold">{value || "—"}</p>
  </div>
);

const FlightAdd = () => {
  const navigate = useNavigate();
  const [flightNumber, setFlightNumber] = useState("");
  const [airline, setAirline] = useState(AIRLINES[0]);
  const [departure, setDeparture] = useState("");
  const [arrival, setArrival] = useState("");
  const [departureTime, setDepartureTime] = useState("");
  const [aircraft, setAircraft] = useState(AIRCRAFT[0]);
  const [notes, setNotes] = useState("");
  const [crew, setCrew] = useState<CrewMember[]>([
    { id: "C-1", name: "", role: "" },
  ]);
  const [fares, setFares] = useState<Record<FareKey, string>>({
    economy: "",
    premium: "",
    business: "",
    surcharge: "",
    taxes: "",
    serviceFee: "",
  });
  const wizard = useWizard(3, () => navigate(all_routes.flightsList));

  return (
    <>
      <Breadcrumb title="Add Flight" />
      <main className="p-4 lg:p-6 space-y-5 w-full mx-auto max-w-full">
        <div className="flex items-center gap-3">
          <Link
            to={all_routes.flightsList}
            className="header-icon-btn"
            aria-label="بازگشت"
          >
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">Add Flight</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              <span className="flex items-center gap-1.5">
                <i className="icon-check text-[11px] u-color-color-success-500" />
                Autosaved just now
              </span>
            </p>
          </div>
        </div>

        <WizardSteps
          wizard={wizard}
          labels={["Flight Info", "Pricing", "Review"]}
        />

        {/* ============ Step 1: Flight Info ============ */}
        <div className={wizard.step === 1 ? "space-y-5" : "space-y-5 hidden"}>
          <div className="surface-card p-5 lg:p-6 space-y-5">
            <h2 className="font-display font-bold text-[14px]">
              Flight Information
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={LABEL} htmlFor="flightNumber">
                  Flight Number{" "}
                  <span className="u-color-color-danger-500">*</span>
                </label>
                <input
                  type="text"
                  id="flightNumber"
                  value={flightNumber}
                  onChange={(event) => setFlightNumber(event.target.value)}
                  placeholder="e.g. DL 1842"
                  className="w-full field-control"
                />
              </div>
              <div>
                <label className={LABEL} htmlFor="flightAirline">
                  Airline <span className="u-color-color-danger-500">*</span>
                </label>
                <Select
                  inputId="flightAirline"
                  options={toOptions(AIRLINES)}
                  value={airline}
                  onChange={(value) => setAirline(value ?? AIRLINES[0])}
                />
              </div>
              <div>
                <label className={LABEL} htmlFor="flightDeparture">
                  Departure Airport
                </label>
                <input
                  type="text"
                  id="flightDeparture"
                  value={departure}
                  onChange={(event) => setDeparture(event.target.value)}
                  placeholder="JFK"
                  className="w-full field-control"
                />
              </div>
              <div>
                <label className={LABEL} htmlFor="flightArrival">
                  Arrival Airport
                </label>
                <input
                  type="text"
                  id="flightArrival"
                  value={arrival}
                  onChange={(event) => setArrival(event.target.value)}
                  placeholder="LHR"
                  className="w-full field-control"
                />
              </div>
              <div>
                <label className={LABEL} htmlFor="flightDepartureTime">
                  Departure Date/Time
                </label>
                <input
                  type="text"
                  id="flightDepartureTime"
                  value={departureTime}
                  onChange={(event) => setDepartureTime(event.target.value)}
                  placeholder="Jul 22, 2026, 8:40 PM"
                  className="w-full field-control"
                />
              </div>
              <div>
                <label className={LABEL} htmlFor="flightAircraft">
                  Aircraft
                </label>
                <Select
                  inputId="flightAircraft"
                  options={toOptions(AIRCRAFT)}
                  value={aircraft}
                  onChange={(value) => setAircraft(value ?? AIRCRAFT[0])}
                />
              </div>
            </div>

            <div>
              <label className={LABEL} htmlFor="flightNotes">
                یادداشت‌ها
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
                    aria-label="مورب"
                  >
                    <i className="icon-italic text-[12px]" />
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
                  id="flightNotes"
                  rows={3}
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                  placeholder="Operational notes…"
                  className="w-full p-3 text-[12.5px] outline-none u-background-surface-raised"
                />
              </div>
            </div>
          </div>

          <div className="surface-card p-5 lg:p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-[14px]">
                Crew Assignment
              </h2>
              <button
                type="button"
                className="btn btn-outline !text-[11.5px] !py-1.5"
                onClick={() =>
                  setCrew((current) => [
                    ...current,
                    { id: `C-${Date.now()}`, name: "", role: "" },
                  ])
                }
              >
                <i className="icon-plus text-[12px]" />
                Add Crew
              </button>
            </div>
            <div className="space-y-2.5">
              {crew.map((member) => (
                <div
                  key={member.id}
                  className="flex items-center gap-2.5 p-3 rounded-lg u-background-surface-sunken"
                >
                  <input
                    type="text"
                    placeholder="Crew member name"
                    className={CREW_INPUT}
                    value={member.name}
                    onChange={(event) =>
                      setCrew((current) =>
                        current.map((entry) =>
                          entry.id === member.id
                            ? { ...entry, name: event.target.value }
                            : entry,
                        ),
                      )
                    }
                  />
                  <input
                    type="text"
                    placeholder="Role"
                    className={CREW_INPUT}
                    value={member.role}
                    onChange={(event) =>
                      setCrew((current) =>
                        current.map((entry) =>
                          entry.id === member.id
                            ? { ...entry, role: event.target.value }
                            : entry,
                        ),
                      )
                    }
                  />
                  <button
                    type="button"
                    className="header-icon-btn !size-8 u-color-color-danger-600"
                    aria-label="حذف"
                    onClick={() =>
                      setCrew((current) =>
                        current.filter((entry) => entry.id !== member.id),
                      )
                    }
                  >
                    <i className="icon-circle-minus text-[14px]" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ============ Step 2: Pricing ============ */}
        <div className={wizard.step === 2 ? "space-y-5" : "space-y-5 hidden"}>
          <div className="surface-card p-5 lg:p-6 space-y-5">
            <h2 className="font-display font-bold text-[14px]">Fare Pricing</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {FARE_FIELDS.map((field) => (
                <div key={field.key}>
                  <label className={LABEL} htmlFor={field.id}>
                    {field.label}
                  </label>
                  <input
                    type="text"
                    id={field.id}
                    value={fares[field.key]}
                    onChange={(event) =>
                      setFares((current) => ({
                        ...current,
                        [field.key]: event.target.value,
                      }))
                    }
                    placeholder={field.placeholder}
                    className="w-full field-control"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ============ Step 3: Review ============ */}
        <div className={wizard.step === 3 ? "space-y-5" : "space-y-5 hidden"}>
          <div className="surface-card p-5 lg:p-6">
            <h2 className="font-display font-bold text-[14px] mb-4">
              Review &amp; Confirm
            </h2>
            <div className="space-y-4">
              <div>
                <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 u-color-text-tertiary">
                  Flight Information
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[12.5px]">
                  <ReviewPair
                    label="Flight Number"
                    value={flightNumber.trim()}
                  />
                  <ReviewPair label="Airline" value={airline} />
                  <ReviewPair
                    label="Departure Airport"
                    value={departure.trim()}
                  />
                  <ReviewPair label="Arrival Airport" value={arrival.trim()} />
                  <ReviewPair
                    label="Departure Date/Time"
                    value={departureTime.trim()}
                  />
                  <ReviewPair label="Aircraft" value={aircraft} />
                </div>
              </div>
              <div className="pt-4 border-t u-border-color-border-subtle">
                <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 u-color-text-tertiary">
                  Crew
                </p>
                <div className="space-y-2 text-[12.5px]">
                  {crew.length === 0 ? (
                    <p className="u-color-text-tertiary">No crew added.</p>
                  ) : (
                    crew.map((member) => (
                      <div
                        key={member.id}
                        className="flex items-center justify-between p-2.5 rounded-lg u-background-surface-sunken"
                      >
                        <span>{member.name.trim() || "Unnamed crew"}</span>
                        <span className="font-semibold">
                          {member.role.trim() || "—"}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>
              <div className="pt-4 border-t u-border-color-border-subtle">
                <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 u-color-text-tertiary">
                  Fare Pricing
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[12.5px]">
                  {FARE_FIELDS.map((field) => (
                    <ReviewPair
                      key={field.key}
                      label={field.label}
                      value={fares[field.key].trim()}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <div className="sticky bottom-0 z-40 border-t px-4 lg:px-6 py-3 u-background-surface-raised_border-color-border-subtle">
        <div className="flex items-center justify-between max-w-[880px] mx-auto">
          <div className="flex items-center gap-2">
            <Link
              to={all_routes.flightsList}
              className="btn btn-outline !text-[12.5px] order-last ms-auto"
            >
              انصراف
            </Link>
            <button
              type="button"
              className={`btn btn-outline !text-[12.5px]${
                wizard.isFirst ? " hidden" : ""
              }`}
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
                  Create Flight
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

export default FlightAdd;
