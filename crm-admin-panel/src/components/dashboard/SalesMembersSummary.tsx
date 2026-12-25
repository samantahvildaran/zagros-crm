// components/dashboard/SalesMembersSummary.tsx
"use client";

import React, { useState } from "react";
import { CalendarDays, CalendarRange } from "lucide-react";
import WidgetChartBars from "../widgets/WidgetChartBars";
import CustomDropdown, { DropdownOption } from "@/components/ui/CustomDropdown";

const dailyData = [
  { label: "شنبه", members: 584, sales: 806 },
  { label: "یکشنبه", members: 923, sales: 740 },
  { label: "دوشنبه", members: 784, sales: 627 },
  { label: "سه‌شنبه", members: 759, sales: 915 },
  { label: "چهارشنبه", members: 923, sales: 850 },
  { label: "پنج‌شنبه", members: 587, sales: 703 },
  { label: "جمعه", members: 805, sales: 923 },
];

const monthlyData = [
  { label: "فروردین", members: 4520, sales: 6240 },
  { label: "اردیبهشت", members: 5130, sales: 5890 },
  { label: "خرداد", members: 4890, sales: 6780 },
  { label: "تیر", members: 6210, sales: 7120 },
  { label: "مرداد", members: 5670, sales: 6450 },
  { label: "شهریور", members: 5940, sales: 7230 },
  { label: "مهر", members: 6320, sales: 6890 },
  { label: "آبان", members: 5780, sales: 7450 },
  { label: "آذر", members: 6540, sales: 6920 },
  { label: "دی", members: 5890, sales: 7680 },
  { label: "بهمن", members: 6120, sales: 7340 },
  { label: "اسفند", members: 6780, sales: 8120 },
];

const COLORS = { members: "#3b82f6", sales: "#10b981" };

type PeriodType = "daily" | "monthly";

const periodOptions: DropdownOption[] = [
  { value: "daily", label: "روزانه", icon: CalendarDays },
  { value: "monthly", label: "ماهانه", icon: CalendarRange },
];

function DropdownAction({
  value,
  onChange,
}: {
  value: PeriodType;
  onChange: (val: PeriodType) => void;
}) {
  return (
    <div className="w-36">
      <CustomDropdown
        options={periodOptions}
        value={value}
        onChange={(val) => onChange(val as PeriodType)}
        placeholder="بازه زمانی"
      />
    </div>
  );
}

export default function SalesMembersSummary({
  className,
}: {
  className?: string;
}) {
  const [period, setPeriod] = useState<PeriodType>("daily");

  const currentData = period === "daily" ? dailyData : monthlyData;
  const totalSales = currentData.reduce((acc, d) => acc + d.sales, 0);
  const totalMembers = currentData.reduce((acc, d) => acc + d.members, 0);
  const growthPercentage = period === "daily" ? "+۱۲٫۵۰٪" : "+۲۸٫۰۰٪";

  return (
    <WidgetChartBars
      title="خلاصه آمار فروش و اعضا"
      totalText={growthPercentage}
      totalValue={totalSales + totalMembers}
      data={currentData}
      xKey="label"
      series={[
        { key: "members", label: "تعداد اعضا باشگاه", color: COLORS.members },
        { key: "sales", label: "تعداد فروش", color: COLORS.sales },
      ]}
      legendsOrder={["first", "second"]}
      dropdown={<DropdownAction value={period} onChange={setPeriod} />}
      className={className}
    />
  );
}
