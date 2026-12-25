import { useId, useState } from "react";
import Modal from "../../../components/modal/Modal";
import type { Insight } from "./insightsData";

interface InsightDetailModalProps {
  insight: Insight | null;
  onClose: () => void;
}

/** The insight card's detail dialog. Open by passing an insight, close with null. */
const InsightDetailModal = ({ insight, onClose }: InsightDetailModalProps) => {
  const id = useId();
  // Keep the last insight on screen while the dialog fades out.
  const [shown, setShown] = useState(insight);
  if (insight && insight !== shown) setShown(insight);

  return (
    <Modal
      open={!!insight}
      onClose={onClose}
      labelledBy={id}
      dialogClassName="!max-w-[560px] p-5"
    >
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex items-start gap-3">
          <span
            className="grid place-items-center size-10 rounded-lg shrink-0"
            style={{ background: shown?.bg, color: shown?.fg }}
          >
            <i className={`${shown?.icon ?? ""} text-[18px]`} />
          </span>
          <div>
            <span className={`badge-soft ${shown?.badgeClass ?? ""}`}>
              {shown?.badge}
            </span>
            <h2
              id={id}
              className="font-display font-bold text-[15px] mt-1.5 leading-snug"
            >
              {shown?.title ?? "Insight Details"}
            </h2>
            <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
              {shown?.time}
            </p>
          </div>
        </div>
        <button
          type="button"
          className="header-icon-btn shrink-0"
          onClick={onClose}
          aria-label="بستن"
        >
          <i className="icon-x text-[16px]" />
        </button>
      </div>
      <div className="space-y-4 max-h-[65vh] overflow-y-auto scroll-thin pe-1">
        <p className="text-[12.5px] leading-relaxed u-color-text-secondary">
          {shown?.summary}
        </p>
        <div className="grid grid-cols-3 gap-2.5">
          {shown?.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-lg p-2.5 text-center u-background-surface-sunken"
            >
              <p className="font-display font-bold text-[15px]">
                {metric.value}
              </p>
              <p className="text-[10.5px] mt-0.5 u-color-text-tertiary">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
        <div className="surface-card !p-3.5 u-background-surface-sunken">
          <p className="flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
            <i className="icon-lightbulb text-[12px]" />
            Recommended Action
          </p>
          <p className="text-[12.5px] leading-relaxed">
            {shown?.recommendation}
          </p>
        </div>
        <div>
          <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 u-color-text-tertiary">
            Contributing Factors
          </p>
          <ul className="space-y-1.5">
            {shown?.factors.map((factor) => (
              <li
                key={factor}
                className="flex items-start gap-2 text-[12.5px]"
              >
                <i className="icon-dot text-[6px] mt-2 u-color-text-tertiary" />
                <span>{factor}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="flex items-center justify-end gap-2 mt-5 pt-4 border-t u-border-color-border-subtle">
        <button
          type="button"
          className="btn btn-ghost !text-[12.5px]"
          onClick={onClose}
        >
          Dismiss
        </button>
        <button
          type="button"
          className="btn btn-primary !text-[12.5px]"
          onClick={onClose}
        >
          <i className="icon-bookmark text-[13px]" />
          Save Insight
        </button>
      </div>
    </Modal>
  );
};

export default InsightDetailModal;
