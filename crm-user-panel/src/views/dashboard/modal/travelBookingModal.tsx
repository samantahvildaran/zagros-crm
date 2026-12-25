import { useState } from "react";
import Drawer from "../../../components/drawer/Drawer";
import ScrollToTop from "../../../components/scroll-to-top/ScrollToTop";

export type TripDetail = {
  id: string;
  icon: string;
  iconClass: string;
  title: string;
  subtitle: string;
  rows: [label: string, value: string][];
  status: string;
  statusClass: string;
  note: string;
};

interface TravelBookingModalProps {
  copilotOpen: boolean;
  onCopilotClose: () => void;
  trip: TripDetail | null;
  onTripClose: () => void;
}

const copilotPrompts = [
  "Build a 6-day Tokyo + Kyoto itinerary under $2,200",
  "Which travelers need rebooking due to the Tokyo typhoon watch?",
  "Suggest dynamic pricing changes for JFK–LHR this week",
  "Draft a Golden Week capacity plan for APAC routes",
];

// Overlays for the Travel Booking dashboard: the AI Travel Copilot drawer, the booking detail
// drawer (opened from the bookings table, Upcoming Flights and Recent Bookings) and scroll-to-top.
const TravelBookingModal = ({
  copilotOpen,
  onCopilotClose,
  trip: selectedTrip,
  onTripClose,
}: TravelBookingModalProps) => {
  // Keep showing the last trip while the drawer slides out after closing.
  const [trip, setTrip] = useState(selectedTrip);
  if (selectedTrip && selectedTrip !== trip) setTrip(selectedTrip);

  return (
    <>
      {/* ============ AI Copilot Panel ============ */}
      <Drawer open={copilotOpen} onClose={onCopilotClose} labelledBy="aiCopilotDrawerTitle">
        <div className="p-4 flex items-center justify-between border-b u-border-color-border-subtle_backdrop-filter-blur-8px_backgrou">
          <div className="flex items-center gap-2">
            <span className="grid place-items-center size-8 rounded-lg bg-[linear-gradient(135deg,#0ea5e9,#34d399)] text-[#fff]">
              <i className="icon-sparkles text-[14px]" />
            </span>
            <h3 id="aiCopilotDrawerTitle" className="font-display font-bold text-[15px]">
              AI Travel Copilot
            </h3>
          </div>
          <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onCopilotClose}>
            <i className="icon-x text-[15px]" />
          </button>
        </div>
        <div className="p-4 space-y-4">
          <div className="ai-callout rounded-xl p-3">
            <p className="text-[11.5px] leading-snug font-medium">
              Ask me to forecast demand, rebalance fares, build itineraries, or flag at-risk trips across your global
              travel operations.
            </p>
          </div>
          <div>
            <p className="text-[11px] font-semibold mb-2 u-color-text-tertiary">Suggested prompts</p>
            <ul className="space-y-2">
              {copilotPrompts.map((prompt) => (
                <li key={prompt}>
                  <button
                    type="button"
                    className="w-full text-left rounded-xl p-3 text-[12px] hover:bg-[var(--surface-sunken)] u-border-1px-solid-border-subtle"
                  >
                    {prompt}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[11px] font-semibold mb-2 u-color-text-tertiary">Recent answer</p>
            <div className="rounded-xl p-3 u-background-surface-sunken">
              <p className="text-[12px] leading-relaxed u-color-text-secondary">
                Based on current fare curves, shifting 14 pending Tokyo bookings to Jul 27–29 would avoid the typhoon
                window and save an average of <b>$86</b> per traveler in change fees.
              </p>
            </div>
          </div>
        </div>
        <div className="p-4 border-t mt-auto u-border-color-border-subtle">
          <div className="flex items-center gap-2">
            <input
              type="text"
              placeholder="Ask the copilot anything…"
              aria-label="از دستیار بپرس"
              className="w-full py-2.5 px-3 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
            />
            <button type="button" className="btn btn-primary !px-3" aria-label="ارسال">
              <i className="icon-send text-[13px]" />
            </button>
          </div>
        </div>
      </Drawer>

      {/* ============ Trip / Booking Detail Panel ============ */}
      <Drawer open={!!selectedTrip} onClose={onTripClose} labelledBy="tripDetailDrawerTitle">
        <div className="p-4 flex items-center justify-between border-b u-border-color-border-subtle_backdrop-filter-blur-8px_backgrou">
          <h3 id="tripDetailDrawerTitle" className="font-display font-bold text-[15px]">
            Booking Detail
          </h3>
          <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onTripClose}>
            <i className="icon-x text-[15px]" />
          </button>
        </div>
        {trip && (
          <div className="p-4 space-y-4">
            <div className="flex items-center gap-3">
              <span className={`grid place-items-center size-11 rounded-xl shrink-0 ${trip.iconClass}`}>
                <i className={`${trip.icon} text-[17px]`} />
              </span>
              <div className="min-w-0">
                <p className="text-[13.5px] font-semibold truncate">{trip.title}</p>
                <p className="text-[11px] u-color-text-tertiary">{trip.subtitle}</p>
              </div>
            </div>
            <ul className="space-y-2 text-[12px]">
              {trip.rows.map(([label, value]) => (
                <li key={label} className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">{label}</span>
                  <span className="font-semibold">{value}</span>
                </li>
              ))}
              <li className="flex items-center justify-between">
                <span className="u-color-text-tertiary">وضعیت</span>
                <span className={`badge-soft ${trip.statusClass}`}>{trip.status}</span>
              </li>
            </ul>
            <div className="rounded-xl p-3 u-background-surface-sunken_border-1px-solid-border-subtle">
              <p className="text-[11px] leading-relaxed u-color-text-secondary">{trip.note}</p>
            </div>
          </div>
        )}
        <div className="p-4 border-t mt-auto u-border-color-border-subtle">
          <button type="button" className="btn btn-primary w-full !text-[12.5px]">
            Manage Booking
          </button>
        </div>
      </Drawer>

      <ScrollToTop />
    </>
  );
};

export default TravelBookingModal;
