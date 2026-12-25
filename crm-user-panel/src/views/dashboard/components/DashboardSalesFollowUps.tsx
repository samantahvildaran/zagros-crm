import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { apiGet } from "../../../core/api/apiClient";
import { all_routes } from "../../../routes/all_routes";

type FollowUp = {
  id: string;
  createdAt: string;
  nextFollowUpAt: string | null;
  resultRegisteredAt: string | null;
  resultType: string | null;
  customer?: { firstName?: string | null; lastName?: string | null; fullName?: string | null } | null;
  product?: { name?: string | null } | null;
  salesStage?: { name?: string | null } | null;
  followUpMethod?: { name?: string | null } | null;
};

const fa = (value: number) => value.toLocaleString("fa-IR");
const dateText = (value?: string | null) => {
  if (!value) return "بدون موعد";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "بدون موعد";
  const diffMinutes = Math.round((Date.now() - date.getTime()) / 60000);
  const amount = Math.abs(diffMinutes);
  if (amount < 60) return diffMinutes >= 0 ? `${fa(Math.max(1, amount))} دقیقه پیش` : `${fa(Math.max(1, amount))} دقیقه دیگر`;
  const hours = Math.round(amount / 60);
  if (hours < 24) return diffMinutes >= 0 ? `${fa(hours)} ساعت پیش` : `${fa(hours)} ساعت دیگر`;
  const days = Math.round(hours / 24);
  return diffMinutes >= 0 ? `${fa(days)} روز پیش` : `${fa(days)} روز دیگر`;
};
const customerName = (row: FollowUp) => row.customer?.fullName?.trim() || [row.customer?.firstName, row.customer?.lastName].filter(Boolean).join(" ") || "مشتری بدون نام";
const statusOf = (row: FollowUp) => {
  if (row.resultRegisteredAt || row.resultType) return { label: "نتیجه ثبت شده", tone: "badge-success" };
  if (!row.nextFollowUpAt) return { label: "بدون موعد", tone: "badge-neutral" };
  return new Date(row.nextFollowUpAt).getTime() < Date.now()
    ? { label: "موعد گذشته", tone: "badge-warning" }
    : { label: "در انتظار پیگیری", tone: "badge-info" };
};

export default function DashboardSalesFollowUps() {
  const [rows, setRows] = useState<FollowUp[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    apiGet<FollowUp[]>("/sales-followups")
      .then(result => { if (!cancelled) setRows(Array.isArray(result) ? result : []); })
      .catch(reason => { if (!cancelled) setError(reason instanceof Error ? reason.message : "دریافت پیگیری‌های فروش ناموفق بود."); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  const recent = useMemo(() => [...rows].sort((a, b) => {
    const aTime = new Date(a.nextFollowUpAt || a.createdAt || 0).getTime();
    const bTime = new Date(b.nextFollowUpAt || b.createdAt || 0).getTime();
    return aTime - bTime;
  }).slice(0, 4), [rows]);

  return <section className="surface-card p-4 lg:p-5 animate-rise-in col-span-12 lg:col-span-3 h-full flex flex-col min-w-0" aria-label="پیگیری فروش">
    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
      <div className="flex items-center gap-2.5"><span className="grid place-items-center size-9 rounded-lg badge-solid-primary"><i className="icon-list-checks text-[16px]" /></span><h2 className="font-display font-bold text-[14px]">پیگیری فروش</h2></div>
      <span className="flex w-full items-center justify-end gap-1.5"><Link to={all_routes.salesFollowUpAdd} className="btn btn-primary btn-sm shrink-0 !text-[11px]"><i className="icon-plus text-[12px]" aria-hidden="true" /> افزودن سریع</Link><Link to={all_routes.salesFollowUpAdd} className="btn btn-outline btn-sm shrink-0 !text-[11px]">مشاهده همه</Link></span>
    </div>
    {error ? <p role="alert" className="text-[11px] mb-3 u-color-color-danger-600">{error}</p> : null}
    <div className="flex flex-1 flex-col gap-2.5">
      {loading ? <div className="flex flex-1 items-center justify-center p-6 text-[11.5px] u-color-text-tertiary">در حال دریافت پیگیری‌های فروش…</div> : recent.length ? recent.map(row => {
        const status = statusOf(row);
        return <div key={row.id} className="rounded-lg border p-2.5 u-border-color-border-subtle">
          <div className="flex items-center gap-2 min-w-0"><span className="grid place-items-center size-7 shrink-0 rounded-full badge-solid-primary"><i className="icon-phone-call text-[12px]" /></span><span className="text-[12px] font-semibold truncate flex-1">{customerName(row)}</span><span className={`badge-soft ${status.tone} !text-[9.5px] whitespace-nowrap`}>{status.label}</span></div>
          <div className="flex items-center justify-between gap-2 mt-2 text-[10.5px] u-color-text-tertiary"><span className="truncate">{row.product?.name || row.followUpMethod?.name || "پیگیری فروش"}</span><span className="shrink-0">{dateText(row.nextFollowUpAt)}</span></div>
          {row.salesStage?.name ? <div className="mt-1 text-[10px] u-color-text-tertiary">مرحله: {row.salesStage.name}</div> : null}
        </div>;
      }) : <div className="flex flex-1 items-center justify-center p-6 text-[11.5px] u-color-text-tertiary">هنوز پیگیری فروشی ثبت نشده است.</div>}
    </div>
    <div className="grid grid-cols-2 gap-2.5 mt-auto pt-4"><div className="rounded-lg p-2 text-center u-background-surface-sunken"><p className="text-[10px] u-color-text-tertiary">کل پیگیری‌ها</p><p className="text-[12px] font-semibold mt-1">{loading ? "—" : fa(rows.length)}</p></div><div className="rounded-lg p-2 text-center u-background-surface-sunken"><p className="text-[10px] u-color-text-tertiary">در انتظار پیگیری</p><p className="text-[12px] font-semibold mt-1">{loading ? "—" : fa(rows.filter(row => statusOf(row).label === "در انتظار پیگیری").length)}</p></div></div>
  </section>;
}
