import { useState } from "react";
import Toast from "../../../components/toast/Toast";
import { useToast } from "../../../hooks/useToast";
import {
  DeleteReportModal,
  RenameReportModal,
  ViewReportModal,
} from "./generatedReportsModal";
import {
  REPORT_TABS,
  generatedReports,
} from "./generatedReportsData";
import type {
  GeneratedReport,
  ReportCategory,
} from "./generatedReportsData";
import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";

const GeneratedReports = () => {
  const [category, setCategory] = useState<ReportCategory | "all">("all");
  const [reports, setReports] = useState(generatedReports);
  const [viewing, setViewing] = useState<GeneratedReport | null>(null);
  const [renaming, setRenaming] = useState<GeneratedReport | null>(null);
  const [deleting, setDeleting] = useState<GeneratedReport | null>(null);
  const toast = useToast();

  const visibleReports =
    category === "all"
      ? reports
      : reports.filter((report) => report.category === category);

  return (
    <>
<main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
<div className="flex flex-wrap items-center justify-between gap-3">
<div className="flex items-center gap-3">
<Link to={all_routes.insightsList} className="header-icon-btn" aria-label="بازگشت">
<i className="icon-arrow-left text-[15px]" />
</Link>
<div>
<h1 className="font-display font-bold text-[19px]">
Generated Reports
</h1>
<p className="text-[12px] mt-0.5 u-color-text-tertiary">
AI-authored summary reports
</p>
</div>
</div>
</div>
<div className="flex flex-wrap items-center gap-2" role="tablist">
{REPORT_TABS.map((tab) => (
  <button
    key={tab.category}
    type="button"
    className={`report-tab inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] font-semibold${
      category === tab.category ? " active" : ""
    }`}
    onClick={() => setCategory(tab.category)}
  >
    {tab.icon && <i className={`${tab.icon} text-[11px] leading-none`} />}
    {" "}
    {tab.label}{" "}
    <span className="report-tab-count">
      {tab.category === "all"
        ? reports.length
        : reports.filter((r) => r.category === tab.category).length}
    </span>
  </button>
))}
</div>
<div className="surface-card !p-0 overflow-hidden">
<div className="overflow-x-auto scroll-thin">
<table className="data-table w-full min-w-[900px]">
<thead>
<tr>
<th scope="col">
Report
</th>
<th scope="col">
نوع
</th>
<th scope="col">
Generated
</th>
<th scope="col">
Insights Covered
</th>
<th className="w-20" scope="col" />
</tr>
</thead>
<tbody>
{visibleReports.map((report) => (
  <tr key={report.name}>
    <td className="font-semibold">
      <span className="flex items-center gap-2.5">
        <i className="icon-sparkles text-[13px] u-color-color-primary-500" />
        {report.name}
      </span>
    </td>
    <td>
      <span className={`badge-soft ${report.badge}`}>{report.type}</span>
    </td>
    <td className="u-color-text-tertiary">{report.date}</td>
    <td className="u-color-text-tertiary">{report.insightsCount}</td>
    <td>
      <div className="hs-dropdown [--placement:bottom-end] relative">
        <button
          aria-expanded="false"
          aria-haspopup="menu"
          type="button"
          className="hs-dropdown-toggle header-icon-btn !size-8"
          aria-label="گزینه‌های بیشتر"
        >
          <i className="icon-more-vertical text-[14px]" />
        </button>
        <div
          className="hidden mt-1 w-44 surface-card !p-1.5 z-50 hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 transition-[opacity,margin] duration"
          role="menu"
          aria-orientation="vertical"
        >
          <button
            type="button"
            className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start"
            onClick={() => setViewing(report)}
          >
            <i className="icon-eye text-[13px]" />
            View Report
          </button>
          <button
            type="button"
            className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start"
            onClick={() => toast.show(`${report.name} downloaded`)}
          >
            <i className="icon-download text-[13px]" />
            دانلود
          </button>
          <button
            type="button"
            className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start"
            onClick={() => setRenaming(report)}
          >
            <i className="icon-pencil text-[13px]" />
            Rename
          </button>
          <div className="h-px my-1 u-background-border-subtle" />
          <button
            type="button"
            className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start u-color-color-danger-600"
            onClick={() => setDeleting(report)}
          >
            <i className="icon-trash-2 text-[13px]" />
            حذف
          </button>
        </div>
      </div>
    </td>
  </tr>
))}
</tbody>
</table>
<div className="text-center py-12" hidden={visibleReports.length > 0}>
<i className="icon-file-text text-[26px] u-color-text-tertiary" />
<p className="text-[13px] font-semibold mt-2">
No reports in this segment
</p>
<p className="text-[12px] u-color-text-tertiary mt-0.5">
Try another quick-filter above or generate a new report.
</p>
</div>
</div>
</div>
</main>

          <ViewReportModal
        report={viewing}
        onClose={() => setViewing(null)}
        onDownload={(report) => {
          setViewing(null);
          toast.show(`${report.name} downloaded`);
        }}
      />
      <RenameReportModal
        report={renaming}
        onClose={() => setRenaming(null)}
        onSave={(report, newName) => {
          setRenaming(null);
          setReports((current) =>
            current.map((r) =>
              r.name === report.name ? { ...r, name: newName } : r,
            ),
          );
          toast.show(`Renamed to "${newName}"`);
        }}
      />
      <DeleteReportModal
        report={deleting}
        onClose={() => setDeleting(null)}
        onConfirm={(report) => {
          setDeleting(null);
          setReports((current) => current.filter((r) => r.name !== report.name));
          toast.show(`${report.name} deleted`);
        }}
      />
      <Toast message={toast.message} />
</>
  );
};

export default GeneratedReports;
