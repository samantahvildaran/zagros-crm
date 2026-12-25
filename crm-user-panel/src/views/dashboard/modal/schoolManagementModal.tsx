import Drawer from "../../../components/drawer/Drawer";
import ScrollToTop from "../../../components/scroll-to-top/ScrollToTop";

interface SchoolManagementModalProps {
  copilotOpen: boolean;
  onCopilotClose: () => void;
  studentOpen: boolean;
  onStudentClose: () => void;
}

// Overlays for the School Management dashboard: the AI Copilot drawer (opened by "Ask Copilot"), the student
// profile drawer and scroll-to-top.
const SchoolManagementModal = ({
  copilotOpen,
  onCopilotClose,
  studentOpen,
  onStudentClose,
}: SchoolManagementModalProps) => {
  return (
    <>
      {/* ============ AI Copilot Slide-over Drawer ============ */}
      <Drawer
        open={copilotOpen}
        onClose={onCopilotClose}
        className="!max-w-sm p-5 overflow-y-auto scroll-thin"
        labelledBy="aiCopilotDrawerTitle"
      >
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <span className="grid place-items-center size-8 rounded-xl badge-solid-accent">
              <i className="icon-sparkles text-[14px]" />
            </span>
            <h2 id="aiCopilotDrawerTitle" className="font-display font-bold text-[15px]">
              دستیار هوش مصنوعی
            </h2>
          </div>
          <button type="button" className="header-icon-btn" onClick={onCopilotClose} aria-label="بستن">
            <i className="icon-x text-[15px]" />
          </button>
        </div>
        <p className="text-[11.5px] mb-4 u-color-text-tertiary">
          Ask about attendance, grades, fees or scheduling — context-aware for Campus Operations Hub.
        </p>
        <div className="space-y-2.5 mb-4">
          <div className="ai-callout rounded-xl p-3">
            <p className="text-[12px] leading-snug font-medium">
              Grade 8-B history scores dropped 9 pts this term. I recommend a targeted revision workshop before the Aug
              5 exam block — want me to draft an outline?
            </p>
          </div>
          <div className="ai-callout rounded-xl p-3">
            <p className="text-[12px] leading-snug font-medium">
              18 families have overdue fees totaling $6,240. I can generate a gentle reminder email batch — shall I
              prepare it?
            </p>
          </div>
          <div className="ai-callout rounded-xl p-3">
            <p className="text-[12px] leading-snug font-medium">
              Bus Route 2 has been delayed 3 times this week. Consider reviewing the Hilltop Ave pickup schedule.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <input type="text" className="form-control !text-[12.5px]" placeholder="Ask AI Copilot anything…" />
          <button type="button" className="btn btn-primary !text-[12px] !px-3" aria-label="ارسال">
            <i className="icon-send text-[12px]" />
          </button>
        </div>
      </Drawer>
      {/* ============ Student Profile Drawer ============ */}
      <Drawer
        open={studentOpen}
        onClose={onStudentClose}
        className="!max-w-sm p-5 overflow-y-auto scroll-thin"
        labelledBy="studentProfileDrawerTitle"
      >
        <div className="flex items-center justify-between mb-5">
          <h2 id="studentProfileDrawerTitle" className="font-display font-bold text-[15px]">
            Student Profile
          </h2>
          <button type="button" className="header-icon-btn" onClick={onStudentClose} aria-label="بستن">
            <i className="icon-x text-[15px]" />
          </button>
        </div>
        <div className="flex items-center gap-3 mb-5">
          <span className="grid place-items-center size-14 rounded-full badge-solid-primary text-[16px] font-bold shrink-0">
            EM
          </span>
          <div className="min-w-0">
            <p className="font-semibold text-[14.5px] truncate">Emma M.</p>
            <p className="text-[11.5px] u-color-text-tertiary">Grade 10-C · Roll No. 1042</p>
            <span className="badge-soft badge-success mt-1.5">
              <i className="icon-circle text-[7px]" />
              Present today
            </span>
          </div>
        </div>
        <ul className="space-y-2.5 text-[12.5px] mb-5">
          <li className="flex items-center justify-between">
            <span className="u-color-text-tertiary">Overall average</span>
            <span className="font-semibold">98.6%</span>
          </li>
          <li className="flex items-center justify-between">
            <span className="u-color-text-tertiary">Attendance rate</span>
            <span className="font-semibold">97%</span>
          </li>
          <li className="flex items-center justify-between">
            <span className="u-color-text-tertiary">Homework completion</span>
            <span className="font-semibold">100%</span>
          </li>
          <li className="flex items-center justify-between">
            <span className="u-color-text-tertiary">Class teacher</span>
            <span className="font-semibold">Ms. Diane Alvarez</span>
          </li>
          <li className="flex items-center justify-between">
            <span className="u-color-text-tertiary">Fee status</span>
            <span className="badge-soft badge-success">پرداخت‌شده</span>
          </li>
        </ul>
        <h3 className="text-[12px] font-bold uppercase tracking-wide mb-2 u-color-text-tertiary">فعالیت‌های اخیر</h3>
        <ul className="space-y-2.5 text-[11.5px]">
          <li className="flex items-start gap-2">
            <i className="icon-award text-[12px] mt-0.5 shrink-0 u-color-text-tertiary" />
            <span>Ranked #1 in Mid-term Mock Test · 2d ago</span>
          </li>
          <li className="flex items-start gap-2">
            <i className="icon-book-open text-[12px] mt-0.5 shrink-0 u-color-text-tertiary" />
            <span>Checked out "A Brief History of Time" · 5d ago</span>
          </li>
          <li className="flex items-start gap-2">
            <i className="icon-trophy text-[12px] mt-0.5 shrink-0 u-color-text-tertiary" />
            <span>Joined Debate Club · 1w ago</span>
          </li>
        </ul>
        <div className="flex items-center gap-2 mt-5">
          <button type="button" className="btn btn-outline !text-[12px] flex-1">
            <i className="icon-mail text-[12px]" />
            Message Parent
          </button>
          <button type="button" className="btn btn-primary !text-[12px] flex-1">
            <i className="icon-file-text text-[12px]" />
            Full Report
          </button>
        </div>
      </Drawer>
      <ScrollToTop />
    </>
  );
};

export default SchoolManagementModal;
