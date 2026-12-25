import type { CSSProperties } from "react";
import "./PurchaseLikelihoodGauge.css";

type PurchaseLikelihoodGaugeProps = {
  id: string;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  invalid?: boolean;
  describedBy?: string;
};

const clampPercentage = (value: string) => {
  const parsed = Number(value);
  return value.trim() && Number.isFinite(parsed)
    ? Math.min(100, Math.max(0, Math.round(parsed)))
    : 0;
};

export default function PurchaseLikelihoodGauge({
  id,
  value,
  onChange,
  disabled = false,
  invalid = false,
  describedBy,
}: PurchaseLikelihoodGaugeProps) {
  const percentage = clampPercentage(value);
  const likelihood = percentage < 35 ? "احتمال کم" : percentage < 70 ? "احتمال متوسط" : "احتمال زیاد";
  const color = percentage < 35
    ? "var(--color-danger-500, #e35d5d)"
    : percentage < 70
      ? "var(--color-warning-500, #dc9a2c)"
      : "var(--color-primary-500, #24997c)";
  const style = {
    "--purchase-likelihood-value": `${percentage}%`,
    "--purchase-likelihood-accent": color,
  } as CSSProperties;

  return (
    <div className={`purchase-likelihood-gauge${invalid ? " purchase-likelihood-gauge--invalid" : ""}`} style={style}>
      <label className="purchase-likelihood-gauge__heading" htmlFor={id}>
        تمایل خرید (احتمال موفقیت): <b>{percentage.toLocaleString("fa-IR")}٪</b>
      </label>
      <div className="purchase-likelihood-gauge__body">
        <div className="purchase-likelihood-gauge__meter" aria-hidden="true">
          <svg viewBox="0 0 220 125" focusable="false" aria-hidden="true">
            <path d="M 22 111 A 88 88 0 0 1 198 111" fill="none" className="purchase-likelihood-gauge__track" strokeWidth="16" strokeLinecap="round" />
            {percentage > 0 ? (
              <path
                d="M 22 111 A 88 88 0 0 1 198 111"
                fill="none"
                stroke="var(--purchase-likelihood-accent)"
                strokeWidth="16"
                strokeLinecap="round"
                pathLength={100}
                strokeDasharray={`${percentage} 100`}
                className="purchase-likelihood-gauge__fill"
              />
            ) : null}
          </svg>
          <div className="purchase-likelihood-gauge__readout">
            <strong>{percentage.toLocaleString("fa-IR")}٪</strong>
            <span>{likelihood}</span>
          </div>
        </div>
        <input
          id={id}
          className="purchase-likelihood-gauge__slider"
          type="range"
          min={0}
          max={100}
          step={1}
          value={percentage}
          onChange={(event) => onChange(event.currentTarget.value)}
          disabled={disabled}
          dir="ltr"
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
          aria-valuetext={`${percentage.toLocaleString("fa-IR")} درصد، ${likelihood}`}
        />
      </div>
    </div>
  );
}
