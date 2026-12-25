// components/widgets/SalesMonthlyChart.tsx
"use client";

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

const faMonths = ["فروردین","اردیبهشت","خرداد","تیر","مرداد","شهریور","مهر","آبان","آذر","دی","بهمن","اسفند"];

const data = faMonths.map((m, i) => ({
  ماه: m,
  فروش_بازگشتی: 80 + ((i * 11) % 50),
  فروش_جدید: 60 + ((i * 7) % 40),
}));

export default function SalesMonthlyChart() {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-gray-900 dark:text-white">وضعیت فروش براساس ماه</h2>
        <span className="text-xs font-semibold text-[#10b981]">+۳۲٪</span>
      </div>
      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: 8 }}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-[#1e1e1e]" />
            <XAxis dataKey="ماه" tickMargin={8} className="text-gray-600 dark:text-gray-400" />
            <YAxis className="text-gray-600 dark:text-gray-400" />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'var(--tooltip-bg)',
                border: '1px solid var(--tooltip-border)',
                borderRadius: '0.75rem',
                color: 'var(--tooltip-text)'
              }}
            />
            <Legend formatter={(value) => value === "فروش_بازگشتی" ? "مشتریان بازگشتی" : "مشتریان جدید"} />
            <Line type="monotone" dataKey="فروش_بازگشتی" stroke="#3b82f6" strokeWidth={2} dot={{ r: 4, fill: "#3b82f6" }} />
            <Line type="monotone" dataKey="فروش_جدید" stroke="#10b981" strokeWidth={2} dot={{ r: 4, fill: "#10b981" }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
