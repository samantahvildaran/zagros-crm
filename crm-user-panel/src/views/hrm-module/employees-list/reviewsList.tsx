import { useState } from "react";
import ExportModal from "../../../components/import-export/ExportModal";
import ImportModal from "../../../components/import-export/ImportModal";
import { useFilterDrawer } from "../../../components/filter-drawer/useFilterDrawer";
import ReviewsFilterDrawer from "./reviewsFilterDrawer";
import ScheduleReviewModal from "./scheduleReviewModal";
import { REVIEW_FILTERS } from "./reviewsFilters";
import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";
import Select from "../../../components/select/Select";

const ReviewsList = () => {
  const [scheduleOpen, setScheduleOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [importOpen, setImportOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const filters = useFilterDrawer(REVIEW_FILTERS);

  return (
    <>
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display font-bold text-[19px]">
              ارزیابی عملکرد
            </h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              2026 Mid-Year Cycle · 248 employees
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => setImportOpen(true)}
            >
              <i className="icon-upload text-[13px]" />
              ورود اطلاعات
            </button>
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => setExportOpen(true)}
            >
              <i className="icon-download text-[13px]" />
              خروجی
            </button>
            <button
              type="button"
              className="btn btn-primary !text-[12.5px]"
              onClick={() => setScheduleOpen(true)}
            >
              <i className="icon-plus text-[13px]" />
              Schedule Review
            </button>
          </div>
        </div>
        <div className="surface-card p-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 min-w-[200px]">
              <i className="icon-search absolute top-1/2 -translate-y-1/2 start-3 text-[14px] u-color-text-tertiary" />
              <input
                type="text"
                placeholder="Search employees…"
                className="w-full ps-9 pe-3 py-2 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
              />
            </div>
            <Select
              inputId="employeeslist_reviewsList_1"
              options={[
                { value: "All Statuses", label: "All Statuses" },
                { value: "Completed", label: "Completed" },
                { value: "In Progress", label: "In Progress" },
                { value: "Not Started", label: "Not Started" },
              ]}
              defaultValue="All Statuses"
            />
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => setFilterOpen(true)}
            >
              <i className="icon-sliders-horizontal text-[13px]" />
              فیلترها
              <span className="badge-soft badge-primary !text-[10px] !py-0 !px-1.5">
                2
              </span>
            </button>
          </div>
        </div>
        <div className="surface-card !p-0 overflow-hidden">
          <div className="overflow-x-auto scroll-thin">
            <table className="data-table w-full min-w-[900px]">
              <thead>
                <tr>
                  <th scope="col">Employee</th>
                  <th scope="col">بازبین</th>
                  <th scope="col">Review Cycle</th>
                  <th scope="col">امتیاز</th>
                  <th scope="col">وضعیت</th>
                  <th className="w-10" scope="col" />
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <Link
                      to={all_routes.reviewDetails}
                      className="flex items-center gap-2.5 hover:underline"
                    >
                      <img
                        src="assets/img/avatar/avatar-03.jpg"
                        className="size-8 rounded-full"
                        alt="Jordan Blake, employee"
                      />
                      <span className="font-semibold">Jordan Blake</span>
                    </Link>
                  </td>
                  <td className="u-color-text-tertiary">Alex Turner</td>
                  <td className="u-color-text-tertiary">2026 Mid-Year</td>
                  <td>
                    <span className="inline-flex items-center gap-1 font-semibold">
                      <i className="icon-star text-[12px] u-color-color-warning-500" />
                      4.6
                    </span>
                  </td>
                  <td>
                    <span className="badge-soft badge-success">تکمیل‌شده</span>
                  </td>
                  <td>
                    <Link
                      to={all_routes.reviewDetails}
                      className="header-icon-btn !size-8"
                      aria-label="مشاهده"
                    >
                      <i className="icon-eye text-[13px]" />
                    </Link>
                  </td>
                </tr>
                <tr>
                  <td>
                    <Link
                      to={all_routes.reviewDetails}
                      className="flex items-center gap-2.5 hover:underline"
                    >
                      <img
                        src="assets/img/avatar/avatar-16.jpg"
                        className="size-8 rounded-full"
                        alt="Priya Nair, employee"
                      />
                      <span className="font-semibold">Priya Nair</span>
                    </Link>
                  </td>
                  <td className="u-color-text-tertiary">Sofia Reyes</td>
                  <td className="u-color-text-tertiary">2026 Mid-Year</td>
                  <td className="u-color-text-tertiary">—</td>
                  <td>
                    <span className="badge-soft badge-warning">
                      در حال انجام
                    </span>
                  </td>
                  <td>
                    <Link
                      to={all_routes.reviewEdit}
                      className="header-icon-btn !size-8"
                      aria-label="ویرایش"
                    >
                      <i className="icon-edit text-[13px]" />
                    </Link>
                  </td>
                </tr>
                <tr>
                  <td>
                    <Link
                      to={all_routes.reviewDetails}
                      className="flex items-center gap-2.5 hover:underline"
                    >
                      <img
                        src="assets/img/avatar/avatar-05.jpg"
                        className="size-8 rounded-full"
                        alt="Marcus Lee, employee"
                      />
                      <span className="font-semibold">Marcus Lee</span>
                    </Link>
                  </td>
                  <td className="u-color-text-tertiary">Alex Turner</td>
                  <td className="u-color-text-tertiary">2026 Mid-Year</td>
                  <td className="u-color-text-tertiary">—</td>
                  <td>
                    <span className="badge-soft badge-danger">Not Started</span>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="header-icon-btn !size-8"
                      onClick={() => setScheduleOpen(true)}
                      aria-label="افزودن"
                    >
                      <i className="icon-plus text-[13px]" />
                    </button>
                  </td>
                </tr>
                <tr>
                  <td>
                    <Link
                      to={all_routes.reviewDetails}
                      className="flex items-center gap-2.5 hover:underline"
                    >
                      <img
                        src="assets/img/avatar/avatar-08.jpg"
                        className="size-8 rounded-full"
                        alt="Ahmed Hassan, employee"
                      />
                      <span className="font-semibold">Ahmed Hassan</span>
                    </Link>
                  </td>
                  <td className="u-color-text-tertiary">Sofia Reyes</td>
                  <td className="u-color-text-tertiary">2026 Mid-Year</td>
                  <td>
                    <span className="inline-flex items-center gap-1 font-semibold">
                      <i className="icon-star text-[12px] u-color-color-warning-500" />
                      3.9
                    </span>
                  </td>
                  <td>
                    <span className="badge-soft badge-success">تکمیل‌شده</span>
                  </td>
                  <td>
                    <Link
                      to={all_routes.reviewDetails}
                      className="header-icon-btn !size-8"
                      aria-label="مشاهده"
                    >
                      <i className="icon-eye text-[13px]" />
                    </Link>
                  </td>
                </tr>
                <tr>
                  <td>
                    <Link
                      to={all_routes.reviewDetails}
                      className="flex items-center gap-2.5 hover:underline"
                    >
                      <img
                        src="assets/img/avatar/avatar-11.jpg"
                        className="size-8 rounded-full"
                        alt="Elena Petrova, employee"
                      />
                      <span className="font-semibold">Elena Petrova</span>
                    </Link>
                  </td>
                  <td className="u-color-text-tertiary">Alex Turner</td>
                  <td className="u-color-text-tertiary">2026 Mid-Year</td>
                  <td className="u-color-text-tertiary">—</td>
                  <td>
                    <span className="badge-soft badge-warning">
                      در حال انجام
                    </span>
                  </td>
                  <td>
                    <Link
                      to={all_routes.reviewEdit}
                      className="header-icon-btn !size-8"
                      aria-label="ویرایش"
                    >
                      <i className="icon-edit text-[13px]" />
                    </Link>
                  </td>
                </tr>
                <tr>
                  <td>
                    <Link
                      to={all_routes.reviewDetails}
                      className="flex items-center gap-2.5 hover:underline"
                    >
                      <img
                        src="assets/img/avatar/avatar-19.jpg"
                        className="size-8 rounded-full"
                        alt="David Okafor, employee"
                      />
                      <span className="font-semibold">David Okafor</span>
                    </Link>
                  </td>
                  <td className="u-color-text-tertiary">Sofia Reyes</td>
                  <td className="u-color-text-tertiary">2026 Mid-Year</td>
                  <td>
                    <span className="inline-flex items-center gap-1 font-semibold">
                      <i className="icon-star text-[12px] u-color-color-warning-500" />
                      4.8
                    </span>
                  </td>
                  <td>
                    <span className="badge-soft badge-success">تکمیل‌شده</span>
                  </td>
                  <td>
                    <Link
                      to={all_routes.reviewDetails}
                      className="header-icon-btn !size-8"
                      aria-label="مشاهده"
                    >
                      <i className="icon-eye text-[13px]" />
                    </Link>
                  </td>
                </tr>
                <tr>
                  <td>
                    <Link
                      to={all_routes.reviewDetails}
                      className="flex items-center gap-2.5 hover:underline"
                    >
                      <img
                        src="assets/img/avatar/avatar-02.jpg"
                        className="size-8 rounded-full"
                        alt="Sofia Martinez, employee"
                      />
                      <span className="font-semibold">Sofia Martinez</span>
                    </Link>
                  </td>
                  <td className="u-color-text-tertiary">Alex Turner</td>
                  <td className="u-color-text-tertiary">2026 Mid-Year</td>
                  <td className="u-color-text-tertiary">—</td>
                  <td>
                    <span className="badge-soft badge-danger">Not Started</span>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="header-icon-btn !size-8"
                      onClick={() => setScheduleOpen(true)}
                      aria-label="افزودن"
                    >
                      <i className="icon-plus text-[13px]" />
                    </button>
                  </td>
                </tr>
                <tr>
                  <td>
                    <Link
                      to={all_routes.reviewDetails}
                      className="flex items-center gap-2.5 hover:underline"
                    >
                      <img
                        src="assets/img/avatar/avatar-14.jpg"
                        className="size-8 rounded-full"
                        alt="James Whitfield, employee"
                      />
                      <span className="font-semibold">James Whitfield</span>
                    </Link>
                  </td>
                  <td className="u-color-text-tertiary">Sofia Reyes</td>
                  <td className="u-color-text-tertiary">2026 Mid-Year</td>
                  <td>
                    <span className="inline-flex items-center gap-1 font-semibold">
                      <i className="icon-star text-[12px] u-color-color-warning-500" />
                      4.1
                    </span>
                  </td>
                  <td>
                    <span className="badge-soft badge-success">تکمیل‌شده</span>
                  </td>
                  <td>
                    <Link
                      to={all_routes.reviewDetails}
                      className="header-icon-btn !size-8"
                      aria-label="مشاهده"
                    >
                      <i className="icon-eye text-[13px]" />
                    </Link>
                  </td>
                </tr>
                <tr>
                  <td>
                    <Link
                      to={all_routes.reviewDetails}
                      className="flex items-center gap-2.5 hover:underline"
                    >
                      <img
                        src="assets/img/avatar/avatar-07.jpg"
                        className="size-8 rounded-full"
                        alt="Aiko Tanaka, employee"
                      />
                      <span className="font-semibold">Aiko Tanaka</span>
                    </Link>
                  </td>
                  <td className="u-color-text-tertiary">Alex Turner</td>
                  <td className="u-color-text-tertiary">2026 Mid-Year</td>
                  <td className="u-color-text-tertiary">—</td>
                  <td>
                    <span className="badge-soft badge-warning">
                      در حال انجام
                    </span>
                  </td>
                  <td>
                    <Link
                      to={all_routes.reviewEdit}
                      className="header-icon-btn !size-8"
                      aria-label="ویرایش"
                    >
                      <i className="icon-edit text-[13px]" />
                    </Link>
                  </td>
                </tr>
                <tr>
                  <td>
                    <Link
                      to={all_routes.reviewDetails}
                      className="flex items-center gap-2.5 hover:underline"
                    >
                      <img
                        src="assets/img/avatar/avatar-20.jpg"
                        className="size-8 rounded-full"
                        alt="Ravi Chandran, employee"
                      />
                      <span className="font-semibold">Ravi Chandran</span>
                    </Link>
                  </td>
                  <td className="u-color-text-tertiary">Sofia Reyes</td>
                  <td className="u-color-text-tertiary">2026 Mid-Year</td>
                  <td>
                    <span className="inline-flex items-center gap-1 font-semibold">
                      <i className="icon-star text-[12px] u-color-color-warning-500" />
                      4.4
                    </span>
                  </td>
                  <td>
                    <span className="badge-soft badge-success">تکمیل‌شده</span>
                  </td>
                  <td>
                    <Link
                      to={all_routes.reviewDetails}
                      className="header-icon-btn !size-8"
                      aria-label="مشاهده"
                    >
                      <i className="icon-eye text-[13px]" />
                    </Link>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </main>
          <ScheduleReviewModal
        open={scheduleOpen}
        onClose={() => setScheduleOpen(false)}
      />
      <ReviewsFilterDrawer
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        filters={filters}
        resultCount={228}
      />
      <ImportModal
        open={importOpen}
        onClose={() => setImportOpen(false)}
        entity="Reviews"
      />
      <ExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        entity="Reviews"
      />
</>
  );
};

export default ReviewsList;
