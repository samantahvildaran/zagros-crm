import { Link } from "react-router-dom";
import ImageWithBasePath from "../../../components/image-with-base-path";
import { all_routes } from "../../../routes/all_routes";

const ReservationTimeline = () => {
  return (
   <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
  {/* ============ Hero ============ */}
  <div className="surface-card !p-0 overflow-hidden relative animate-rise-in">
    <span className="absolute -top-20 -end-14 size-56 rounded-full pointer-events-none bg-[var(--color-primary-500)] opacity-[.14] blur-[56px]" />
    <span className="absolute -bottom-16 -start-8 size-44 rounded-full pointer-events-none bg-[var(--color-accent-500)] opacity-[.12] blur-[48px]" />
    <div className="relative flex flex-wrap items-start justify-between gap-4 p-5 lg:p-6">
      <div className="flex items-center gap-3.5">
        <span className="grid place-items-center size-12 rounded-2xl shrink-0 bg-[linear-gradient(135deg,var(--color-primary-500),var(--color-primary-700))]">
          <i className="icon-calendar-check text-[20px] leading-none u-color-fff" />
        </span>
        <div>
          <h1 className="font-display font-bold text-[19px]">
            Reservation Timeline
          </h1>
          <p className="text-[12px] mt-1 u-color-text-tertiary">
            Friday, July 31, 2026 · Live activity across all rooms
          </p>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Link
          to={all_routes.guestAllocation}
          className="btn btn-primary !text-[12.5px]"
        >
          <i className="icon-plus text-[13px]" />
          رزرو جدید
        </Link>
      </div>
    </div>
    <div className="relative grid grid-cols-2 lg:grid-cols-6">
      <div className="relative p-4 lg:p-5 border-t u-border-color-border-subtle lg:border-e last:lg:border-e-0 group">
        <span className="absolute inset-x-0 top-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform origin-center u-background-color-primary-600" />
        <span className="grid place-items-center size-8 rounded-lg mb-2 u-background-color-primary-50_color-color-primary-600">
          <i className="icon-book-open-check text-[14px] leading-none" />
        </span>
        <p className="text-[17px] font-display font-bold leading-none">142</p>
        <p className="text-[11px] mt-1.5 u-color-text-tertiary">
          Active Reservations
        </p>
      </div>
      <div className="relative p-4 lg:p-5 border-t u-border-color-border-subtle lg:border-e last:lg:border-e-0 group">
        <span className="absolute inset-x-0 top-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform origin-center u-background-color-success-600" />
        <span className="grid place-items-center size-8 rounded-lg mb-2 u-background-color-success-50_color-color-success-600">
          <i className="icon-log-in text-[14px] leading-none" />
        </span>
        <p className="text-[17px] font-display font-bold leading-none u-color-color-success-600">
          18
        </p>
        <p className="text-[11px] mt-1.5 u-color-text-tertiary">
          Check-ins Today
        </p>
      </div>
      <div className="relative p-4 lg:p-5 border-t u-border-color-border-subtle lg:border-e last:lg:border-e-0 group">
        <span className="absolute inset-x-0 top-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform origin-center u-background-color-info-600" />
        <span className="grid place-items-center size-8 rounded-lg mb-2 u-background-color-info-50_color-color-info-600">
          <i className="icon-log-out text-[14px] leading-none" />
        </span>
        <p className="text-[17px] font-display font-bold leading-none">11</p>
        <p className="text-[11px] mt-1.5 u-color-text-tertiary">
          Check-outs Today
        </p>
      </div>
      <div className="relative p-4 lg:p-5 border-t u-border-color-border-subtle lg:border-e last:lg:border-e-0 group">
        <span className="absolute inset-x-0 top-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform origin-center u-background-color-danger-600" />
        <span className="grid place-items-center size-8 rounded-lg mb-2 u-background-color-danger-50_color-color-danger-600">
          <i className="icon-alert-triangle text-[14px] leading-none" />
        </span>
        <p className="text-[17px] font-display font-bold leading-none u-color-color-danger-600">
          3
        </p>
        <p className="text-[11px] mt-1.5 u-color-text-tertiary">
          Pending Confirmation
        </p>
      </div>
      <div className="relative p-4 lg:p-5 border-t u-border-color-border-subtle lg:border-e last:lg:border-e-0 group">
        <span className="absolute inset-x-0 top-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform origin-center u-background-color-primary-600" />
        <span className="grid place-items-center size-8 rounded-lg mb-2 u-background-color-primary-50_color-color-primary-600">
          <i className="icon-percent text-[14px] leading-none" />
        </span>
        <p className="text-[17px] font-display font-bold leading-none u-color-color-primary-600">
          87%
        </p>
        <p className="text-[11px] mt-1.5 u-color-text-tertiary">اشغال</p>
      </div>
      <div className="relative p-4 lg:p-5 border-t u-border-color-border-subtle group">
        <span className="absolute inset-x-0 top-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform origin-center u-background-color-success-600" />
        <span className="grid place-items-center size-8 rounded-lg mb-2 u-background-color-success-50_color-color-success-600">
          <i className="icon-dollar-sign text-[14px] leading-none" />
        </span>
        <p className="text-[17px] font-display font-bold leading-none u-color-color-success-600">
          $18.4K
        </p>
        <p className="text-[11px] mt-1.5 u-color-text-tertiary">
          درآمد امروز
        </p>
      </div>
    </div>
  </div>
  <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
    <div className="xl:col-span-8 space-y-4">
      {/* ============ Timeline ============ */}
      <div className="surface-card !p-0 overflow-hidden">
        <h2 className="font-display font-bold text-[14px] p-5 pb-3.5">
          Activity Timeline
        </h2>
        <div className="divide-y divide-[var(--border-subtle)]">
          <div className="flex items-start gap-3 px-5 py-3">
            <span className="relative shrink-0">
              <ImageWithBasePath
                src="assets/img/avatar/avatar-11.jpg"
                className="size-9 rounded-full object-cover"
                alt="Renee Foster guest photo"
              />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[12.5px] font-semibold truncate">
                  Renee Foster checked in — Room 204
                </p>
                <span className="text-[10.5px] shrink-0 u-color-text-tertiary">
                  2:15 PM
                </span>
              </div>
              <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                Deluxe King · 3 nights · Front desk: Owen Ng
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 px-5 py-3">
            <span className="relative shrink-0">
              <ImageWithBasePath
                src="assets/img/avatar/avatar-05.jpg"
                className="size-9 rounded-full object-cover"
                alt="Marcus Lee guest photo"
              />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[12.5px] font-semibold truncate">
                  New reservation — Marcus Lee, Room 512
                </p>
                <span className="text-[10.5px] shrink-0 u-color-text-tertiary">
                  9:40 AM
                </span>
              </div>
              <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                Executive Suite · Aug 2 – 5 · Booked via website
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 px-5 py-3">
            <span className="relative shrink-0">
              <ImageWithBasePath
                src="assets/img/avatar/avatar-08.jpg"
                className="size-9 rounded-full object-cover"
                alt="Ahmed Hassan guest photo"
              />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[12.5px] font-semibold truncate">
                  Ahmed Hassan checked out — Room 118
                </p>
                <span className="text-[10.5px] shrink-0 u-color-text-tertiary">
                  دیروز
                </span>
              </div>
              <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                Standard Twin · Invoice #INV-3421 settled
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 px-5 py-3">
            <span className="relative shrink-0">
              <ImageWithBasePath
                src="assets/img/avatar/avatar-03.jpg"
                className="size-9 rounded-full object-cover"
                alt="Priya Sharma guest photo"
              />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[12.5px] font-semibold truncate">
                  Priya Sharma modified reservation — Room 305
                </p>
                <span className="text-[10.5px] shrink-0 u-color-text-tertiary">
                  دیروز
                </span>
              </div>
              <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                Extended stay by 2 nights · Ocean View Queen
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 px-5 py-3">
            <span className="relative shrink-0">
              <ImageWithBasePath
                src="assets/img/avatar/avatar-15.jpg"
                className="size-9 rounded-full object-cover"
                alt="James Miller guest photo"
              />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[12.5px] font-semibold truncate">
                  Cancellation — James Miller, Room 410
                </p>
                <span className="text-[10.5px] shrink-0 u-color-text-tertiary">
                  2 days ago
                </span>
              </div>
              <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                Family Suite · Refund processed $360.00
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 px-5 py-3">
            <span className="relative shrink-0">
              <ImageWithBasePath
                src="assets/img/avatar/avatar-21.jpg"
                className="size-9 rounded-full object-cover"
                alt="Linda Park guest photo"
              />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[12.5px] font-semibold truncate">
                  Linda Park checked in — Room 601
                </p>
                <span className="text-[10.5px] shrink-0 u-color-text-tertiary">
                  2 days ago
                </span>
              </div>
              <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                Penthouse Loft · 5 nights · VIP guest
              </p>
            </div>
          </div>
        </div>
        <div className="p-5 pt-3.5">
          <button
            type="button"
            className="btn btn-outline !text-[12px] w-full justify-center"
          >
            <i className="icon-refresh-cw text-[11px]" />
            Load Earlier Activity
          </button>
        </div>
      </div>
    </div>
    {/* ============ Sidebar ============ */}
    <div className="xl:col-span-4 space-y-4">
      {/* ============ Room Type Breakdown ============ */}
      <div className="surface-card p-5">
        <h2 className="flex items-center gap-1.5 font-display font-bold text-[13px] mb-3.5">
          <i className="icon-bed-double text-[12px] u-color-text-tertiary" />
          Occupancy by Room Type
        </h2>
        <div className="space-y-3">
          <div className="flex items-center gap-2.5">
            <span className="icon-chip is-info size-7 shrink-0">
              <i className="icon-bed text-[12px] leading-none" />
            </span>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[12.5px]">Deluxe King</span>
                <span className="text-[12px] font-semibold">84%</span>
              </div>
              <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                <div className="h-full rounded-full w-[84%] bg-[var(--color-info-500)]" />
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="icon-chip is-success size-7 shrink-0">
              <i className="icon-sofa text-[12px] leading-none" />
            </span>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[12.5px]">Executive Suite</span>
                <span className="text-[12px] font-semibold">76%</span>
              </div>
              <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                <div className="h-full rounded-full w-[76%] bg-[var(--color-success-500)]" />
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="icon-chip is-accent size-7 shrink-0">
              <i className="icon-crown text-[12px] leading-none" />
            </span>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[12.5px]">Penthouse Loft</span>
                <span className="text-[12px] font-semibold">60%</span>
              </div>
              <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                <div className="h-full rounded-full w-[60%] bg-[var(--color-accent-500)]" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="surface-card !p-0 overflow-hidden">
        <div className="flex items-center justify-between p-5 pb-3.5">
          <h2 className="font-display font-bold text-[14px]">
            Upcoming Check-ins
          </h2>
          <span className="badge-soft badge-success !text-[10px]">3 today</span>
        </div>
        <div className="divide-y divide-[var(--border-subtle)]">
          <div className="flex items-center gap-3 px-5 py-2.5">
            <ImageWithBasePath
              src="assets/img/avatar/avatar-06.jpg"
              className="size-9 rounded-full shrink-0 ring-2 ring-[var(--surface-raised)]"
              alt="Owen Ng guest photo"
            />
            <div className="flex-1 min-w-0">
              <p className="text-[12.5px] font-semibold truncate">Owen Ng</p>
              <p className="text-[10.5px] u-color-text-tertiary">
                Room 328 · Deluxe King
              </p>
            </div>
            <span className="badge-soft badge-neutral !text-[10px] shrink-0">
              3:00 PM
            </span>
          </div>
          <div className="flex items-center gap-3 px-5 py-2.5">
            <ImageWithBasePath
              src="assets/img/avatar/avatar-09.jpg"
              className="size-9 rounded-full shrink-0 ring-2 ring-[var(--surface-raised)]"
              alt="Grace Okafor guest photo"
            />
            <div className="flex-1 min-w-0">
              <p className="text-[12.5px] font-semibold truncate">
                Grace Okafor
              </p>
              <p className="text-[10.5px] u-color-text-tertiary">
                Room 102 · Standard Twin
              </p>
            </div>
            <span className="badge-soft badge-neutral !text-[10px] shrink-0">
              4:30 PM
            </span>
          </div>
          <div className="flex items-center gap-3 px-5 py-2.5">
            <ImageWithBasePath
              src="assets/img/avatar/avatar-12.jpg"
              className="size-9 rounded-full shrink-0 ring-2 ring-[var(--surface-raised)]"
              alt="Tom Baxter guest photo"
            />
            <div className="flex-1 min-w-0">
              <p className="text-[12.5px] font-semibold truncate">Tom Baxter</p>
              <p className="text-[10.5px] u-color-text-tertiary">
                Room 221 · Executive Suite
              </p>
            </div>
            <span className="badge-soft badge-neutral !text-[10px] shrink-0">
              Tomorrow
            </span>
          </div>
        </div>
      </div>
      <div className="surface-card !p-0 overflow-hidden">
        <div className="flex items-center justify-between p-5 pb-3.5">
          <h2 className="font-display font-bold text-[14px]">
            Upcoming Check-outs
          </h2>
          <span className="badge-soft badge-info !text-[10px]">2 pending</span>
        </div>
        <div className="divide-y divide-[var(--border-subtle)]">
          <div className="flex items-center gap-3 px-5 py-2.5">
            <ImageWithBasePath
              src="assets/img/avatar/avatar-15.jpg"
              className="size-9 rounded-full shrink-0 ring-2 ring-[var(--surface-raised)]"
              alt="James Miller guest photo"
            />
            <div className="flex-1 min-w-0">
              <p className="text-[12.5px] font-semibold truncate">
                James Miller
              </p>
              <p className="text-[10.5px] u-color-text-tertiary">
                Room 512 · Executive Suite
              </p>
            </div>
            <span className="badge-soft badge-neutral !text-[10px] shrink-0">
              Tomorrow
            </span>
          </div>
          <div className="flex items-center gap-3 px-5 py-2.5">
            <ImageWithBasePath
              src="assets/img/avatar/avatar-19.jpg"
              className="size-9 rounded-full shrink-0 ring-2 ring-[var(--surface-raised)]"
              alt="David Kim guest photo"
            />
            <div className="flex-1 min-w-0">
              <p className="text-[12.5px] font-semibold truncate">David Kim</p>
              <p className="text-[10.5px] u-color-text-tertiary">
                Room 204 · Deluxe King
              </p>
            </div>
            <span className="badge-soft badge-neutral !text-[10px] shrink-0">
              Aug 5
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</main>

  )
}

export default ReservationTimeline