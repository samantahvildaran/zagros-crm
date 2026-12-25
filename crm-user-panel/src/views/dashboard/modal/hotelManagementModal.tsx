import { useState } from "react";
import Drawer from "../../../components/drawer/Drawer";
import ScrollToTop from "../../../components/scroll-to-top/ScrollToTop";

export type HotelGuest = {
  id: string;
  name: string;
  initials: string;
  initialsClass: string;
  summary: string;
  tier: string;
  tierClass: string;
  reservation: string;
  ratePlan: string;
  totalStays: string;
  folioBalance: string;
  status: string;
  statusClass: string;
  preferences: string[];
  timeline: { icon: string; text: string }[];
};

interface HotelManagementModalProps {
  copilotOpen: boolean;
  onCopilotClose: () => void;
  guest: HotelGuest | null;
  onGuestClose: () => void;
}

// Overlays for the Hotel Management dashboard: the AI Concierge Copilot drawer, the guest profile
// drawer (opened from VIP arrivals and the VIP & Loyalty list) and scroll-to-top.
const HotelManagementModal = ({
  copilotOpen,
  onCopilotClose,
  guest: selectedGuest,
  onGuestClose,
}: HotelManagementModalProps) => {
  // Keep showing the last guest while the drawer slides out after closing.
  const [guest, setGuest] = useState(selectedGuest);
  if (selectedGuest && selectedGuest !== guest) setGuest(selectedGuest);

  return (
    <>
      {/* ============ AI Copilot Slide-over Drawer ============ */}
      <Drawer open={copilotOpen} onClose={onCopilotClose} labelledBy="aiCopilotDrawerTitle">
        <div className="flex items-center justify-between px-5 py-4 border-b u-border-color-border-subtle_backdrop-filter-blur-8px_backgrou">
          <div className="flex items-center gap-2">
            <span className="grid place-items-center size-8 rounded-lg u-background-linear-gradient-135deg-color-warning-500-color-ac">
              <i className="icon-sparkles text-[14px]" />
            </span>
            <h3 id="aiCopilotDrawerTitle" className="font-display font-bold text-[15px]">
              AI Concierge Copilot
            </h3>
          </div>
          <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onCopilotClose}>
            <i className="icon-x text-[15px]" />
          </button>
        </div>
        <div className="p-4 space-y-4 overflow-y-auto scroll-thin">
          <div className="ai-callout rounded-xl p-3">
            <p className="text-[11.5px] leading-snug font-medium">
              You have 3 VIP arrivals before 5 PM and one room (405) with an open A/C ticket. Want me to reassign a
              backup room in case it isn't resolved by 4 PM?
            </p>
            <div className="flex items-center gap-2 mt-2.5 flex-wrap">
              <button type="button" className="btn btn-outline !text-[10.5px] !py-1 !px-2">
                Reassign 405 to 407
              </button>
              <button type="button" className="btn btn-ghost !text-[10.5px] !py-1 !px-2">
                Not yet
              </button>
            </div>
          </div>
          <div className="rounded-xl p-3 u-background-surface-sunken_border-1px-solid-border-subtle">
            <p className="text-[11.5px] u-color-text-secondary">
              Occupancy is forecast to hit 97% on Jul 27–28 — consider closing lowest 2 rate tiers to protect ADR.
            </p>
          </div>
          <div className="rounded-xl p-3 u-background-surface-sunken_border-1px-solid-border-subtle">
            <p className="text-[11.5px] u-color-text-secondary">
              Restaurant Lumière is nearing capacity at 7:15 PM — the waitlisted Nowak party could be offered the
              Terrace Lounge instead.
            </p>
          </div>
          <div>
            <label htmlFor="conciergeQuestion" className="text-[11px] font-semibold block mb-1.5 u-color-text-tertiary">
              Ask the concierge copilot
            </label>
            <div className="flex items-center gap-2">
              <input
                id="conciergeQuestion"
                type="text"
                placeholder="e.g. Who else is checking in as VIP today?"
                className="w-full py-2.5 px-3 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
              />
              <button
                type="button"
                className="grid place-items-center size-9 rounded-lg shrink-0 u-background-linear-gradient-135deg-color-warning-500-color-ac"
                aria-label="ارسال"
              >
                <i className="icon-send text-[13px]" />
              </button>
            </div>
          </div>
        </div>
      </Drawer>

      {/* ============ Guest Profile / Reservation Drawer ============ */}
      <Drawer open={!!selectedGuest} onClose={onGuestClose} labelledBy="guestProfileDrawerTitle">
        <div className="flex items-center justify-between px-5 py-4 border-b u-border-color-border-subtle_backdrop-filter-blur-8px_backgrou">
          <h3 id="guestProfileDrawerTitle" className="font-display font-bold text-[15px]">
            Guest Profile
          </h3>
          <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onGuestClose}>
            <i className="icon-x text-[15px]" />
          </button>
        </div>
        {guest && (
          <div className="p-5 space-y-5 overflow-y-auto scroll-thin">
            <div className="flex items-center gap-3">
              <span
                className={`grid place-items-center size-14 rounded-full shrink-0 font-semibold text-[16px] ${guest.initialsClass}`}
              >
                {guest.initials}
              </span>
              <div className="min-w-0">
                <p className="font-display font-bold text-[15px] truncate">{guest.name}</p>
                <p className="text-[12px] u-color-text-tertiary">{guest.summary}</p>
                <span className={`badge-soft ${guest.tierClass} mt-1`}>{guest.tier}</span>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <button type="button" className="btn btn-outline !text-[11px] !px-2">
                <i className="icon-phone text-[12px]" />
                Call
              </button>
              <button type="button" className="btn btn-outline !text-[11px] !px-2">
                <i className="icon-message-circle text-[12px]" />
                پیام
              </button>
              <button type="button" className="btn btn-outline !text-[11px] !px-2">
                <i className="icon-calendar-plus text-[12px]" />
                Extend
              </button>
            </div>
            <div className="space-y-2 text-[12px]">
              {[
                ["Reservation", guest.reservation],
                ["Rate plan", guest.ratePlan],
                ["Total stays", guest.totalStays],
                ["Folio balance", guest.folioBalance],
              ].map(([label, value]) => (
                <div key={label} className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">{label}</span>
                  <span className="font-semibold">{value}</span>
                </div>
              ))}
              <div className="flex items-center justify-between">
                <span className="u-color-text-tertiary">وضعیت</span>
                <span className={`badge-soft ${guest.statusClass}`}>{guest.status}</span>
              </div>
            </div>
            <h3 className="text-[12px] font-bold uppercase tracking-wide u-color-text-tertiary">ترجیحات</h3>
            <ul className="space-y-2 text-[11.5px]">
              {guest.preferences.map((preference) => (
                <li key={preference} className="flex items-start gap-2">
                  <i className="icon-check text-[12px] mt-0.5 shrink-0 u-color-color-success-500" />
                  <span>{preference}</span>
                </li>
              ))}
            </ul>
            <h3 className="text-[12px] font-bold uppercase tracking-wide u-color-text-tertiary">Recent Timeline</h3>
            <ul className="space-y-2.5 text-[11.5px]">
              {guest.timeline.map((event) => (
                <li key={event.text} className="flex items-start gap-2">
                  <i className={`${event.icon} text-[12px] mt-0.5 shrink-0 u-color-text-tertiary`} />
                  <span>{event.text}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Drawer>

      <ScrollToTop />
    </>
  );
};

export default HotelManagementModal;
