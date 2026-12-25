"use client";

import Button from "@/components/ui/Button";
import { toast } from "@/components/ui/Toast";
import { downloadExcelTemplate, readExcel, type ExcelRow } from "@/lib/excel-import";
import { AlertCircle, CheckCircle2, Download, FileSpreadsheet, Loader2, PauseCircle, Upload, WifiOff } from "lucide-react";
import { useMemo, useRef, useState } from "react";

type Result = { row: number; name: string; ok: boolean; message: string };
type Interruption = { imported: number; remaining: number; message: string };
type Props = { title: string; description: string; headers: string[]; example: string[]; templateName: string; validate: (row: ExcelRow) => string | null; importRow: (row: ExcelRow) => Promise<void> };
const PREVIEW_LIMIT = 50;

function isConnectionError(reason: unknown) {
  if (typeof navigator !== "undefined" && !navigator.onLine) return true;
  return reason instanceof Error && (reason.name === "NetworkError" || reason.name === "TypeError" || /network|fetch|اتصال|سرور|اینترنت/i.test(reason.message));
}

export default function ExcelImportPage(props: Props) {
  const input = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState("");
  const [rows, setRows] = useState<ExcelRow[]>([]);
  const [parsing, setParsing] = useState(false);
  const [importing, setImporting] = useState(false);
  const [results, setResults] = useState<Result[]>([]);
  const [cursor, setCursor] = useState(0);
  const [interruption, setInterruption] = useState<Interruption | null>(null);
  const successfulCount = useMemo(() => results.filter((item) => item.ok).length, [results]);
  const failedCount = results.length - successfulCount;
  const progress = rows.length ? Math.round((cursor / rows.length) * 100) : 0;
  const previewIndexes = useMemo(() => {
    if (rows.length <= PREVIEW_LIMIT) return rows.map((_, index) => index);
    const start = Math.min(Math.max(cursor - Math.floor(PREVIEW_LIMIT / 2), 0), rows.length - PREVIEW_LIMIT);
    return Array.from({ length: PREVIEW_LIMIT }, (_, offset) => start + offset);
  }, [cursor, rows]);

  const choose = async (file?: File) => {
    if (!file) return;
    if (!/\.xlsx$/i.test(file.name)) return toast.warning("فرمت فایل باید xlsx باشد");
    try {
      setParsing(true);
      const parsed = await readExcel(file);
      if (!parsed.length) throw new Error("هیچ ردیف اطلاعاتی در فایل وجود ندارد");
      setRows(parsed); setFileName(file.name); setResults([]); setCursor(0); setInterruption(null);
      toast.success(`${parsed.length.toLocaleString("fa-IR")} ردیف خوانده شد`);
    } catch (reason) {
      toast.error("خواندن فایل انجام نشد", reason instanceof Error ? reason.message : undefined);
    } finally { setParsing(false); }
  };

  const run = async () => {
    if (!rows.length || importing || cursor >= rows.length) return;
    setImporting(true); setInterruption(null);
    const next = [...results];
    for (let index = cursor; index < rows.length; index += 1) {
      const row = rows[index];
      const name = row[props.headers[0]] || `ردیف ${index + 2}`;
      const validation = props.validate(row);
      if (validation) next.push({ row: index + 2, name, ok: false, message: validation });
      else {
        try {
          await props.importRow(row);
          next.push({ row: index + 2, name, ok: true, message: "ثبت شد" });
        } catch (reason) {
          if (isConnectionError(reason)) {
            const imported = next.filter((item) => item.ok).length;
            setResults([...next]); setCursor(index);
            setInterruption({ imported, remaining: rows.length - index, message: reason instanceof Error ? reason.message : "ارتباط با سرور قطع شد" });
            setImporting(false); return;
          }
          next.push({ row: index + 2, name, ok: false, message: reason instanceof Error ? reason.message : "خطا در ثبت" });
        }
      }
      setResults([...next]); setCursor(index + 1);
    }
    setImporting(false);
    const success = next.filter((item) => item.ok).length;
    toast.success(`${success.toLocaleString("fa-IR")} مورد با موفقیت وارد شد`, next.length > success ? `${(next.length - success).toLocaleString("fa-IR")} ردیف خطا داشت` : undefined);
  };

  return <main className="min-h-screen p-4 sm:p-6" dir="rtl"><div className="mx-auto max-w-[1100px] space-y-5">
    <section className="rounded-2xl border border-gray-200 bg-white dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
      <header className="flex flex-col gap-4 border-b border-gray-200 p-6 sm:flex-row sm:items-center sm:justify-between dark:border-[#1e1e1e]/50"><div className="flex items-center gap-3"><span className="rounded-xl bg-[#3b82f6]/10 p-2.5 text-[#3b82f6]"><FileSpreadsheet size={22} /></span><div><h1 className="text-xl font-bold text-gray-900 dark:text-white">{props.title}</h1><p className="mt-1 text-sm text-gray-500">{props.description}</p></div></div><Button variant="secondary" icon={Download} onClick={() => void downloadExcelTemplate(props.templateName, props.headers, props.example)}>دانلود فایل نمونه</Button></header>
      <div className="p-6"><input ref={input} hidden type="file" accept=".xlsx" onChange={(event) => void choose(event.target.files?.[0])} /><button type="button" disabled={parsing || importing} onClick={() => input.current?.click()} className="flex min-h-48 w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-200 bg-gray-50/60 p-6 transition hover:border-[#3b82f6] hover:bg-blue-50/40 dark:border-[#2a2a2a] dark:bg-[#101010] dark:hover:border-[#3b82f6]"><span className="mb-3 rounded-full bg-[#3b82f6]/10 p-4 text-[#3b82f6]">{parsing ? <Loader2 className="animate-spin" /> : <Upload />}</span><strong className="text-sm text-gray-800 dark:text-white">{fileName || "فایل اکسل را انتخاب کنید"}</strong><span className="mt-2 text-xs text-gray-500">فرمت مجاز: xlsx — ردیف اول باید عنوان ستون‌ها باشد</span></button><div className="mt-5 rounded-xl border border-blue-200 bg-blue-50 p-4 text-xs leading-6 text-blue-700 dark:border-blue-900/40 dark:bg-blue-900/10 dark:text-blue-300"><strong>ستون‌های فایل:</strong> {props.headers.join("، ")}<br /><strong>ستون اجباری:</strong> فقط نام کالا؛ سایر ستون‌ها اختیاری هستند.</div></div>
    </section>
    {rows.length > 0 && <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
      <div className="border-b border-gray-200 p-5 dark:border-[#1e1e1e]/50"><div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"><div><h2 className="font-bold text-gray-900 dark:text-white">پیش‌نمایش و نتیجه ورود</h2><p className="mt-1 text-xs text-gray-500">از {rows.length.toLocaleString("fa-IR")} ردیف، حداکثر {PREVIEW_LIMIT.toLocaleString("fa-IR")} ردیف نزدیک به محل پردازش نمایش داده می‌شود.</p></div><Button icon={cursor > 0 ? CheckCircle2 : Upload} loading={importing} disabled={importing || cursor >= rows.length} onClick={() => void run()}>{cursor > 0 && cursor < rows.length ? "ادامه ورود اطلاعات" : cursor >= rows.length ? "ورود کامل شد" : "شروع ورود اطلاعات"}</Button></div><div className="mt-4 space-y-2"><div className="flex flex-wrap items-center justify-between gap-2 text-xs"><span className="font-bold text-gray-700 dark:text-gray-200">پیشرفت: {progress.toLocaleString("fa-IR")}٪ ({cursor.toLocaleString("fa-IR")} از {rows.length.toLocaleString("fa-IR")})</span><span className="text-gray-500"><span className="text-emerald-600">ثبت‌شده: {successfulCount.toLocaleString("fa-IR")}</span> · <span className="text-red-500">ناموفق: {failedCount.toLocaleString("fa-IR")}</span> · باقی‌مانده: {(rows.length - cursor).toLocaleString("fa-IR")}</span></div><div className="h-3 overflow-hidden rounded-full bg-gray-100 dark:bg-[#292929]" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}><div className="h-full rounded-full bg-[#3b82f6] transition-[width] duration-300" style={{ width: `${progress}%` }} /></div></div></div>
      {interruption && <div className="m-5 rounded-xl border border-amber-300 bg-amber-50 p-4 text-amber-900 dark:border-amber-800 dark:bg-amber-950/30 dark:text-amber-200"><div className="flex items-start gap-3"><WifiOff className="mt-0.5 shrink-0" size={20} /><div className="flex-1"><strong className="block">ارتباط با اینترنت یا سرور قطع شد</strong><p className="mt-1 text-xs leading-6">{interruption.imported.toLocaleString("fa-IR")} کالا ثبت شده و {interruption.remaining.toLocaleString("fa-IR")} کالا هنوز وارد نشده است. پس از برقراری ارتباط ادامه می‌دهید؟</p><p className="text-[11px] opacity-75">{interruption.message}</p><div className="mt-3 flex flex-wrap gap-2"><Button size="sm" icon={Upload} onClick={() => void run()}>ادامه ورود</Button><Button size="sm" variant="secondary" icon={PauseCircle} onClick={() => setInterruption(null)}>فعلاً توقف</Button></div></div></div></div>}
      <div className="max-h-[430px] overflow-auto"><table className="w-full min-w-[760px] text-xs"><thead className="sticky top-0 bg-gray-50 dark:bg-[#202020]"><tr><th className="p-3 text-right">ردیف</th>{props.headers.slice(0, 5).map((header) => <th key={header} className="p-3 text-right">{header}</th>)}<th className="p-3 text-right">نتیجه</th></tr></thead><tbody>{previewIndexes.map((index) => { const row = rows[index]; const result = results.find((item) => item.row === index + 2); return <tr key={index} className="border-t border-gray-100 dark:border-[#252525]"><td className="p-3">{(index + 2).toLocaleString("fa-IR")}</td>{props.headers.slice(0, 5).map((header) => <td key={header} className="max-w-44 truncate p-3 text-gray-600 dark:text-gray-300">{row[header] || "—"}</td>)}<td className="p-3">{result ? <span className={`inline-flex items-center gap-1 ${result.ok ? "text-emerald-600" : "text-red-500"}`}>{result.ok ? <CheckCircle2 size={14} /> : <AlertCircle size={14} />}{result.message}</span> : importing && cursor === index ? <span className="inline-flex items-center gap-1 text-[#3b82f6]"><Loader2 size={14} className="animate-spin" />در حال ثبت</span> : "آماده"}</td></tr>; })}</tbody></table></div>
    </section>}
  </div></main>;
}
