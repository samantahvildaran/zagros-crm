import { useId } from "react";
import { Link } from "react-router-dom";
import Modal from "../../../components/modal/Modal";
import { TAX_CALENDAR_DEADLINES, TAX_DOCUMENTS } from "./taxFilingCenterData";

interface TaxCalendarModalProps {
  open: boolean;
  onClose: () => void;
}

export const TaxCalendarModal = ({ open, onClose }: TaxCalendarModalProps) => {
  const id = useId();

  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy={`${id}-title`}
      dialogClassName="!max-w-[560px] p-5 max-h-[85vh] overflow-y-auto scroll-thin"
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 id={`${id}-title`} className="font-display font-bold text-[15px]">
            Tax Calendar
          </h2>
          <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
            Upcoming filing deadlines across all jurisdictions
          </p>
        </div>
        <button type="button" className="header-icon-btn" onClick={onClose} aria-label="بستن">
          <i className="icon-x text-[16px]" />
        </button>
      </div>
      <div className="grid grid-cols-[70px_1fr] gap-x-4">
        {TAX_CALENDAR_DEADLINES.map((deadline) => (
          <div key={deadline.id} className="contents">
            <div className="text-center pt-1">
              <p className={`text-[10px] font-semibold uppercase ${deadline.monthColorClass}`}>
                {deadline.month}
              </p>
              <p className="text-[19px] font-bold">{deadline.day}</p>
            </div>
            <div className={`relative pb-5 ps-4 ${deadline.connectorBorderClass}`}>
              {deadline.to ? (
                <Link to={deadline.to} className={`block rounded-lg p-3 ${deadline.linkSurfaceClass}`}>
                  <p className="text-[12.5px] font-semibold">{deadline.title}</p>
                  <p className="text-[11px] mt-0.5 u-color-text-tertiary">{deadline.detail}</p>
                </Link>
              ) : (
                <div className="rounded-lg p-3 u-background-surface-sunken">
                  <p className="text-[12.5px] font-semibold">{deadline.title}</p>
                  <p className="text-[11px] mt-0.5 u-color-text-tertiary">{deadline.detail}</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </Modal>
  );
};

interface TaxDocumentsModalProps {
  open: boolean;
  onClose: () => void;
}

export const TaxDocumentsModal = ({ open, onClose }: TaxDocumentsModalProps) => {
  const id = useId();

  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy={`${id}-title`}
      dialogClassName="!max-w-[720px] p-5 max-h-[85vh] overflow-y-auto scroll-thin"
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 id={`${id}-title`} className="font-display font-bold text-[15px]">
            Tax Documents
          </h2>
          <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
            Filed returns &amp; supporting evidence
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" className="btn btn-primary !text-[11.5px] !py-1.5">
            <i className="icon-upload text-[12px]" />
            بارگذاری
          </button>
          <button type="button" className="header-icon-btn" onClick={onClose} aria-label="بستن">
            <i className="icon-x text-[16px]" />
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {TAX_DOCUMENTS.map((document) => (
          <div key={document.id} className="surface-card p-4">
            <div className="flex items-start justify-between">
              <span className={document.iconChipClass}>
                <i className={document.iconClass} />
              </span>
              <span className={document.badgeClass}>{document.badgeText}</span>
            </div>
            <p className="text-[12.5px] font-semibold mt-3">{document.name}</p>
            <p className="text-[11px] mt-0.5 u-color-text-tertiary">{document.detail}</p>
          </div>
        ))}
      </div>
    </Modal>
  );
};
