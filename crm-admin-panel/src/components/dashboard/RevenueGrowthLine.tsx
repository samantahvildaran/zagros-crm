// components/customers/RevenueGrowthLine.tsx
"use client";

import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { سال: "۲۰۱۶", درآمد: 900 },
  { سال: "۲۰۱۷", درآمد: 920 },
  { سال: "۲۰۱۸", درآمد: 1200 },
  { سال: "۲۰۱۹", درآمد: 950 },
  { سال: "۲۰۲۰", درآمد: 1080 },
  { سال: "۲۰۲۱", درآمد: 1300 },
  { سال: "۲۰۲۲", درآمد: 1250 },
  { سال: "۲۰۲۳", درآمد: 1180 },
  { سال: "۲۰۲۴", درآمد: 900 },
];

export default function RevenueGrowthLine() {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-[#1e1e1e]/50 dark:bg-[#161616] lg:h-100">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-gray-900 dark:text-white">رشد درآمد</h2>
        <span className="text-xs text-gray-500 dark:text-gray-500">گزارش سالانه</span>
      </div>
      <ResponsiveContainer width="100%" height="80%">
        <AreaChart 
          data={data}
          className="[&_.recharts-cartesian-axis-tick-value]:fill-gray-500 dark:[&_.recharts-cartesian-axis-tick-value]:fill-gray-400"
        >
          <defs>
            <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis dataKey="سال" />
          <YAxis />
          <Tooltip 
            contentStyle={{
              backgroundColor: 'var(--tooltip-bg)',
              border: '1px solid var(--tooltip-border)',
              borderRadius: '0.75rem',
              color: 'var(--tooltip-text)'
            }}
          />
          <Area type="monotone" dataKey="درآمد" stroke="#10b981" strokeWidth={2} fill="url(#g)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
