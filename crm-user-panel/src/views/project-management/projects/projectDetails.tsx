import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../../components/image-with-base-path";
import { all_routes } from "../../../routes/all_routes";
import CommentThread from "../shared/commentThread";

const ProjectDetails = () => {
  return (
    <>
      <Breadcrumb title="Project Details" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="surface-card !p-0 overflow-hidden border-s-4 u-border-color-danger-600">
          <div className="p-4 lg:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <Link to={all_routes.projects} className="header-icon-btn shrink-0" aria-label="بازگشت">
                  <i className="icon-arrow-left text-[16px]" />
                </Link>
                <span className="icon-chip is-warning size-11 shrink-0">
                  <i className="icon-layers text-[18px]" />
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h1 className="font-display font-bold text-[16px] truncate">Vantage Loyalty Platform</h1>
                    <span className="badge-soft badge-danger">
                      <i className="icon-alert-triangle text-[9px]" />
                      با تأخیر
                    </span>
                    <span className="badge-soft badge-warning">
                      <i className="icon-flag text-[9px]" />
                      Medium Priority
                    </span>
                  </div>
                  <p className="text-[11.5px] mt-1 u-color-text-tertiary">
                    Vantage Retail · PRJ-2214 · Due Sep 3, 2026 · Owned by Owen Ng
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <Link to={all_routes.projectProgressReport} className="btn btn-outline !text-[12.5px]">
                  <i className="icon-bar-chart-2 text-[13px]" />
                  Progress Report
                </Link>
                <Link to={all_routes.projectAdd} className="btn btn-outline !text-[12.5px]">
                  <i className="icon-edit text-[13px]" />
                  ویرایش
                </Link>
                <Link to={all_routes.projectManagement} className="btn btn-primary !text-[12.5px]">
                  <i className="icon-kanban text-[13px]" />
                  Open Board
                </Link>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2 mt-3.5 pt-3.5 border-t u-border-color-border-subtle">
              <span className="badge-soft badge-neutral !text-[11px]">
                <i className="icon-percent text-[10px]" />
                Progress 58%
              </span>
              <span className="badge-soft badge-neutral !text-[11px]">
                <i className="icon-list-checks text-[10px]" />
                Tasks 24/41
              </span>
              <span className="badge-soft badge-neutral !text-[11px]">
                <i className="icon-wallet text-[10px]" />
                Budget $86,000 of $120,000
              </span>
              <span className="badge-soft badge-danger !text-[11px]">
                <i className="icon-alert-triangle text-[10px]" />5 days behind schedule
              </span>
              <span className="badge-soft badge-neutral !text-[11px]">
                <i className="icon-users text-[10px]" />6 members
              </span>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
          <div className="xl:col-span-8 space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">Project Information</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                <div>
                  <p className="text-[11px] u-color-text-tertiary">Client</p>
                  <p className="text-[14px] font-semibold mt-0.5">Vantage Retail</p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">اولویت</p>
                  <p className="text-[14px] font-semibold mt-0.5">
                    <span className="badge-soft badge-warning">متوسط</span>
                  </p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">وضعیت</p>
                  <p className="text-[14px] font-semibold mt-0.5">
                    <span className="badge-soft badge-danger">با تأخیر</span>
                  </p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">سررسید</p>
                  <p className="text-[14px] font-semibold mt-0.5 u-color-color-danger-600">Sep 3, 2026</p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">Started</p>
                  <p className="text-[14px] font-semibold mt-0.5">Jun 2, 2026</p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">Project Owner</p>
                  <p className="text-[14px] font-semibold mt-0.5 flex items-center gap-1.5">
                    <ImageWithBasePath
                      src="assets/img/avatar/avatar-09.jpg"
                      className="size-5 rounded-full"
                      alt="Owen Ng avatar"
                    />
                    Owen Ng
                  </p>
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">توضیحات</h2>
              <p className="text-[12.5px] u-color-text-secondary">
                Build a unified loyalty and rewards platform for Vantage Retail spanning in-store and online purchases,
                covering tiered rewards, point redemption at checkout, and a customer-facing wallet. Backend integration
                with the POS is the current blocker for the Build phase.
              </p>
            </div>
            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-3.5">
                <h2 className="font-display font-bold text-[14px]">مصرف بودجه</h2>
                <span className="text-[11.5px] font-semibold">
                  $86,000 <span className="u-color-text-tertiary font-normal">of $120,000</span>
                </span>
              </div>
              <div className="w-full h-2 rounded-full overflow-hidden u-background-surface-sunken">
                <div className="h-full rounded-full u-background-color-warning-500 w-[71.7%]" />
              </div>
              <div className="grid grid-cols-3 gap-3 mt-4">
                <div className="p-3 rounded-lg u-background-surface-sunken">
                  <p className="text-[10px] u-color-text-tertiary">Spent</p>
                  <p className="text-[13px] font-bold mt-0.5">$86,000</p>
                </div>
                <div className="p-3 rounded-lg u-background-surface-sunken">
                  <p className="text-[10px] u-color-text-tertiary">باقی‌مانده</p>
                  <p className="text-[13px] font-bold mt-0.5">$34,000</p>
                </div>
                <div className="p-3 rounded-lg u-background-surface-sunken">
                  <p className="text-[10px] u-color-text-tertiary">Forecast at Completion</p>
                  <p className="text-[13px] font-bold mt-0.5 u-color-color-danger-600">$128,500</p>
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">Milestones</h2>
              <div className="space-y-2">
                <div className="flex items-center gap-3 p-2.5 rounded-lg u-background-surface-sunken">
                  <span className="icon-chip is-success size-8 shrink-0">
                    <i className="icon-check text-[14px]" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[12.5px] font-semibold">Discovery & requirements sign-off</span>
                    <span className="block text-[11px] u-color-text-tertiary">Completed Jun 12, 2026</span>
                  </span>
                  <span className="badge-soft badge-success shrink-0">انجام‌شده</span>
                </div>
                <div className="flex items-center gap-3 p-2.5 rounded-lg u-background-surface-sunken">
                  <span className="icon-chip is-success size-8 shrink-0">
                    <i className="icon-check text-[14px]" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[12.5px] font-semibold">UX design & prototype approval</span>
                    <span className="block text-[11px] u-color-text-tertiary">Completed Jun 28, 2026</span>
                  </span>
                  <span className="badge-soft badge-success shrink-0">انجام‌شده</span>
                </div>
                <div className="flex items-center gap-3 p-2.5 rounded-lg u-background-surface-sunken">
                  <span className="icon-chip is-danger size-8 shrink-0">
                    <i className="icon-alert-triangle text-[14px]" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[12.5px] font-semibold">POS backend integration</span>
                    <span className="block text-[11px] u-color-text-tertiary">
                      Due Jul 22, 2026 · blocked on vendor API access
                    </span>
                  </span>
                  <span className="badge-soft badge-danger shrink-0">در معرض خطر</span>
                </div>
                <div className="flex items-center gap-3 p-2.5 rounded-lg u-background-surface-sunken">
                  <span className="grid place-items-center size-8 rounded-lg shrink-0 u-background-color-neutral-200_color-text-tertiary">
                    <i className="icon-flask-conical text-[14px]" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[12.5px] font-semibold">QA & regression pass</span>
                    <span className="block text-[11px] u-color-text-tertiary">Planned Aug 15, 2026</span>
                  </span>
                  <span className="badge-soft badge-neutral shrink-0">پیش‌رو</span>
                </div>
                <div className="flex items-center gap-3 p-2.5 rounded-lg u-background-surface-sunken">
                  <span className="grid place-items-center size-8 rounded-lg shrink-0 u-background-color-neutral-200_color-text-tertiary">
                    <i className="icon-rocket text-[14px]" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[12.5px] font-semibold">Go-live</span>
                    <span className="block text-[11px] u-color-text-tertiary">Planned Sep 3, 2026</span>
                  </span>
                  <span className="badge-soft badge-neutral shrink-0">پیش‌رو</span>
                </div>
              </div>
            </div>
            <CommentThread
              altSuffix="avatar"
              initialComments={[
                {
                  id: 1,
                  author: "Owen Ng",
                  avatar: "avatar-09",
                  text: "Vendor pushed the API access grant to next week — flagging this as our main schedule risk.",
                  when: "Jul 18, 2026, 4:20 PM",
                },
              ]}
            />
          </div>
          <div className="xl:col-span-4 space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">Project Owner</h2>
              <div className="flex items-center gap-2.5">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-09.jpg"
                  className="size-9 rounded-full"
                  alt="Owen Ng avatar"
                />
                <div>
                  <p className="text-[12.5px] font-semibold">Owen Ng</p>
                  <p className="text-[11px] u-color-text-tertiary">Product Manager</p>
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">تیم</h2>
              <div className="space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-09.jpg"
                    className="size-7 rounded-full"
                    alt="Owen Ng avatar"
                  />
                  <span className="text-[12px] font-medium flex-1">Owen Ng</span>
                  <span className="text-[10.5px] u-color-text-tertiary">مالک</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-15.jpg"
                    className="size-7 rounded-full"
                    alt="James Miller avatar"
                  />
                  <span className="text-[12px] font-medium flex-1">James Miller</span>
                  <span className="text-[10.5px] u-color-text-tertiary">مهندسی</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-03.jpg"
                    className="size-7 rounded-full"
                    alt="Priya Sharma avatar"
                  />
                  <span className="text-[12px] font-medium flex-1">Priya Sharma</span>
                  <span className="text-[10.5px] u-color-text-tertiary">Design</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-21.jpg"
                    className="size-7 rounded-full"
                    alt="Linda Park avatar"
                  />
                  <span className="text-[12px] font-medium flex-1">Linda Park</span>
                  <span className="text-[10.5px] u-color-text-tertiary">QA</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-19.jpg"
                    className="size-7 rounded-full"
                    alt="Tom Baxter avatar"
                  />
                  <span className="text-[12px] font-medium flex-1">Tom Baxter</span>
                  <span className="text-[10.5px] u-color-text-tertiary">Backend</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-12.jpg"
                    className="size-7 rounded-full"
                    alt="Marco Diaz avatar"
                  />
                  <span className="text-[12px] font-medium flex-1">Marco Diaz</span>
                  <span className="text-[10.5px] u-color-text-tertiary">Backend</span>
                </div>
              </div>
              <button type="button" className="btn btn-outline w-full !text-[12px] mt-3.5">
                <i className="icon-user-plus text-[12px]" />
                Add Member
              </button>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">Files</h2>
              <div className="space-y-2">
                <div className="flex items-center gap-2.5 p-2.5 rounded-lg u-background-surface-sunken">
                  <span className="icon-chip is-info size-9 shrink-0">
                    <i className="icon-file-text text-[16px]" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[12px] font-semibold truncate">Loyalty_Tier_Spec_v2.pdf</span>
                    <span className="block text-[11px] u-color-text-tertiary">1.4 MB</span>
                  </span>
                </div>
                <div className="flex items-center gap-2.5 p-2.5 rounded-lg u-background-surface-sunken">
                  <span className="icon-chip is-danger size-9 shrink-0">
                    <i className="icon-file-spreadsheet text-[16px]" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[12px] font-semibold truncate">Budget_Tracker.xlsx</span>
                    <span className="block text-[11px] u-color-text-tertiary">98 KB</span>
                  </span>
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">گزارش فعالیت</h2>
              <div className="space-y-2 text-[12px]">
                <p>
                  <span className="font-semibold">Owen Ng</span> commented on this project
                </p>
                <p className="u-color-text-tertiary">Jul 18, 2026, 4:20 PM</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default ProjectDetails;
