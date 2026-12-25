"use client";

import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

export default function MetricsCircle({
  title,
  valueText,
  percent = 54,
  color = "#3b82f6",
  track = "#E8EEFC",
}: {
  title: string;
  valueText: string;
  percent?: number;
  color?: string;
  track?: string;
}) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
      <div style={{ width: 56, height: 56 }}>
        <CircularProgressbar
          value={percent}
          text={`${Math.round(percent)}%`}
          strokeWidth={10}
          styles={buildStyles({
            textSize: "28px",
            pathColor: color,
            trailColor: track,
            textColor: "var(--circle-text-color)",
            pathTransitionDuration: 0.5,
          })}
        />
      </div>
      <div className="text-right">
        <div className="text-[14px] font-medium text-gray-500 dark:text-gray-500">{title}</div>
        <div className="mt-1 text-[22px] font-bold text-gray-900 dark:text-white">{valueText}</div>
      </div>
    </div>
  );
}
