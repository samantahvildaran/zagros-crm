import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import Modal from "../../../components/modal/Modal";
import { DataTablePagination } from "../../../components/data-table/DataTableControls";
import { apiRequest } from "../../../core/api/apiClient";
import { all_routes } from "../../../routes/all_routes";

type Segment = { key: string; name: string; rule: string; icon: string; color: string; status: "active" | "draft"; available: boolean; customers: number | null; share: number | null; avgValue: number | null };
type Snapshot = { totalCustomers: number; segments: Segment[] };
type Customer = { id: string; fullName: string; phone: string | null; totalSpent: number; orderCount: number };
type CustomerPage = { data: Customer[]; total: number; totalPages: number };
const fa = (value: number | null) => value == null ? "—" : value.toLocaleString("fa-IR", { maximumFractionDigits: 1 });
const money = (value: number | null) => value == null ? "—" : value.toLocaleString("fa-IR", { maximumFractionDigits: 0 }) + " ریال";

const CustomerSegments = () => {
  const [snapshot, setSnapshot] = useState<Snapshot | null>(null);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);
  const [selected, setSelected] = useState<Segment | null>(null);
  const [page, setPage] = useState(1);
  const [customers, setCustomers] = useState<CustomerPage | null>(null);
  const [customerError, setCustomerError] = useState("");
  const [customerRetry, setCustomerRetry] = useState(0);
  useEffect(() => {
    let active = true;
    setSnapshot(null); setError("");
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 20000);
    apiRequest<Snapshot>("/panel/customer-segments", { signal: controller.signal }).then(data => { if (active) setSnapshot(data); })
      .catch(reason => { if (active) setError(controller.signal.aborted ? "دریافت بخش‌بندی بیش از حد طول کشید؛ دوباره تلاش کنید." : reason instanceof Error ? reason.message : "دریافت بخش‌بندی ناموفق بود."); })
      .finally(() => clearTimeout(timer));
    return () => { active = false; clearTimeout(timer); controller.abort(); };
  }, [retry]);
  useEffect(() => {
    let active = true;
    setCustomers(null); setCustomerError("");
    if (!selected) return () => { active = false; };
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 20000);
    apiRequest<CustomerPage>("/panel/customer-segments/" + encodeURIComponent(selected.key) + "/customers", { query: { page, limit: 15 }, signal: controller.signal })
      .then(data => { if (active) setCustomers(data); })
      .catch(reason => { if (active) setCustomerError(controller.signal.aborted ? "دریافت مشتریان بیش از حد طول کشید؛ دوباره تلاش کنید." : reason instanceof Error ? reason.message : "دریافت مشتریان ناموفق بود."); })
      .finally(() => clearTimeout(timer));
    return () => { active = false; clearTimeout(timer); controller.abort(); };
  }, [selected, page, customerRetry]);
  const exportCsv = () => {
    if (!snapshot) return;
    const cell = (value: unknown) => '"' + String(value ?? "").replaceAll('"', '""') + '"';
    const rows = [["بخش", "قاعده", "وضعیت", "مشتریان", "سهم درصد", "میانگین ارزش ریال"], ...snapshot.segments.map(s => [s.name, s.rule, s.available ? "فعال" : "داده در دسترس نیست", s.customers, s.share, s.avgValue])];
    const url = URL.createObjectURL(new Blob(["\uFEFF" + rows.map(row => row.map(cell).join(",")).join("\r\n")], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a"); link.href = url; link.download = "customer-segments.csv"; link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  return <>
    <Breadcrumb title="بخش‌بندی مشتریان" />
    <main dir="rtl" className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div><h1 className="font-display font-bold text-[21px]">بخش‌بندی مشتریان</h1><p className="text-[12.5px] mt-1 u-color-text-tertiary">{snapshot ? fa(snapshot.segments.filter(s => s.available).length) + " بخش فعال · " + fa(snapshot.totalCustomers) + " مشتری" : error ? "دریافت بخش‌بندی ناموفق بود" : "در حال دریافت بخش‌بندی…"}</p></div>
        <div className="flex flex-wrap gap-2"><button disabled={!snapshot && !error} type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setRetry(value => value + 1)}><i aria-hidden="true" className="icon-refresh-cw text-[13px]" />به‌روزرسانی</button><button disabled={!snapshot} type="button" className="btn btn-outline !text-[12.5px]" onClick={exportCsv}><i aria-hidden="true" className="icon-file-down text-[13px]" />خروجی CSV</button></div>
      </div>
      {error ? <div role="alert" className="surface-card p-4 space-y-3"><p>{error}</p><button className="btn btn-outline" onClick={() => setRetry(value => value + 1)}>تلاش دوباره</button></div> : null}
      {!snapshot && !error ? <div role="status" className="surface-card p-5 flex items-center gap-3"><i aria-hidden="true" className="icon-loader-circle animate-spin text-[20px]" /><span>در حال دریافت بخش‌ها و آمار مشتریان از سرور…</span></div> : null}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4" aria-busy={!snapshot && !error}>
        {snapshot?.segments.map(segment => <section key={segment.key} className="surface-card !p-0 overflow-hidden">
          <div className="p-4">
            <div className="flex items-start justify-between gap-2 mb-3">
              <span className="size-11 shrink-0 grid place-items-center rounded-xl rotate-6 text-white" style={{ background: segment.color }}><i aria-hidden="true" className={"icon-" + segment.icon + " text-[18px] -rotate-6"} /></span>
              <span className={"badge-soft " + (segment.available ? "badge-success" : "badge-neutral")}>{segment.available ? "فعال" : "داده در دسترس نیست"}</span>
            </div>
            <h2 className="text-[14.5px] font-display font-bold">{segment.name}</h2>
            <p className="text-[11.5px] mt-0.5 u-color-text-tertiary min-h-9">{segment.rule}</p>
            <div className="flex items-center justify-between mt-3"><span className="text-[10.5px] u-color-text-tertiary">سهم از کل مشتریان</span><span className="text-[10.5px] font-semibold" style={{ color: segment.color }}>{fa(segment.share)}{segment.share != null ? "٪" : ""}</span></div>
            <div className="h-1.5 rounded-full overflow-hidden mt-1 u-background-surface-sunken"><div className="h-full rounded-full" style={{ width: (segment.share ?? 0) + "%", background: segment.color }} /></div>
            <div className="flex items-center justify-between gap-3 mt-3.5 pt-3.5 border-t u-border-color-border-subtle">
              <div><p className="text-[16px] font-display font-bold leading-none">{fa(segment.customers)}</p><p className="text-[10.5px] mt-1 u-color-text-tertiary">مشتریان</p></div>
              <div className="text-end min-w-0"><p className="text-[14px] font-display font-bold leading-none break-words">{money(segment.avgValue)}</p><p className="text-[10.5px] mt-1 u-color-text-tertiary">میانگین ارزش خرید</p></div>
            </div>
            <button disabled={!segment.available} type="button" className="btn btn-outline !text-[11.5px] !py-1.5 w-full justify-center mt-3.5" onClick={() => { setSelected(segment); setPage(1); }}><i aria-hidden="true" className="icon-users text-[12px]" />مشتریان</button>
          </div>
        </section>)}
      </div>
    </main>
    <Modal open={Boolean(selected)} onClose={() => setSelected(null)} dialogClassName="!max-w-[760px] p-5" labelledBy="segment-customers-title">
      <div className="flex justify-between items-center gap-3 mb-4"><h2 id="segment-customers-title" className="font-bold text-[16px]">{selected?.name}</h2><button type="button" className="header-icon-btn" aria-label="بستن" onClick={() => setSelected(null)}><i className="icon-x" /></button></div>
      {customerError ? <div className="space-y-3"><p role="alert">{customerError}</p><button type="button" className="btn btn-outline" onClick={() => setCustomerRetry(value => value + 1)}>تلاش دوباره</button></div> : !customers ? <p role="status">در حال دریافت مشتریان…</p> : <>
        <div className="overflow-x-auto"><table className="data-table w-full min-w-[500px]"><thead><tr><th>مشتری</th><th>موبایل</th><th>تعداد سفارش</th><th>ارزش خرید</th><th>جزئیات</th></tr></thead><tbody>{customers.data.map(customer => <tr key={customer.id}><td>{customer.fullName || "بدون نام"}</td><td dir="ltr">{customer.phone || "—"}</td><td>{fa(customer.orderCount)}</td><td>{money(customer.totalSpent)}</td><td><Link to={all_routes.customerProfile + "/" + customer.id} className="btn btn-outline !text-[11px]">مشاهده جزئیات</Link></td></tr>)}</tbody></table></div>
        {!customers.data.length ? <p className="text-center p-5 u-color-text-tertiary">مشتری‌ای در این بخش وجود ندارد.</p> : null}
        <div className="flex justify-between items-center mt-4"><span className="text-[12px]">{fa(customers.total)} مشتری</span><DataTablePagination page={page} totalPages={customers.totalPages} onChange={setPage} /></div>
      </>}
    </Modal>
  </>;
};
export default CustomerSegments;
