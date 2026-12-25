import { useState } from "react";
import Select from "../../../../components/select/Select";
import Chart from "react-apexcharts";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../../../components/image-with-base-path";
import ExportModal from "../../../../components/import-export/ExportModal";
import ConfirmDeleteModal, { type DeleteRequest } from "../../../../components/modal/ConfirmDeleteModal";
import { usePrelineDropdowns } from "../../../../hooks/usePrelineDropdowns";
import { all_routes } from "../../../../routes/all_routes";
import { EMERGENCY_CASES, type EmergencyCase } from "./emergencyData";
import { erTriageOptions, erTriageSeries } from "./emergencyCharts";

const TRIAGE_LEVELS = ["Critical", "Urgent", "Standard"];
const STATUSES = ["Waiting", "In Treatment", "Admitted", "Discharged"];

const Emergency = () => {
  const [cases, setCases] = useState<EmergencyCase[]>(EMERGENCY_CASES);
  const [search, setSearch] = useState("");
  const [triageFilter, setTriageFilter] = useState("All Triage Levels");
  const [statusFilter, setStatusFilter] = useState("All Statuses");
  const [exportOpen, setExportOpen] = useState(false);
  const [deleteRequest, setDeleteRequest] = useState<DeleteRequest | null>(null);

  const term = search.trim().toLowerCase();
  const visible = cases.filter(
    (emergencyCase) =>
      (!term ||
        emergencyCase.patientName.toLowerCase().includes(term) ||
        emergencyCase.mrn.toLowerCase().includes(term)) &&
      (triageFilter === "All Triage Levels" || emergencyCase.triageLevel === triageFilter) &&
      (statusFilter === "All Statuses" || emergencyCase.statusLabel === statusFilter),
  );

  usePrelineDropdowns(visible.map((emergencyCase) => emergencyCase.id).join());

  const askDelete = (emergencyCase: EmergencyCase) =>
    setDeleteRequest({
      title: emergencyCase.deleteTitle,
      message: emergencyCase.deleteMessage,
      onConfirm: () => setCases((current) => current.filter((item) => item.id !== emergencyCase.id)),
    });

  return (
    <>
      <Breadcrumb title="اورژانس" />
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        {/* ============ Page Title ============ */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display font-bold text-[21px]">Emergency Department</h1>
            <p className="text-[12.5px] mt-1 u-color-text-tertiary">
              12 active cases · 3 critical · Avg wait 14 min
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => setExportOpen(true)}
            >
              <i className="icon-file-down text-[13px]" />
              خروجی
            </button>
            <Link to={all_routes.emergencyCaseAdd} className="btn btn-primary !text-[12.5px]">
              <i className="icon-plus text-[13px]" />
              Log New Case
            </Link>
          </div>
        </div>
        {/* ============ Summary Cards ============ */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="surface-card p-4 pl-3 border-l-[3px] u-border-left-color-color-danger-500">
            <p className="text-[11.5px] u-color-text-tertiary">Active Cases</p>
            <p className="text-[20px] font-display font-bold leading-none mt-1.5">12</p>
            <p className="text-[10.5px] mt-1.5 u-color-color-warning-600">
              <i className="icon-arrow-up-right text-[9px]" /> 2 new since shift start
            </p>
          </div>
          <div className="surface-card p-4 pl-3 border-l-[3px] border-l-[var(--color-danger-600)]">
            <p className="text-[11.5px] u-color-text-tertiary">بحرانی</p>
            <p className="text-[20px] font-display font-bold leading-none mt-1.5">3</p>
            <p className="text-[10.5px] mt-1.5 u-color-color-danger-600">Immediate attention</p>
          </div>
          <div className="surface-card p-4 pl-3 border-l-[3px] u-border-left-color-color-warning-500">
            <p className="text-[11.5px] u-color-text-tertiary">Avg Wait Time</p>
            <p className="text-[20px] font-display font-bold leading-none mt-1.5">14 min</p>
            <p className="text-[10.5px] mt-1.5 u-color-color-danger-600">
              <i className="icon-arrow-up-right text-[9px]" /> 3.2 min vs. yesterday
            </p>
          </div>
          <div className="surface-card p-4 flex items-center gap-3">
            <div className="relative shrink-0 size-12 rounded-full grid place-items-center emergency-status-ring">
              <div className="absolute inset-1 rounded-full grid place-items-center text-[11px] font-bold u-background-surface-card">
                6
              </div>
            </div>
            <div>
              <p className="text-[11.5px] u-color-text-tertiary">Beds Available</p>
              <p className="text-[13px] font-semibold mt-0.5">6 of 20 total</p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="xl:col-span-8 space-y-4">
            {/* ============ Filters ============ */}
            <div className="surface-card p-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="relative flex-1 min-w-[200px]">
                  <i className="icon-search absolute top-1/2 -translate-y-1/2 start-3 text-[14px] u-color-text-tertiary" />
                  <input
                    type="text"
                    placeholder="Search by patient name or MRN…"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    className="w-full ps-9 pe-3 py-2 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                  />
                </div>
                <Select
                  options={[
                    { value: "All Triage Levels", label: "All Triage Levels" },
                    ...TRIAGE_LEVELS.map((level) => ({ value: level, label: level })),
                  ]}
                  value={triageFilter}
                  onChange={(value) => setTriageFilter(value ?? "")}
                />
                <Select
                  options={[
                    { value: "All Statuses", label: "All Statuses" },
                    ...STATUSES.map((status) => ({ value: status, label: status })),
                  ]}
                  value={statusFilter}
                  onChange={(value) => setStatusFilter(value ?? "")}
                />
              </div>
            </div>
            {/* ============ Triage Table ============ */}
            <div className="surface-card !p-0 overflow-hidden">
              <div className="overflow-x-auto scroll-thin">
                <table className="data-table w-full min-w-[960px]">
                  <thead>
                    <tr>
                      <th scope="col">بیمار</th>
                      <th scope="col">MRN</th>
                      <th scope="col">Triage Level</th>
                      <th scope="col">Chief Complaint</th>
                      <th scope="col">Assigned Doctor</th>
                      <th scope="col">وضعیت</th>
                      <th className="w-10" scope="col" />
                    </tr>
                  </thead>
                  <tbody>
                    {visible.map((emergencyCase) => (
                      <tr key={emergencyCase.id}>
                        <td>
                          <span className="flex items-center gap-2">
                            <ImageWithBasePath
                              src={emergencyCase.avatar}
                              className="size-7 rounded-full"
                              alt={`${emergencyCase.patientName} patient photo`}
                            />
                            {emergencyCase.patientName}
                          </span>
                        </td>
                        <td className="u-color-text-tertiary">{emergencyCase.mrn}</td>
                        <td>
                          <span className={`badge-soft ${emergencyCase.triageBadgeClass}`}>
                            <i className={`${emergencyCase.triageIcon} text-[9px]`} />
                            {emergencyCase.triageLevel}
                          </span>
                        </td>
                        <td className="u-color-text-tertiary">{emergencyCase.chiefComplaint}</td>
                        <td>{emergencyCase.doctor}</td>
                        <td>
                          <span className={`badge-soft ${emergencyCase.statusBadgeClass}`}>
                            <i className={`${emergencyCase.statusIcon} text-[9px]`} />
                            {emergencyCase.statusLabel}
                          </span>
                        </td>
                        <td>
                          <span className="hs-dropdown [--placement:bottom-end] relative">
                            <button
                              type="button"
                              className="hs-dropdown-toggle header-icon-btn !size-8"
                              aria-haspopup="menu"
                              aria-expanded="false"
                              aria-label="گزینه‌های بیشتر"
                            >
                              <i className="icon-more-vertical text-[14px]" />
                            </button>
                            <span
                              className="block hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 hidden transition-[opacity,margin] duration mt-1 w-40 surface-card !p-1.5 z-50"
                              role="menu"
                              aria-orientation="vertical"
                            >
                              <Link
                                to={all_routes.patientProfile}
                                className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
                              >
                                <i className="icon-eye text-[13px]" />
                                مشاهده جزئیات
                              </Link>
                              <a
                                href="#"
                                className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
                                onClick={(event) => event.preventDefault()}
                              >
                                <i className="icon-check text-[13px]" />
                                Mark Resolved
                              </a>
                              <span className="block my-1 u-border-top-1px-solid-border-subtle" />
                              <a
                                href="#"
                                className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] u-color-color-danger-600"
                                onClick={(event) => {
                                  event.preventDefault();
                                  askDelete(emergencyCase);
                                }}
                              >
                                <i className="icon-trash-2 text-[13px]" />
                                حذف
                              </a>
                            </span>
                          </span>
                        </td>
                      </tr>
                    ))}
                    {visible.length === 0 && (
                      <tr>
                        <td colSpan={7} className="text-center text-[12.5px] u-color-text-tertiary py-6">
                          No cases match your filters.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
              <div className="flex items-center justify-between p-3 border-t u-border-color-border-subtle">
                <p className="text-[11.5px] u-color-text-tertiary">Showing {visible.length} of 12 active cases</p>
                <div className="flex items-center gap-1.5">
                  <button type="button" className="header-icon-btn !size-8" disabled aria-label="قبلی">
                    <i className="icon-chevron-left text-[14px]" />
                  </button>
                  <button type="button" className="header-icon-btn !size-8" aria-label="بعدی">
                    <i className="icon-chevron-right text-[14px]" />
                  </button>
                </div>
              </div>
            </div>
          </div>
          {/* ============ Right Rail ============ */}
          <div className="xl:col-span-4 space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">Triage Breakdown</h2>
              <Chart type="pie" height={240} options={erTriageOptions} series={erTriageSeries} />
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">Incoming Ambulances</h2>
              <div className="space-y-3">
                <div className="flex items-start gap-2.5">
                  <span className="icon-chip is-danger size-8 shrink-0 mt-0.5">
                    <i className="icon-ambulance text-[13px]" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[12.5px]">
                      <span className="font-semibold">Unit 7</span> — suspected cardiac event
                    </p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">ETA 4 min</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="icon-chip is-warning size-8 shrink-0 mt-0.5">
                    <i className="icon-ambulance text-[13px]" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[12.5px]">
                      <span className="font-semibold">Unit 3</span> — motor vehicle collision
                    </p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">ETA 9 min</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="icon-chip is-neutral size-8 shrink-0 mt-0.5">
                    <i className="icon-ambulance text-[13px]" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[12.5px]">
                      <span className="font-semibold">Unit 11</span> — fall injury, elderly patient
                    </p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">ETA 16 min</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="ai-callout p-5 rounded-2xl relative overflow-hidden">
              <div className="absolute -top-8 -end-8 size-28 rounded-full opacity-[0.12] blur-2xl pointer-events-none u-background-linear-gradient-135deg-color-primary-600-color-ac" />
              <div className="flex items-start gap-3 relative">
                <span className="grid place-items-center size-9 rounded-lg shrink-0 text-white shadow-sm u-background-linear-gradient-135deg-color-primary-600-color-ac">
                  <i className="icon-sparkles text-[15px]" />
                </span>
                <div>
                  <h3 className="font-display font-bold text-[13px]">AI Triage Insight</h3>
                  <p className="text-[11.5px] mt-1">
                    Critical-case volume is up 30% versus this hour last week — consider paging an additional
                    trauma physician before the 2 incoming ambulances arrive.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <ConfirmDeleteModal request={deleteRequest} onClose={() => setDeleteRequest(null)} />
      <ExportModal open={exportOpen} onClose={() => setExportOpen(false)} entity="Emergency Cases" />
    </>
  );
};

export default Emergency;
