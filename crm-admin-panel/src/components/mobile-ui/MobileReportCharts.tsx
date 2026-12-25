"use client";

import dynamic from "next/dynamic";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const GaugeComponent = dynamic(
  () => import("react-gauge-component").then((mod) => mod.default),
  { ssr: false },
);

const PALETTE = ["#5b5cf6", "#8c62ff", "#ff7c8f", "#36b99a", "#f4a64a", "#63a4ff"];

const money = (value: number) =>
  new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(Number(value || 0));

const fa = (value: number) =>
  new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 0 }).format(Number(value || 0));

const shortDay = (value: string) => {
  const date = new Date(`${String(value).slice(0, 10)}T12:00:00`);
  if (Number.isNaN(date.getTime())) return String(value);
  return new Intl.DateTimeFormat("fa-IR", { month: "short", day: "numeric" }).format(date);
};

const weekDayName = (value: string) => {
  const date = new Date(`${String(value).slice(0, 10)}T12:00:00`);
  if (Number.isNaN(date.getTime())) return String(value);
  return new Intl.DateTimeFormat("fa-IR", { weekday: "short" }).format(date);
};

const fullDayLabel = (value: string) => {
  const date = new Date(`${String(value).slice(0, 10)}T12:00:00`);
  if (Number.isNaN(date.getTime())) return String(value);
  return new Intl.DateTimeFormat("fa-IR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(date);
};

const shortMonth = (value: string) => {
  const [year, month] = String(value).split("-").map(Number);
  if (!year || !month) return String(value);
  const date = new Date(year, month - 1, 1);
  return new Intl.DateTimeFormat("fa-IR", { month: "short" }).format(date);
};

function ChartTooltip({
  active,
  payload,
  label,
  valueFormatter = fa,
}: {
  active?: boolean;
  payload?: any[];
  label?: string;
  valueFormatter?: (value: number) => string;
}) {
  if (!active || !payload?.length) return null;

  return (
    <div className="mobile-chart-tooltip" dir="rtl">
      {label ? <strong>{label}</strong> : null}
      {payload.map((item) => (
        <div key={`${item.dataKey}-${item.name}`}>
          <span
            className="mobile-chart-tooltip-dot"
            style={{ background: item.color || item.fill }}
          />
          <span>{item.name}</span>
          <b dir="ltr">{valueFormatter(Number(item.value || 0))}</b>
        </div>
      ))}
    </div>
  );
}

export function RevenueBarChart({
  data,
  metric = "amount",
  height = 220,
}: {
  metric?: "amount" | "meterage";
  data: Array<{ month: string; totalRial: number; meterage?: number }>;
  height?: number;
}) {
  return (
    <div className="mobile-framework-chart" style={{ height }}>
      <ResponsiveContainer width="100%" height="100%" minWidth={0}>
        <BarChart data={data} margin={{ top: 14, right: 2, left: 2, bottom: 0 }}>
          <CartesianGrid vertical={false} stroke="#E8ECF6" strokeDasharray="4 5" />
          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 11, fill: "#7c8799" }}
            tickFormatter={shortMonth}
          />
          <YAxis hide />
          <Tooltip
            wrapperStyle={{ maxWidth: "calc(100vw - 32px)", pointerEvents: "none" }}
            cursor={{ fill: "#F7F7FD" }}
            content={<ChartTooltip valueFormatter={(value) => metric === "meterage" ? `${new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 2 }).format(value)} متر` : `${money(value)} ریال`} />}
            labelFormatter={(label) => shortMonth(String(label))}
          />
          <Bar
            dataKey={metric === "meterage" ? "meterage" : "totalRial"}
            name={metric === "meterage" ? "متراژ" : "مبلغ"}
            fill="#5b5cf6"
            radius={[8, 8, 3, 3]}
            maxBarSize={36}
            minPointSize={3}
            animationDuration={450}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function DailySalesBarChart({
  data,
  metric = "amount",
}: {
  metric?: "amount" | "meterage";
  data: Array<{ day: string; totalRial: number; quoteCount: number; meterage?: number }>;
}) {
  const chartData = [...data]
    .sort((a, b) => String(a.day).localeCompare(String(b.day)))
    .slice(-7);

  return (
    <div className="mobile-daily-sales">
    <div className="mobile-framework-chart mobile-framework-chart-tall mobile-seven-day-chart">
      <ResponsiveContainer width="100%" height="100%" minWidth={0}>
        <BarChart
          data={chartData}
          margin={{ top: 14, right: 3, left: 3, bottom: 2 }}
          barCategoryGap="28%"
        >
          <CartesianGrid vertical={false} stroke="#E8ECF6" strokeDasharray="4 5" />
          <XAxis
            dataKey="day"
            axisLine={false}
            tickLine={false}
            interval={0}
            minTickGap={0}
            height={0}
            tick={false}
          />
          <YAxis hide />
          <Tooltip
            wrapperStyle={{ maxWidth: "calc(100vw - 32px)", pointerEvents: "none" }}
            cursor={{ fill: "#F7F7FD" }}
            content={<ChartTooltip valueFormatter={(value) => metric === "meterage" ? `${new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 2 }).format(value)} متر` : `${money(value)} ریال`} />}
            labelFormatter={(label) => fullDayLabel(String(label))}
          />
          <Bar
            dataKey={metric === "meterage" ? "meterage" : "totalRial"}
            name={metric === "meterage" ? "متراژ" : "مبلغ"}
            fill="#36b99a"
            radius={[7, 7, 2, 2]}
            maxBarSize={24}
            minPointSize={3}
            animationDuration={450}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
    <div className="mobile-daily-sales-values" style={{ gridTemplateColumns: `repeat(${chartData.length || 1}, minmax(0, 1fr))` }}>
      {chartData.map((item) => (
        <div className="mobile-daily-sales-day" key={item.day} dir="rtl" aria-label={fullDayLabel(item.day)}>
          <strong>{weekDayName(item.day)}</strong>
          <span aria-label="متراژ"><bdi>{new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 2 }).format(Number(item.meterage || 0))}</bdi><small>متر</small></span>
          <span aria-label="مبلغ"><bdi>{fa(item.totalRial)}</bdi><small>ریال</small></span>
        </div>
      ))}
    </div>
    </div>
  );
}

