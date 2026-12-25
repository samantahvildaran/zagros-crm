import { useId, useState } from "react";
import Modal from "../../../components/modal/Modal";

export type TrackedShipment = { tracking: string; carrier: string };

export const TrackingModal = ({
  shipment: current,
  onClose,
  onTrack,
  onPrint,
}: {
  shipment: TrackedShipment | null;
  onClose: () => void;
  onTrack: (shipment: TrackedShipment) => void;
  onPrint: (shipment: TrackedShipment) => void;
}) => {
  const id = useId();
  // Keep the last shipment on screen while the modal fades out.
  const [shipment, setShipment] = useState(current);
  if (current && current !== shipment) setShipment(current);

  return (
    <Modal open={!!current} onClose={onClose} labelledBy={`${id}-title`} dialogClassName="!max-w-[400px] p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 id={`${id}-title`} className="font-display font-bold text-[15px]">
          {shipment?.tracking ?? "Tracking Details"}
        </h2>
        <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
          <i className="icon-x text-[16px]" />
        </button>
      </div>
      <p className="text-[12px] mb-4 u-color-text-tertiary">{shipment ? `Shipped via ${shipment.carrier}` : ""}</p>
      <div className="flex items-center gap-2">
        <button
          type="button"
          className="btn btn-outline !text-[12.5px] flex-1"
          onClick={() => shipment && onTrack(shipment)}
        >
          <i className="icon-map-pin text-[12px]" />
          Track Package
        </button>
        <button
          type="button"
          className="btn btn-outline !text-[12.5px] flex-1"
          onClick={() => shipment && onPrint(shipment)}
        >
          <i className="icon-printer text-[12px]" />
          Print Label
        </button>
      </div>
      <button type="button" className="btn btn-primary w-full justify-center !text-[12.5px] mt-2" onClick={onClose}>
        بستن
      </button>
    </Modal>
  );
};
