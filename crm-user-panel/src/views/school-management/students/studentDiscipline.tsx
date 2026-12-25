import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";

const StudentDiscipline = () => {
  return (
    <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link to={all_routes.studentProfile} className="header-icon-btn" aria-label="بازگشت">
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">Discipline Record</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">Emma Whitfield</p>
          </div>
        </div>
        <Link to={all_routes.disciplineIncidentAdd} className="btn btn-outline !text-[12.5px]">
          <i className="icon-plus text-[13px]" />
          Log Incident
        </Link>
      </div>
      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="surface-card p-4">
          <p className="text-[11px] text-[var(--text-tertiary)]">Incidents (YTD)</p>
          <p className="text-[19px] font-bold mt-0.5 text-[var(--color-success-600)]">0</p>
        </div>
        <div className="surface-card p-4">
          <p className="text-[11px] text-[var(--text-tertiary)]">Merit Points</p>
          <p className="text-[19px] font-bold mt-0.5">142</p>
        </div>
        <div className="surface-card p-4">
          <p className="text-[11px] text-[var(--text-tertiary)]">حضور و غیاب</p>
          <p className="text-[19px] font-bold mt-0.5">98%</p>
        </div>
        <div className="surface-card p-4">
          <p className="text-[11px] text-[var(--text-tertiary)]">Conduct Grade</p>
          <p className="text-[19px] font-bold mt-0.5 text-[var(--color-success-600)]">A+</p>
        </div>
      </div>
      <div className="surface-card p-8 text-center bg-[linear-gradient(135deg,var(--color-success-50),var(--surface-card))]">
        <span className="grid place-items-center size-12 rounded-full mx-auto bg-[var(--color-success-100)] text-[var(--color-success-600)]">
          <i className="icon-check-circle-2 text-[22px]" />
        </span>
        <p className="text-[13px] font-semibold mt-3">No Disciplinary Incidents</p>
        <p className="text-[12px] mt-1 text-[var(--text-tertiary)]">Clean record for the current academic year</p>
      </div>
      <div className="surface-card !p-0 overflow-hidden">
        <div className="p-4 border-b border-[var(--border-subtle)]">
          <h2 className="font-display font-bold text-[14px]">Positive Recognition</h2>
        </div>
        <div className="divide-y divide-[var(--border-subtle)]">
          <div className="flex items-center gap-3 p-4">
            <span className="grid place-items-center size-9 rounded-lg shrink-0 bg-[var(--color-warning-50)] text-[var(--color-warning-600)]">
              <i className="icon-star text-[15px]" />
            </span>
            <div className="flex-1">
              <p className="text-[12.5px] font-semibold">Student of the Month — Mathematics</p>
              <p className="text-[11px] mt-0.5 text-[var(--text-tertiary)]">Awarded by Ms. Harmon</p>
            </div>
            <span className="text-[11px] text-[var(--text-tertiary)]">Jun 2026</span>
          </div>
          <div className="flex items-center gap-3 p-4">
            <span className="grid place-items-center size-9 rounded-lg shrink-0 bg-[var(--color-success-50)] text-[var(--color-success-600)]">
              <i className="icon-hand-heart text-[15px]" />
            </span>
            <div className="flex-1">
              <p className="text-[12.5px] font-semibold">Peer Mentorship Recognition</p>
              <p className="text-[11px] mt-0.5 text-[var(--text-tertiary)]">Awarded by School Counselor</p>
            </div>
            <span className="text-[11px] text-[var(--text-tertiary)]">Apr 2026</span>
          </div>
          <div className="flex items-center gap-3 p-4">
            <span className="grid place-items-center size-9 rounded-lg shrink-0 bg-[var(--color-primary-50)] text-[var(--color-primary-600)]">
              <i className="icon-medal text-[15px]" />
            </span>
            <div className="flex-1">
              <p className="text-[12.5px] font-semibold">Perfect Attendance — Term 1</p>
              <p className="text-[11px] mt-0.5 text-[var(--text-tertiary)]">Awarded by Administration</p>
            </div>
            <span className="text-[11px] text-[var(--text-tertiary)]">Jan 2026</span>
          </div>
        </div>
      </div>
    </main>
  );
};

export default StudentDiscipline;