export function ActivityBarChart({
  data,
}: {
  data: Array<{ day: string; calls: number; invoices: number }>;
}) {
  return (
    <div className="mobile-framework-chart mobile-framework-chart-tall">
      <ResponsiveContainer width="100%" height="100%" minWidth={0}>
        <BarChart data={data} margin={{ top: 14, right: 2, left: 2, bottom: 0 }} barGap={3}>
          <CartesianGrid vertical={false} stroke="#E8ECF6" strokeDasharray="4 5" />
          <XAxis
            dataKey="day"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 10, fill: "#7c8799" }}
            tickFormatter={shortDay}
          />
          <YAxis hide allowDecimals={false} />
          <Tooltip
            wrapperStyle={{ maxWidth: "calc(100vw - 32px)", pointerEvents: "none" }}
            cursor={{ fill: "#F7F7FD" }}
            content={<ChartTooltip />}
            labelFormatter={(label) => shortDay(String(label))}
          />
          <Bar
            dataKey="calls"
            name="تماس"
            fill="#5b5cf6"
            radius={[6, 6, 2, 2]}
            maxBarSize={22}
            minPointSize={2}
            animationDuration={400}
          />
          <Bar
            dataKey="invoices"
            name="پیش‌فاکتور"
            fill="#36b99a"
            radius={[6, 6, 2, 2]}
            maxBarSize={22}
            minPointSize={2}
            animationDuration={400}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function EmployeeRankingBarChart({
  data,
}: {
  data: Array<{ name: string; amountRial: number; quoteCount: number; meterage: number }>;
}) {
  const chartData = data.slice(0, 6);

  return (
    <div className="mobile-framework-chart mobile-ranking-chart">
      <ResponsiveContainer width="100%" height="100%" minWidth={0}>
        <BarChart
          data={chartData}
          margin={{ top: 18, right: 4, left: 4, bottom: 4 }}
          barCategoryGap="34%"
        >
          <CartesianGrid vertical={false} stroke="#E8ECF6" strokeDasharray="4 5" />
          <XAxis
            dataKey="name"
            axisLine={false}
            tickLine={false}
            interval={0}
            height={38}
            tick={{ fontSize: 9.5, fill: "#667287" }}
            tickFormatter={(value) => {
              const text = String(value || "");
              return text.length > 12 ? `${text.slice(0, 10)}…` : text;
            }}
          />
          <YAxis hide />
          <Tooltip
            wrapperStyle={{ maxWidth: "calc(100vw - 32px)", pointerEvents: "none" }}
            cursor={{ fill: "#F7F7FD" }}
            content={<ChartTooltip valueFormatter={(value) => `${money(value)} ریال`} />}
          />
          <Bar
            dataKey="amountRial"
            name="فروش"
            fill="#5b5cf6"
            radius={[8, 8, 3, 3]}
            maxBarSize={38}
            minPointSize={4}
            animationDuration={450}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function QuoteStatusBarChart({
  data,
}: {
  data: Array<{ status: string; label: string; count: number; totalRial: number }>;
}) {
  const statusLabels: Record<string,string> = { submitted: "در انتظار تأیید مالی", draft: "پیش‌نویس", financial_approved: "تأیید مالی", manager_approved: "تأیید مدیر", awaiting_customer: "در انتظار مشتری", customer_approved: "تأیید مشتری", rejected: "ردشده" };
  const chartData = data.slice(0, 6).map((item) => ({ ...item, label: statusLabels[item.status] || item.label }));

  return (
    <div className="mobile-framework-chart mobile-status-chart">
      <ResponsiveContainer width="100%" height="100%" minWidth={0}>
        <BarChart
          data={chartData}
          margin={{ top: 18, right: 2, left: 2, bottom: 4 }}
          barCategoryGap="30%"
        >
          <CartesianGrid vertical={false} stroke="#E8ECF6" strokeDasharray="4 5" />
          <XAxis
            dataKey="label"
            axisLine={false}
            tickLine={false}
            interval={0}
            height={42}
            tick={{ fontSize: 9, fill: "#667287" }}
            tickFormatter={(value) => {
              const text = String(value || "");
              return text.length > 11 ? `${text.slice(0, 9)}…` : text;
            }}
          />
          <YAxis hide allowDecimals={false} />
          <Tooltip
            wrapperStyle={{ maxWidth: "calc(100vw - 32px)", pointerEvents: "none" }}
            cursor={{ fill: "#F7F7FD" }}
            content={<ChartTooltip />}
          />
          <Bar
            dataKey="count"
            name="تعداد"
            radius={[8, 8, 3, 3]}
            maxBarSize={38}
            minPointSize={4}
            animationDuration={450}
          >
            {chartData.map((item, index) => (
              <Cell key={item.status} fill={PALETTE[index % PALETTE.length]} />
            ))}
            <LabelList
              dataKey="count"
              position="top"
              formatter={(value: number) => fa(Number(value || 0))}
              style={{ fill: "#667287", fontSize: 9.5, fontWeight: 700 }}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function TaskOutcomeBarChart({
  open,
  done,
  failed,
}: {
  open: number;
  done: number;
  failed: number;
}) {
  const data = [
    { name: "فعال", value: open, fill: "#4f7cff" },
    { name: "انجام‌شده", value: done, fill: "#34b78f" },
    { name: "انجام‌نشده", value: failed, fill: "#e95b67" },
  ];

  return (
    <div className="mobile-framework-chart mobile-task-bar-chart">
      <ResponsiveContainer width="100%" height="100%" minWidth={0}>
        <BarChart data={data} margin={{ top: 18, right: 8, left: 8, bottom: 0 }}>
          <CartesianGrid vertical={false} stroke="#E8ECF6" strokeDasharray="4 5" />
          <XAxis
            dataKey="name"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 10, fill: "#667287" }}
          />
          <YAxis hide allowDecimals={false} />
          <Tooltip wrapperStyle={{ maxWidth: "calc(100vw - 32px)", pointerEvents: "none" }} cursor={{ fill: "#F7F7FD" }} content={<ChartTooltip />} />
          <Bar
            dataKey="value"
            name="تعداد"
            radius={[8, 8, 3, 3]}
            maxBarSize={52}
            minPointSize={3}
            animationDuration={420}
          >
            {data.map((item) => (
              <Cell key={item.name} fill={item.fill} />
            ))}
            <LabelList
              dataKey="value"
              position="top"
              formatter={(value: number) => fa(Number(value || 0))}
              style={{ fill: "#5f6c82", fontSize: 10, fontWeight: 700 }}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function ConversionGaugeChart({ percent }: { percent: number }) {
  const safe = Math.max(0, Math.min(100, Number(percent || 0)));

  const subArcs = [
    { limit: 20, color: "#EF4444" },
    { limit: 40, color: "#F59E0B" },
    { limit: 60, color: "#FACC15" },
    { limit: 80, color: "#84CC16" },
    { limit: 100, color: "#10B981" },
  ];

  return (
    <div className="crm-detailed-gauge" dir="ltr">
      <div className="crm-detailed-gauge-canvas">
        <GaugeComponent
          type="semicircle"
          value={safe}
          minValue={0}
          maxValue={100}
          marginInPercent={0.035}
          arc={{
            width: 0.18,
            padding: 0.018,
            cornerRadius: 2,
            subArcs,
          }}
          pointer={{
            color: "#5F6F8D",
          }}
          labels={{
            valueLabel: {
              formatTextValue: (value: number) => `${fa(value)}٪`,
              style: {
                fontSize: "23px",
                fill: "#23324B",
                textShadow: "none",
                fontWeight: 850,
              },
            },
            tickLabels: {
              hideMinMax: true,
              ticks: [],
            },
          }}
        />
      </div>

      <div className="crm-detailed-gauge-labels">
        <span className="weak">ضعیف</span>
        <span className="medium">متوسط</span>
        <span className="good">خوب</span>
        <span className="very-good">خیلی خوب</span>
        <span className="excellent">عالی</span>
      </div>
    </div>
  );
}

