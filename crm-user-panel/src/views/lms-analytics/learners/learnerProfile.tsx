import { useState } from "react";
import { Link } from "react-router-dom";
import ImageWithBasePath from "../../../components/image-with-base-path";
import { usePrelineDropdowns } from "../../../hooks/usePrelineDropdowns";
import { all_routes } from "../../../routes/all_routes";
import {
  ASSESSMENT_SCORES,
  CERTIFICATES_PREVIEW,
  DEADLINES,
  ENROLLED_COURSES,
  INSTRUCTOR_FEEDBACK,
  SKILLS,
} from "./learnerProfileData";
import { BookmarksModal, CertificatesModal, DiscussionsModal, NotesModal, ShareProfileModal } from "./learnerProfileModal";

const LearnerProfile = () => {
  const [certificatesOpen, setCertificatesOpen] = useState(false);
  const [notesOpen, setNotesOpen] = useState(false);
  const [bookmarksOpen, setBookmarksOpen] = useState(false);
  const [discussionsOpen, setDiscussionsOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);

  usePrelineDropdowns("learner-profile");

  return (
    <>
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        {/* ============ Hero ============ */}
        <div className="surface-card p-5 lg:p-6 animate-rise-in">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              <span className="relative grid place-items-center shrink-0 size-20">
                <svg className="absolute inset-0 -rotate-90" viewBox="0 0 80 80">
                  <circle cx={40} cy={40} r={36} fill="none" stroke="var(--border-subtle)" strokeWidth={5} />
                  <circle
                    cx={40}
                    cy={40}
                    r={36}
                    fill="none"
                    stroke="var(--color-primary-500)"
                    strokeWidth={5}
                    strokeDasharray="60 100"
                    strokeLinecap="round"
                    pathLength={100}
                  />
                </svg>
                <ImageWithBasePath src="assets/img/avatar/avatar-03.jpg" className="size-14 rounded-full object-cover" alt="Jordan Blake profile photo" />
              </span>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="font-display font-bold text-[20px]">Jordan Blake</h1>
                  <span className="badge-soft badge-warning">
                    <i className="icon-flame text-[9px]" />
                    12-day streak
                  </span>
                  <span className="badge-soft badge-success">
                    <i className="icon-award text-[9px]" />
                    Gold Learner
                  </span>
                </div>
                <p className="text-[12.5px] mt-1 u-color-text-tertiary">
                  Learning since Mar 2024 · Product &amp; Frontend Track · 60% course completion
                </p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-[12px] u-color-text-tertiary">
                  <span className="flex items-center gap-1.5">
                    <i className="icon-mail text-[12px]" />
                    jordan.blake@gmail.com
                  </span>
                  <span className="flex items-center gap-1.5">
                    <i className="icon-map-pin text-[12px]" />
                    Austin, TX
                  </span>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Link to={all_routes.courseCatalog} className="btn btn-outline !text-[12.5px]">
                <i className="icon-compass text-[13px]" />
                Browse Courses
              </Link>
              <div className="hs-dropdown [--placement:bottom-end] relative">
                <button type="button" className="hs-dropdown-toggle btn btn-primary !text-[12.5px]" aria-haspopup="menu" aria-expanded="false">
                  عملیات
                  <i className="icon-chevron-down text-[9px] opacity-70" />
                </button>
                <div className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 hidden transition-[opacity,margin] duration mt-2 w-56 surface-card p-1.5 z-50" role="menu" aria-orientation="vertical">
                  <button type="button" className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium hover:bg-[var(--surface-sunken)] text-start">
                    <i className="icon-pencil text-[14px] u-color-color-primary-600" />
                    Edit Profile
                  </button>
                  <button
                    type="button"
                    className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium hover:bg-[var(--surface-sunken)] text-start"
                    onClick={() => setShareOpen(true)}
                  >
                    <i className="icon-share-2 text-[14px] u-color-color-primary-600" />
                    اشتراک پروفایل
                  </button>
                  <button type="button" className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium hover:bg-[var(--surface-sunken)] text-start">
                    <i className="icon-file-down text-[14px] u-color-color-primary-600" />
                    Export Transcript
                  </button>
                  <div className="my-1 h-px u-background-border-subtle" />
                  <button type="button" className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium hover:bg-[var(--surface-sunken)] text-start u-color-color-danger-600">
                    <i className="icon-user-x text-[14px]" />
                    Suspend Learner
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-6 gap-3 mt-5 pt-4 u-border-top-1px-solid-border-subtle">
            <div className="text-center">
              <p className="text-[11px] u-color-text-tertiary">ثبت‌نام‌شده</p>
              <p className="text-[15px] font-display font-bold mt-1">4 courses</p>
            </div>
            <div className="text-center">
              <p className="text-[11px] u-color-text-tertiary">تکمیل‌شده</p>
              <p className="text-[15px] font-display font-bold mt-1 u-color-color-success-600">6 courses</p>
            </div>
            <div className="text-center">
              <p className="text-[11px] u-color-text-tertiary">Hours Learned</p>
              <p className="text-[15px] font-display font-bold mt-1">142h</p>
            </div>
            <div className="text-center">
              <p className="text-[11px] u-color-text-tertiary">Avg. Quiz Score</p>
              <p className="text-[15px] font-display font-bold mt-1 u-color-color-primary-600">88%</p>
            </div>
            <div className="text-center">
              <p className="text-[11px] u-color-text-tertiary">Certificates</p>
              <p className="text-[15px] font-display font-bold mt-1">3</p>
            </div>
            <div className="text-center">
              <p className="text-[11px] u-color-text-tertiary">رتبه</p>
              <p className="text-[15px] font-display font-bold mt-1">
                #12 <span className="text-[11px] font-normal u-color-text-tertiary">of 340</span>
              </p>
            </div>
          </div>
        </div>
        {/* ============ Quick Links ============ */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <button type="button" className="surface-card is-interactive p-4 block text-start w-full" onClick={() => setCertificatesOpen(true)}>
            <span className="icon-chip is-warning size-9">
              <i className="icon-award text-[16px]" />
            </span>
            <span className="block text-[13px] font-semibold mt-3">Certificates</span>
            <span className="block text-[11.5px] mt-1 u-color-text-tertiary">3 earned</span>
          </button>
          <button type="button" className="surface-card is-interactive p-4 block text-start w-full" onClick={() => setNotesOpen(true)}>
            <span className="icon-chip is-info size-9">
              <i className="icon-file-text text-[16px]" />
            </span>
            <span className="block text-[13px] font-semibold mt-3">یادداشت‌ها</span>
            <span className="block text-[11.5px] mt-1 u-color-text-tertiary">24 saved notes</span>
          </button>
          <button type="button" className="surface-card is-interactive p-4 block text-start w-full" onClick={() => setBookmarksOpen(true)}>
            <span className="icon-chip is-success size-9">
              <i className="icon-bookmark text-[16px]" />
            </span>
            <span className="block text-[13px] font-semibold mt-3">Bookmarks</span>
            <span className="block text-[11.5px] mt-1 u-color-text-tertiary">12 lessons bookmarked</span>
          </button>
          <button type="button" className="surface-card is-interactive p-4 block text-start w-full" onClick={() => setDiscussionsOpen(true)}>
            <span className="icon-chip is-primary size-9">
              <i className="icon-message-square text-[16px]" />
            </span>
            <span className="block text-[13px] font-semibold mt-3">Discussions</span>
            <span className="block text-[11.5px] mt-1 u-color-text-tertiary">8 posts · 2 unread replies</span>
          </button>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
          <div className="xl:col-span-8 space-y-4">
            {/* ============ Enrolled Courses ============ */}
            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display font-bold text-[14px]">Enrolled Courses</h2>
                <Link to={all_routes.courseCatalog} className="text-[11.5px] font-semibold u-color-color-primary-600">
                  Browse more
                </Link>
              </div>
              <div className="space-y-3">
                {ENROLLED_COURSES.map((course) => (
                  <div key={course.title} className="flex items-center gap-3 p-3 rounded-lg u-background-surface-sunken">
                    <span className={`grid place-items-center size-11 rounded-lg shrink-0 ${course.gradientClass}`}>
                      <i className={`${course.icon} text-[18px] u-color-fff`} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[12.5px] font-semibold">{course.title}</p>
                      <p className="text-[11px] mt-0.5 u-color-text-tertiary">{course.detail}</p>
                      <div className="h-1.5 rounded-full overflow-hidden mt-1.5 u-background-border-subtle">
                        <div className="h-full rounded-full u-background-color-primary-500" style={{ width: `${course.progress}%` }} />
                      </div>
                    </div>
                    <span className={`text-[12px] font-semibold shrink-0${course.isComplete ? " u-color-color-success-600" : ""}`}>
                      {course.isComplete ? "Complete" : `${course.progress}%`}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            {/* ============ Skills ============ */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">Skills</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                {SKILLS.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[12.5px]">{skill.name}</span>
                      <span className="text-[12px] font-semibold">{skill.level}</span>
                    </div>
                    <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                      <div className={`h-full rounded-full ${skill.barClass}`} style={{ width: `${skill.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {/* ============ Assessment Scores ============ */}
            <div className="surface-card !p-0 overflow-hidden">
              <div className="p-5 pb-3 flex items-center justify-between">
                <h2 className="font-display font-bold text-[14px]">Assessment &amp; Quiz Scores</h2>
                <span className="text-[11.5px] u-color-text-tertiary">Avg. 88%</span>
              </div>
              <div className="divide-y divide-[var(--border-subtle)]">
                {ASSESSMENT_SCORES.map((assessment) => (
                  <div key={assessment.title} className="flex items-center gap-3 px-5 py-3.5">
                    <span className={`icon-chip ${assessment.ok ? "is-success" : "is-warning"} size-9 shrink-0`}>
                      <i className={`${assessment.ok ? "icon-check-circle-2" : "icon-alert-triangle"} text-[15px]`} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[12.5px] font-semibold truncate">{assessment.title}</p>
                      <p className="text-[11px] u-color-text-tertiary">{assessment.detail}</p>
                    </div>
                    <span className={`badge-soft ${assessment.ok ? "badge-success" : "badge-warning"} shrink-0`}>{assessment.score}</span>
                  </div>
                ))}
              </div>
            </div>
            {/* ============ Upcoming Deadlines ============ */}
            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display font-bold text-[14px]">Upcoming Deadlines &amp; Schedule</h2>
                <span className="badge-soft badge-danger">2 due soon</span>
              </div>
              <div className="space-y-2.5">
                {DEADLINES.map((deadline) => (
                  <div key={deadline.title} className="flex items-center gap-3 p-3 rounded-lg u-background-surface-sunken">
                    <span className={`flex flex-col items-center justify-center size-11 rounded-lg shrink-0 ${deadline.badgeClass}`}>
                      <span className="text-[10px] font-semibold leading-none">{deadline.month}</span>
                      <span className="text-[14px] font-bold leading-none mt-0.5">{deadline.day}</span>
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[12.5px] font-semibold">{deadline.title}</p>
                      <p className="text-[11px] mt-0.5 u-color-text-tertiary">{deadline.detail}</p>
                    </div>
                    <button type="button" className="btn btn-outline !text-[11px] shrink-0">
                      {deadline.actionLabel}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
          {/* Right rail */}
          <div className="xl:col-span-4 space-y-4">
            {/* ============ AI Insight ============ */}
            <div className="ai-callout p-5 rounded-2xl relative overflow-hidden">
              <div className="absolute -top-8 -end-8 size-28 rounded-full opacity-[0.12] blur-2xl pointer-events-none u-background-linear-gradient-135deg-color-primary-600-color-ac" />
              <div className="flex items-start gap-3 relative">
                <span className="grid place-items-center size-9 rounded-lg shrink-0 text-white shadow-sm u-background-linear-gradient-135deg-color-primary-600-color-ac">
                  <i className="icon-sparkles text-[15px]" />
                </span>
                <div>
                  <h3 className="font-display font-bold text-[13px]">AI Learning Insight</h3>
                  <p className="text-[11.5px] mt-1">
                    Jordan learns best in the morning — 68% of completed lessons happen before 10 AM. Consider scheduling the
                    Algorithms course reminder earlier.
                  </p>
                </div>
              </div>
            </div>
            {/* ============ Learning Streak ============ */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">Learning Streak</h2>
              <div className="p-4 rounded-xl u-background-linear-gradient-135deg-92400e-b45309_color-fff">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[11px] opacity-80">Current Streak</p>
                    <p className="font-display font-bold text-[22px] mt-1">12 days</p>
                  </div>
                  <span className="grid place-items-center size-10 rounded-full u-background-rgba-255-255-255-0-25">
                    <i className="icon-flame text-[18px]" />
                  </span>
                </div>
                <p className="text-[11px] mt-2 u-opacity-0-85">Best streak: 21 days · Keep it up!</p>
              </div>
              <div className="grid grid-cols-7 gap-1.5 mt-3.5">
                {[true, true, true, true, true, true, false].map((active, index) => (
                  <span key={index} className={`h-6 rounded-md ${active ? "u-background-color-warning-500" : "u-background-surface-sunken"}`} />
                ))}
              </div>
            </div>
            {/* ============ Certificates Preview ============ */}
            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-3.5">
                <h2 className="font-display font-bold text-[13px]">Certificates</h2>
                <button type="button" className="text-[11px] font-semibold u-color-color-primary-600" onClick={() => setCertificatesOpen(true)}>
                  مشاهده همه
                </button>
              </div>
              <div className="space-y-2.5">
                {CERTIFICATES_PREVIEW.map((certificate) => (
                  <div key={certificate.title} className="flex items-center gap-2.5 p-2.5 rounded-lg u-background-surface-sunken">
                    <span className="icon-chip is-warning size-9 shrink-0">
                      <i className="icon-award text-[15px]" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[12.5px] font-semibold truncate">{certificate.title}</p>
                      <p className="text-[11px] u-color-text-tertiary">{certificate.issued}</p>
                    </div>
                    <button type="button" className="header-icon-btn !size-7" aria-label="دانلود" onClick={() => window.print()}>
                      <i className="icon-download text-[12px]" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
            {/* ============ Instructor Feedback ============ */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">Instructor Feedback</h2>
              <div className="space-y-3">
                {INSTRUCTOR_FEEDBACK.map((feedback) => (
                  <div key={feedback.name} className="flex items-start gap-2.5">
                    <ImageWithBasePath src={feedback.avatar} className="size-7 rounded-full object-cover shrink-0 mt-0.5" alt={`${feedback.name} profile photo`} />
                    <div className="min-w-0 flex-1 p-2.5 rounded-lg u-background-surface-sunken">
                      <p className="text-[12px]">
                        <span className="font-semibold">{feedback.name}</span> <span className="u-color-text-tertiary">· {feedback.course}</span>
                      </p>
                      <p className="text-[12.5px] mt-0.5">{feedback.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {/* ============ Learning Goals ============ */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">Learning Goals</h2>
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-[12.5px]">
                  <span className="flex items-center gap-2">
                    <i className="icon-target text-[12px] u-color-color-primary-600" />
                    Weekly hours
                  </span>
                  <span className="font-semibold">6 / 8h</span>
                </div>
                <div className="flex items-center justify-between text-[12.5px]">
                  <span className="flex items-center gap-2">
                    <i className="icon-graduation-cap text-[12px] u-color-color-primary-600" />
                    Finish React track
                  </span>
                  <span className="font-semibold u-color-color-success-600">On track</span>
                </div>
                <div className="flex items-center justify-between text-[12.5px]">
                  <span className="flex items-center gap-2">
                    <i className="icon-calendar text-[12px] u-color-color-primary-600" />
                    Next milestone
                  </span>
                  <span className="font-semibold">Aug 12, 2026</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <CertificatesModal open={certificatesOpen} onClose={() => setCertificatesOpen(false)} />
      <NotesModal open={notesOpen} onClose={() => setNotesOpen(false)} />
      <BookmarksModal open={bookmarksOpen} onClose={() => setBookmarksOpen(false)} />
      <DiscussionsModal open={discussionsOpen} onClose={() => setDiscussionsOpen(false)} />
      <ShareProfileModal open={shareOpen} onClose={() => setShareOpen(false)} />
    </>
  );
};

export default LearnerProfile;
