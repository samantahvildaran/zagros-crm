import { useId } from "react";
import Modal from "../../../components/modal/Modal";
import Select from "../../../components/select/Select";

interface DialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export const HandoffModal = ({ open, onClose, onConfirm }: DialogProps) => {
  const id = useId();
  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy={id}
      dialogClassName="!max-w-[400px] p-5"
    >
      <div className="flex items-center justify-between mb-4">
        <h2 id={id} className="font-display font-bold text-[15px]">
          Escalate to Agent
        </h2>
        <button
          type="button"
          className="header-icon-btn"
          onClick={onClose}
          aria-label="بستن"
        >
          <i className="icon-x text-[16px]" />
        </button>
      </div>
      <div className="space-y-3">
        <div>
          <label
            className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary"
            htmlFor="chatbotConversationDetails_assignTo"
          >
            اختصاص به
          </label>
          <Select
            inputId="chatbotConversationDetails_assignTo"
            options={[
              "Amelia Hart — Support",
              "Marcus Lee — Support",
              "Next available agent",
            ].map((value) => ({ value, label: value }))}
            defaultValue="Amelia Hart — Support"
          />
        </div>
        <div>
          <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
            Handoff Note
          </label>
          <textarea
            rows={3}
            placeholder="Add context for the agent…"
            className="w-full field-control"
          />
        </div>
        <label className="flex items-center gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            className="size-4 rounded u-accent-color-color-primary-600"
            defaultChecked
          />
          <span className="text-[12.5px] font-medium">
            Notify customer that a human is joining
          </span>
        </label>
      </div>
      <div className="flex items-center gap-2 w-full mt-5">
        <button
          type="button"
          className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto"
          onClick={onClose}
        >
          انصراف
        </button>
        <button
          type="button"
          className="btn btn-primary !text-[12.5px] flex-1"
          onClick={onConfirm}
        >
          Escalate
        </button>
      </div>
    </Modal>
  );
};

export const TrainModal = ({ open, onClose, onConfirm }: DialogProps) => {
  const id = useId();
  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy={id}
      dialogClassName="!max-w-[400px] p-5"
    >
      <div className="flex items-center justify-between mb-4">
        <h2 id={id} className="font-display font-bold text-[15px]">
          Add to Training Set
        </h2>
        <button
          type="button"
          className="header-icon-btn"
          onClick={onClose}
          aria-label="بستن"
        >
          <i className="icon-x text-[16px]" />
        </button>
      </div>
      <div className="space-y-3">
        <div>
          <label
            className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary"
            htmlFor="chatbotConversationDetails_label"
          >
            Label
          </label>
          <Select
            inputId="chatbotConversationDetails_label"
            options={[
              "Good example — keep as is",
              "Needs review",
              "Poor example — do not train on",
            ].map((value) => ({ value, label: value }))}
            defaultValue="Good example — keep as is"
          />
        </div>
        <p className="text-[12px] u-color-text-tertiary">
          This conversation will be reviewed and may be used to improve future
          bot responses for similar intents.
        </p>
      </div>
      <div className="flex items-center gap-2 w-full mt-5">
        <button
          type="button"
          className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto"
          onClick={onClose}
        >
          انصراف
        </button>
        <button
          type="button"
          className="btn btn-primary !text-[12.5px] flex-1"
          onClick={onConfirm}
        >
          <i className="icon-graduation-cap text-[13px]" />
          افزودن
        </button>
      </div>
    </Modal>
  );
};

export const FlagModal = ({ open, onClose, onConfirm }: DialogProps) => {
  const id = useId();
  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy={id}
      dialogClassName="!max-w-[380px] p-6 flex flex-col items-center text-center"
    >
      <span className="grid place-items-center size-12 rounded-full mb-3 badge-solid-danger">
        <i className="icon-flag text-[20px]" />
      </span>
      <p id={id} className="font-display font-bold text-[15px]">
        Flag this conversation?
      </p>
      <p className="text-[12.5px] mt-1.5 u-color-text-tertiary">
        Conversation #CNV-58214 will be flagged for review by the chatbot
        quality team.
      </p>
      <div className="flex items-center gap-2 w-full mt-5">
        <button
          type="button"
          className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto"
          onClick={onClose}
        >
          انصراف
        </button>
        <button
          type="button"
          className="btn !text-[12.5px] flex-1 justify-center text-white u-background-color-danger-600"
          onClick={onConfirm}
        >
          Flag Conversation
        </button>
      </div>
    </Modal>
  );
};
