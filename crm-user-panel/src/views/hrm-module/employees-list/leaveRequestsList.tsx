import { useState } from "react";
import ImageWithBasePath from "../../../components/image-with-base-path";
import SuccessModal from "../../../components/modal/SuccessModal";
import type { SuccessNotice } from "../../../components/modal/SuccessModal";
import { useFilterDrawer } from "../../../components/filter-drawer/useFilterDrawer";
import { LeaveActionModal, LeaveFilterDrawer } from "./leaveRequestsModal";
import type { LeaveAction } from "./leaveRequestsModal";
import { LEAVE_FILTERS } from "./leaveRequestsFilters";
import {
  LEAVE_STATUS_BADGE,
  STATUS_TABS,
  leaveRequests,
} from "./leaveRequestsData";
import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";
const LeaveRequestsList = () => {
  const [statusTab, setStatusTab] =
    useState<(typeof STATUS_TABS)[number]>("Pending");
  const [requests, setRequests] = useState(leaveRequests);
  const [action, setAction] = useState<LeaveAction | null>(null);
  const [notice, setNotice] = useState<SuccessNotice | null>(null);
  const [filterOpen, setFilterOpen] = useState(false);
  const filters = useFilterDrawer(LEAVE_FILTERS);

  const visibleRequests =
    statusTab === "All"
      ? requests
      : requests.filter((request) => request.status === statusTab);

  const resolve = ({ approve, name }: LeaveAction) => {
    setAction(null);
    setRequests((current) =>
      current.map((request) =>
        request.name === name
          ? { ...request, status: approve ? "Approved" : "Rejected" }
          : request,
      ),
    );
    setNotice({
      title: approve ? "Leave approved" : "Leave rejected",
      message: `${name}'s leave request has been ${
        approve ? "approved" : "rejected"
      }.`,
    });
  };

  return (
    <>
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display font-bold text-[19px]">
              درخواست‌های مرخصی
            </h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              12 pending approvals
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              to={all_routes.leaveCalendar}
              className="btn btn-outline !text-[12.5px]"
            >
              <i className="icon-calendar-days text-[13px]" />
              Team Calendar
            </Link>
            <Link
              to={all_routes.leaveBalance}
              className="btn btn-outline !text-[12.5px]"
            >
              <i className="icon-piggy-bank text-[13px]" />
              مانده مرخصی
            </Link>
            <Link
              to={all_routes.leaveRequestAdd}
              className="btn btn-primary !text-[12.5px]"
            >
              <i className="icon-plus text-[13px]" />
              Apply for Leave
            </Link>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-1.5 overflow-x-auto scroll-thin pb-1">
            {STATUS_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                className={`status-tab shrink-0 px-3.5 py-2 text-[12px] font-semibold ${
                  statusTab === tab
                    ? "is-active rounded-[5px] bg-[var(--color-primary-600)] text-[#fff]"
                    : "u-border-radius-5px_background-surface-sunken_color-text-terti"
                }`}
                onClick={() => setStatusTab(tab)}
              >
                {tab === "Pending" ? "Pending (12)" : tab}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="btn btn-outline !text-[12.5px]"
            onClick={() => setFilterOpen(true)}
          >
            <i className="icon-sliders-horizontal text-[13px]" />
            فیلترها
            <span className="badge-soft badge-primary !text-[10px] !py-0 !px-1.5">
              {filters.appliedCount || filters.chips.length}
            </span>
          </button>
        </div>
        <div className="surface-card !p-0 overflow-hidden">
          <div className="overflow-x-auto scroll-thin">
            <table className="data-table w-full min-w-[900px]">
              <thead>
                <tr>
                  <th scope="col">Employee</th>
                  <th scope="col">نوع مرخصی</th>
                  <th scope="col">تاریخ‌ها</th>
                  <th scope="col">Days</th>
                  <th scope="col">وضعیت</th>
                  <th className="w-32" scope="col" />
                </tr>
              </thead>
              <tbody>
                {visibleRequests.map((request) => (
                  <tr key={request.name}>
                    <td>
                      <Link
                        to={all_routes.leaveRequestDetails}
                        className="flex items-center gap-2.5 hover:underline"
                      >
                        <ImageWithBasePath
                          src={request.avatar}
                          className="size-8 rounded-full"
                          alt={`${request.name} profile photo`}
                        />
                        <span className="font-semibold">{request.name}</span>
                      </Link>
                    </td>
                    <td>
                      <span className="inline-flex items-center gap-1.5 u-color-text-tertiary">
                        <i className={`${request.icon} text-[12px]`} />
                        {request.type}
                      </span>
                    </td>
                    <td className="u-color-text-tertiary">{request.dates}</td>
                    <td className="u-color-text-tertiary">{request.days}</td>
                    <td>
                      <span
                        className={`badge-soft ${LEAVE_STATUS_BADGE[request.status]}`}
                      >
                        {request.status}
                      </span>
                    </td>
                    <td>
                      {request.status === "Pending" ? (
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            className="icon-chip is-success size-8"
                            onClick={() =>
                              setAction({ approve: true, name: request.name })
                            }
                            aria-label="Confirm"
                          >
                            <i className="icon-check text-[13px]" />
                          </button>
                          <button
                            type="button"
                            className="icon-chip is-danger size-8"
                            onClick={() =>
                              setAction({ approve: false, name: request.name })
                            }
                            aria-label="بستن"
                          >
                            <i className="icon-x text-[13px]" />
                          </button>
                        </div>
                      ) : (
                        <Link
                          to={all_routes.leaveRequestDetails}
                          className="header-icon-btn !size-8"
                          aria-label="مشاهده"
                        >
                          <i className="icon-eye text-[13px]" />
                        </Link>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
      <LeaveFilterDrawer
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        filters={filters}
        resultCount={12}
      />
      <LeaveActionModal
        action={action}
        onClose={() => setAction(null)}
        onConfirm={resolve}
      />
      <SuccessModal notice={notice} onClose={() => setNotice(null)} />
    </>
  );
};

export default LeaveRequestsList;
