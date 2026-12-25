import Drawer from "../../../components/drawer/Drawer";
import ScrollToTop from "../../../components/scroll-to-top/ScrollToTop";

interface LmsAnalyticsModalProps {
  copilotOpen: boolean;
  onCopilotClose: () => void;
  courseOpen: boolean;
  onCourseClose: () => void;
}

// Overlays for the LMS Analytics dashboard: the AI Copilot drawer (opened by "Generate Report"),
// the course detail drawer (opened from the Advanced React Patterns row in Popular Courses) and
// scroll-to-top.
const LmsAnalyticsModal = ({ copilotOpen, onCopilotClose, courseOpen, onCourseClose }: LmsAnalyticsModalProps) => {
  return (
    <>
      {/* ============ AI Copilot Panel (slide-over drawer) ============ */}
      <Drawer open={copilotOpen} onClose={onCopilotClose} labelledBy="aiCopilotDrawerTitle">
        <div className="p-4 flex items-center justify-between border-b u-border-color-border-subtle">
          <div className="flex items-center gap-2">
            <span className="grid place-items-center size-8 rounded-lg badge-solid-primary">
              <i className="icon-sparkles text-[14px]" />
            </span>
            <h3 id="aiCopilotDrawerTitle" className="font-display font-bold text-[15px]">
              دستیار هوش مصنوعی
            </h3>
          </div>
          <button type="button" className="header-icon-btn" onClick={onCopilotClose} aria-label="بستن">
            <i className="icon-x text-[15px]" />
          </button>
        </div>
        <div className="p-4 space-y-4">
          <div className="rounded-md p-3.5 u-background-surface-sunken_border-1px-solid-border-subtle">
            <p className="text-[12px] leading-relaxed u-color-text-secondary">
              I have live context across your entire learning ecosystem — completion trends, at-risk learners, skill
              gaps, instructor workload, and revenue. Ask me anything.
            </p>
          </div>
          <div>
            <p className="text-[11px] font-semibold mb-2 u-color-text-tertiary">Suggested for you</p>
            <div className="space-y-2">
              <button
                type="button"
                className="w-full text-left px-3 py-2.5 rounded-lg text-[12.5px] font-medium hover:bg-[var(--surface-sunken)] u-border-1px-solid-border-subtle"
              >
                Which departments have the highest dropout risk?
              </button>
              <button
                type="button"
                className="w-full text-left px-3 py-2.5 rounded-lg text-[12.5px] font-medium hover:bg-[var(--surface-sunken)] u-border-1px-solid-border-subtle"
              >
                Generate an executive learning ROI report
              </button>
              <button
                type="button"
                className="w-full text-left px-3 py-2.5 rounded-lg text-[12.5px] font-medium hover:bg-[var(--surface-sunken)] u-border-1px-solid-border-subtle"
              >
                Recommend a skill gap remediation plan for Engineering
              </button>
            </div>
          </div>
          <div className="rounded-md p-3.5 u-background-surface-sunken_border-1px-solid-border-subtle">
            <p className="text-[12px] leading-snug font-medium">
              Platform health is strong: <strong>98% learning health score</strong>, <strong>78.6% completion</strong>.
              Focus next sprint on Cloud Security skill gap — it's the fastest-growing gap across Engineering.
            </p>
          </div>
        </div>
        <div className="p-4 border-t mt-auto u-border-color-border-subtle">
          <div className="relative">
            <input
              type="text"
              placeholder="Ask AI Copilot…"
              aria-label="Ask AI Copilot"
              className="w-full py-2.5 ps-3.5 pe-10 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
            />
            <button
              type="button"
              className="absolute top-1/2 -translate-y-1/2 end-2 grid place-items-center size-7 rounded-md u-background-color-primary-600_color-fff"
              aria-label="ارسال پیام"
            >
              <i className="icon-arrow-up text-[13px]" />
            </button>
          </div>
        </div>
      </Drawer>
      {/* ============ Course Detail Panel (slide-over drawer) ============ */}
      <Drawer open={courseOpen} onClose={onCourseClose} labelledBy="courseDetailDrawerTitle">
        <div className="p-4 flex items-center justify-between border-b u-border-color-border-subtle">
          <div className="flex items-center gap-2">
            <span className="grid place-items-center size-8 rounded-lg badge-solid-primary">
              <i className="icon-code-2 text-[14px]" />
            </span>
            <h3 id="courseDetailDrawerTitle" className="font-display font-bold text-[15px]">
              Course Detail
            </h3>
          </div>
          <button type="button" className="header-icon-btn" onClick={onCourseClose} aria-label="بستن">
            <i className="icon-x text-[15px]" />
          </button>
        </div>
        <div className="p-4 space-y-4 overflow-y-auto scroll-thin">
          <div>
            <h4 className="font-display font-bold text-[16px]">Advanced React Patterns</h4>
            <p className="text-[12px] mt-1 u-color-text-tertiary">
              Dr. Elena Vasquez · Frontend Development track · 8 modules
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-lg p-2.5 u-background-surface-sunken">
              <p className="text-[10px] u-color-text-tertiary">ثبت‌نام‌شده</p>
              <p className="text-[14px] font-bold mt-0.5">2,412</p>
            </div>
            <div className="rounded-lg p-2.5 u-background-surface-sunken">
              <p className="text-[10px] u-color-text-tertiary">Completion rate</p>
              <p className="text-[14px] font-bold mt-0.5">61%</p>
            </div>
            <div className="rounded-lg p-2.5 u-background-surface-sunken">
              <p className="text-[10px] u-color-text-tertiary">Avg. rating</p>
              <p className="text-[14px] font-bold mt-0.5">4.8 / 5</p>
            </div>
            <div className="rounded-lg p-2.5 u-background-surface-sunken">
              <p className="text-[10px] u-color-text-tertiary">Avg. watch time</p>
              <p className="text-[14px] font-bold mt-0.5">142 min</p>
            </div>
          </div>
          <div>
            <p className="text-[11.5px] font-semibold mb-2">Module progress</p>
            <ul className="space-y-2.5">
              <li>
                <div className="flex items-center justify-between text-[12px] mb-1">
                  <span>1. Component Composition</span>
                  <span className="font-semibold">100%</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="h-2 flex-1 rounded-sm u-background-color-success-500" />
                  <span className="h-2 flex-1 rounded-sm u-background-color-success-500" />
                  <span className="h-2 flex-1 rounded-sm u-background-color-success-500" />
                  <span className="h-2 flex-1 rounded-sm u-background-color-success-500" />
                  <span className="h-2 flex-1 rounded-sm u-background-color-success-500" />
                </div>
              </li>
              <li>
                <div className="flex items-center justify-between text-[12px] mb-1">
                  <span>2. Custom Hooks</span>
                  <span className="font-semibold">84%</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="h-2 flex-1 rounded-sm u-background-color-primary-500" />
                  <span className="h-2 flex-1 rounded-sm u-background-color-primary-500" />
                  <span className="h-2 flex-1 rounded-sm u-background-color-primary-500" />
                  <span className="h-2 flex-1 rounded-sm u-background-color-primary-500" />
                  <span className="h-2 flex-1 rounded-sm u-background-surface-sunken" />
                </div>
              </li>
              <li>
                <div className="flex items-center justify-between text-[12px] mb-1">
                  <span>3. State Management at Scale</span>
                  <span className="font-semibold">47%</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="h-2 flex-1 rounded-sm u-background-color-warning-500" />
                  <span className="h-2 flex-1 rounded-sm u-background-color-warning-500" />
                  <span className="h-2 flex-1 rounded-sm u-background-surface-sunken" />
                  <span className="h-2 flex-1 rounded-sm u-background-surface-sunken" />
                  <span className="h-2 flex-1 rounded-sm u-background-surface-sunken" />
                </div>
              </li>
              <li>
                <div className="flex items-center justify-between text-[12px] mb-1">
                  <span>4. Performance Patterns</span>
                  <span className="font-semibold">12%</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="h-2 flex-1 rounded-sm u-background-color-danger-500" />
                  <span className="h-2 flex-1 rounded-sm u-background-surface-sunken" />
                  <span className="h-2 flex-1 rounded-sm u-background-surface-sunken" />
                  <span className="h-2 flex-1 rounded-sm u-background-surface-sunken" />
                  <span className="h-2 flex-1 rounded-sm u-background-surface-sunken" />
                </div>
              </li>
            </ul>
          </div>
          <div className="rounded-md p-3.5 u-background-surface-sunken_border-1px-solid-border-subtle">
            <p className="text-[12px] leading-snug font-medium">
              Drop-off spikes at Module 3. Consider adding a guided walkthrough before the hands-on lab.
            </p>
          </div>
        </div>
        <div className="p-4 border-t mt-auto flex items-center gap-2 u-border-color-border-subtle">
          <button type="button" className="btn btn-outline flex-1 !text-[12px]">
            View Learners
          </button>
          <button type="button" className="btn btn-primary flex-1 !text-[12px]">
            Edit Course
          </button>
        </div>
      </Drawer>
      <ScrollToTop />
    </>
  );
};

export default LmsAnalyticsModal;
