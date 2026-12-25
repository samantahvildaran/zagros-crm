import { useEffect, useId, useState } from "react";
import Modal from "./Modal";
import { copyText } from "../../utils/copyText";

interface ShareModalProps {
  open: boolean;
  onClose: () => void;
  // "Share Order", "Share Product"…
  title: string;
  link: string;
  // The "Share via" buttons (Category Details has none).
  showChannels?: boolean;
  // Product Details' dialog: outline Copy button, tighter link row, no "Share via".
  compact?: boolean;
}

const CHANNELS = [
  { label: "WhatsApp", icon: "fa-brands fa-whatsapp text-[16px] u-color-25d366" },
  { label: "X", icon: "fa-brands fa-x-twitter text-[16px]" },
  { label: "Facebook", icon: "fa-brands fa-facebook text-[16px] u-color-1877f2" },
  { label: "ایمیل", icon: "icon-mail text-[16px] u-color-text-secondary" },
];

const ShareModal = ({ open, onClose, title, link, showChannels = true, compact = false }: ShareModalProps) => {
  const titleId = useId();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1500);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    if (await copyText(link)) setCopied(true);
  };

  return (
    <Modal open={open} onClose={onClose} labelledBy={titleId} dialogClassName="!max-w-[400px] p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 id={titleId} className="font-display font-bold text-[15px]">
          {title}
        </h2>
        <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
          <i className="icon-x text-[16px]" />
        </button>
      </div>
      <div
        className={`flex items-center gap-2 p-2 rounded-lg ${compact ? "mb-2" : "mb-4"} u-background-surface-sunken_border-1px-solid-border-subtle`}
      >
        <input
          type="text"
          readOnly
          value={link}
          aria-label="لینک اشتراک‌گذاری"
          onFocus={(event) => event.currentTarget.select()}
          className="flex-1 bg-transparent outline-none text-[12px] u-color-text-secondary"
        />
        <button
          type="button"
          className={`btn ${compact ? "btn-outline" : "btn-primary"} !text-[11.5px] !py-1.5 shrink-0`}
          onClick={copy}
        >
          <i className={`${copied ? "icon-check" : "icon-copy"} text-[12px]`} />
          {copied ? "کپی شد" : "کپی"}
        </button>
      </div>
      {showChannels && !compact && (
        <>
          <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 u-color-text-tertiary">اشتراک‌گذاری از طریق</p>
          <div className="grid grid-cols-4 gap-2">
            {CHANNELS.map((channel) => (
              <button
                key={channel.label}
                type="button"
                className="flex flex-col items-center gap-1.5 p-2.5 rounded-lg u-background-surface-sunken"
              >
                <i className={channel.icon} />
                <span className="text-[10.5px] font-medium">{channel.label}</span>
              </button>
            ))}
          </div>
        </>
      )}
    </Modal>
  );
};

export default ShareModal;
