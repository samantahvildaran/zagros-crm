// components/campaigns/CampaignKPIs.tsx
"use client";

import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import { campaignsStats } from "@/data/campaigns-full-report";

const toFa = (n: number) => n.toLocaleString("fa-IR");

function Circle({
  value,
  color,
  track = "#E5E7EB",
  size = 56,
}: {
  value: number;
  color: string;
  track?: string;
  size?: number;
}) {
  return (
    <div style={{ width: size, height: size }}>
      <CircularProgressbar
        value={value}
        text={`${Math.round(value)}%`}
        strokeWidth={9}
        styles={buildStyles({
          textSize: "24px",
          pathColor: color,
          trailColor: track,
          textColor: "var(--circle-text-color)",
          pathTransitionDuration: 0.5,
        })}
      />
    </div>
  );
}

function KPIWithCircle({
  title,
  valueText,
  percent,
  color,
  track,
}: {
  title: string;
  valueText: string;
  percent: number;
  color: string;
  track?: string;
}) {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-4 text-[13px] shadow-sm transition-all hover:shadow-lg hover:shadow-blue-500/5 sm:text-[14px] dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
      <Circle value={percent} color={color} track={track} />
      <div className="grow">
        <div className="text-[12px] text-gray-500 sm:text-[13px] dark:text-gray-500">
          {title}
        </div>
        <div className="mt-1 text-[18px] font-bold text-gray-900 sm:text-[20px] dark:text-white">
          {valueText}
        </div>
      </div>
    </div>
  );
}

export default function CampaignKPIs() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <KPIWithCircle
        title="تعداد کل سفارشات"
        valueText={toFa(campaignsStats.ordersCount)}
        percent={campaignsStats.ordersPercent}
        color="#ef4444"
        track="#fee2e2"
      />
      <KPIWithCircle
        title="مبلغ کل"
        valueText={`${toFa(campaignsStats.totalAmount)} ریال`}
        percent={campaignsStats.amountPercent}
        color="#3b82f6"
        track="#dbeafe"
      />
    </div>
  );
}
