// components/dashboard/PurchaseComparison.tsx
"use client";

import { useState, useCallback } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Sector } from "recharts";
import { purchaseComparisonData } from "@/data/purchase-comparison";

function cn(...inputs: Array<string | undefined | null | false>) {
  return inputs.filter(Boolean).join(" ");
}

const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#8b5cf6"];

function WidgetCard({
  title,
  titleClassName,
  headerClassName,
  className,
  children,
}: {
  title: string;
  titleClassName?: string;
  headerClassName?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "rounded-xl border border-gray-200 bg-white p-5 dark:border-[#1e1e1e]/50 dark:bg-[#161616]",
        className
      )}
    >
      <div
        className={cn(
          "mb-4 flex items-center justify-between",
          headerClassName
        )}
      >
        <h2
          className={cn(
            "text-base font-semibold text-gray-900 dark:text-white",
            titleClassName
          )}
        >
          {title}
        </h2>
      </div>
      {children}
    </div>
  );
}

function Detail({
  color,
  value,
  text,
}: {
  color: string;
  value: number;
  text: string;
}) {
  return (
    <div className="flex items-center justify-between gap-2 border-b border-gray-100 py-3 last:border-b-0 dark:border-[#1e1e1e]/50">
      <div className="flex items-center gap-1.5">
        <span style={{ background: color }} className="block h-3 w-3 rounded" />
        <p className="text-sm text-gray-600 dark:text-gray-400">{text}</p>
      </div>
      <div
        style={{ borderColor: color }}
        className="flex h-6 w-9 flex-shrink-0 items-center justify-center rounded-full border-2"
      >
        <span className="text-xs font-semibold text-gray-900 dark:text-white">
          {value}٪
        </span>
      </div>
    </div>
  );
}

const renderActiveShape = (props: any) => {
  const RADIAN = Math.PI / 180;
  const { cx, cy, outerRadius, startAngle, endAngle, midAngle } = props;
  const sin = Math.sin(-RADIAN * midAngle);
  const cos = Math.cos(-RADIAN * midAngle);
  const sx = cx + (outerRadius - 100) * cos;
  const sy = cy + (outerRadius - 100) * sin;
  return (
    <Sector
      cx={sx}
      cy={sy}
      cornerRadius={5}
      innerRadius={50}
      outerRadius={120}
      startAngle={startAngle}
      endAngle={endAngle}
      fill={props.fill}
    />
  );
};

export default function PurchaseComparison({
  className,
}: {
  className?: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [chartData] = useState(purchaseComparisonData);

  const onMouseOver = useCallback((_: any, index: number) => {
    setActiveIndex(index);
  }, []);
  
  const onMouseLeave = useCallback(() => {
    setActiveIndex(0);
  }, []);

  const totalOrders = purchaseComparisonData.reduce(
    (sum, item) => sum + item.value,
    0
  );

  return (
    <WidgetCard
      title="مقایسه خریدها"
      titleClassName="text-gray-800 dark:text-white sm:text-lg font-inter"
      headerClassName="items-center"
      className={cn("@container h-full", className)}
    >
      <div className="h-full items-center gap-4 @sm:flex">
        <div className="relative h-[300px] w-full @sm:w-3/5 @sm:py-3">
          {/* سایه بیرونی برای نمودار */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-[220px] w-[220px] rounded-full bg-gradient-to-br from-gray-100 to-gray-50 opacity-60 blur-xl dark:from-gray-800/50 dark:to-gray-900/50" />
          </div>
          
          {/* دایره مرکزی با سایه */}
          <div className="absolute inset-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-gray-300 bg-white shadow-inner dark:border-[#1e1e1e] dark:bg-[#0f0f0f] rtl:translate-x-1/2" />
          
          <ResponsiveContainer width="100%" height="100%">
            <PieChart className="relative z-10 drop-shadow-2xl [&_.recharts-layer:focus]:outline-none [&_.recharts-sector:focus]:outline-none dark:[&_.recharts-text.recharts-label]:first-of-type:fill-white">
              <defs>
                {/* Gradient shadows for each color */}
                <filter id="shadow-blue" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur in="SourceAlpha" stdDeviation="3" />
                  <feOffset dx="0" dy="2" result="offsetblur" />
                  <feComponentTransfer>
                    <feFuncA type="linear" slope="0.3" />
                  </feComponentTransfer>
                  <feMerge>
                    <feMergeNode />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <filter id="shadow-green" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur in="SourceAlpha" stdDeviation="3" />
                  <feOffset dx="0" dy="2" result="offsetblur" />
                  <feComponentTransfer>
                    <feFuncA type="linear" slope="0.3" />
                  </feComponentTransfer>
                  <feMerge>
                    <feMergeNode />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              <Pie
                activeIndex={activeIndex}
                data={chartData}
                cornerRadius={10}
                innerRadius={55}
                outerRadius={100}
                paddingAngle={5}
                stroke="rgba(0,0,0,0)"
                dataKey="value"
                activeShape={renderActiveShape}
                onMouseOver={onMouseOver}
                onMouseLeave={onMouseLeave}
                style={{
                  filter: "drop-shadow(0 4px 12px rgba(0, 0, 0, 0.15))",
                }}
              >
                {purchaseComparisonData.map((_, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                    style={{
                      filter: `drop-shadow(0 2px 8px ${COLORS[index % COLORS.length]}40)`,
                    }}
                  />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="@sm:w-2/5 @sm:ps-2">
          <div className="mb-4 mt-1">
            <div className="mb-1.5 text-sm text-gray-600 dark:text-gray-400">
              کل سفارش‌ها
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              {totalOrders.toLocaleString("fa-IR")}
            </h2>
          </div>
          <div>
            {purchaseComparisonData.map((item, index) => (
              <Detail
                key={item.name}
                color={COLORS[index % COLORS.length]}
                value={item.value}
                text={item.name}
              />
            ))}
          </div>
        </div>
      </div>
    </WidgetCard>
  );
}
