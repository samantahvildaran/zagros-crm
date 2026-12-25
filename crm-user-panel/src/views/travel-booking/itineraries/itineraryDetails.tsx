import Breadcrumb from "../../../components/breadcrumb/breadcrumb";

const ItineraryDetails = () => {
  return (
    <>
      <Breadcrumb title="London Business Itinerary" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
          <div className="xl:col-span-8 space-y-4">
            {/* Day-by-day overview */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Day-by-Day Overview
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-lg p-3.5 u-background-surface-sunken">
                  <div className="flex items-center justify-between">
                    <p className="text-[12.5px] font-bold">Day 1 · Jul 15</p>
                    <span className="badge-soft badge-neutral">3 stops</span>
                  </div>
                  <p className="text-[11.5px] mt-1.5 u-color-text-tertiary">
                    Arrival · Hotel check-in · Welcome dinner
                  </p>
                </div>
                <div className="rounded-lg p-3.5 u-background-color-primary-50_border-1px-solid-color-primary-2">
                  <div className="flex items-center justify-between">
                    <p className="text-[12.5px] font-bold">Day 2 · Jul 16</p>
                    <span className="badge-soft badge-primary">5 stops</span>
                  </div>
                  <p className="text-[11.5px] mt-1.5 u-color-text-tertiary">
                    Client meeting · Lunch · Free time · Check-in
                  </p>
                </div>
                <div className="rounded-lg p-3.5 u-background-surface-sunken">
                  <div className="flex items-center justify-between">
                    <p className="text-[12.5px] font-bold">Day 3 · Jul 17</p>
                    <span className="badge-soft badge-neutral">4 stops</span>
                  </div>
                  <p className="text-[11.5px] mt-1.5 u-color-text-tertiary">
                    Conference · Team dinner
                  </p>
                </div>
                <div className="rounded-lg p-3.5 u-background-surface-sunken">
                  <div className="flex items-center justify-between">
                    <p className="text-[12.5px] font-bold">Day 4 · Jul 18</p>
                    <span className="badge-soft badge-neutral">2 stops</span>
                  </div>
                  <p className="text-[11.5px] mt-1.5 u-color-text-tertiary">
                    Check-out · Departure
                  </p>
                </div>
              </div>
            </div>
            {/* Detailed schedule (Day 2) */}
            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display font-bold text-[14px]">
                  Day 2 Schedule · Jul 16
                </h2>
                <span className="badge-soft badge-primary">Today's focus</span>
              </div>
              <div className="space-y-0">
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="icon-chip is-primary size-8 shrink-0">
                      <i className="icon-briefcase text-[13px]" />
                    </span>
                    <span className="w-px flex-1 my-1 u-background-border-subtle" />
                  </div>
                  <div className="pb-4">
                    <p className="text-[12.5px] font-medium">
                      Client meeting ·{" "}
                      <span className="font-semibold">Canary Wharf HQ</span>
                    </p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                      9:00 AM – 11:30 AM · With Marcus Lee, Sofia Reyes
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="icon-chip is-warning size-8 shrink-0">
                      <i className="icon-utensils text-[13px]" />
                    </span>
                    <span className="w-px flex-1 my-1 u-background-border-subtle" />
                  </div>
                  <div className="pb-4">
                    <p className="text-[12.5px] font-medium">
                      Lunch ·{" "}
                      <span className="font-semibold">
                        Sushisamba, Heron Tower
                      </span>
                    </p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                      12:15 PM – 1:30 PM · Reservation confirmed
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="icon-chip is-neutral size-8 shrink-0">
                      <i className="icon-coffee text-[13px]" />
                    </span>
                    <span className="w-px flex-1 my-1 u-background-border-subtle" />
                  </div>
                  <div className="pb-4">
                    <p className="text-[12.5px] font-medium">
                      Free time ·{" "}
                      <span className="font-semibold">Explore Southbank</span>
                    </p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                      2:00 PM – 5:00 PM
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="icon-chip is-info size-8 shrink-0">
                      <i className="icon-building text-[13px]" />
                    </span>
                  </div>
                  <div>
                    <p className="text-[12.5px] font-medium">
                      Hotel check-in ·{" "}
                      <span className="font-semibold">The Savoy</span>
                    </p>
                    <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                      6:00 PM · Confirmation #SV-88213
                    </p>
                  </div>
                </div>
              </div>
            </div>
            {/* Bookings */}
            <div className="surface-card !p-0 overflow-hidden">
              <div className="p-5 pb-3">
                <h2 className="font-display font-bold text-[14px]">رزروها</h2>
              </div>
              <div className="divide-y divide-[var(--border-subtle)]">
                <div className="flex items-center gap-3 px-5 py-3.5">
                  <span className="icon-chip is-info size-9 shrink-0">
                    <i className="icon-plane text-[14px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold">
                      Flight BA178 · SFO → LHR
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      Jul 15, 6:40 PM · Business Class · Confirmed
                    </p>
                  </div>
                  <span className="badge-soft badge-success shrink-0">
                    تأییدشده
                  </span>
                </div>
                <div className="flex items-center gap-3 px-5 py-3.5">
                  <span className="icon-chip is-primary size-9 shrink-0">
                    <i className="icon-building text-[14px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold">
                      The Savoy · 3 nights
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      Jul 15 – Jul 18 · Deluxe King Room
                    </p>
                  </div>
                  <span className="badge-soft badge-success shrink-0">
                    تأییدشده
                  </span>
                </div>
                <div className="flex items-center gap-3 px-5 py-3.5">
                  <span className="icon-chip is-neutral size-9 shrink-0">
                    <i className="icon-car text-[14px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold">
                      Airport transfer · LHR → The Savoy
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      Jul 15, 8:30 AM local · Private car
                    </p>
                  </div>
                  <span className="badge-soft badge-success shrink-0">
                    تأییدشده
                  </span>
                </div>
                <div className="flex items-center gap-3 px-5 py-3.5">
                  <span className="icon-chip is-warning size-9 shrink-0">
                    <i className="icon-plane text-[14px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold">
                      Flight BA179 · LHR → SFO
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      Jul 18, 11:20 AM · Business Class · Pending seat selection
                    </p>
                  </div>
                  <span className="badge-soft badge-warning shrink-0">
                    در انتظار
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="xl:col-span-4 space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3.5">
                Trip Info
              </h2>
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-[12.5px]">
                  <span className="u-color-text-tertiary">مسافر</span>
                  <span className="font-semibold">Renee Foster</span>
                </div>
                <div className="flex items-center justify-between text-[12.5px]">
                  <span className="u-color-text-tertiary">
                    Total activities
                  </span>
                  <span className="font-semibold">14</span>
                </div>
                <div className="flex items-center justify-between text-[12.5px]">
                  <span className="u-color-text-tertiary">هتل</span>
                  <span className="font-semibold">The Savoy</span>
                </div>
                <div className="flex items-center justify-between text-[12.5px]">
                  <span className="u-color-text-tertiary">Purpose</span>
                  <span className="font-semibold">کسب‌وکار</span>
                </div>
                <div className="flex items-center justify-between text-[12.5px]">
                  <span className="u-color-text-tertiary">Last updated</span>
                  <span className="font-semibold">Jul 12, 2026</span>
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3.5">
                مسافران
              </h2>
              <div className="space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <img
                    src="assets/img/avatar/avatar-04.jpg"
                    className="size-9 rounded-full object-cover"
                    alt="Renee Foster profile photo"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-[12.5px] font-semibold truncate">
                      Renee Foster
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      Traveler · Business Class
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <img
                    src="assets/img/avatar/avatar-12.jpg"
                    className="size-9 rounded-full object-cover"
                    alt="Marcus Lee profile photo"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-[12.5px] font-semibold truncate">
                      Marcus Lee
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      Traveler · Business Class
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3.5">
                Budget Summary
              </h2>
              <div className="space-y-2.5">
                <div>
                  <div className="flex items-center justify-between text-[12px] mb-1">
                    <span className="u-color-text-tertiary">پروازها</span>
                    <span className="font-semibold">$2,180</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                    <div className="h-full rounded-full u-background-color-info-500 w-[51%]" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-[12px] mb-1">
                    <span className="u-color-text-tertiary">هتل</span>
                    <span className="font-semibold">$1,560</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                    <div className="h-full rounded-full u-background-color-primary-500 w-[36%]" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-[12px] mb-1">
                    <span className="u-color-text-tertiary">
                      Meals &amp; transport
                    </span>
                    <span className="font-semibold">$540</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                    <div className="h-full rounded-full u-background-color-warning-500 w-[13%]" />
                  </div>
                </div>
                <div className="flex items-center justify-between pt-2 mt-1 border-t text-[13px] font-bold u-border-color-border-subtle">
                  <span>مجموع</span>
                  <span>$4,280</span>
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3.5">
                Weather Forecast
              </h2>
              <div className="grid grid-cols-4 gap-2 text-center">
                <div>
                  <i className="icon-cloud-sun text-[16px] u-color-text-tertiary" />
                  <p className="text-[10.5px] mt-1 u-color-text-tertiary">
                    Jul 15
                  </p>
                  <p className="text-[11.5px] font-semibold">19°C</p>
                </div>
                <div>
                  <i className="icon-cloud-rain text-[16px] u-color-text-tertiary" />
                  <p className="text-[10.5px] mt-1 u-color-text-tertiary">
                    Jul 16
                  </p>
                  <p className="text-[11.5px] font-semibold">17°C</p>
                </div>
                <div>
                  <i className="icon-sun text-[16px] u-color-text-tertiary" />
                  <p className="text-[10.5px] mt-1 u-color-text-tertiary">
                    Jul 17
                  </p>
                  <p className="text-[11.5px] font-semibold">21°C</p>
                </div>
                <div>
                  <i className="icon-cloud text-[16px] u-color-text-tertiary" />
                  <p className="text-[10.5px] mt-1 u-color-text-tertiary">
                    Jul 18
                  </p>
                  <p className="text-[11.5px] font-semibold">18°C</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default ItineraryDetails;
