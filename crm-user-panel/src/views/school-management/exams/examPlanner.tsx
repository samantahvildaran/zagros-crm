import { useState } from "react";
import { Link } from "react-router-dom";
import ExportModal from "../../../components/import-export/ExportModal";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";
import { EXAM_GRADES, EXAMS, type ScheduledExam } from "./examPlannerData";
import { HallTicketModal } from "./examPlannerModal";

const GRADE_OPTIONS = EXAM_GRADES.map((value) => ({ value, label: value }));

const ExamPlanner = () => {
  const [grade, setGrade] = useState("All Grades");
  const [ticketExam, setTicketExam] = useState<ScheduledExam | null>(null);
  const [exportOpen, setExportOpen] = useState(false);

  const visibleExams = EXAMS.filter((exam) => grade === "All Grades" || exam.grade === grade);

  return (
    <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
      {/* ============ Page Title ============ */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display font-bold text-[21px]">Exam Planner</h1>
          <p className="text-[12.5px] mt-1 u-color-text-tertiary">Term 3 examination schedule · Grades 9–12</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link to={all_routes.questionBank} className="btn btn-outline !text-[12.5px]">
            <i className="icon-file-question text-[13px]" />
            Question Bank
          </Link>
          <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setTicketExam(visibleExams[0] ?? EXAMS[0])}>
            <i className="icon-ticket text-[13px]" />
            Hall Tickets
          </button>
          <button type="button" className="btn btn-primary !text-[12.5px]">
            <i className="icon-plus text-[13px]" />
            Schedule Exam
          </button>
        </div>
      </div>
      {/* ============ KPI Cards ============ */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="surface-card is-interactive p-4">
          <p className="text-[11.5px] u-color-text-tertiary">Exams Scheduled</p>
          <p className="text-[20px] font-display font-bold leading-none mt-1.5">14</p>
          <div className="h-1 rounded-full overflow-hidden mt-2.5 u-background-surface-sunken">
            <div className="h-full rounded-full u-width-100_background-color-primary-500" />
          </div>
          <p className="text-[10.5px] mt-1 u-color-text-tertiary">Term 3 · fully planned</p>
        </div>
        <div className="surface-card is-interactive p-4">
          <p className="text-[11.5px] u-color-text-tertiary">Upcoming This Week</p>
          <p className="text-[20px] font-display font-bold leading-none mt-1.5">5</p>
          <div className="h-1 rounded-full overflow-hidden mt-2.5 u-background-surface-sunken">
            <div className="h-full rounded-full w-[36%] bg-[var(--color-accent-500)]" />
          </div>
          <p className="text-[10.5px] mt-1 u-color-text-tertiary">Next exam in 2 days</p>
        </div>
        <div className="surface-card is-interactive p-4">
          <p className="text-[11.5px] u-color-text-tertiary">Halls Booked</p>
          <p className="text-[20px] font-display font-bold leading-none mt-1.5">6</p>
          <div className="h-1 rounded-full overflow-hidden mt-2.5 u-background-surface-sunken">
            <div className="h-full rounded-full u-width-100_background-color-info-500" />
          </div>
          <p className="text-[10.5px] mt-1 u-color-text-tertiary">All confirmed</p>
        </div>
        <div className="surface-card is-interactive p-4">
          <p className="text-[11.5px] u-color-text-tertiary">Students Registered</p>
          <p className="text-[20px] font-display font-bold leading-none mt-1.5">1,240</p>
          <div className="h-1 rounded-full overflow-hidden mt-2.5 u-background-surface-sunken">
            <div className="h-full rounded-full u-width-98_background-color-success-500" />
          </div>
          <p className="text-[10.5px] mt-1 u-color-text-tertiary">98% registered</p>
        </div>
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        {/* ============ Exam Schedule Timeline ============ */}
        <div className="surface-card !p-0 overflow-hidden xl:col-span-8">
          <div className="flex items-center justify-between p-4 pb-0">
            <h2 className="font-display font-bold text-[15px]">Exam Schedule</h2>
            <div className="flex items-center gap-2 w-40">
              <Select aria-label="نمره" options={GRADE_OPTIONS} value={grade} onChange={(value) => setGrade(value ?? "All Grades")} />
            </div>
          </div>
          <div className="p-4 grid grid-cols-[60px_1fr] gap-x-4">
            {visibleExams.map((exam, index) => (
              <div key={exam.id} className="contents">
                <div className="text-center pt-1">
                  <p className={`text-[10px] font-semibold uppercase ${index === 0 ? "u-color-color-primary-600" : "u-color-text-tertiary"}`}>
                    {exam.month}
                  </p>
                  <p className="text-[19px] font-bold">{exam.day}</p>
                </div>
                <div
                  className={`relative ${index < visibleExams.length - 1 ? "pb-4 " : ""}ps-4 ${
                    index === 0
                      ? "[border-inline-start:2px_solid_var(--color-primary-500)]"
                      : index === visibleExams.length - 1
                        ? "u-border-inline-start-2px-solid-transparent"
                        : "u-border-inline-start-2px-solid-border-subtle"
                  }`}
                >
                  <div className="rounded-lg p-3 flex items-center justify-between gap-3 u-background-surface-sunken">
                    <div className="flex items-center gap-3 min-w-0">
                      {exam.iconChipClass ? (
                        <span className={`icon-chip ${exam.iconChipClass} size-9 shrink-0`}>
                          <i className={`${exam.icon} text-[15px]`} />
                        </span>
                      ) : (
                        <span className="grid place-items-center size-9 rounded-lg shrink-0 u-background-color-neutral-400_color-fff">
                          <i className={`${exam.icon} text-[15px]`} />
                        </span>
                      )}
                      <div className="min-w-0">
                        <p className="text-[12.5px] font-semibold truncate">
                          {exam.subject} — {exam.grade}
                        </p>
                        <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                          {exam.timeLabel} · {exam.hall} · Inv. {exam.invigilator}
                        </p>
                      </div>
                    </div>
                    <span className={`badge-soft ${exam.daysBadgeClass} shrink-0`}>{exam.daysAway}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* ============ Sidebar ============ */}
        <div className="xl:col-span-4 space-y-4">
          <div className="surface-card p-5 text-center u-background-linear-gradient-135deg-color-primary-600-color-pr-2">
            <p className="text-[11px] font-semibold uppercase tracking-wide u-opacity-0-8">Next Exam In</p>
            <p className="text-[34px] font-display font-bold leading-none mt-2">
              2<span className="text-[16px] font-medium"> روز</span>
            </p>
            <p className="text-[12.5px] mt-2 opacity-[0.9]">Mathematics Final · Grade 10 · Hall A</p>
          </div>
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-3.5">Hall Allocation</h2>
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-[12.5px]">
                <span className="flex items-center gap-2">
                  <i className="icon-door-open text-[13px] u-color-text-tertiary" />
                  Hall A · 120 seats
                </span>
                <span className="badge-soft badge-success">آماده</span>
              </div>
              <div className="flex items-center justify-between text-[12.5px]">
                <span className="flex items-center gap-2">
                  <i className="icon-door-open text-[13px] u-color-text-tertiary" />
                  Hall B · 96 seats
                </span>
                <span className="badge-soft badge-success">آماده</span>
              </div>
              <div className="flex items-center justify-between text-[12.5px]">
                <span className="flex items-center gap-2">
                  <i className="icon-door-open text-[13px] u-color-text-tertiary" />
                  Hall C · 80 seats
                </span>
                <span className="badge-soft badge-warning">Setup Pending</span>
              </div>
              <div className="flex items-center justify-between text-[12.5px]">
                <span className="flex items-center gap-2">
                  <i className="icon-monitor text-[13px] u-color-text-tertiary" />
                  Lab 2 · 40 seats
                </span>
                <span className="badge-soft badge-success">آماده</span>
              </div>
            </div>
          </div>
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-3.5">Invigilator Duty</h2>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="icon-chip is-primary size-8 text-[10.5px] font-bold shrink-0">RK</span>
                <div className="flex-1 min-w-0">
                  <p className="text-[12.5px] font-medium truncate">R. Kapoor</p>
                  <p className="text-[10.5px] u-color-text-tertiary">Hall A · Aug 4</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="icon-chip is-info size-8 text-[10.5px] font-bold shrink-0">SM</span>
                <div className="flex-1 min-w-0">
                  <p className="text-[12.5px] font-medium truncate">S. Menon</p>
                  <p className="text-[10.5px] u-color-text-tertiary">Hall B · Aug 6</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="icon-chip is-accent size-8 text-[10.5px] font-bold shrink-0">PN</span>
                <div className="flex-1 min-w-0">
                  <p className="text-[12.5px] font-medium truncate">P. Nair</p>
                  <p className="text-[10.5px] u-color-text-tertiary">Hall A · Aug 8</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* ============ Full Exam Timetable ============ */}
      <div className="surface-card !p-0 overflow-hidden">
        <div className="flex items-center justify-between p-4 pb-0">
          <h2 className="font-display font-bold text-[15px]">Full Timetable</h2>
          <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setExportOpen(true)}>
            <i className="icon-file-down text-[13px]" />
            خروجی
          </button>
        </div>
        <div className="overflow-x-auto scroll-thin p-4">
          <table className="data-table w-full min-w-[900px]">
            <thead>
              <tr>
                <th scope="col">موضوع</th>
                <th scope="col">نمره</th>
                <th scope="col">تاریخ</th>
                <th scope="col">زمان</th>
                <th scope="col">Hall</th>
                <th scope="col">Invigilator</th>
                <th scope="col">وضعیت</th>
                <th className="w-10" scope="col" />
              </tr>
            </thead>
            <tbody>
              {visibleExams.map((exam) => (
                <tr key={exam.id}>
                  <td className="font-medium">{exam.subject}</td>
                  <td className="u-color-text-tertiary">{exam.grade}</td>
                  <td className="u-color-text-tertiary">{exam.dateLabel}</td>
                  <td className="u-color-text-tertiary">{exam.timeLabel}</td>
                  <td className="u-color-text-tertiary">{exam.hall}</td>
                  <td className="u-color-text-tertiary">{exam.invigilator}</td>
                  <td>
                    <span className={`badge-soft ${exam.statusBadgeClass}`}>{exam.status}</span>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="header-icon-btn !size-8"
                      aria-label="Ticket"
                      onClick={() => setTicketExam(exam)}
                    >
                      <i className="icon-ticket text-[14px]" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <HallTicketModal exam={ticketExam} onClose={() => setTicketExam(null)} />
      <ExportModal open={exportOpen} onClose={() => setExportOpen(false)} entity="Exam Timetable" />
    </main>
  );
};

export default ExamPlanner;
