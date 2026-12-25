import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import ImageWithBasePath from "../../../components/image-with-base-path";
import { all_routes } from "../../../routes/all_routes";
import { ClubsModal, DisciplineModal, DocumentsModal, MedicalInfoModal, ParentInfoModal } from "./studentModal";

const StudentProfile = () => {
  const navigate = useNavigate();
  const [parentOpen, setParentOpen] = useState(false);
  const [medicalOpen, setMedicalOpen] = useState(false);
  const [documentsOpen, setDocumentsOpen] = useState(false);
  const [disciplineOpen, setDisciplineOpen] = useState(false);
  const [clubsOpen, setClubsOpen] = useState(false);

  return (
    <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
      {/* ============ Hero (Avatar-forward with GPA ring) ============ */}
      <div className="surface-card p-5 lg:p-6 animate-rise-in">
        <div className="flex flex-wrap items-start gap-5">
          <Link to={all_routes.studentDirectory} className="header-icon-btn shrink-0" aria-label="بازگشت">
            <i className="icon-arrow-left text-[16px]" />
          </Link>
          <div className="relative shrink-0 size-20">
            <svg className="absolute inset-0 -rotate-90" viewBox="0 0 36 36">
              <circle cx={18} cy={18} r={16} fill="none" stroke="var(--border-subtle)" strokeWidth="2.5" />
              <circle
                cx={18}
                cy={18}
                r={16}
                fill="none"
                stroke="var(--color-success-500)"
                strokeWidth="2.5"
                strokeDasharray="85 100"
                strokeLinecap="round"
              />
            </svg>
            <ImageWithBasePath
              src="assets/img/avatar/avatar-18.jpg"
              className="absolute inset-1.5 size-[68px] rounded-full object-cover"
              alt="Student profile photo"
            />
            <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-bold px-1.5 py-0.5 rounded-full u-background-color-success-50_color-color-success-600">
              3.4 GPA
            </span>
          </div>
          <div className="flex-1 min-w-[220px] pt-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="font-display font-bold text-[20px]">Emma Whitfield</h1>
              <span className="badge-soft badge-success">
                <i className="icon-circle-check text-[9px]" />
                فعال
              </span>
            </div>
            <p className="text-[12.5px] mt-1 u-color-text-tertiary">
              Grade 10-A · Roll #4821 · DOB Mar 14, 2010 · Student ID STU-04821
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 mt-3 text-[12px]">
              <span className="flex items-center gap-1.5">
                <i className="icon-calendar-check text-[13px] u-color-color-warning-600" />
                <span className="font-semibold">88%</span>
                <span className="u-color-text-tertiary">attendance</span>
              </span>
              <span className="flex items-center gap-1.5">
                <i className="icon-receipt text-[13px] u-color-color-warning-600" />
                <span className="font-semibold">$240</span>
                <span className="u-color-text-tertiary">fee due</span>
              </span>
              <span className="flex items-center gap-1.5">
                <i className="icon-book-open-check text-[13px] u-color-color-primary-600" />
                <span className="font-semibold">21/23</span>
                <span className="u-color-text-tertiary">assignments</span>
              </span>
              <span className="flex items-center gap-1.5">
                <i className="icon-users-round text-[13px] u-color-color-success-600" />
                <span className="font-semibold">2</span>
                <span className="u-color-text-tertiary">memberships</span>
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
        <div className="xl:col-span-8 space-y-4">
          {/* Enrolled Courses */}
          <div className="surface-card !p-0 overflow-hidden">
            <div className="p-5 pb-3">
              <h2 className="font-display font-bold text-[14px]">Enrolled Courses</h2>
            </div>
            <div className="overflow-x-auto scroll-thin">
              <table className="data-table w-full min-w-[600px]">
                <thead>
                  <tr>
                    <th scope="col">دوره</th>
                    <th scope="col">Teacher</th>
                    <th scope="col">نمره</th>
                    <th scope="col">حضور و غیاب</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="font-semibold">Mathematics</td>
                    <td className="u-color-text-tertiary">Mrs. Alicia Grant</td>
                    <td>
                      <span className="font-bold u-color-color-success-600">A- (92%)</span>
                    </td>
                    <td className="u-color-text-tertiary">96%</td>
                  </tr>
                  <tr>
                    <td className="font-semibold">Physics</td>
                    <td className="u-color-text-tertiary">Mr. Daniel Cho</td>
                    <td>
                      <span className="font-bold u-color-color-primary-600">B+ (86%)</span>
                    </td>
                    <td className="u-color-text-tertiary">90%</td>
                  </tr>
                  <tr>
                    <td className="font-semibold">English Literature</td>
                    <td className="u-color-text-tertiary">Ms. Fiona Marsh</td>
                    <td>
                      <span className="font-bold u-color-color-success-600">A (95%)</span>
                    </td>
                    <td className="u-color-text-tertiary">94%</td>
                  </tr>
                  <tr>
                    <td className="font-semibold">Chemistry</td>
                    <td className="u-color-text-tertiary">Dr. Priya Nair</td>
                    <td>
                      <span className="font-bold u-color-color-warning-600">B- (81%)</span>
                    </td>
                    <td className="u-color-text-tertiary">82%</td>
                  </tr>
                  <tr>
                    <td className="font-semibold">World History</td>
                    <td className="u-color-text-tertiary">Mr. Owen Blake</td>
                    <td>
                      <span className="font-bold u-color-color-primary-600">B+ (88%)</span>
                    </td>
                    <td className="u-color-text-tertiary">91%</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          {/* Grade Trend */}
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">Grade Average Trend</h2>
            <div className="space-y-2.5">
              <div>
                <div className="flex items-center justify-between text-[12.5px] mb-1">
                  <span className="u-color-text-tertiary">Term 1 — Fall 2025</span>
                  <span className="font-semibold">82% (B-)</span>
                </div>
                <div className="w-full h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full u-background-color-primary-400 w-[82%]" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-[12.5px] mb-1">
                  <span className="u-color-text-tertiary">Term 2 — Winter 2026</span>
                  <span className="font-semibold">86% (B+)</span>
                </div>
                <div className="w-full h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full u-background-color-primary-500 w-[86%]" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-[12.5px] mb-1">
                  <span className="u-color-text-tertiary">Term 3 — Spring 2026 (to date)</span>
                  <span className="font-semibold">89% (B+)</span>
                </div>
                <div className="w-full h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full u-background-color-success-500 w-[89%]" />
                </div>
              </div>
            </div>
          </div>
          {/* Assignments */}
          <div className="surface-card !p-0 overflow-hidden">
            <div className="p-5 pb-3 flex items-center justify-between">
              <h2 className="font-display font-bold text-[14px]">Recent Assignments</h2>
              <span className="text-[11.5px] u-color-text-tertiary">21 of 23 submitted</span>
            </div>
            <div className="divide-y divide-[var(--border-subtle)]">
              <div className="flex items-center gap-3 px-5 py-3.5">
                <span className="icon-chip is-success size-9 shrink-0">
                  <i className="icon-check text-[15px]" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-semibold truncate">Algebra Problem Set 7</p>
                  <p className="text-[11px] u-color-text-tertiary">Mathematics · Submitted Jul 28, 2026</p>
                </div>
                <span className="badge-soft badge-success shrink-0">96/100</span>
              </div>
              <div className="flex items-center gap-3 px-5 py-3.5">
                <span className="icon-chip is-success size-9 shrink-0">
                  <i className="icon-check text-[15px]" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-semibold truncate">Newton&apos;s Laws Lab Report</p>
                  <p className="text-[11px] u-color-text-tertiary">Physics · Submitted Jul 25, 2026</p>
                </div>
                <span className="badge-soft badge-success shrink-0">88/100</span>
              </div>
              <div className="flex items-center gap-3 px-5 py-3.5">
                <span className="icon-chip is-danger size-9 shrink-0">
                  <i className="icon-clock text-[15px]" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-semibold truncate">Macbeth Essay — Act III Analysis</p>
                  <p className="text-[11px] u-color-text-tertiary">English Literature · Due Aug 3, 2026</p>
                </div>
                <span className="badge-soft badge-danger shrink-0">در انتظار</span>
              </div>
              <div className="flex items-center gap-3 px-5 py-3.5">
                <span className="icon-chip is-success size-9 shrink-0">
                  <i className="icon-check text-[15px]" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-semibold truncate">Periodic Table Quiz</p>
                  <p className="text-[11px] u-color-text-tertiary">Chemistry · Submitted Jul 20, 2026</p>
                </div>
                <span className="badge-soft badge-warning shrink-0">76/100</span>
              </div>
            </div>
          </div>
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">Student Details</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div>
                <p className="text-[11px] u-color-text-tertiary">Class Teacher</p>
                <p className="text-[12.5px] font-semibold mt-0.5">Mrs. Alicia Grant</p>
              </div>
              <div>
                <p className="text-[11px] u-color-text-tertiary">Admission Date</p>
                <p className="text-[12.5px] font-semibold mt-0.5">Aug 12, 2021</p>
              </div>
              <div>
                <p className="text-[11px] u-color-text-tertiary">Blood Group</p>
                <p className="text-[12.5px] font-semibold mt-0.5">O+</p>
              </div>
              <div>
                <p className="text-[11px] u-color-text-tertiary">House</p>
                <p className="text-[12.5px] font-semibold mt-0.5">Falcon House</p>
              </div>
              <div>
                <p className="text-[11px] u-color-text-tertiary">Bus Route</p>
                <p className="text-[12.5px] font-semibold mt-0.5">Route 4 · Maple Ave</p>
              </div>
              <div>
                <p className="text-[11px] u-color-text-tertiary">Locker No.</p>
                <p className="text-[12.5px] font-semibold mt-0.5">B-114</p>
              </div>
            </div>
          </div>
          <div className="surface-card p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-[14px]">Parent Information</h2>
              <button
                type="button"
                className="text-[11.5px] font-semibold u-color-color-primary-600"
                onClick={() => setParentOpen(true)}
              >
                View full contact record →
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <ImageWithBasePath src="assets/img/avatar/avatar-15.jpg" className="size-9 rounded-full" alt="Diane Whitfield profile photo" />
                <div>
                  <p className="text-[12.5px] font-semibold">Diane Whitfield (Mother)</p>
                  <p className="text-[11px] u-color-text-tertiary">diane.w@example.com · +1 (415) 555-0192</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <ImageWithBasePath src="assets/img/avatar/avatar-05.jpg" className="size-9 rounded-full" alt="Robert Whitfield profile photo" />
                <div>
                  <p className="text-[12.5px] font-semibold">Robert Whitfield (Father)</p>
                  <p className="text-[11px] u-color-text-tertiary">robert.w@example.com · +1 (415) 555-0187</p>
                </div>
              </div>
            </div>
          </div>
          <div className="surface-card p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-[14px]">Medical Information</h2>
              <button
                type="button"
                className="text-[11.5px] font-semibold u-color-color-primary-600"
                onClick={() => setMedicalOpen(true)}
              >
                View full medical record →
              </button>
            </div>
            <div className="flex items-center gap-2 p-3 rounded-lg text-[12.5px] u-background-color-danger-50_color-color-danger-700">
              <i className="icon-triangle-alert text-[14px]" />
              Severe peanut allergy — carries EpiPen at all times
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-4">
              <div>
                <p className="text-[11px] u-color-text-tertiary">Blood Type</p>
                <p className="text-[12.5px] font-semibold mt-0.5">O+</p>
              </div>
              <div>
                <p className="text-[11px] u-color-text-tertiary">Conditions</p>
                <p className="text-[12.5px] font-semibold mt-0.5">None on file</p>
              </div>
              <div>
                <p className="text-[11px] u-color-text-tertiary">Immunizations</p>
                <p className="text-[12.5px] font-semibold mt-0.5 u-color-color-success-600">Up to date</p>
              </div>
            </div>
          </div>
        </div>
        <div className="xl:col-span-4 space-y-4">
          {/* Achievements */}
          <div className="surface-card p-4">
            <h2 className="font-display font-bold text-[13px] mb-3">Achievements</h2>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5 text-[12px]">
                <span className="icon-chip is-warning size-8 shrink-0">
                  <i className="icon-trophy text-[14px]" />
                </span>
                <span>
                  <span className="font-semibold">Regional Swim Championship — 2nd Place</span>
                  <br />
                  <span className="u-color-text-tertiary">Mar 2026</span>
                </span>
              </li>
              <li className="flex items-start gap-2.5 text-[12px]">
                <span className="icon-chip is-primary size-8 shrink-0">
                  <i className="icon-award text-[14px]" />
                </span>
                <span>
                  <span className="font-semibold">Honor Roll — Term 2</span>
                  <br />
                  <span className="u-color-text-tertiary">Jan 2026</span>
                </span>
              </li>
              <li className="flex items-start gap-2.5 text-[12px]">
                <span className="icon-chip is-success size-8 shrink-0">
                  <i className="icon-medal text-[14px]" />
                </span>
                <span>
                  <span className="font-semibold">Inter-School Debate — Best Speaker</span>
                  <br />
                  <span className="u-color-text-tertiary">Nov 2025</span>
                </span>
              </li>
            </ul>
          </div>
          <button
            type="button"
            className="surface-card p-4 block w-full text-left hover:shadow-md transition-shadow"
            onClick={() => setDocumentsOpen(true)}
          >
            <span className="icon-chip is-info size-9">
              <i className="icon-folder text-[16px]" />
            </span>
            <span className="block text-[13px] font-semibold mt-3">اسناد</span>
            <span className="block text-[11.5px] mt-1 u-color-text-tertiary">2 files on record</span>
          </button>
          <button
            type="button"
            className="surface-card p-4 block w-full text-left hover:shadow-md transition-shadow"
            onClick={() => setDisciplineOpen(true)}
          >
            <span className="icon-chip is-warning size-9">
              <i className="icon-alert-triangle text-[16px]" />
            </span>
            <span className="block text-[13px] font-semibold mt-3">Discipline Record</span>
            <span className="block text-[11.5px] mt-1 u-color-text-tertiary">No incidents on file</span>
          </button>
          <button
            type="button"
            className="surface-card p-4 block w-full text-left hover:shadow-md transition-shadow"
            onClick={() => setClubsOpen(true)}
          >
            <span className="icon-chip is-success size-9">
              <i className="icon-users-round text-[16px]" />
            </span>
            <span className="block text-[13px] font-semibold mt-3">Clubs &amp; Activities</span>
            <span className="block text-[11.5px] mt-1 u-color-text-tertiary">2 active memberships</span>
          </button>
          <div className="surface-card p-4">
            <h2 className="font-display font-bold text-[13px] mb-3">فعالیت‌های اخیر</h2>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-[12px]">
                <i className="icon-circle-check text-[13px] mt-0.5 u-color-color-success-600" />
                <span>
                  <span className="font-semibold">Term 2 fee paid</span>
                  <br />
                  <span className="u-color-text-tertiary">Jan 15, 2026</span>
                </span>
              </li>
              <li className="flex items-start gap-2 text-[12px]">
                <i className="icon-file-text text-[13px] mt-0.5 u-color-color-info-600" />
                <span>
                  <span className="font-semibold">Report card issued</span>
                  <br />
                  <span className="u-color-text-tertiary">Jan 10, 2026</span>
                </span>
              </li>
              <li className="flex items-start gap-2 text-[12px]">
                <i className="icon-users-round text-[13px] mt-0.5 u-color-color-primary-600" />
                <span>
                  <span className="font-semibold">Joined Varsity Swim Team</span>
                  <br />
                  <span className="u-color-text-tertiary">Jan 2025</span>
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <ParentInfoModal open={parentOpen} onClose={() => setParentOpen(false)} />
      <MedicalInfoModal open={medicalOpen} onClose={() => setMedicalOpen(false)} />
      <DocumentsModal open={documentsOpen} onClose={() => setDocumentsOpen(false)} />
      <DisciplineModal
        open={disciplineOpen}
        onClose={() => setDisciplineOpen(false)}
        onLogIncident={() => navigate(all_routes.disciplineIncidentAdd)}
      />
      <ClubsModal open={clubsOpen} onClose={() => setClubsOpen(false)} />
    </main>
  );
};

export default StudentProfile;
