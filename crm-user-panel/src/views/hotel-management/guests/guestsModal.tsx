import Modal from "../../../components/modal/Modal";
import { guestDocumentsData, roomPreferencesData } from "./guestStayHistoryData";

interface OverlayProps {
  open: boolean;
  onClose: () => void;
}

export const GuestPreferencesModal = ({ open, onClose }: OverlayProps) => (
  <Modal
    open={open}
    onClose={onClose}
    dialogClassName="!max-w-[560px] p-5 max-h-[85vh] overflow-y-auto scroll-thin"
  >
    <div className="flex items-center justify-between mb-4">
      <div>
        <h2 className="font-display font-bold text-[15px]">Guest Preferences</h2>
        <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">Renee Foster</p>
      </div>
      <button type="button" className="header-icon-btn" onClick={onClose} aria-label="بستن">
        <i className="icon-x text-[16px]"></i>
      </button>
    </div>

    <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 u-color-text-tertiary">Room Preferences</p>
    <div className="flex flex-wrap gap-1.5 mb-4">
      {roomPreferencesData.map((pref, index) => (
        <span key={index} className={pref.className}>{pref.label}</span>
      ))}
    </div>

    <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 u-color-text-tertiary">Dining Preferences</p>
    <p className="text-[12.5px] u-color-text-secondary">Vegetarian &middot; Requests still water at check-in</p>
  </Modal>
);

export const GuestLoyaltyModal = ({ open, onClose }: OverlayProps) => (
  <Modal
    open={open}
    onClose={onClose}
    dialogClassName="!max-w-[560px] p-5 max-h-[85vh] overflow-y-auto scroll-thin"
  >
    <div className="flex items-center justify-between mb-4">
      <div>
        <h2 className="font-display font-bold text-[15px]">Loyalty Program</h2>
        <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">Renee Foster &middot; Gold Tier</p>
      </div>
      <button type="button" className="header-icon-btn" onClick={onClose} aria-label="بستن">
        <i className="icon-x text-[16px]"></i>
      </button>
    </div>

    <div className="surface-card p-6 mb-4 u-background-linear-gradient-135deg-92400e-b45309_color-fff">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[11px] opacity-80">Points Balance</p>
          <p className="font-display font-bold text-[26px] mt-1">14,820 pts</p>
        </div>
        <i className="icon-gift text-[28px] u-opacity-0-85"></i>
      </div>
      <div className="w-full h-1.5 rounded-full overflow-hidden mt-4 u-background-rgba-255-255-255-0-25">
        <div className="h-full rounded-full w-[74%] bg-[#fff]"></div>
      </div>
      <p className="text-[11px] mt-2 u-opacity-0-85">5,180 pts to Platinum tier</p>
    </div>

    <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 u-color-text-tertiary">Available Rewards</p>
    <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
      <span className="text-[12.5px] font-medium">Free night stay (any Standard room)</span>
      <span className="badge-soft badge-primary">8,000 pts</span>
    </div>
  </Modal>
);

export const GuestDocumentsModal = ({ open, onClose }: OverlayProps) => (
  <Modal
    open={open}
    onClose={onClose}
    dialogClassName="!max-w-[720px] p-5 max-h-[85vh] overflow-y-auto scroll-thin"
  >
    <div className="flex items-center justify-between mb-4">
      <div>
        <h2 className="font-display font-bold text-[15px]">اسناد</h2>
        <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">Renee Foster &middot; {guestDocumentsData.length} files</p>
      </div>
      <div className="flex items-center gap-2">
        <button type="button" className="btn btn-primary !text-[11.5px] !py-1.5">
          <i className="icon-upload text-[12px]"></i>بارگذاری
        </button>
        <button type="button" className="header-icon-btn" onClick={onClose} aria-label="بستن">
          <i className="icon-x text-[16px]"></i>
        </button>
      </div>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {guestDocumentsData.map((doc, index) => (
        <div key={index} className="surface-card p-4">
          <div className="flex items-start justify-between">
            <span className={`grid place-items-center size-10 rounded-lg ${doc.iconContainerClass}`}>
              <i className={`${doc.iconClass} text-[17px]`}></i>
            </span>
            <span className={doc.statusClass}>{doc.statusText}</span>
          </div>
          <p className="text-[12.5px] font-semibold mt-3">{doc.title}</p>
          <p className="text-[11px] mt-0.5 text-[var(--text-tertiary)]">{doc.description}</p>
        </div>
      ))}
    </div>
  </Modal>
);
