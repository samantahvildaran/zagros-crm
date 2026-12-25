import { useId, useState } from "react";
import Modal from "../../../components/modal/Modal";
import SuccessModal, { type SuccessNotice } from "../../../components/modal/SuccessModal";
import Select from "../../../components/select/Select";

const CONTACTS = [
  { name: "Amelia Hart", phone: "+1 (415) 555-0148" },
  { name: "Marcus Lee", phone: "+1 (312) 555-0122" },
  { name: "Renee Foster", phone: "+44 20 5550 1893" },
  { name: "Priya Nair", phone: "+91 98200 12345" },
];
const CONTACT_OPTIONS = CONTACTS.map((contact) => ({ value: contact.name, label: contact.name }));

type VoicecallModalProps = {
  open: boolean;
  onClose: () => void;
  // Called with the dialled number, or the contact's name when no number was typed.
  onStart: (callee: string) => void;
  notice: SuccessNotice | null;
  onNoticeClose: () => void;
};

const VoicecallModal = ({ open, onClose, onStart, notice, onNoticeClose }: VoicecallModalProps) => {
  const titleId = useId();
  const [contact, setContact] = useState(CONTACTS[0].name);
  const [number, setNumber] = useState("");
  const phone = CONTACTS.find((item) => item.name === contact)?.phone ?? CONTACTS[0].phone;

  const start = () => {
    onStart(number.trim() || contact);
    setNumber("");
  };

  return (
    <>
      {/* ============ New Call Modal ============ */}
      <Modal open={open} onClose={onClose} labelledBy={titleId} dialogClassName="!max-w-[380px] p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 id={titleId} className="font-display font-bold text-[15px]">
            New Call
          </h2>
          <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
            <i className="icon-x text-[16px]" />
          </button>
        </div>
        <div className="space-y-3">
          <div>
            <label
              htmlFor="newCallContact"
              className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary"
            >
              تماس
            </label>
            <Select
              inputId="newCallContact"
              options={CONTACT_OPTIONS}
              value={contact}
              onChange={(value) => setContact(value ?? CONTACTS[0].name)}
              isSearchable={false}
            />
          </div>
          <div>
            <label
              htmlFor="newCallNumber"
              className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary"
            >
              Or dial a number
            </label>
            <input
              type="text"
              id="newCallNumber"
              placeholder={phone}
              className="w-full field-control"
              value={number}
              onChange={(event) => setNumber(event.target.value)}
            />
          </div>
        </div>
        <div className="flex items-center gap-2 w-full mt-5">
          <button type="button" className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto" onClick={onClose}>
            انصراف
          </button>
          <button type="button" id="startCallBtn" className="btn btn-primary !text-[12.5px] flex-1" onClick={start}>
            <i className="icon-phone text-[13px]" />
            Start Call
          </button>
        </div>
      </Modal>
      {/* ============ Success Toast Modal (generic) ============ */}
      <SuccessModal notice={notice} onClose={onNoticeClose} iconShadow={false} />
    </>
  );
};

export default VoicecallModal;
