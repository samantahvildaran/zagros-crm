import { Link } from "react-router-dom";
import ImageWithBasePath from "../../../components/image-with-base-path";

const BookingDetails = () => {
  return (
    <>
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
          <div className="xl:col-span-8 space-y-4">
            {/* Flight itinerary */}
            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display font-bold text-[14px]">
                  Flight Itinerary
                </h2>
                <span className="text-[11.5px] u-color-text-tertiary">
                  Direct · 5h 42m
                </span>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-center">
                  <p className="text-[19px] font-display font-bold">08:15</p>
                  <p className="text-[12px] font-semibold mt-0.5">JFK</p>
                  <p className="text-[10.5px] u-color-text-tertiary">
                    New York
                  </p>
                </div>
                <div className="flex-1 flex flex-col items-center px-2">
                  <p className="text-[10.5px] u-color-text-tertiary mb-1">
                    5h 42m
                  </p>
                  <div className="w-full flex items-center gap-1.5">
                    <span className="size-1.5 rounded-full u-background-color-primary-500" />
                    <span className="flex-1 h-0.5 u-background-color-primary-500" />
                    <i className="icon-plane text-[13px] u-color-color-primary-600" />
                    <span className="flex-1 h-0.5 u-background-border-subtle" />
                    <span className="size-1.5 rounded-full u-background-border-subtle" />
                  </div>
                  <p className="text-[10.5px] u-color-text-tertiary mt-1">
                    Non-stop
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-[19px] font-display font-bold">14:57</p>
                  <p className="text-[12px] font-semibold mt-0.5">LHR</p>
                  <p className="text-[10.5px] u-color-text-tertiary">London</p>
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-5 pt-4 u-border-top-1px-solid-border-subtle">
                <div>
                  <p className="text-[11px] u-color-text-tertiary">
                    Departure Date
                  </p>
                  <p className="text-[13px] font-semibold mt-0.5">
                    Aug 4, 2026
                  </p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">Aircraft</p>
                  <p className="text-[13px] font-semibold mt-0.5">
                    Airbus A330
                  </p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">گیت</p>
                  <p className="text-[13px] font-semibold mt-0.5">
                    Assigned at check-in
                  </p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">Baggage</p>
                  <p className="text-[13px] font-semibold mt-0.5">
                    2 × 32kg checked
                  </p>
                </div>
              </div>
            </div>
            {/* Guest / Passenger info */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Passenger Information
              </h2>
              <div className="flex items-center gap-3">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-05.jpg"
                  className="size-11 rounded-full object-cover"
                  alt="Renee Foster profile photo"
                />
                <div className="min-w-0">
                  <p className="text-[13.5px] font-semibold">Renee Foster</p>
                  <p className="text-[11.5px] u-color-text-tertiary">
                    renee.foster@gmail.com · +1 (415) 555-0173
                  </p>
                </div>
                <span className="badge-soft badge-primary ms-auto">
                  <i className="icon-star text-[9px]" />
                  Gold Member
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4 pt-4 u-border-top-1px-solid-border-subtle">
                <div>
                  <p className="text-[11px] u-color-text-tertiary">
                    Passport No.
                  </p>
                  <p className="text-[13px] font-semibold mt-0.5 font-mono">
                    X84920157
                  </p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">
                    Frequent Flyer
                  </p>
                  <p className="text-[13px] font-semibold mt-0.5">DL-4482910</p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">
                    Meal Preference
                  </p>
                  <p className="text-[13px] font-semibold mt-0.5">Vegetarian</p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">
                    TSA PreCheck
                  </p>
                  <p className="text-[13px] font-semibold mt-0.5 u-color-color-success-600">
                    بله
                  </p>
                </div>
              </div>
            </div>
            {/* Special requests / checklist */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3">
                Special Requests
              </h2>
              <div className="space-y-2">
                <label className="flex items-center gap-2.5 p-2.5 rounded-lg u-background-surface-sunken">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="size-4 rounded u-accent-color-color-primary-600"
                  />
                  <span className="text-[12.5px] font-medium flex-1">
                    Vegetarian meal requested at check-in
                  </span>
                  <span className="badge-soft badge-success !text-[10px]">
                    تأییدشده
                  </span>
                </label>
                <label className="flex items-center gap-2.5 p-2.5 rounded-lg u-background-surface-sunken">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="size-4 rounded u-accent-color-color-primary-600"
                  />
                  <span className="text-[12.5px] font-medium flex-1">
                    Aisle seat preference noted
                  </span>
                  <span className="badge-soft badge-success !text-[10px]">
                    تأییدشده
                  </span>
                </label>
                <label className="flex items-center gap-2.5 p-2.5 rounded-lg u-background-surface-sunken">
                  <input
                    type="checkbox"
                    className="size-4 rounded u-accent-color-color-primary-600"
                  />
                  <span className="text-[12.5px] font-medium flex-1">
                    Wheelchair assistance at gate
                  </span>
                  <span className="badge-soft badge-warning !text-[10px]">
                    در انتظار
                  </span>
                </label>
              </div>
            </div>
            {/* Timeline */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Booking Timeline
              </h2>
              <div className="space-y-0">
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="icon-chip is-success size-8 shrink-0">
                      <i className="icon-check text-[13px]" />
                    </span>
                    <span className="w-px flex-1 my-1 u-background-border-subtle" />
                  </div>
                  <div className="pb-4">
                    <p className="text-[12.5px] font-medium">
                      Payment of <span className="font-semibold">$2,840</span>{" "}
                      confirmed
                    </p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                      Jul 15, 2026, 3:42 PM · Visa •••• 7729
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="icon-chip is-info size-8 shrink-0">
                      <i className="icon-mail text-[13px]" />
                    </span>
                    <span className="w-px flex-1 my-1 u-background-border-subtle" />
                  </div>
                  <div className="pb-4">
                    <p className="text-[12.5px] font-medium">
                      E-ticket and itinerary emailed to passenger
                    </p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                      Jul 15, 2026, 3:45 PM · System
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="icon-chip is-primary size-8 shrink-0">
                      <i className="icon-plus text-[13px]" />
                    </span>
                  </div>
                  <div>
                    <p className="text-[12.5px] font-medium">
                      Booking created by{" "}
                      <span className="font-semibold">Renee Foster</span>
                    </p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                      Jul 15, 2026, 3:40 PM · Web checkout
                    </p>
                  </div>
                </div>
              </div>
            </div>
            {/* Notes */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3">یادداشت‌ها</h2>
              <div className="space-y-3 mb-3">
                <div className="flex items-start gap-2.5">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-14.jpg"
                    className="size-7 rounded-full object-cover shrink-0 mt-0.5"
                    alt="Support Desk agent profile photo"
                  />
                  <div className="min-w-0 flex-1 p-2.5 rounded-lg u-background-surface-sunken">
                    <p className="text-[12px]">
                      <span className="font-semibold">Support Desk</span>{" "}
                      <span className="u-color-text-tertiary">
                        · 3 days ago
                      </span>
                    </p>
                    <p className="text-[12.5px] mt-0.5">
                      Passenger requested vegetarian meal at check-in — noted in
                      catering system.
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Add a note…"
                  className="flex-1 py-2 px-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                />
                <button type="button" className="btn btn-primary !text-[12px]">
                  افزودن
                </button>
              </div>
            </div>
          </div>
          {/* Right rail */}
          <div className="xl:col-span-4 space-y-4">
            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-display font-bold text-[13px]">Guest</h2>
                <Link
                  to="customer-profile.html"
                  className="text-[11px] font-semibold u-color-color-primary-600"
                >
                  View Profile
                </Link>
              </div>
              <div className="flex items-center gap-2.5">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-05.jpg"
                  className="size-10 rounded-full object-cover"
                  alt="Renee Foster profile photo"
                />
                <span className="min-w-0">
                  <span className="block text-[13px] font-semibold truncate">
                    Renee Foster
                  </span>
                  <span className="block text-[11.5px] truncate u-color-text-tertiary">
                    renee.foster@gmail.com
                  </span>
                </span>
              </div>
              <div className="mt-3 pt-3 space-y-1.5 text-[12px] u-border-top-1px-solid-border-subtle">
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-phone text-[12px]" />
                  +1 (415) 555-0173
                </p>
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-ticket-check text-[12px]" />7 previous
                  bookings
                </p>
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-calendar text-[12px]" />
                  Member since Jan 2023
                </p>
              </div>
              <div className="flex items-center gap-2 mt-3">
                <Link
                  to="email.html"
                  className="btn btn-outline !text-[11.5px] flex-1"
                >
                  <i className="icon-mail text-[12px]" />
                  ایمیل
                </Link>
                <Link
                  to="voice-call.html"
                  className="btn btn-outline !text-[11.5px] flex-1"
                >
                  <i className="icon-phone text-[12px]" />
                  Call
                </Link>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3.5">
                اسناد
              </h2>
              <div className="space-y-2">
                <div className="flex items-center gap-2.5">
                  <i className="icon-file-text text-[15px] u-color-text-tertiary" />
                  <span className="text-[12.5px] flex-1">E-Ticket.pdf</span>
                  <button
                    type="button"
                    className="header-icon-btn !size-7"
                    aria-label="دانلود"
                  >
                    <i className="icon-download text-[12px]" />
                  </button>
                </div>
                <div className="flex items-center gap-2.5">
                  <i className="icon-file-text text-[15px] u-color-text-tertiary" />
                  <span className="text-[12.5px] flex-1">
                    Boarding-Pass.pdf
                  </span>
                  <button
                    type="button"
                    className="header-icon-btn !size-7"
                    aria-label="دانلود"
                  >
                    <i className="icon-download text-[12px]" />
                  </button>
                </div>
                <div className="flex items-center gap-2.5">
                  <i className="icon-file-text text-[15px] u-color-text-tertiary" />
                  <span className="text-[12.5px] flex-1">
                    Invoice-BK7712.pdf
                  </span>
                  <button
                    type="button"
                    className="header-icon-btn !size-7"
                    aria-label="دانلود"
                  >
                    <i className="icon-download text-[12px]" />
                  </button>
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">
                پرداخت
              </h2>
              <div className="flex items-center gap-2.5">
                <span className="icon-chip is-neutral size-9">
                  <i className="icon-credit-card text-[15px]" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[12.5px] font-semibold">
                    Visa •••• 7729
                  </span>
                  <span className="block text-[11px] u-color-text-tertiary">
                    Charged $2,840 · Jul 15
                  </span>
                </span>
                <span className="badge-soft badge-success ms-auto">پرداخت‌شده</span>
              </div>
              <div className="mt-3 pt-3 flex items-center justify-between text-[11.5px] u-border-top-1px-solid-border-subtle_color-text-tertiary">
                <span>شناسه تراکنش</span>
                <span className="font-mono u-color-text-secondary">
                  ch_9K2mLp
                </span>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">
                Fare Summary
              </h2>
              <div className="space-y-1.5 text-[12.5px]">
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">کرایه پایه</span>
                  <span className="font-semibold">$2,410.00</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">
                    Taxes &amp; Fees
                  </span>
                  <span className="font-semibold">$380.00</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">Seat Selection</span>
                  <span className="font-semibold">$50.00</span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t text-[13.5px] font-bold u-border-color-border-subtle">
                  <span>مجموع</span>
                  <span>$2,840.00</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default BookingDetails;
