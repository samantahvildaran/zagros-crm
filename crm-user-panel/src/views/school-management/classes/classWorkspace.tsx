import { useState } from "react";
import { Link } from "react-router-dom";
import ImageWithBasePath from "../../../components/image-with-base-path";
import { all_routes } from "../../../routes/all_routes";
import { AssignmentsModal, AttendanceModal, TimetableModal } from "./classWorkspaceModal";
import {
  ATTENDANCE_ROSTER,
  CLASS_RESOURCES,
  CURRICULUM,
  ROSTER,
  SUBJECT_PERFORMANCE,
  UPCOMING_SESSIONS,
  type AttendanceRosterEntry,
} from "./classWorkspaceData";

const ClassWorkspace = () => {
  const [timetableOpen, setTimetableOpen] = useState(false);
  const [assignmentsOpen, setAssignmentsOpen] = useState(false);
  const [attendanceOpen, setAttendanceOpen] = useState(false);
  const [rollCall, setRollCall] = useState<AttendanceRosterEntry[]>(ATTENDANCE_ROSTER);

  const rollCounts = {
    present: rollCall.filter((entry) => entry.mark === "P").length,
    late: rollCall.filter((entry) => entry.mark === "L").length,
    absent: rollCall.filter((entry) => entry.mark === "A").length,
  };

  return (
    <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
      {/* ============ Hero (classroom banner) ============ */}
      <div className="surface-card !p-0 overflow-hidden animate-rise-in">
        <div className="relative h-44 sm:h-52 overflow-hidden cw-hero-banner">
          <i className="icon-graduation-cap cw-hero-icon" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
          <Link
            to={all_routes.schoolManagement}
            className="absolute top-4 start-4 header-icon-btn !text-white/80 hover:!text-white !bg-white/10 hover:!bg-white/20"
            aria-label="بازگشت"
          >
            <i className="icon-arrow-left text-[16px]" />
          </Link>
          <div className="absolute top-4 end-4 flex flex-wrap items-center gap-2">
            <button type="button" className="btn btn-glass !text-[12.5px]" onClick={() => setTimetableOpen(true)}>
              <i className="icon-calendar-clock text-[13px]" />
              Timetable
            </button>
            <button type="button" className="btn btn-glass !text-[12.5px]" onClick={() => setAttendanceOpen(true)}>
              <i className="icon-user-check text-[13px]" />
              Take Attendance
            </button>
            <button
              type="button"
              className="btn !text-[12.5px] u-background-fff_color-color-primary-700"
              onClick={() => setAssignmentsOpen(true)}
            >
              <i className="icon-clipboard-pen text-[13px]" />
              Assignments
            </button>
          </div>
          <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-display font-bold text-[22px] u-color-fff">Grade 10-A</h1>
                <span className="badge-soft badge-success !bg-white/15 !text-white">
                  <i className="icon-check-circle-2 text-[10px]" />
                  In Session
                </span>
                <span className="badge-soft badge-neutral !bg-white/12 !text-white !text-[10.5px]">
                  <i className="icon-circle-dot text-[9px]" />
                  English Lit. · Live now
                </span>
              </div>
              <p className="text-[12.5px] mt-1 u-color-rgb-255-255-255-0-7">
                32 students · Room 214, West Wing · Homeroom: Ms. Sofia Rossi · Term 3, Week 6 of 12
              </p>
            </div>
            <div className="hidden sm:flex items-center -space-x-2">
              <ImageWithBasePath src="assets/img/avatar/avatar-05.jpg" className="size-8 rounded-full object-cover ring-2 ring-white/70" alt="Grade 10-A student profile photo" />
              <ImageWithBasePath src="assets/img/avatar/avatar-09.jpg" className="size-8 rounded-full object-cover ring-2 ring-white/70" alt="Grade 10-A student profile photo" />
              <ImageWithBasePath src="assets/img/avatar/avatar-12.jpg" className="size-8 rounded-full object-cover ring-2 ring-white/70" alt="Grade 10-A student profile photo" />
              <span className="grid place-items-center size-8 rounded-full text-[10px] font-bold u-color-fff u-background-rgb-255-255-255-0-2 ring-2 ring-white/70">
                +29
              </span>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-5 divide-x divide-y lg:divide-y-0 divide-[var(--border-subtle)]">
          <div className="p-4 lg:p-5">
            <p className="text-[11px] u-color-text-tertiary flex items-center gap-1.5">
              <i className="icon-users text-[11px]" />
              Enrolled Students
            </p>
            <p className="text-[19px] font-display font-bold mt-1">
              32 <span className="text-[11px] font-normal u-color-text-tertiary">18F · 14M</span>
            </p>
          </div>
          <div className="p-4 lg:p-5">
            <p className="text-[11px] u-color-text-tertiary flex items-center gap-1.5">
              <i className="icon-trending-up text-[11px]" />
              Class Average
            </p>
            <p className="text-[19px] font-display font-bold mt-1">
              81.2%{" "}
              <span className="badge-soft badge-success !text-[10.5px] align-middle">
                <i className="icon-arrow-up-right text-[9px]" />
                2.4%
              </span>
            </p>
          </div>
          <div className="p-4 lg:p-5">
            <p className="text-[11px] u-color-text-tertiary flex items-center gap-1.5">
              <i className="icon-user-check text-[11px]" />
              Attendance Rate
            </p>
            <p className="text-[19px] font-display font-bold mt-1">
              94.1% <span className="text-[11px] font-normal u-color-text-tertiary">30/32 today</span>
            </p>
          </div>
          <div className="p-4 lg:p-5">
            <p className="text-[11px] u-color-text-tertiary flex items-center gap-1.5">
              <i className="icon-badge-check text-[11px]" />
              Curriculum Complete
            </p>
            <p className="text-[19px] font-display font-bold mt-1 u-color-color-info-600">62%</p>
          </div>
          <div className="p-4 lg:p-5">
            <p className="text-[11px] u-color-text-tertiary flex items-center gap-1.5">
              <i className="icon-clipboard-list text-[11px]" />
              Pending Grading
            </p>
            <p className="text-[19px] font-display font-bold mt-1 u-color-color-warning-600">14</p>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
        <div className="xl:col-span-8 space-y-4">
          {/* ============ Student Roster ============ */}
          <div className="surface-card !p-0 overflow-hidden">
            <div className="p-5 pb-3 flex items-center justify-between">
              <h2 className="font-display font-bold text-[14px]">Student Roster</h2>
              <Link to={all_routes.studentDirectory} className="text-[11.5px] font-semibold u-color-color-primary-600">
                View all 32 →
              </Link>
            </div>
            <div className="overflow-x-auto scroll-thin">
              <table className="data-table w-full min-w-[620px]">
                <thead>
                  <tr>
                    <th scope="col">Student</th>
                    <th scope="col">نمره</th>
                    <th scope="col">حضور و غیاب</th>
                    <th scope="col">Homework</th>
                    <th scope="col">وضعیت</th>
                  </tr>
                </thead>
                <tbody>
                  {ROSTER.map((student) => (
                    <tr key={student.id}>
                      <td className="flex items-center gap-2.5">
                        <ImageWithBasePath src={student.avatar} className="size-8 rounded-full object-cover shrink-0" alt={`${student.name} profile photo`} />
                        <span className="font-semibold text-[12.5px]">{student.name}</span>
                      </td>
                      <td>
                        <div className="flex items-center gap-2 w-28">
                          <div className="flex-1 h-1.5 rounded-full overflow-hidden u-background-border-subtle">
                            <div className={`h-full rounded-full ${student.barClass}`} style={{ width: `${student.grade}%` }} />
                          </div>
                          <span className="text-[11.5px] font-semibold shrink-0">{student.grade}%</span>
                        </div>
                      </td>
                      <td>
                        <div className="flex items-center gap-2 w-28">
                          <div className="flex-1 h-1.5 rounded-full overflow-hidden u-background-border-subtle">
                            <div className={`h-full rounded-full ${student.barClass}`} style={{ width: `${student.attendance}%` }} />
                          </div>
                          <span className="text-[11.5px] font-semibold shrink-0">{student.attendance}%</span>
                        </div>
                      </td>
                      <td>
                        <div className="flex items-center gap-2 w-24">
                          <div className="flex-1 h-1.5 rounded-full overflow-hidden u-background-border-subtle">
                            <div className={`h-full rounded-full ${student.barClass}`} style={{ width: `${student.homework}%` }} />
                          </div>
                          <span className="text-[11.5px] font-semibold shrink-0">{student.homework}%</span>
                        </div>
                      </td>
                      <td>
                        <span className={`badge-soft ${student.statusBadgeClass}`}>{student.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          {/* ============ Subject Performance & AI Focus ============ */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
            <div className="surface-card p-5 xl:col-span-7">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display font-bold text-[14px]">Subject Performance</h2>
                <span className="badge-soft badge-success !text-[10.5px]">
                  <i className="icon-arrow-up-right text-[9px]" />
                  2.4% vs last term
                </span>
              </div>
              <div className="space-y-3">
                {SUBJECT_PERFORMANCE.map((subject) => (
                  <div key={subject.subject} className="flex items-center gap-3">
                    <span className="w-28 shrink-0 text-[12px] font-medium truncate">{subject.subject}</span>
                    <div className="flex-1 h-2 rounded-full overflow-hidden u-background-border-subtle">
                      <div className={`h-full rounded-full ${subject.barClass}`} style={{ width: `${subject.score}%` }} />
                    </div>
                    <span className="w-9 shrink-0 text-[12px] font-semibold text-end">{subject.score}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="surface-card !p-0 overflow-hidden xl:col-span-5 u-border-inline-start-3px-solid-color-primary-500">
              <div className="p-4 flex items-start gap-3 u-background-color-primary-50">
                <span className="icon-chip is-primary size-8 shrink-0">
                  <i className="icon-sparkles text-[14px]" />
                </span>
                <p className="text-[12px] u-color-color-primary-700">
                  <span className="font-semibold">AI insight:</span> Chemistry scores dropped 6% this term — consider a
                  review session before the next unit test.
                </p>
              </div>
              <div className="p-4">
                <p className="text-[10.5px] font-semibold uppercase tracking-wide mb-2.5 u-color-text-tertiary">
                  Students to check in on
                </p>
                <table className="w-full text-[12.5px]">
                  <tbody>
                    <tr className="border-b u-border-color-border-subtle">
                      <td className="py-2 flex items-center gap-2.5">
                        <ImageWithBasePath src="assets/img/avatar/avatar-14.jpg" className="size-7 rounded-full object-cover shrink-0" alt="Liam Osei profile photo" />
                        <span className="font-semibold">Liam Osei</span>
                      </td>
                      <td className="py-2 u-color-text-tertiary text-end">Chemistry</td>
                      <td className="py-2 font-semibold u-color-color-danger-600 text-end">62%</td>
                    </tr>
                    <tr>
                      <td className="py-2 flex items-center gap-2.5">
                        <ImageWithBasePath src="assets/img/avatar/avatar-27.jpg" className="size-7 rounded-full object-cover shrink-0" alt="Grace Muller profile photo" />
                        <span className="font-semibold">Grace Muller</span>
                      </td>
                      <td className="py-2 u-color-text-tertiary text-end">Chemistry</td>
                      <td className="py-2 font-semibold u-color-color-danger-600 text-end">58%</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          {/* ============ Curriculum / Syllabus Progress ============ */}
          <div className="surface-card p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-[14px]">Curriculum · English Literature Syllabus</h2>
              <span className="badge-soft badge-info !text-[10.5px]">
                <i className="icon-book-open text-[9px]" />
                Unit 6 of 10
              </span>
            </div>
            <div className="space-y-0">
              {CURRICULUM.map((unit, index) => (
                <div key={unit.title} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    {unit.state === "done" && (
                      <span className="icon-chip is-success size-8 shrink-0">
                        <i className="icon-check text-[13px]" />
                      </span>
                    )}
                    {unit.state === "active" && (
                      <span className="icon-chip is-primary size-8 shrink-0 animate-pulse">
                        <i className="icon-book-open text-[13px]" />
                      </span>
                    )}
                    {unit.state === "upcoming" && (
                      <span className="grid place-items-center size-8 rounded-full shrink-0 u-background-surface-sunken_color-text-tertiary">
                        <i className="icon-file-text text-[13px]" />
                      </span>
                    )}
                    {index < CURRICULUM.length - 1 && <span className="w-px flex-1 my-1 u-background-border-subtle" />}
                  </div>
                  <div className={`${index < CURRICULUM.length - 1 ? "pb-4 " : ""}flex-1`}>
                    <p className={`text-[12.5px] font-semibold${unit.state === "upcoming" ? " u-color-text-tertiary" : ""}`}>
                      {unit.title}
                    </p>
                    <p className={`text-[11px] mt-0.5 ${unit.detailClass}`}>{unit.detail}</p>
                    {unit.progress !== undefined && (
                      <div className="flex items-center gap-2 mt-2 max-w-xs">
                        <div className="flex-1 h-1.5 rounded-full overflow-hidden u-background-border-subtle">
                          <div className="h-full rounded-full u-background-color-primary-500" style={{ width: `${unit.progress}%` }} />
                        </div>
                        <span className="text-[10.5px] u-color-text-tertiary shrink-0">{unit.progress}%</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* ============ Right rail ============ */}
        <div className="xl:col-span-4 space-y-4">
          {/* Instructor Profile */}
          <div className="surface-card p-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display font-bold text-[13px]">Subject Instructor</h2>
              <span className="text-[11px] font-semibold u-color-color-primary-600">View Profile</span>
            </div>
            <div className="flex items-center gap-2.5">
              <ImageWithBasePath src="assets/img/avatar/avatar-12.jpg" className="size-11 rounded-full object-cover" alt="Ms. Priya Sharma profile photo" />
              <span className="min-w-0">
                <span className="block text-[13px] font-semibold truncate">Ms. Priya Sharma</span>
                <span className="block text-[11.5px] truncate u-color-text-tertiary">English Literature · 8 yrs experience</span>
              </span>
            </div>
            <div className="mt-3 pt-3 space-y-1.5 text-[12px] u-border-top-1px-solid-border-subtle">
              <p className="flex items-center gap-2 u-color-text-tertiary">
                <i className="icon-mail text-[12px]" />
                priya.sharma@dreamsacademy.edu
              </p>
              <p className="flex items-center gap-2 u-color-text-tertiary">
                <i className="icon-phone text-[12px]" />
                +1 (503) 555-0148
              </p>
              <p className="flex items-center gap-2 u-color-text-tertiary">
                <i className="icon-building text-[12px]" />
                Faculty Room 3 · Office hrs 2–3 PM
              </p>
              <p className="flex items-center gap-2 u-color-text-tertiary">
                <i className="icon-award text-[12px]" />
                M.A. English Literature, Oxford
              </p>
            </div>
            <div className="flex items-center gap-2 mt-3">
              <Link to={all_routes.email} className="btn btn-outline !text-[11.5px] flex-1">
                <i className="icon-mail text-[12px]" />
                ایمیل
              </Link>
              <Link to={all_routes.videoCall} className="btn btn-outline !text-[11.5px] flex-1">
                <i className="icon-video text-[12px]" />
                Meet
              </Link>
            </div>
          </div>
          {/* Upcoming Sessions */}
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[13px] mb-3">Upcoming Sessions</h2>
            <div className="space-y-0">
              {UPCOMING_SESSIONS.map((session, index) => (
                <div key={session.title} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    {session.chipClass ? (
                      <span className={`icon-chip ${session.chipClass} size-7 shrink-0`}>
                        <i className={`${session.icon} text-[12px]`} />
                      </span>
                    ) : (
                      <span className="grid place-items-center size-7 rounded-full shrink-0 u-background-surface-sunken_color-text-tertiary">
                        <i className={`${session.icon} text-[12px]`} />
                      </span>
                    )}
                    {index < UPCOMING_SESSIONS.length - 1 && <span className="w-px flex-1 my-1 u-background-border-subtle" />}
                  </div>
                  <div className={index < UPCOMING_SESSIONS.length - 1 ? "pb-3.5" : ""}>
                    <p className="text-[12px] font-semibold">{session.title}</p>
                    <p className="text-[10.5px] u-color-text-tertiary">{session.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* Class Resources */}
          <div className="surface-card p-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display font-bold text-[13px]">Resources &amp; Materials</h2>
              <button type="button" className="header-icon-btn !size-7" aria-label="بارگذاری">
                <i className="icon-upload text-[12px]" />
              </button>
            </div>
            <div className="space-y-2">
              {CLASS_RESOURCES.map((resource) => (
                <div key={resource.name} className="flex items-center gap-2.5 p-2 rounded-lg u-background-surface-sunken">
                  <span className={`icon-chip ${resource.chipClass} size-8 shrink-0`}>
                    <i className={`${resource.icon} text-[13px]`} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[12px] font-semibold truncate">{resource.name}</span>
                    <span className="block text-[10.5px] u-color-text-tertiary">{resource.detail}</span>
                  </span>
                  <button type="button" className="header-icon-btn !size-7" title={resource.actionLabel} aria-label={resource.actionLabel}>
                    <i className={`${resource.actionIcon} text-[11px]`} />
                  </button>
                </div>
              ))}
            </div>
          </div>
          {/* Class Roll Call Snapshot */}
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[13px] mb-3">Today&apos;s Roll Call</h2>
            <div className="grid grid-cols-3 gap-2 text-center mb-3">
              <div className="p-2.5 rounded-lg u-background-surface-sunken">
                <p className="text-[15px] font-display font-bold u-color-color-success-600">{rollCounts.present}</p>
                <p className="text-[10.5px] u-color-text-tertiary">حاضر</p>
              </div>
              <div className="p-2.5 rounded-lg u-background-surface-sunken">
                <p className="text-[15px] font-display font-bold u-color-color-warning-600">{rollCounts.late}</p>
                <p className="text-[10.5px] u-color-text-tertiary">دیرکرد</p>
              </div>
              <div className="p-2.5 rounded-lg u-background-surface-sunken">
                <p className="text-[15px] font-display font-bold u-color-color-danger-600">{rollCounts.absent}</p>
                <p className="text-[10.5px] u-color-text-tertiary">غایب</p>
              </div>
            </div>
            <button type="button" className="btn btn-outline w-full justify-center !text-[11.5px]" onClick={() => setAttendanceOpen(true)}>
              <i className="icon-user-check text-[12px]" />
              Update Attendance
            </button>
          </div>
        </div>
      </div>

      <TimetableModal open={timetableOpen} onClose={() => setTimetableOpen(false)} />
      <AssignmentsModal
        open={assignmentsOpen}
        onClose={() => setAssignmentsOpen(false)}
        onNewAssignment={() => setAssignmentsOpen(false)}
      />
      <AttendanceModal open={attendanceOpen} onClose={() => setAttendanceOpen(false)} onSave={setRollCall} />
    </main>
  );
};

export default ClassWorkspace;
