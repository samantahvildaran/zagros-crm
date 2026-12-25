import { useId, useState } from "react";
import Modal from "../../../components/modal/Modal";
import SuccessModal, { type SuccessNotice } from "../../../components/modal/SuccessModal";
import MultiSelect from "../../../components/select/MultiSelect";

const PARTICIPANT_OPTIONS = ["Rachael Thomas", "Amelia Hart", "Marcus Lee", "Renee Foster", "Priya Nair"].map(
  (name) => ({ value: name, label: name }),
);

type VideocallModalProps = {
  open: boolean;
  onClose: () => void;
  onStart: (title: string, participants: string[]) => void;
  notice: SuccessNotice | null;
  onNoticeClose: () => void;
};

const VideocallModal = ({ open, onClose, onStart, notice, onNoticeClose }: VideocallModalProps) => {
  const titleId = useId();
  const [title, setTitle] = useState("");
  const [participants, setParticipants] = useState<string[]>([]);

  const start = () => {
    onStart(title.trim(), participants);
    setTitle("");
    setParticipants([]);
  };

  return (
    <>
      {/* ============ New Video Call Modal ============ */}
      <Modal open={open} onClose={onClose} labelledBy={titleId} dialogClassName="!max-w-[380px] p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 id={titleId} className="font-display font-bold text-[15px]">
            New Video Call
          </h2>
          <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
            <i className="icon-x text-[16px]" />
          </button>
        </div>
        <div className="space-y-3">
          <div>
            <label
              htmlFor="videoCallTitle"
              className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary"
            >
              Call Title
            </label>
            <input
              id="videoCallTitle"
              type="text"
              placeholder="e.g. Weekly Sync"
              className="w-full field-control"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
            />
          </div>
          <div>
            <label
              htmlFor="videoCallParticipants"
              className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary"
            >
              Invite Participants
            </label>
            <MultiSelect
              inputId="videoCallParticipants"
              options={PARTICIPANT_OPTIONS}
              value={participants}
              onChange={setParticipants}
              placeholder=""
              isClearable={false}
            />
          </div>
        </div>
        <div className="flex items-center gap-2 w-full mt-5">
          <button type="button" className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto" onClick={onClose}>
            انصراف
          </button>
          <button type="button" className="btn btn-primary !text-[12.5px] flex-1" onClick={start}>
            <i className="icon-video text-[13px]" />
            Start Call
          </button>
        </div>
      </Modal>
      <SuccessModal notice={notice} onClose={onNoticeClose} />
    </>
  );
};

export default VideocallModal;
