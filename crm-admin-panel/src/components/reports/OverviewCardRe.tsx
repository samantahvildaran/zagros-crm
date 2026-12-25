// components/reports/OverviewCardRe.tsx
"use client";

import Button from "@/components/ui/Button";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import { Settings2, Receipt, Banknote, Wallet, FileText } from "lucide-react";

type Pt = { name: string; value: number };

export default function OverviewCardRe({
  title,
  color = "#3b82f6",
  fill = "rgba(59, 130, 246, 0.15)",
  data,
}: {
  title: string;
  color?: string;
  fill?: string;
  data: Pt[];
}) {
  const gradId = `grad-${title}`;
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-3 shadow-sm dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
      <div className="mb-1 flex items-center justify-between">
        <Button aria-label="filter" variant="primary" size="icon" hideIcon className="p-1.5 dark:text-gray-400 dark:hover:bg-[#1e1e1e]/50 dark:hover:text-[#3b82f6]">
          <Settings2 size={16} />
        </Button>
        <div className="text-[16px] font-semibold text-gray-900 dark:text-white">
          {title}
        </div>
      </div>
      <div className="mb-1 text-center text-[12px] text-gray-500 dark:text-gray-500">
        این هفته جذب شده{" "}
        <span className="font-semibold text-[#10b981]">67٪</span>
      </div>

      <div className="h-[160px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 0, right: 0, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={color} stopOpacity={0.2} />
                <stop offset="100%" stopColor={color} stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 10, fill: "#6b7280" }}
              className="dark:[&_text]:fill-gray-400"
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 10, fill: "#6b7280" }}
              className="dark:[&_text]:fill-gray-400"
              domain={[0, 120]}
            />
            <Tooltip
              contentStyle={{
                fontSize: 12,
                borderRadius: "12px",
                border: "1px solid #e5e7eb",
                boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                backgroundColor: "var(--tooltip-bg, #fff)",
                color: "var(--tooltip-text, #111827)",
              }}
              cursor={{ stroke: color, strokeDasharray: "3 3" }}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke={color}
              fill={`url(#${gradId})`}
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-2 grid grid-cols-2 gap-2 text-[12px]">
        <MiniStat
          label="سود"
          value="$2780.00"
          Icon={Wallet}
          tint="bg-[#10b981]/10 text-[#10b981] dark:bg-[#10b981]/10 dark:text-[#10b981]"
        />
        <MiniStat
          label="درآمد"
          value="$2780.00"
          Icon={Banknote}
          tint="bg-[#8b5cf6]/10 text-[#8b5cf6] dark:bg-[#8b5cf6]/10 dark:text-[#8b5cf6]"
        />
        <MiniStat
          label="هزینه"
          value="$2780.00"
          Icon={Receipt}
          tint="bg-red-500/10 text-red-600 dark:bg-red-500/10 dark:text-red-400"
        />
        <MiniStat
          label="صورتحساب‌ها"
          value="$2780.00"
          Icon={FileText}
          tint="bg-[#3b82f6]/10 text-[#3b82f6] dark:bg-[#3b82f6]/10 dark:text-[#3b82f6]"
        />
      </div>
    </div>
  );
}

function MiniStat({
  label,
  value,
  Icon,
  tint,
}: {
  label: string;
  value: string;
  Icon: React.ComponentType<{ size?: number; className?: string }>;
  tint: string;
}) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-gray-200 p-2 transition-colors hover:bg-gray-50 dark:border-[#1e1e1e]/50 dark:hover:bg-[#1e1e1e]/50">
      <div>
        <div className="text-gray-500 dark:text-gray-500">{label}</div>
        <div className="font-semibold text-gray-900 dark:text-white">
          {value}
        </div>
      </div>
      <span className={`rounded-lg p-1.5 ${tint}`}>
        <Icon size={16} />
      </span>
    </div>
  );
}
