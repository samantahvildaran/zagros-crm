import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { apiGet } from "../../../core/api/apiClient";
import { DataTableLength, DataTablePagination, DataTableSearch, DataTableTh } from "../../../components/data-table/DataTableControls";
import { ManageColumnsList } from "../../../components/data-table/ManageColumns";
import Select from "../../../components/select/Select";
import { useManagedColumns } from "../../../hooks/useManagedColumns";
import type { DataTableSort } from "../../../hooks/useDataTable";
import { CALL_STATUSES, callDuration, callLogsCsv, callTime, normalizeDialNumber, type CallLog, type CallLogPage } from "../../../utils/callHistory";
import CallDialer from "./CallDialer";

const COLUMNS = [
  { key: "direction", label: "نوع تماس" }, { key: "contact", label: "مخاطب" },
  { key: "phoneNumber", label: "شماره" }, { key: "startedAt", label: "زمان تماس" },
  { key: "durationSeconds", label: "مدت" }, { key: "status", label: "وضعیت" },
] as const;
type Column = typeof COLUMNS[number]["key"];
type HistoryResult = { key: string; response?: CallLogPage; error?: string };

export default function DashboardCalls() {
  const [number, setNumber] = useState("");
  const inputRef = useRef<HTMLDivElement>(null);
  const historyRef = useRef<HTMLElement>(null);
  const dialerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [search, setSearch] = useState("");
  const [direction, setDirection] = useState("all");
  const [status, setStatus] = useState("all");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(15);
  const [sort, setSort] = useState<DataTableSort>({ column: 3, direction: -1 });
  const [refresh, setRefresh] = useState(0);
  const [result, setResult] = useState<HistoryResult | null>(null);
  const [exporting, setExporting] = useState(false);
  const [exportError, setExportError] = useState("");
  const exportLock = useRef(false);
  const columns = useManagedColumns<Column>(COLUMNS);
  const query = useMemo(() => ({
    search: search.trim().replace(/[۰-۹]/g, d => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d))).replace(/[٠-٩]/g, d => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))) || undefined,
    direction: direction === "all" ? undefined : direction,
    status: status === "all" ? undefined : status,
    sortBy: COLUMNS[sort.column].key, sortOrder: sort.direction === 1 ? "asc" : "desc",
  }), [search, direction, status, sort]);
  const key = JSON.stringify([query, page, limit, refresh]);
  const current = result?.key === key ? result : null;
  const loading = !current;
  const rows = current?.response?.data || [];
  const total = current?.response?.meta.total || 0;
  const totalPages = Math.max(1, current?.response?.meta.totalPages || 1);

  useEffect(() => {
    const scroll = scrollRef.current;
    if (scroll && current?.response) scroll.scrollLeft = scroll.scrollWidth - scroll.clientWidth;
  }, [current?.response]);

  useEffect(() => {
    let active = true;
    const timer = window.setTimeout(() => {
      apiGet<CallLogPage>("/mobile/v1/call-logs", { ...query, page, limit })
        .then(response => { if (active) {
          const lastPage = Math.max(1, response.meta.totalPages);
          if (page > lastPage) { setPage(lastPage); return; }
          setResult({ key, response });
        } })
        .catch(e => { if (active) setResult({ key, error: e instanceof Error ? e.message : "دریافت لاگ تماس‌ها ناموفق بود." }); });
    }, 250);
    return () => { active = false; window.clearTimeout(timer); };
  }, [key, query, page, limit]);

  useEffect(() => {
    const onFocus = () => setRefresh(value => value + 1);
    window.addEventListener("focus", onFocus);
    return () => window.removeEventListener("focus", onFocus);
  }, []);

  useEffect(() => {
    const dialer = dialerRef.current;
    const history = historyRef.current;
    if (!dialer || !history) return;
    // Let the dialer's natural height size the history, independently of row count.
    const matchHeight = () => {
      history.style.height = `${Math.ceil(dialer.getBoundingClientRect().height)}px`;
    };
    matchHeight();
    const observer = new ResizeObserver(matchHeight);
    observer.observe(dialer);
    return () => observer.disconnect();
  }, []);

  const selectNumber = (phone: string) => {
    setNumber(normalizeDialNumber(phone));
    inputRef.current?.focus();
    inputRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };
  const exportCsv = async () => {
    if (exportLock.current) return;
    exportLock.current = true; setExporting(true); setExportError("");
    try {
      const allRows: CallLog[] = [];
      let exportPage = 1;
      let lastPage = 1;
      do {
        const response = await apiGet<CallLogPage>("/mobile/v1/call-logs", { ...query, page: exportPage, limit: 100 });
        allRows.push(...response.data); lastPage = response.meta.totalPages; exportPage++;
      } while (exportPage <= lastPage);
      const uniqueRows = [...new Map(allRows.map(row => [row.id, row])).values()];
      const url = URL.createObjectURL(new Blob([callLogsCsv(uniqueRows)], { type: "text/csv;charset=utf-8" }));
      const link = document.createElement("a"); link.href = url; link.download = "call-history.csv"; link.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (e) { setExportError(e instanceof Error ? e.message : "ساخت خروجی تماس‌ها ناموفق بود."); }
    finally { exportLock.current = false; setExporting(false); }
  };
  const renderCell = (row: CallLog, column: Column) => {
    switch (column) {
      case "direction": return <span className={`badge-soft ${row.direction === "incoming" ? "badge-success" : "badge-info"}`}><i aria-hidden="true" className={row.direction === "incoming" ? "icon-phone-incoming" : "icon-phone-outgoing"} />{row.direction === "incoming" ? "ورودی" : "خروجی"}</span>;
      case "contact": return row.customerId ? <Link className="font-semibold u-color-color-primary-600 hover:underline" to={`/customer-profile/${encodeURIComponent(row.customerId)}`}>{row.customer?.fullName || "مشاهده مشتری"}</Link> : row.customer?.fullName || "مخاطب ناشناس";
      case "phoneNumber": return <span dir="ltr" className="inline-block">{row.phoneNumber}</span>;
      case "startedAt": return callTime(row.startedAt);
      case "durationSeconds": return <span dir="ltr" className="inline-block">{callDuration(row.durationSeconds)}</span>;
      case "status": return <span className={`badge-soft ${CALL_STATUSES[row.status]?.badge || "badge-neutral"}`}>{CALL_STATUSES[row.status]?.label || row.status}</span>;
    }
  };

  return <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_310px] gap-4 items-start" dir="rtl" aria-label="تماس‌ها و شماره‌گیر داشبورد">
    <section ref={historyRef} className="surface-card !p-0 min-w-0 min-h-0 h-[540px] flex flex-col" aria-label="لاگ تماس‌های اپ">
      <div className="p-4 border-b u-border-color-border-subtle shrink-0">
        <div className="flex flex-wrap justify-between items-center gap-3 mb-3">
          <div><h2 className="font-display font-bold text-[15px]">لاگ تماس‌های اپ</h2><p className="text-[11px] mt-1 u-color-text-tertiary">تماس‌های ورودی، خروجی، پاسخ‌داده‌شده و از دست‌رفته</p></div>
          <div className="flex items-center gap-2">
            <button type="button" className="header-icon-btn !size-8" aria-label="تازه‌سازی لاگ تماس‌ها" onClick={() => setRefresh(value => value + 1)} disabled={loading}><i className="icon-refresh-cw" aria-hidden="true" /></button>
            <details className="relative"><summary className="btn btn-outline btn-sm !text-[11px] cursor-pointer list-none"><i className="icon-columns-3" aria-hidden="true" />ستون‌ها</summary><div className="absolute end-0 top-full mt-2 w-64 surface-card !p-2 z-30"><ManageColumnsList manager={columns} /></div></details>
            <button type="button" className="btn btn-outline btn-sm !text-[11px]" disabled={exporting || loading || Boolean(current?.error)} onClick={() => void exportCsv()}><i className="icon-download" aria-hidden="true" />{exporting ? "در حال دریافت…" : "خروجی CSV"}</button>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <DataTableSearch placeholder="جستجوی نام یا شماره…" value={search} onChange={value => { setSearch(value); setPage(1); }} className="w-full sm:flex-1 sm:min-w-[200px]" />
          <Select aria-label="نوع تماس" className="w-full sm:w-[145px]" isSearchable={false} value={direction} options={[{ value: "all", label: "همه تماس‌ها" }, { value: "incoming", label: "ورودی" }, { value: "outgoing", label: "خروجی" }]} onChange={value => { setDirection(value || "all"); setPage(1); }} />
          <Select aria-label="وضعیت تماس" className="w-full sm:w-[155px]" isSearchable={false} value={status} options={[{ value: "all", label: "همه وضعیت‌ها" }, ...Object.entries(CALL_STATUSES).map(([value, item]) => ({ value, label: item.label }))]} onChange={value => { setStatus(value || "all"); setPage(1); }} />
        </div>
      </div>
      {exportError ? <p role="alert" className="p-3 text-[12px] u-color-color-danger-600 shrink-0">{exportError}</p> : null}
      <div ref={scrollRef} dir="ltr" className="overflow-auto scroll-thin flex-1 min-h-0 overscroll-contain [&_thead_th]:sticky [&_thead_th]:top-0 [&_thead_th]:z-10" tabIndex={0} role="region" aria-label="اسکرول جدول تماس‌ها">
        <table dir="rtl" className="data-table w-full min-w-[750px]" aria-label="جدول لاگ تماس‌ها" aria-busy={loading}>
          <thead><tr>{columns.visible.map(column => {
            const index = COLUMNS.findIndex(item => item.key === column);
            return <DataTableTh key={column} column={index} sort={sort} onSort={column => { setSort(current => ({ column, direction: current.column === column && current.direction === 1 ? -1 : 1 })); setPage(1); }}>
              <span className="inline-flex items-center gap-1">{COLUMNS[index].label}<i aria-hidden="true" className={sort.column === index ? sort.direction === 1 ? "icon-chevron-up" : "icon-chevron-down" : "icon-chevrons-up-down"} /></span>
            </DataTableTh>;
          })}<th scope="col">تماس</th></tr></thead>
          <tbody>{loading ? <tr><td colSpan={columns.visible.length + 1} className="!py-8 text-center" role="status">در حال دریافت تماس‌ها…</td></tr>
            : current?.error ? <tr><td colSpan={columns.visible.length + 1} className="!py-6 text-center"><p role="alert" className="u-color-color-danger-600 mb-2">{current.error}</p><button type="button" className="btn btn-outline btn-sm" onClick={() => setRefresh(value => value + 1)}>تلاش دوباره</button></td></tr>
              : rows.length ? rows.map(row => <tr key={row.id}>{columns.visible.map(column => <td key={column}>{renderCell(row, column)}</td>)}<td><button type="button" className="btn btn-outline btn-sm !text-[11px] whitespace-nowrap" onClick={() => selectNumber(row.phoneNumber)} aria-label={`انتخاب شماره ${row.phoneNumber} برای تماس`}><i className="icon-phone" aria-hidden="true" />شماره‌گیری</button></td></tr>)
                : <tr><td colSpan={columns.visible.length + 1} className="!py-10 text-center u-color-text-tertiary">{search || direction !== "all" || status !== "all" ? "تماسی مطابق جستجو و فیلترها پیدا نشد." : "هنوز تماسی ثبت نشده است. تماس‌های همگام‌سازی‌شدهٔ اپ در اینجا نمایش داده می‌شوند."}</td></tr>}
          </tbody>
        </table>
      </div>
      <footer className="p-4 border-t u-border-color-border-subtle flex flex-wrap items-center justify-between gap-3 shrink-0">
        <DataTableLength value={limit} onChange={value => { setLimit(value); setPage(1); }} />
        <span className="text-[11px] u-color-text-tertiary">{total.toLocaleString("fa-IR")} تماس</span>
        <DataTablePagination page={page} totalPages={totalPages} onChange={setPage} />
      </footer>
    </section>
    <div ref={dialerRef} className="min-w-0"><CallDialer number={number} onNumberChange={setNumber} inputRef={inputRef} /></div>
  </div>;
}
