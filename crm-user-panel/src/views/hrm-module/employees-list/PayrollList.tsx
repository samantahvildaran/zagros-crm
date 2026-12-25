import { useState } from "react";
import { useFilterDrawer } from "../../../components/filter-drawer/useFilterDrawer";
import PayrollFilterDrawer from "./payrollFilterDrawer";
import { PAYROLL_FILTERS } from "./payrollFilters";
import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";
import Select from "../../../components/select/Select";

const PayrollList = () => {
  const [filterOpen, setFilterOpen] = useState(false);
  const filters = useFilterDrawer(PAYROLL_FILTERS);

  return (
    <>
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display font-bold text-[19px]">حقوق و دستمزد</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              July 2026 pay cycle · 248 employees
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              to={all_routes.payrollImport}
              className="btn btn-outline !text-[12.5px]"
            >
              <i className="icon-upload text-[13px]" />
              ورود اطلاعات
            </Link>
            <Link
              to={all_routes.payrollExport}
              className="btn btn-outline !text-[12.5px]"
            >
              <i className="icon-download text-[13px]" />
              خروجی
            </Link>
            <Link
              to={all_routes.payrollRunAdd}
              className="btn btn-primary !text-[12.5px]"
            >
              <i className="icon-play text-[13px]" />
              Run Payroll
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="surface-card p-4">
            <p className="text-[11px] u-color-text-tertiary">Total Payout</p>
            <p className="text-[19px] font-bold mt-1">$1.82M</p>
            <div className="w-full h-1 rounded-full overflow-hidden mt-2.5 u-background-surface-sunken">
              <div className="h-full rounded-full u-width-100_background-color-primary-500" />
            </div>
          </div>
          <div className="surface-card p-4">
            <p className="text-[11px] u-color-text-tertiary">پردازش‌شده</p>
            <p className="text-[19px] font-bold mt-1 u-color-color-success-600">
              232
            </p>
            <div className="w-full h-1 rounded-full overflow-hidden mt-2.5 u-background-surface-sunken">
              <div className="h-full rounded-full u-width-94_background-color-success-500" />
            </div>
          </div>
          <div className="surface-card p-4">
            <p className="text-[11px] u-color-text-tertiary">در انتظار</p>
            <p className="text-[19px] font-bold mt-1 u-color-color-warning-600">
              16
            </p>
            <div className="w-full h-1 rounded-full overflow-hidden mt-2.5 u-background-surface-sunken">
              <div className="h-full rounded-full u-width-6_background-color-warning-500" />
            </div>
          </div>
          <div className="surface-card p-4">
            <p className="text-[11px] u-color-text-tertiary">تاریخ پرداخت</p>
            <p className="text-[19px] font-bold mt-1">Jul 31</p>
            <div className="w-full h-1 rounded-full overflow-hidden mt-2.5 u-background-surface-sunken">
              <div className="h-full rounded-full u-width-78_background-color-info-500" />
            </div>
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
              inputId="employeeslist_PayrollList_1"
              options={[
                { value: "All Departments", label: "All Departments" },
                { value: "Engineering", label: "Engineering" },
              ]}
              defaultValue="All Departments"
            />
            <Select
              inputId="employeeslist_PayrollList_2"
              options={[
                { value: "All Status", label: "All Status" },
                { value: "Processed", label: "Processed" },
                { value: "Pending", label: "Pending" },
              ]}
              defaultValue="All Status"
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
        <div
          id="payrollGridView"
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4"
        >
          <div className="surface-card !p-0 overflow-hidden">
            <div className="h-1 u-background-color-success-500" />
            <div className="p-4">
              <div className="flex items-start justify-between gap-2">
                <Link
                  to={all_routes.payslipDetails}
                  className="flex items-center gap-2.5 min-w-0 hover:underline"
                >
                  <img
                    src="assets/img/avatar/avatar-03.jpg"
                    className="size-10 rounded-full shrink-0"
                    alt="Jordan Blake avatar"
                  />
                  <span className="min-w-0">
                    <span className="block font-semibold text-[13.5px] truncate">
                      Jordan Blake
                    </span>
                    <span className="text-[11px] u-color-text-tertiary">
                      Engineering
                    </span>
                  </span>
                </Link>
                <span className="badge-soft badge-success shrink-0">
                  پردازش‌شده
                </span>
              </div>
              <div className="flex items-center flex-wrap gap-x-3 gap-y-1 mt-2.5 text-[11px] u-color-text-tertiary">
                <span className="flex items-center gap-1">
                  <i className="icon-hash text-[10px]" />
                  EMP-2041
                </span>
                <span className="flex items-center gap-1">
                  <i className="icon-clock text-[10px]" />
                  176h · 6h OT
                </span>
                <span className="flex items-center gap-1">
                  <i className="icon-credit-card text-[10px]" />
                  واریز مستقیم
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 mt-3 p-2.5 rounded-lg text-center u-background-surface-sunken">
                <div>
                  <p className="text-[13px] font-display font-bold leading-none">
                    $11,833
                  </p>
                  <p className="text-[10px] mt-1 u-color-text-tertiary">پایه</p>
                </div>
                <div>
                  <p className="text-[13px] font-display font-bold leading-none u-color-color-danger-600">
                    $2,940
                  </p>
                  <p className="text-[10px] mt-1 u-color-text-tertiary">
                    کسورات
                  </p>
                </div>
                <div>
                  <p className="text-[13px] font-display font-bold leading-none u-color-color-success-600">
                    $8,893
                  </p>
                  <p className="text-[10px] mt-1 u-color-text-tertiary">
                    Net Pay
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 mt-3.5">
                <Link
                  to={all_routes.payslipDetails}
                  className="btn btn-outline !text-[11.5px] !py-1.5 flex-1"
                >
                  <i className="icon-eye text-[12px]" />
                  Payslip
                </Link>
                <Link
                  to={all_routes.payslipEdit}
                  className="header-icon-btn !size-8"
                  aria-label="ویرایش"
                >
                  <i className="icon-edit text-[13px]" />
                </Link>
              </div>
            </div>
          </div>
          <div className="surface-card !p-0 overflow-hidden">
            <div className="h-1 u-background-color-warning-500" />
            <div className="p-4">
              <div className="flex items-start justify-between gap-2">
                <Link
                  to={all_routes.payslipDetails}
                  className="flex items-center gap-2.5 min-w-0 hover:underline"
                >
                  <img
                    src="assets/img/avatar/avatar-16.jpg"
                    className="size-10 rounded-full shrink-0"
                    alt="Priya Nair avatar"
                  />
                  <span className="min-w-0">
                    <span className="block font-semibold text-[13.5px] truncate">
                      Priya Nair
                    </span>
                    <span className="text-[11px] u-color-text-tertiary">
                      بازاریابی
                    </span>
                  </span>
                </Link>
                <span className="badge-soft badge-warning shrink-0">
                  در انتظار
                </span>
              </div>
              <div className="flex items-center flex-wrap gap-x-3 gap-y-1 mt-2.5 text-[11px] u-color-text-tertiary">
                <span className="flex items-center gap-1">
                  <i className="icon-hash text-[10px]" />
                  EMP-2058
                </span>
                <span className="flex items-center gap-1">
                  <i className="icon-clock text-[10px]" />
                  168h
                </span>
                <span className="flex items-center gap-1">
                  <i className="icon-credit-card text-[10px]" />
                  واریز مستقیم
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 mt-3 p-2.5 rounded-lg text-center u-background-surface-sunken">
                <div>
                  <p className="text-[13px] font-display font-bold leading-none">
                    $9,500
                  </p>
                  <p className="text-[10px] mt-1 u-color-text-tertiary">پایه</p>
                </div>
                <div>
                  <p className="text-[13px] font-display font-bold leading-none u-color-color-danger-600">
                    $2,180
                  </p>
                  <p className="text-[10px] mt-1 u-color-text-tertiary">
                    کسورات
                  </p>
                </div>
                <div>
                  <p className="text-[13px] font-display font-bold leading-none u-color-color-success-600">
                    $7,320
                  </p>
                  <p className="text-[10px] mt-1 u-color-text-tertiary">
                    Net Pay
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 mt-3.5">
                <Link
                  to={all_routes.payslipDetails}
                  className="btn btn-outline !text-[11.5px] !py-1.5 flex-1"
                >
                  <i className="icon-eye text-[12px]" />
                  Payslip
                </Link>
                <Link
                  to={all_routes.payslipEdit}
                  className="header-icon-btn !size-8"
                  aria-label="ویرایش"
                >
                  <i className="icon-edit text-[13px]" />
                </Link>
              </div>
            </div>
          </div>
          <div className="surface-card !p-0 overflow-hidden">
            <div className="h-1 u-background-color-success-500" />
            <div className="p-4">
              <div className="flex items-start justify-between gap-2">
                <Link
                  to={all_routes.payslipDetails}
                  className="flex items-center gap-2.5 min-w-0 hover:underline"
                >
                  <img
                    src="assets/img/avatar/avatar-05.jpg"
                    className="size-10 rounded-full shrink-0"
                    alt="Marcus Lee avatar"
                  />
                  <span className="min-w-0">
                    <span className="block font-semibold text-[13.5px] truncate">
                      Marcus Lee
                    </span>
                    <span className="text-[11px] u-color-text-tertiary">
                      فروش
                    </span>
                  </span>
                </Link>
                <span className="badge-soft badge-success shrink-0">
                  پردازش‌شده
                </span>
              </div>
              <div className="flex items-center flex-wrap gap-x-3 gap-y-1 mt-2.5 text-[11px] u-color-text-tertiary">
                <span className="flex items-center gap-1">
                  <i className="icon-hash text-[10px]" />
                  EMP-1974
                </span>
                <span className="flex items-center gap-1">
                  <i className="icon-clock text-[10px]" />
                  168h
                </span>
                <span className="flex items-center gap-1">
                  <i className="icon-gift text-[10px]" />
                  $500 commission
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 mt-3 p-2.5 rounded-lg text-center u-background-surface-sunken">
                <div>
                  <p className="text-[13px] font-display font-bold leading-none">
                    $8,200
                  </p>
                  <p className="text-[10px] mt-1 u-color-text-tertiary">پایه</p>
                </div>
                <div>
                  <p className="text-[13px] font-display font-bold leading-none u-color-color-danger-600">
                    $1,890
                  </p>
                  <p className="text-[10px] mt-1 u-color-text-tertiary">
                    کسورات
                  </p>
                </div>
                <div>
                  <p className="text-[13px] font-display font-bold leading-none u-color-color-success-600">
                    $6,310
                  </p>
                  <p className="text-[10px] mt-1 u-color-text-tertiary">
                    Net Pay
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 mt-3.5">
                <Link
                  to={all_routes.payslipDetails}
                  className="btn btn-outline !text-[11.5px] !py-1.5 flex-1"
                >
                  <i className="icon-eye text-[12px]" />
                  Payslip
                </Link>
                <Link
                  to={all_routes.payslipEdit}
                  className="header-icon-btn !size-8"
                  aria-label="ویرایش"
                >
                  <i className="icon-edit text-[13px]" />
                </Link>
              </div>
            </div>
          </div>
          <div className="surface-card !p-0 overflow-hidden">
            <div className="h-1 u-background-color-success-500" />
            <div className="p-4">
              <div className="flex items-start justify-between gap-2">
                <Link
                  to={all_routes.payslipDetails}
                  className="flex items-center gap-2.5 min-w-0 hover:underline"
                >
                  <img
                    src="assets/img/avatar/avatar-08.jpg"
                    className="size-10 rounded-full shrink-0"
                    alt="Ahmed Hassan avatar"
                  />
                  <span className="min-w-0">
                    <span className="block font-semibold text-[13.5px] truncate">
                      Ahmed Hassan
                    </span>
                    <span className="text-[11px] u-color-text-tertiary">
                      عملیات
                    </span>
                  </span>
                </Link>
                <span className="badge-soft badge-success shrink-0">
                  پردازش‌شده
                </span>
              </div>
              <div className="flex items-center flex-wrap gap-x-3 gap-y-1 mt-2.5 text-[11px] u-color-text-tertiary">
                <span className="flex items-center gap-1">
                  <i className="icon-hash text-[10px]" />
                  EMP-2103
                </span>
                <span className="flex items-center gap-1">
                  <i className="icon-clock text-[10px]" />
                  172h · 4h OT
                </span>
                <span className="flex items-center gap-1">
                  <i className="icon-credit-card text-[10px]" />
                  واریز مستقیم
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 mt-3 p-2.5 rounded-lg text-center u-background-surface-sunken">
                <div>
                  <p className="text-[13px] font-display font-bold leading-none">
                    $10,400
                  </p>
                  <p className="text-[10px] mt-1 u-color-text-tertiary">پایه</p>
                </div>
                <div>
                  <p className="text-[13px] font-display font-bold leading-none u-color-color-danger-600">
                    $2,510
                  </p>
                  <p className="text-[10px] mt-1 u-color-text-tertiary">
                    کسورات
                  </p>
                </div>
                <div>
                  <p className="text-[13px] font-display font-bold leading-none u-color-color-success-600">
                    $7,890
                  </p>
                  <p className="text-[10px] mt-1 u-color-text-tertiary">
                    Net Pay
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 mt-3.5">
                <Link
                  to={all_routes.payslipDetails}
                  className="btn btn-outline !text-[11.5px] !py-1.5 flex-1"
                >
                  <i className="icon-eye text-[12px]" />
                  Payslip
                </Link>
                <Link
                  to={all_routes.payslipEdit}
                  className="header-icon-btn !size-8"
                  aria-label="ویرایش"
                >
                  <i className="icon-edit text-[13px]" />
                </Link>
              </div>
            </div>
          </div>
          <div className="surface-card !p-0 overflow-hidden">
            <div className="h-1 u-background-color-danger-500" />
            <div className="p-4">
              <div className="flex items-start justify-between gap-2">
                <Link
                  to={all_routes.payslipDetails}
                  className="flex items-center gap-2.5 min-w-0 hover:underline"
                >
                  <img
                    src="assets/img/avatar/avatar-11.jpg"
                    className="size-10 rounded-full shrink-0"
                    alt="Elena Petrova avatar"
                  />
                  <span className="min-w-0">
                    <span className="block font-semibold text-[13.5px] truncate">
                      Elena Petrova
                    </span>
                    <span className="text-[11px] u-color-text-tertiary">
                      HR
                    </span>
                  </span>
                </Link>
                <span className="badge-soft badge-danger shrink-0">ناموفق</span>
              </div>
              <div className="flex items-center flex-wrap gap-x-3 gap-y-1 mt-2.5 text-[11px] u-color-text-tertiary">
                <span className="flex items-center gap-1">
                  <i className="icon-hash text-[10px]" />
                  EMP-1852
                </span>
                <span className="flex items-center gap-1">
                  <i className="icon-clock text-[10px]" />
                  160h
                </span>
                <span className="flex items-center gap-1 u-color-color-danger-600">
                  <i className="icon-alert-triangle text-[10px]" />
                  Bank details invalid
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 mt-3 p-2.5 rounded-lg text-center u-background-surface-sunken">
                <div>
                  <p className="text-[13px] font-display font-bold leading-none">
                    $7,650
                  </p>
                  <p className="text-[10px] mt-1 u-color-text-tertiary">پایه</p>
                </div>
                <div>
                  <p className="text-[13px] font-display font-bold leading-none u-color-color-danger-600">
                    $1,720
                  </p>
                  <p className="text-[10px] mt-1 u-color-text-tertiary">
                    کسورات
                  </p>
                </div>
                <div>
                  <p className="text-[13px] font-display font-bold leading-none u-color-color-success-600">
                    $5,930
                  </p>
                  <p className="text-[10px] mt-1 u-color-text-tertiary">
                    Net Pay
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 mt-3.5">
                <Link
                  to={all_routes.payslipDetails}
                  className="btn btn-outline !text-[11.5px] !py-1.5 flex-1"
                >
                  <i className="icon-eye text-[12px]" />
                  Payslip
                </Link>
                <Link
                  to={all_routes.payslipEdit}
                  className="header-icon-btn !size-8"
                  aria-label="ویرایش"
                >
                  <i className="icon-edit text-[13px]" />
                </Link>
              </div>
            </div>
          </div>
          <div className="surface-card !p-0 overflow-hidden">
            <div className="h-1 u-background-color-success-500" />
            <div className="p-4">
              <div className="flex items-start justify-between gap-2">
                <Link
                  to={all_routes.payslipDetails}
                  className="flex items-center gap-2.5 min-w-0 hover:underline"
                >
                  <img
                    src="assets/img/avatar/avatar-19.jpg"
                    className="size-10 rounded-full shrink-0"
                    alt="David Okafor avatar"
                  />
                  <span className="min-w-0">
                    <span className="block font-semibold text-[13.5px] truncate">
                      David Okafor
                    </span>
                    <span className="text-[11px] u-color-text-tertiary">
                      Engineering
                    </span>
                  </span>
                </Link>
                <span className="badge-soft badge-success shrink-0">
                  پردازش‌شده
                </span>
              </div>
              <div className="flex items-center flex-wrap gap-x-3 gap-y-1 mt-2.5 text-[11px] u-color-text-tertiary">
                <span className="flex items-center gap-1">
                  <i className="icon-hash text-[10px]" />
                  EMP-2189
                </span>
                <span className="flex items-center gap-1">
                  <i className="icon-clock text-[10px]" />
                  176h · 8h OT
                </span>
                <span className="flex items-center gap-1">
                  <i className="icon-credit-card text-[10px]" />
                  واریز مستقیم
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 mt-3 p-2.5 rounded-lg text-center u-background-surface-sunken">
                <div>
                  <p className="text-[13px] font-display font-bold leading-none">
                    $12,100
                  </p>
                  <p className="text-[10px] mt-1 u-color-text-tertiary">پایه</p>
                </div>
                <div>
                  <p className="text-[13px] font-display font-bold leading-none u-color-color-danger-600">
                    $3,205
                  </p>
                  <p className="text-[10px] mt-1 u-color-text-tertiary">
                    کسورات
                  </p>
                </div>
                <div>
                  <p className="text-[13px] font-display font-bold leading-none u-color-color-success-600">
                    $8,895
                  </p>
                  <p className="text-[10px] mt-1 u-color-text-tertiary">
                    Net Pay
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 mt-3.5">
                <Link
                  to={all_routes.payslipDetails}
                  className="btn btn-outline !text-[11.5px] !py-1.5 flex-1"
                >
                  <i className="icon-eye text-[12px]" />
                  Payslip
                </Link>
                <Link
                  to={all_routes.payslipEdit}
                  className="header-icon-btn !size-8"
                  aria-label="ویرایش"
                >
                  <i className="icon-edit text-[13px]" />
                </Link>
              </div>
            </div>
          </div>
          <div className="surface-card !p-0 overflow-hidden">
            <div className="h-1 u-background-color-warning-500" />
            <div className="p-4">
              <div className="flex items-start justify-between gap-2">
                <Link
                  to={all_routes.payslipDetails}
                  className="flex items-center gap-2.5 min-w-0 hover:underline"
                >
                  <img
                    src="assets/img/avatar/avatar-02.jpg"
                    className="size-10 rounded-full shrink-0"
                    alt="Sofia Martinez avatar"
                  />
                  <span className="min-w-0">
                    <span className="block font-semibold text-[13.5px] truncate">
                      Sofia Martinez
                    </span>
                    <span className="text-[11px] u-color-text-tertiary">
                      فروش
                    </span>
                  </span>
                </Link>
                <span className="badge-soft badge-warning shrink-0">
                  در انتظار
                </span>
              </div>
              <div className="flex items-center flex-wrap gap-x-3 gap-y-1 mt-2.5 text-[11px] u-color-text-tertiary">
                <span className="flex items-center gap-1">
                  <i className="icon-hash text-[10px]" />
                  EMP-2214
                </span>
                <span className="flex items-center gap-1">
                  <i className="icon-clock text-[10px]" />
                  168h
                </span>
                <span className="flex items-center gap-1">
                  <i className="icon-gift text-[10px]" />
                  $350 commission
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 mt-3 p-2.5 rounded-lg text-center u-background-surface-sunken">
                <div>
                  <p className="text-[13px] font-display font-bold leading-none">
                    $9,050
                  </p>
                  <p className="text-[10px] mt-1 u-color-text-tertiary">پایه</p>
                </div>
                <div>
                  <p className="text-[13px] font-display font-bold leading-none u-color-color-danger-600">
                    $2,040
                  </p>
                  <p className="text-[10px] mt-1 u-color-text-tertiary">
                    کسورات
                  </p>
                </div>
                <div>
                  <p className="text-[13px] font-display font-bold leading-none u-color-color-success-600">
                    $7,010
                  </p>
                  <p className="text-[10px] mt-1 u-color-text-tertiary">
                    Net Pay
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 mt-3.5">
                <Link
                  to={all_routes.payslipDetails}
                  className="btn btn-outline !text-[11.5px] !py-1.5 flex-1"
                >
                  <i className="icon-eye text-[12px]" />
                  Payslip
                </Link>
                <Link
                  to={all_routes.payslipEdit}
                  className="header-icon-btn !size-8"
                  aria-label="ویرایش"
                >
                  <i className="icon-edit text-[13px]" />
                </Link>
              </div>
            </div>
          </div>
          <div className="surface-card !p-0 overflow-hidden">
            <div className="h-1 u-background-color-success-500" />
            <div className="p-4">
              <div className="flex items-start justify-between gap-2">
                <Link
                  to={all_routes.payslipDetails}
                  className="flex items-center gap-2.5 min-w-0 hover:underline"
                >
                  <img
                    src="assets/img/avatar/avatar-14.jpg"
                    className="size-10 rounded-full shrink-0"
                    alt="James Whitfield avatar"
                  />
                  <span className="min-w-0">
                    <span className="block font-semibold text-[13.5px] truncate">
                      James Whitfield
                    </span>
                    <span className="text-[11px] u-color-text-tertiary">
                      عملیات
                    </span>
                  </span>
                </Link>
                <span className="badge-soft badge-success shrink-0">
                  پردازش‌شده
                </span>
              </div>
              <div className="flex items-center flex-wrap gap-x-3 gap-y-1 mt-2.5 text-[11px] u-color-text-tertiary">
                <span className="flex items-center gap-1">
                  <i className="icon-hash text-[10px]" />
                  EMP-1730
                </span>
                <span className="flex items-center gap-1">
                  <i className="icon-clock text-[10px]" />
                  176h · 10h OT
                </span>
                <span className="flex items-center gap-1">
                  <i className="icon-credit-card text-[10px]" />
                  واریز مستقیم
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 mt-3 p-2.5 rounded-lg text-center u-background-surface-sunken">
                <div>
                  <p className="text-[13px] font-display font-bold leading-none">
                    $13,400
                  </p>
                  <p className="text-[10px] mt-1 u-color-text-tertiary">پایه</p>
                </div>
                <div>
                  <p className="text-[13px] font-display font-bold leading-none u-color-color-danger-600">
                    $3,610
                  </p>
                  <p className="text-[10px] mt-1 u-color-text-tertiary">
                    کسورات
                  </p>
                </div>
                <div>
                  <p className="text-[13px] font-display font-bold leading-none u-color-color-success-600">
                    $9,790
                  </p>
                  <p className="text-[10px] mt-1 u-color-text-tertiary">
                    Net Pay
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 mt-3.5">
                <Link
                  to={all_routes.payslipDetails}
                  className="btn btn-outline !text-[11.5px] !py-1.5 flex-1"
                >
                  <i className="icon-eye text-[12px]" />
                  Payslip
                </Link>
                <Link
                  to={all_routes.payslipEdit}
                  className="header-icon-btn !size-8"
                  aria-label="ویرایش"
                >
                  <i className="icon-edit text-[13px]" />
                </Link>
              </div>
            </div>
          </div>
          <div className="surface-card !p-0 overflow-hidden">
            <div className="h-1 u-background-color-warning-500" />
            <div className="p-4">
              <div className="flex items-start justify-between gap-2">
                <Link
                  to={all_routes.payslipDetails}
                  className="flex items-center gap-2.5 min-w-0 hover:underline"
                >
                  <img
                    src="assets/img/avatar/avatar-07.jpg"
                    className="size-10 rounded-full shrink-0"
                    alt="Aiko Tanaka avatar"
                  />
                  <span className="min-w-0">
                    <span className="block font-semibold text-[13.5px] truncate">
                      Aiko Tanaka
                    </span>
                    <span className="text-[11px] u-color-text-tertiary">
                      بازاریابی
                    </span>
                  </span>
                </Link>
                <span className="badge-soft badge-warning shrink-0">
                  در انتظار
                </span>
              </div>
              <div className="flex items-center flex-wrap gap-x-3 gap-y-1 mt-2.5 text-[11px] u-color-text-tertiary">
                <span className="flex items-center gap-1">
                  <i className="icon-hash text-[10px]" />
                  EMP-2077
                </span>
                <span className="flex items-center gap-1">
                  <i className="icon-clock text-[10px]" />
                  168h
                </span>
                <span className="flex items-center gap-1">
                  <i className="icon-credit-card text-[10px]" />
                  واریز مستقیم
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 mt-3 p-2.5 rounded-lg text-center u-background-surface-sunken">
                <div>
                  <p className="text-[13px] font-display font-bold leading-none">
                    $8,700
                  </p>
                  <p className="text-[10px] mt-1 u-color-text-tertiary">پایه</p>
                </div>
                <div>
                  <p className="text-[13px] font-display font-bold leading-none u-color-color-danger-600">
                    $1,995
                  </p>
                  <p className="text-[10px] mt-1 u-color-text-tertiary">
                    کسورات
                  </p>
                </div>
                <div>
                  <p className="text-[13px] font-display font-bold leading-none u-color-color-success-600">
                    $6,705
                  </p>
                  <p className="text-[10px] mt-1 u-color-text-tertiary">
                    Net Pay
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 mt-3.5">
                <Link
                  to={all_routes.payslipDetails}
                  className="btn btn-outline !text-[11.5px] !py-1.5 flex-1"
                >
                  <i className="icon-eye text-[12px]" />
                  Payslip
                </Link>
                <Link
                  to={all_routes.payslipEdit}
                  className="header-icon-btn !size-8"
                  aria-label="ویرایش"
                >
                  <i className="icon-edit text-[13px]" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
          <PayrollFilterDrawer
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        filters={filters}
        resultCount={248}
      />
</>
  );
};

export default PayrollList;
