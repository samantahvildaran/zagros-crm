import { useState } from "react";
import { image_path } from "../../../environment";
import { Link } from "react-router-dom";
import ImageWithBasePath from "../../../components/image-with-base-path";
import SuccessModal, {
  type SuccessNotice,
} from "../../../components/modal/SuccessModal";
import { usePrelineDropdowns } from "../../../hooks/usePrelineDropdowns";
import { all_routes } from "../../../routes/all_routes";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { ChangeGateModal, ReportDelayModal } from "./flightDetailsModal";

const FlightDetails = () => {
  const [gateOpen, setGateOpen] = useState(false);
  const [delayOpen, setDelayOpen] = useState(false);
  const [delayed, setDelayed] = useState(false);
  const [notice, setNotice] = useState<SuccessNotice | null>(null);

  usePrelineDropdowns("flight-details");

  return (
    <>
    <Breadcrumb title="Flight Details" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        {/* ============ Hero ============ */}
        <div className="surface-card !p-0 overflow-hidden animate-rise-in">
          <div className="relative p-5 lg:p-6 bg-cover bg-center" style={{ backgroundImage: `url(${image_path}assets/img/flight/flight-1.jpg)` }}>
            <div className="absolute inset-0 u-background-linear-gradient-135deg-color-primary-700-color-pr opacity-90" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-black/40" />
            <div className="relative flex flex-wrap items-start justify-between gap-4 mb-5">
              <div className="flex items-center gap-3.5">
                <Link
                  to={all_routes.flightsList}
                  className="header-icon-btn !text-white/70 hover:!text-white hover:!bg-white/10"
                  aria-label="بازگشت"
                >
                  <i className="icon-arrow-left text-[16px]" />
                </Link>
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="font-display font-bold text-[20px] u-color-fff">
                      DL 1842
                    </h1>
                    {delayed ? (
                      <span className="badge-soft badge-warning !bg-white/15 !text-white">
                        <i className="icon-clock text-[9px]" />
                        با تأخیر
                      </span>
                    ) : (
                      <span className="badge-soft badge-success !bg-white/15 !text-white">
                        <i className="icon-check text-[9px]" />
                        On Time
                      </span>
                    )}
                  </div>
                  <p className="text-[12.5px] mt-1 u-color-rgb-255-255-255-0-72">
                    Delta Air Lines · Jul 22, 2026 · Boeing 767-300ER
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  to={all_routes.flightActivityLog}
                  className="btn btn-glass !text-[12.5px]"
                >
                  <i className="icon-history text-[13px]" />
                  فعالیت
                </Link>
                <div className="hs-dropdown [--placement:bottom-end] relative">
                  <button
                    type="button"
                    className="hs-dropdown-toggle btn !text-[12.5px] u-background-fff_color-color-primary-700"
                    aria-haspopup="menu"
                    aria-expanded="false"
                  >
                    عملیات
                    <i className="icon-chevron-down text-[9px] opacity-70" />
                  </button>
                  <div
                    className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 hidden transition-[opacity,margin] duration mt-2 w-56 surface-card p-1.5 z-50"
                    role="menu"
                    aria-orientation="vertical"
                  >
                    <button
                      type="button"
                      className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium hover:bg-[var(--surface-sunken)] text-start"
                      onClick={() => setGateOpen(true)}
                    >
                      <i className="icon-door-open text-[14px] u-color-color-primary-600" />
                      Change Gate
                    </button>
                    <button
                      type="button"
                      className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium hover:bg-[var(--surface-sunken)] text-start"
                      onClick={() =>
                        setNotice({
                          title: "Manifest resent",
                          message:
                            "The passenger manifest was resent to the operations team.",
                        })
                      }
                    >
                      <i className="icon-mail text-[14px] u-color-color-primary-600" />
                      Resend Manifest
                    </button>
                    <Link
                      to={all_routes.flightEdit}
                      className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium hover:bg-[var(--surface-sunken)] text-start"
                    >
                      <i className="icon-edit text-[14px] u-color-color-primary-600" />
                      Edit Flight
                    </Link>
                    <div className="my-1 h-px u-background-border-subtle" />
                    <button
                      type="button"
                      className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium hover:bg-[var(--surface-sunken)] text-start u-color-color-danger-600"
                      onClick={() => setDelayOpen(true)}
                    >
                      <i className="icon-triangle-alert text-[14px]" />
                      Report Delay
                    </button>
                  </div>
                </div>
              </div>
            </div>
            {/* Route visualization */}
            <div className="relative flex items-center gap-3 lg:gap-6 max-w-xl">
              <div className="text-center shrink-0">
                <p className="font-display font-bold text-[26px] u-color-fff leading-none">
                  JFK
                </p>
                <p className="text-[11px] mt-1 u-color-rgb-255-255-255-0-72">
                  New York
                </p>
              </div>
              <div className="flex-1 flex flex-col items-center px-1">
                <p className="text-[10.5px] mb-1.5 u-color-rgb-255-255-255-0-72">
                  7h 15m · Nonstop
                </p>
                <div className="w-full flex items-center gap-1.5">
                  <span className="size-1.5 rounded-full u-background-rgb-255-255-255-0-12" />
                  <span className="flex-1 border-t border-dashed border-white/30" />
                  <i className="icon-plane text-[15px] u-color-fff" />
                  <span className="flex-1 border-t border-dashed border-white/30" />
                  <span className="size-1.5 rounded-full u-background-rgb-255-255-255-0-12" />
                </div>
              </div>
              <div className="text-center shrink-0">
                <p className="font-display font-bold text-[26px] u-color-fff leading-none">
                  LHR
                </p>
                <p className="text-[11px] mt-1 u-color-rgb-255-255-255-0-72">
                  London
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 p-4 lg:p-5">
            <span className="badge-soft badge-neutral !text-[11.5px]">
              Gate <span className="font-bold ms-1">B22</span>
            </span>
            <span className="badge-soft badge-neutral !text-[11.5px]">
              Terminal <span className="font-bold ms-1">4</span>
            </span>
            <span className="badge-soft badge-neutral !text-[11.5px]">
              مدت<span className="font-bold ms-1">7h 15m</span>
            </span>
            <span className="badge-soft badge-neutral !text-[11.5px]">
              Load Factor <span className="font-bold ms-1">88%</span>
            </span>
            <span className="badge-soft badge-primary !text-[11.5px]">
              Base Fare <span className="font-bold ms-1">$482</span>
            </span>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
          <div className="xl:col-span-8 space-y-4">
            {/* Itinerary */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Itinerary
              </h2>
              <div className="flex items-center gap-4">
                <div className="text-center shrink-0">
                  <p className="text-[20px] font-display font-bold">8:40 PM</p>
                  <p className="text-[13px] font-semibold mt-0.5">JFK</p>
                  <p className="text-[11px] u-color-text-tertiary">
                    New York, USA
                  </p>
                </div>
                <div className="flex-1 flex flex-col items-center px-2">
                  <p className="text-[11px] u-color-text-tertiary mb-1">
                    7h 15m · Nonstop
                  </p>
                  <div className="w-full flex items-center gap-1.5">
                    <span className="size-1.5 rounded-full u-background-color-primary-500" />
                    <span className="flex-1 h-px u-background-border-subtle" />
                    <i className="icon-plane text-[13px] u-color-color-primary-600" />
                    <span className="flex-1 h-px u-background-border-subtle" />
                    <span className="size-1.5 rounded-full u-background-color-primary-500" />
                  </div>
                  <p className="text-[10.5px] mt-1 u-color-text-tertiary">
                    Boeing 767-300ER · DL1842
                  </p>
                </div>
                <div className="text-center shrink-0">
                  <p className="text-[20px] font-display font-bold">8:55 AM</p>
                  <p className="text-[13px] font-semibold mt-0.5">LHR</p>
                  <p className="text-[11px] u-color-text-tertiary">
                    London, UK (+1 day)
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-5 pt-4 u-border-top-1px-solid-border-subtle">
                <div>
                  <p className="text-[11px] u-color-text-tertiary">Aircraft</p>
                  <p className="text-[13px] font-semibold mt-0.5">Boeing 767</p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">
                    Cruising Speed
                  </p>
                  <p className="text-[13px] font-semibold mt-0.5">560 mph</p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">Distance</p>
                  <p className="text-[13px] font-semibold mt-0.5">3,451 mi</p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">Codeshare</p>
                  <p className="text-[13px] font-semibold mt-0.5">
                    Virgin Atlantic VS4
                  </p>
                </div>
              </div>
            </div>
            {/* Seat Map */}
            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display font-bold text-[14px]">
                  Cabin Occupancy
                </h2>
                <span className="text-[11.5px] u-color-text-tertiary">
                  212 / 240 seats booked
                </span>
              </div>
              <div className="space-y-3.5">
                <div>
                  <div className="flex items-center justify-between text-[12.5px] mb-1.5">
                    <span className="font-medium flex items-center gap-1.5">
                      <i className="icon-armchair text-[12px] u-color-text-tertiary" />
                      Business (24 seats)
                    </span>
                    <span className="font-semibold">22 / 24</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden bg-sunken">
                    <div className="h-full rounded-full w-[92%] bg-[var(--color-primary-500)]" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-[12.5px] mb-1.5">
                    <span className="font-medium flex items-center gap-1.5">
                      <i className="icon-armchair text-[12px] u-color-text-tertiary" />
                      Premium Economy (36 seats)
                    </span>
                    <span className="font-semibold">31 / 36</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden bg-sunken">
                    <div className="h-full rounded-full w-[86%] bg-[var(--color-info-500)]" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-[12.5px] mb-1.5">
                    <span className="font-medium flex items-center gap-1.5">
                      <i className="icon-armchair text-[12px] u-color-text-tertiary" />
                      Economy (180 seats)
                    </span>
                    <span className="font-semibold">159 / 180</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden bg-sunken">
                    <div className="h-full rounded-full w-[88%] bg-[var(--color-success-500)]" />
                  </div>
                </div>
              </div>
            </div>
            {/* Related Bookings */}
            <div className="surface-card !p-0 overflow-hidden">
              <div className="flex items-center justify-between p-5 pb-3">
                <h2 className="font-display font-bold text-[14px]">
                  Passenger Manifest
                </h2>
                <Link
                  to={all_routes.bookingsList}
                  className="text-[11px] font-semibold u-color-color-primary-600"
                >
                  مشاهده همه
                </Link>
              </div>
              <div className="overflow-x-auto scroll-thin">
                <table className="data-table w-full min-w-[560px]">
                  <thead>
                    <tr>
                      <th scope="col">Booking</th>
                      <th scope="col">Passenger</th>
                      <th scope="col">Class</th>
                      <th scope="col">Seat</th>
                      <th scope="col">Baggage</th>
                      <th scope="col">وضعیت</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="font-semibold">BK-7712</td>
                      <td>Renee Foster</td>
                      <td>کسب‌وکار</td>
                      <td>2A</td>
                      <td>2 × 32kg</td>
                      <td>
                        <span className="badge-soft badge-success">
                          تأییدشده
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="font-semibold">BK-7710</td>
                      <td>Tom Baxter</td>
                      <td>Economy</td>
                      <td>24C</td>
                      <td>1 × 23kg</td>
                      <td>
                        <span className="badge-soft badge-success">
                          تأییدشده
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="font-semibold">BK-7705</td>
                      <td>Maria Chen</td>
                      <td>Premium Economy</td>
                      <td>11F</td>
                      <td>1 × 23kg</td>
                      <td>
                        <span className="badge-soft badge-success">
                          تأییدشده
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="font-semibold">BK-7698</td>
                      <td>James Wu</td>
                      <td>Economy</td>
                      <td>31A</td>
                      <td>0</td>
                      <td>
                        <span className="badge-soft badge-warning">
                          Checked-in
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            {/* Price Breakdown */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Average Fare Breakdown
              </h2>
              <div className="space-y-2 text-[12.5px]">
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">کرایه پایه</span>
                  <span className="font-semibold">$482.00</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">Fuel Surcharge</span>
                  <span className="font-semibold">$96.00</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">Airport Taxes</span>
                  <span className="font-semibold">$54.40</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">Service Fee</span>
                  <span className="font-semibold">$18.00</span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t text-[14px] font-bold u-border-color-border-subtle">
                  <span>Avg. Ticket Price</span>
                  <span>$650.40</span>
                </div>
              </div>
            </div>
            {/* Timeline / activity */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Flight Activity
              </h2>
              <div className="space-y-0">
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="icon-chip is-primary size-8 shrink-0">
                      <i className="icon-armchair text-[13px]" />
                    </span>
                    <span className="w-px flex-1 my-1 u-background-border-subtle" />
                  </div>
                  <div className="pb-4">
                    <p className="text-[12.5px] font-medium">
                      Boarding opened at{" "}
                      <span className="font-semibold">Gate B22</span>
                    </p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                      Today, 7:55 PM · Gate Agent
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="icon-chip is-success size-8 shrink-0">
                      <i className="icon-file-check text-[13px]" />
                    </span>
                    <span className="w-px flex-1 my-1 u-background-border-subtle" />
                  </div>
                  <div className="pb-4">
                    <p className="text-[12.5px] font-medium">
                      Boarding pass issued to{" "}
                      <span className="font-semibold">212 passengers</span>
                    </p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                      Today, 7:10 PM · Check-in System
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="icon-chip is-neutral size-8 shrink-0">
                      <i className="icon-plane text-[13px]" />
                    </span>
                  </div>
                  <div>
                    <p className="text-[12.5px] font-medium">
                      Flight scheduled ·{" "}
                      <span className="font-semibold">DL 1842 JFK–LHR</span>
                    </p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                      Jun 1, 2026 · Ops Planning
                    </p>
                  </div>
                </div>
              </div>
            </div>
            {/* Internal notes */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3">
                Internal Notes
              </h2>
              <div className="space-y-3 mb-3">
                <div className="flex items-start gap-2.5">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-12.jpg"
                    className="size-7 rounded-full object-cover shrink-0 mt-0.5"
                    alt="Ops Team member profile photo"
                  />
                  <div className="min-w-0 flex-1 p-2.5 rounded-lg u-background-surface-sunken">
                    <p className="text-[12px]">
                      <span className="font-semibold">Ops Team</span>{" "}
                      <span className="u-color-text-tertiary">1 hour ago</span>
                    </p>
                    <p className="text-[12.5px] mt-0.5">
                      Weather looks clear for departure window. Catering
                      upgraded for business class due to partner airline
                      codeshare.
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="افزودن یادداشت داخلی…"
                  className="flex-1 py-2 px-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                />
                <button type="button" className="btn btn-primary !text-[12px]">
                  افزودن
                </button>
              </div>
            </div>
          </div>
          {/* Right rail */}
          <div className="xl:col-span-4 space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">
                Aircraft &amp; Crew
              </h2>
              <div className="flex items-center gap-2.5">
                <span className="icon-chip is-neutral size-10">
                  <i className="icon-plane text-[16px]" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[13px] font-semibold truncate">
                    N185DN · Boeing 767-300ER
                  </span>
                  <span className="block text-[11.5px] truncate u-color-text-tertiary">
                    Registered 2011 · 240 seats
                  </span>
                </span>
              </div>
              <div className="mt-3 pt-3 space-y-1.5 text-[12px] u-border-top-1px-solid-border-subtle">
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-user text-[12px]" />
                  Capt. David Reyes (PIC)
                </p>
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-user text-[12px]" />
                  F/O Lena Kowalski
                </p>
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-users text-[12px]" />8 cabin crew assigned
                </p>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">
                Weather &amp; Delay Risk
              </h2>
              <div className="flex items-center gap-3 p-3 rounded-lg u-background-surface-sunken">
                <span className="icon-chip is-success size-9 shrink-0">
                  <i className="icon-cloud-sun text-[15px]" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[12.5px] font-semibold">
                    Clear skies at both ends
                  </p>
                  <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                    Delay risk: Low (4%)
                  </p>
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">
                Baggage
              </h2>
              <p className="text-[12.5px] leading-relaxed">
                Belt 6, Terminal 5 (LHR arrivals)
                <br />
                Carousel opens 15 min after landing
              </p>
              <p className="text-[11.5px] mt-2 flex items-center gap-1.5 u-color-text-tertiary">
                <i className="icon-luggage text-[11px]" />
                318 checked bags · 2 oversized
              </p>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">
                اسناد
              </h2>
              <div className="flex items-center gap-2.5">
                <i className="icon-file-text text-[15px] u-color-text-tertiary" />
                <span className="text-[12.5px] flex-1">
                  Flight Manifest.pdf
                </span>
                <button
                  type="button"
                  className="header-icon-btn !size-7"
                  aria-label="دانلود"
                >
                  <i className="icon-download text-[12px]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <ChangeGateModal
        open={gateOpen}
        onClose={() => setGateOpen(false)}
        onConfirm={() => {
          setGateOpen(false);
          setNotice({
            title: "Gate updated",
            message:
              "Flight DL 1842 has been reassigned and passengers notified.",
          });
        }}
      />
      <ReportDelayModal
        open={delayOpen}
        onClose={() => setDelayOpen(false)}
        onConfirm={() => {
          setDelayOpen(false);
          setDelayed(true);
          setNotice({
            title: "Delay reported",
            message: "Flight status updated and passengers will be notified.",
          });
        }}
      />
      <SuccessModal notice={notice} onClose={() => setNotice(null)} />
    </>
  );
};

export default FlightDetails;
