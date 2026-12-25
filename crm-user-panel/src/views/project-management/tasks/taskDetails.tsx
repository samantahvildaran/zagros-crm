import { useId, useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../../components/image-with-base-path";
import Modal from "../../../components/modal/Modal";
import { all_routes } from "../../../routes/all_routes";
import CommentThread from "../shared/commentThread";

const OVERDUE = { badge: "badge-danger", icon: "icon-alert-triangle", label: "Overdue" };
const DONE = { badge: "badge-success", icon: "icon-badge-check", label: "Done" };

const CHECKLIST = [
  { label: "Guest checkout end-to-end", done: true },
  { label: "Saved-card payment", done: true },
  { label: "Coupon redemption", done: false },
  { label: "Mobile Safari smoke test", done: false },
];

const TaskDetails = () => {
  const activityTitleId = useId();
  const [done, setDone] = useState(false);
  const [checklist, setChecklist] = useState(CHECKLIST);
  const [activityOpen, setActivityOpen] = useState(false);
  const status = done ? DONE : OVERDUE;
  const checkedCount = checklist.filter((item) => item.done).length;

  const toggleItem = (label: string) =>
    setChecklist((current) => current.map((item) => (item.label === label ? { ...item, done: !item.done } : item)));

  return (
    <>
      <Breadcrumb title="Task Details" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="surface-card !p-0 overflow-hidden animate-rise-in border-s-4 u-border-color-danger-600">
          <div className="p-4 lg:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <Link to={all_routes.tasks} className="header-icon-btn shrink-0" aria-label="بازگشت">
                  <i className="icon-arrow-left text-[16px]" />
                </Link>
                <i className="icon-flag text-[16px] shrink-0 u-color-color-danger-600" />
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h1 className="font-display font-bold text-[16px] truncate">QA regression pass – checkout flow</h1>
                    <span className={`badge-soft ${status.badge}`}>
                      <i className={`${status.icon} text-[9px]`} />
                      {status.label}
                    </span>
                    <span className="badge-soft badge-danger">
                      <i className="icon-flag text-[9px]" />
                      اولویت بالا
                    </span>
                  </div>
                  <p className="text-[11.5px] mt-1 u-color-text-tertiary">
                    Solace Portal · TASK-3382 · Due Jul 19, 2026 · Created by Amelia Hart
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setActivityOpen(true)}>
                  <i className="icon-history text-[13px]" />
                  گزارش فعالیت
                </button>
                <Link to={all_routes.tasksAdd} className="btn btn-outline !text-[12.5px]">
                  <i className="icon-edit text-[13px]" />
                  ویرایش
                </Link>
                <button type="button" className="btn btn-primary !text-[12.5px]" onClick={() => setDone(true)}>
                  <i className="icon-badge-check text-[13px]" />
                  Mark Done
                </button>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2 mt-3.5 pt-3.5 border-t u-border-color-border-subtle">
              <span className="badge-soft badge-neutral !text-[11px]">
                <i className="icon-percent text-[10px]" />
                Progress 50%
              </span>
              <span className="badge-soft badge-neutral !text-[11px]">
                <i className="icon-list-checks text-[10px]" />
                Subtasks 2/4
              </span>
              <span className="badge-soft badge-neutral !text-[11px]">
                <i className="icon-clock text-[10px]" />
                Logged 6.5 hrs
              </span>
              <span className="badge-soft badge-danger !text-[11px]">
                <i className="icon-alert-triangle text-[10px]" />2 days overdue
              </span>
              <span className="badge-soft badge-neutral !text-[11px]">
                <i className="icon-eye text-[10px]" />4 watchers
              </span>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
          <div className="xl:col-span-8 space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">Task Information</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                <div>
                  <p className="text-[11px] u-color-text-tertiary">Project</p>
                  <p className="text-[14px] font-semibold mt-0.5">Solace Portal</p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">اولویت</p>
                  <p className="text-[14px] font-semibold mt-0.5">
                    <span className="badge-soft badge-danger">زیاد</span>
                  </p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">وضعیت</p>
                  <p className="text-[14px] font-semibold mt-0.5">
                    <span className={`badge-soft ${status.badge}`}>{status.label}</span>
                  </p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">سررسید</p>
                  <p className="text-[14px] font-semibold mt-0.5 u-color-color-danger-600">Jul 19, 2026</p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">ایجادشده</p>
                  <p className="text-[14px] font-semibold mt-0.5">Jul 12, 2026</p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">مسئول</p>
                  <p className="text-[14px] font-semibold mt-0.5 flex items-center gap-1.5">
                    <ImageWithBasePath
                      src="assets/img/avatar/avatar-15.jpg"
                      className="size-5 rounded-full"
                      alt="James Miller profile photo"
                    />
                    James Miller
                  </p>
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">توضیحات</h2>
              <p className="text-[12.5px] u-color-text-secondary">
                Run the full regression suite against the checkout flow before the Solace Portal release, covering guest
                checkout, saved-card payment, and coupon redemption. Log any defects found directly against this task.
              </p>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">
                Checklist{" "}
                <span className="u-color-text-tertiary_font-weight-500">
                  ({checkedCount}/{checklist.length})
                </span>
              </h2>
              <div className="w-full h-1.5 rounded-full overflow-hidden mb-3 u-background-surface-sunken">
                <div
                  className="h-full rounded-full u-width-50_background-color-primary-500"
                  style={{ width: `${(checkedCount / checklist.length) * 100}%` }}
                />
              </div>
              <div className="space-y-2">
                {checklist.map((item) => (
                  <label key={item.label} className="flex items-center gap-2.5 text-[12.5px]">
                    <input
                      type="checkbox"
                      className="size-4 rounded u-accent-color-color-primary-600"
                      checked={item.done}
                      onChange={() => toggleItem(item.label)}
                    />
                    <span className={item.done ? "u-text-decoration-line-through_color-text-tertiary" : undefined}>
                      {item.label}
                    </span>
                  </label>
                ))}
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">پیوست‌ها</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex items-center gap-2.5 p-3 rounded-lg u-background-surface-sunken">
                  <span className="icon-chip is-danger size-9 shrink-0">
                    <i className="icon-file-text text-[16px]" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[12px] font-semibold truncate">BUG-441_screenshot.png</span>
                    <span className="block text-[11px] u-color-text-tertiary">240 KB</span>
                  </span>
                </div>
                <div className="flex items-center gap-2.5 p-3 rounded-lg u-background-surface-sunken">
                  <span className="icon-chip is-info size-9 shrink-0">
                    <i className="icon-file-spreadsheet text-[16px]" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[12px] font-semibold truncate">Test_Plan_v3.xlsx</span>
                    <span className="block text-[11px] u-color-text-tertiary">86 KB</span>
                  </span>
                </div>
              </div>
            </div>
            <CommentThread
              altSuffix="profile photo"
              initialComments={[
                {
                  id: 1,
                  author: "James Miller",
                  avatar: "avatar-15",
                  text: "Found a defect on coupon stacking — logged as BUG-441.",
                  when: "Jul 19, 2026, 11:02 AM",
                },
              ]}
            />
          </div>
          <div className="xl:col-span-4 space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">مسئول</h2>
              <div className="flex items-center gap-2.5">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-15.jpg"
                  className="size-9 rounded-full"
                  alt="James Miller profile photo"
                />
                <div>
                  <p className="text-[12.5px] font-semibold">James Miller</p>
                  <p className="text-[11px] u-color-text-tertiary">QA Engineer</p>
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">Related Tasks</h2>
              <div className="space-y-1">
                <a href="#" className="block p-2.5 rounded-lg hover:bg-[var(--surface-sunken)] text-[12.5px]">
                  Vendor contract review
                </a>
                <a href="#" className="block p-2.5 rounded-lg hover:bg-[var(--surface-sunken)] text-[12.5px]">
                  Sync with Aisha on loyalty tiers
                </a>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">گزارش فعالیت</h2>
              <div className="space-y-2 text-[12px]">
                <p>
                  <span className="font-semibold">James Miller</span> commented on this task
                </p>
                <p className="u-color-text-tertiary">Jul 19, 2026, 11:02 AM</p>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">Watchers</h2>
              <div className="flex items-center -space-x-2">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-15.jpg"
                  className="size-8 rounded-full u-border-2px-solid-color-fff"
                  alt="Watcher James Miller profile photo"
                />
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-01.jpg"
                  className="size-8 rounded-full u-border-2px-solid-color-fff"
                  alt="Watcher profile photo"
                />
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-03.jpg"
                  className="size-8 rounded-full u-border-2px-solid-color-fff"
                  alt="Watcher Priya Sharma profile photo"
                />
                <span className="grid place-items-center size-8 rounded-full text-[10px] font-semibold u-border-2px-solid-color-fff badge-solid-neutral">
                  +1
                </span>
              </div>
              <button type="button" className="btn btn-outline w-full !text-[12px] mt-3">
                <i className="icon-eye text-[12px]" />
                Add Watcher
              </button>
            </div>
          </div>
        </div>
      </main>

      <Modal
        open={activityOpen}
        onClose={() => setActivityOpen(false)}
        labelledBy={activityTitleId}
        dialogClassName="!max-w-[440px] !p-0 overflow-hidden"
      >
        <div className="flex items-center justify-between p-4 border-b u-border-color-border-subtle">
          <div>
            <h2 id={activityTitleId} className="font-display font-bold text-[15px]">
              Task Activity
            </h2>
            <p className="text-[11px] mt-0.5 u-color-text-tertiary">4 events</p>
          </div>
          <button type="button" className="header-icon-btn" aria-label="بستن" onClick={() => setActivityOpen(false)}>
            <i className="icon-x text-[16px]" />
          </button>
        </div>
        <div className="max-h-[420px] overflow-y-auto scroll-thin">
          <div className="flex items-start gap-3 px-4 py-2.5 hover:bg-[var(--surface-sunken)] transition-colors">
            <span className="icon-chip is-info size-8 shrink-0">
              <i className="icon-message-circle text-[14px]" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[12.5px] font-semibold truncate">James Miller commented</p>
            </div>
            <span className="text-[10.5px] shrink-0 u-color-text-tertiary">11:02 AM</span>
          </div>
          <div className="flex items-start gap-3 px-4 py-2.5 hover:bg-[var(--surface-sunken)] transition-colors">
            <span className="icon-chip is-success size-8 shrink-0">
              <i className="icon-check text-[14px]" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[12.5px] font-semibold truncate">Checked off “Saved-card payment”</p>
            </div>
            <span className="text-[10.5px] shrink-0 u-color-text-tertiary">10:40 AM</span>
          </div>
          <div className="flex items-start gap-3 px-4 py-2.5 hover:bg-[var(--surface-sunken)] transition-colors">
            <span className="icon-chip is-danger size-8 shrink-0">
              <i className="icon-alert-triangle text-[14px]" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[12.5px] font-semibold truncate">Marked overdue</p>
            </div>
            <span className="text-[10.5px] shrink-0 u-color-text-tertiary">Jul 19, 12:00 AM</span>
          </div>
          <div className="flex items-start gap-3 px-4 py-2.5 hover:bg-[var(--surface-sunken)] transition-colors">
            <span className="icon-chip is-neutral size-8 shrink-0">
              <i className="icon-sparkle text-[14px]" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[12.5px] font-semibold truncate">Task created</p>
            </div>
            <span className="text-[10.5px] shrink-0 u-color-text-tertiary">Jul 12, 2026</span>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default TaskDetails;
