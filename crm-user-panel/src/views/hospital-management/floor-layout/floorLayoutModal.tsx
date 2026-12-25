import { useId, useState } from "react";
import Modal from "../../../components/modal/Modal";
import { BEDS, type BedDetail } from "./floorLayoutData";

interface BedDetailModalProps {
  bedId: string | null;
  onClose: () => void;
}

/** Open it by passing the clicked bed's id; pass null to close. */
export const BedDetailModal = ({ bedId, onClose }: BedDetailModalProps) => {
  const titleId = useId();
  const currentBed = bedId ? BEDS[bedId] : null;
  // Keep the last copy on screen while the modal fades out.
  const [bed, setBed] = useState<BedDetail | null>(currentBed);
  if (currentBed && currentBed !== bed) {
    setBed(currentBed);
  }

  return (
    <Modal open={!!currentBed} onClose={onClose} labelledBy={titleId} dialogClassName="!max-w-[400px] p-5">
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex items-center gap-3">
          <span
            className="size-10 rounded-lg grid place-items-center shrink-0"
            style={{ background: `var(--color-${bed?.tone}-50)` }}
          >
            <i className={`${bed?.icon} text-[18px]`} style={{ color: `var(--color-${bed?.tone}-600)` }} />
          </span>
          <div>
            <h3 id={titleId} className="font-display font-bold text-[15px]">
              Bed {bed?.id}
            </h3>
            <p className="text-[11.5px] u-color-text-tertiary">{bed?.room}</p>
          </div>
        </div>
        <span className={`badge-soft text-[10px] badge-${bed?.tone}`}>{bed?.statusLabel}</span>
      </div>
      <div className="space-y-3">
        {bed?.patient && (
          <div className="flex items-center justify-between text-[12px]">
            <span className="u-color-text-tertiary">بیمار</span>
            <span className="font-semibold">{bed.patient}</span>
          </div>
        )}
        {bed?.mrn && (
          <div className="flex items-center justify-between text-[12px]">
            <span className="u-color-text-tertiary">MRN</span>
            <span className="font-semibold">{bed.mrn}</span>
          </div>
        )}
        <div className="flex items-center justify-between text-[12px]">
          <span className="u-color-text-tertiary">یادداشت‌ها</span>
          <span className="font-semibold text-right ms-3">{bed?.note}</span>
        </div>
        <div className="flex items-center justify-between text-[12px]">
          <span className="u-color-text-tertiary">Since</span>
          <span className="font-semibold">{bed?.since}</span>
        </div>
      </div>
      <div className="flex items-center gap-2 mt-5 pt-4 u-border-top-1px-solid-border-subtle">
        <button type="button" className="btn btn-outline !text-[12.5px] flex-1 justify-center" onClick={onClose}>
          بستن
        </button>
        <button type="button" className="btn btn-primary !text-[12.5px] flex-1 justify-center" onClick={onClose}>
          <i className="icon-arrow-right-left text-[13px]" />
          Reassign
        </button>
      </div>
    </Modal>
  );
};
