export type SalesConversion = { rate: number; quoteCount: number; convertedCount: number; rejectedCount: number; pendingCount: number };

export default function ProvinceSalesConversionCard({ conversion, loading, error, provinceName, className = "col-span-1 lg:col-span-4 lg:row-span-2" }: {
  conversion?: SalesConversion; loading: boolean; error: string; provinceName?: string; className?: string;
}) {
  const ready = !loading && !error && Boolean(conversion);
  const rate = ready ? Math.max(0, Math.min(100, conversion!.rate)) : 0;
  const number = (value: number) => value.toLocaleString("fa-IR", { maximumFractionDigits: 1 });
  const metrics = [
    { label: "کل پیش‌فاکتورها", count: conversion?.quoteCount || 0, color: "bg-[var(--color-info-500)]" },
    { label: "فروش قطعی", count: conversion?.convertedCount || 0, color: "bg-success-500" },
    { label: "در انتظار تبدیل", count: conversion?.pendingCount || 0, color: "bg-[var(--color-warning-500)]" },
    { label: "ردشده", count: conversion?.rejectedCount || 0, color: "bg-[var(--color-danger-500)]" },
  ];

  return (
    <article className={`province-sales-conversion relative overflow-hidden rounded-2xl p-5 lg:p-6 flex flex-col animate-rise-in glass-panel border-subtle ${className}`} dir="rtl" aria-busy={loading}>
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-display font-bold text-[14.5px]">نرخ تبدیل فروش</h2>
        <span className="badge-soft badge-success">ماه جاری</span>
      </div>
      <div className="grid place-items-center my-3 flex-1">
        <div className="relative grid place-items-center size-[168px] rounded-full shadow-[0_0_20px_rgba(24,127,101,0.12)]" style={{ background: `conic-gradient(var(--color-success-500) ${rate * 3.6}deg, var(--surface-sunken) 0deg)` }} role="img" aria-label={ready && conversion!.quoteCount > 0 ? `نرخ تبدیل فروش ${number(rate)} درصد` : "نرخ تبدیل در دسترس نیست"}>
          <div className="relative flex flex-col items-center justify-center text-center rounded-full size-[132px] bg-[var(--surface-raised)] shadow-[inset_0_0_0_1px_var(--border-subtle)]">
            <span className="font-display font-extrabold text-[30px] leading-none" aria-live="polite">{ready && conversion!.quoteCount > 0 ? number(rate) + "٪" : "—"}</span>
            <span className="text-[10px] mt-2 leading-tight text-tertiary">پیش‌فاکتور به فروش قطعی</span>
          </div>
        </div>
      </div>
      <ul className="space-y-2 text-[11.5px]">
        {metrics.map(metric => <li key={metric.label} className="flex items-center gap-2">
          <span className="w-24 shrink-0 text-tertiary">{metric.label}</span>
          <div className="h-1.5 flex-1 rounded-full overflow-hidden bg-sunken"><div className={`h-full rounded-full ${metric.color}`} style={{ width: ready && conversion!.quoteCount > 0 ? `${metric.count / conversion!.quoteCount * 100}%` : "0%" }} /></div>
          <span className="font-semibold min-w-7 text-left">{ready ? number(metric.count) : "—"}</span>
        </li>)}
      </ul>
      <p className="mt-3 text-[10px] leading-relaxed text-tertiary" role="status">{loading ? "در حال دریافت آمار…" : error || !provinceName ? error || "استان انتخاب نشده است." : !conversion ? "آمار تبدیل در دسترس نیست." : !conversion.quoteCount ? "در ماه جاری پیش‌فاکتوری برای این استان ثبت نشده است." : "فروش قطعی ÷ کل پیش‌فاکتورهای با تاریخ ماه جاری"}</p>
    </article>
  );
}
