import Breadcrumb from "../../../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../../../components/image-with-base-path";

const KdsQueue = () => {
  return (
    <>
      <Breadcrumb title="نمایش آشپزخانه" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        {/* ============ Station Load ============ */}
        <div className="surface-card p-4">
          <div className="flex items-center justify-between mb-3.5">
            <h2 className="font-display font-bold text-[13.5px]">
              Station Load
            </h2>
            <span className="text-[11px] u-color-text-tertiary">
              Live queue depth by station
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            <div className="flex items-center gap-2.5">
              <span className="grid place-items-center size-9 rounded-lg shrink-0 kds-queue-icon-danger">
                <i className="icon-flame text-[15px]" />
              </span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[12px] font-medium">Grill</span>
                  <span className="text-[11.5px] font-semibold">6</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full w-[85%] bg-[var(--color-danger-500)]" />
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="grid place-items-center size-9 rounded-lg shrink-0 kds-queue-icon-warning">
                <i className="icon-cookie text-[15px]" />
              </span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[12px] font-medium">Fry</span>
                  <span className="text-[11.5px] font-semibold">3</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full w-[45%] bg-[var(--color-warning-500)]" />
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="grid place-items-center size-9 rounded-lg shrink-0 kds-queue-icon-success">
                <i className="icon-salad text-[15px]" />
              </span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[12px] font-medium">Salad</span>
                  <span className="text-[11.5px] font-semibold">2</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full w-[30%] bg-[var(--color-success-500)]" />
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="grid place-items-center size-9 rounded-lg shrink-0 kds-queue-icon-info">
                <i className="icon-cup-soda text-[15px]" />
              </span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[12px] font-medium">Bar</span>
                  <span className="text-[11.5px] font-semibold">4</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                  <div className="h-full rounded-full w-[55%] bg-[var(--color-info-500)]" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <h2 className="font-display font-bold text-[14px]">
            Live Ticket Queue
          </h2>
          <span className="text-[11px] u-color-text-tertiary">
            9 tickets · sorted by urgency
          </span>
        </div>
        <div className="kds-feed" id="kdsTicketFeed">
          {/* Urgent */}
          <div className="kds-row kds-row-urgent [--kds-row-color:var(--color-danger-500)]">
            <div className="kds-row-timer">
              <span className="kds-timer kds-timer-urgent flex items-center gap-1">
                <i className="icon-clock-alert text-[12px]" />
                0:19
              </span>
              <span className="kds-status-label">فوری</span>
            </div>
            <div className="kds-row-main">
              <div className="kds-row-head">
                <span className="flex items-center gap-1.5 text-[13px] font-bold">
                  <i className="icon-utensils-crossed text-[12px] u-color-color-danger-600" />
                  Table 3
                </span>
                <span className="kds-station-pill">حضوری</span>
                <span className="kds-station-pill">4 items</span>
                <span className="kds-station-pill font-semibold">$68.90</span>
                <span className="kds-station-pill u-background-color-primary-100_color-color-primary-700">
                  <i className="icon-crown text-[9px]" />
                  ویژه
                </span>
              </div>
              <p className="kds-row-items">
                <b>2×</b> Grilled Chicken · <b>1×</b> Mashed Potato · <b>1×</b>{" "}
                Garden Salad
              </p>
            </div>
            <div className="kds-row-meta">
              <span className="text-[10.5px] font-semibold u-color-color-danger-600">
                <i className="icon-clock-alert text-[10px]" /> Waiting 19 min
              </span>
              <ImageWithBasePath
                src="assets/img/avatar/avatar-05.jpg"
                className="size-5 rounded-full"
                alt="Order server profile photo"
              />
            </div>
            <div className="kds-row-actions">
              <button
                type="button"
                className="btn btn-danger !text-[11px] !py-1 !px-2.5"
              >
                Start now
              </button>
            </div>
          </div>
          {/* Aging */}
          <div className="kds-row [--kds-row-color:var(--color-warning-500)]">
            <div className="kds-row-timer">
              <span className="kds-timer kds-timer-warn">0:12</span>
              <span className="kds-status-label">Aging</span>
            </div>
            <div className="kds-row-main">
              <div className="kds-row-head">
                <span className="flex items-center gap-1.5 text-[13px] font-bold">
                  <i className="icon-utensils-crossed text-[12px] u-color-color-warning-600" />
                  Table 8
                </span>
                <span className="kds-station-pill">حضوری</span>
                <span className="kds-station-pill">3 items</span>
                <span className="kds-station-pill font-semibold">$58.20</span>
              </div>
              <p className="kds-row-items">
                <b>2×</b> Margherita Pizza · <b>1×</b> Grilled Salmon
              </p>
            </div>
            <div className="kds-row-meta">
              <span className="text-[10.5px] u-color-text-tertiary">
                Fired 12 min ago
              </span>
              <ImageWithBasePath
                src="assets/img/avatar/avatar-05.jpg"
                className="size-5 rounded-full"
                alt="Server profile photo for Table 8 order"
              />
            </div>
            <div className="kds-row-actions">
              <button
                type="button"
                className="btn btn-primary !text-[11px] !py-1 !px-2.5"
              >
                شروع
              </button>
            </div>
          </div>
          <div className="kds-row [--kds-row-color:var(--color-warning-500)]">
            <div className="kds-row-timer">
              <span className="kds-timer kds-timer-warn">0:09</span>
              <span className="kds-status-label">Aging</span>
            </div>
            <div className="kds-row-main">
              <div className="kds-row-head">
                <span className="flex items-center gap-1.5 text-[13px] font-bold">
                  <i className="icon-utensils-crossed text-[12px] u-color-color-warning-600" />
                  Table 11
                </span>
                <span className="kds-station-pill">حضوری</span>
                <span className="kds-station-pill">2 items</span>
                <span className="kds-station-pill font-semibold">$44.00</span>
              </div>
              <p className="kds-row-items">
                <b>2×</b> Grilled Salmon
              </p>
            </div>
            <div className="kds-row-meta">
              <span className="text-[10.5px] u-color-text-tertiary">
                Fired 9 min ago
              </span>
              <ImageWithBasePath
                src="assets/img/avatar/avatar-05.jpg"
                className="size-5 rounded-full"
                alt="Server profile photo for Table 11 order"
              />
            </div>
            <div className="kds-row-actions">
              <button
                type="button"
                className="btn btn-primary !text-[11px] !py-1 !px-2.5"
              >
                شروع
              </button>
            </div>
          </div>
          <div className="kds-row [--kds-row-color:var(--color-warning-500)]">
            <div className="kds-row-timer">
              <span className="kds-timer kds-timer-warn">0:07</span>
              <span className="kds-status-label">Aging</span>
            </div>
            <div className="kds-row-main">
              <div className="kds-row-head">
                <span className="flex items-center gap-1.5 text-[13px] font-bold">
                  <i className="icon-utensils-crossed text-[12px] u-color-color-warning-600" />
                  Table 15
                </span>
                <span className="kds-station-pill">حضوری</span>
                <span className="kds-station-pill">3 items</span>
                <span className="kds-station-pill font-semibold">$29.40</span>
              </div>
              <p className="kds-row-items">
                <b>1×</b> Veg Fried Rice · <b>2×</b> Spring Rolls
              </p>
            </div>
            <div className="kds-row-meta">
              <span className="text-[10.5px] u-color-text-tertiary">
                Fired 7 min ago
              </span>
              <ImageWithBasePath
                src="assets/img/avatar/avatar-09.jpg"
                className="size-5 rounded-full"
                alt="Server profile photo for Table 15 order"
              />
            </div>
            <div className="kds-row-actions">
              <button
                type="button"
                className="btn btn-primary !text-[11px] !py-1 !px-2.5"
              >
                شروع
              </button>
            </div>
          </div>
          <div className="kds-row [--kds-row-color:var(--color-warning-500)]">
            <div className="kds-row-timer">
              <span className="kds-timer kds-timer-warn">0:05</span>
              <span className="kds-status-label">Aging</span>
            </div>
            <div className="kds-row-main">
              <div className="kds-row-head">
                <span className="flex items-center gap-1.5 text-[13px] font-bold">
                  <i className="icon-utensils-crossed text-[12px] u-color-color-warning-600" />
                  Table 6
                </span>
                <span className="kds-station-pill">حضوری</span>
                <span className="kds-station-pill">3 items</span>
                <span className="kds-station-pill font-semibold">$36.50</span>
              </div>
              <p className="kds-row-items">
                <b>1×</b> BBQ Burger · <b>1×</b> Loaded Fries · <b>1×</b> Garden
                Salad
              </p>
            </div>
            <div className="kds-row-meta">
              <span className="text-[10.5px] u-color-text-tertiary">
                Fired 5 min ago
              </span>
              <ImageWithBasePath
                src="assets/img/avatar/avatar-09.jpg"
                className="size-5 rounded-full"
                alt="Server profile photo for Table 6 order"
              />
            </div>
            <div className="kds-row-actions">
              <button
                type="button"
                className="btn btn-primary !text-[11px] !py-1 !px-2.5"
              >
                شروع
              </button>
            </div>
          </div>
          {/* New */}
          <div className="kds-row [--kds-row-color:var(--color-info-500)]">
            <div className="kds-row-timer">
              <span className="kds-timer kds-timer-ok">0:04</span>
              <span className="kds-status-label">New</span>
            </div>
            <div className="kds-row-main">
              <div className="kds-row-head">
                <span className="flex items-center gap-1.5 text-[13px] font-bold">
                  <i className="icon-shopping-bag text-[12px] u-color-color-accent-600" />
                  Takeaway #4821
                </span>
                <span className="kds-station-pill">Takeaway</span>
                <span className="kds-station-pill">2 items</span>
                <span className="kds-station-pill font-semibold">$21.00</span>
              </div>
              <p className="kds-row-items">
                <b>2×</b> Caesar Salad
              </p>
            </div>
            <div className="kds-row-meta">
              <span className="text-[10.5px] u-color-text-tertiary">
                Fired 4 min ago
              </span>
              <ImageWithBasePath
                src="assets/img/avatar/avatar-11.jpg"
                className="size-5 rounded-full"
                alt="Staff profile photo for Takeaway 4821"
              />
            </div>
            <div className="kds-row-actions">
              <button
                type="button"
                className="btn btn-primary !text-[11px] !py-1 !px-2.5"
              >
                شروع
              </button>
            </div>
          </div>
          <div className="kds-row [--kds-row-color:var(--color-info-500)]">
            <div className="kds-row-timer">
              <span className="kds-timer kds-timer-ok">0:03</span>
              <span className="kds-status-label">New</span>
            </div>
            <div className="kds-row-main">
              <div className="kds-row-head">
                <span className="flex items-center gap-1.5 text-[13px] font-bold">
                  <i className="icon-shopping-bag text-[12px] u-color-color-accent-600" />
                  Takeaway #4826
                </span>
                <span className="kds-station-pill">Takeaway</span>
                <span className="kds-station-pill">1 item</span>
                <span className="kds-station-pill font-semibold">$14.00</span>
              </div>
              <p className="kds-row-items">
                <b>1×</b> Margherita Pizza
              </p>
            </div>
            <div className="kds-row-meta">
              <span className="text-[10.5px] u-color-text-tertiary">
                Fired 3 min ago
              </span>
              <ImageWithBasePath
                src="assets/img/avatar/avatar-11.jpg"
                className="size-5 rounded-full"
                alt="Staff profile photo for Takeaway 4826"
              />
            </div>
            <div className="kds-row-actions">
              <button
                type="button"
                className="btn btn-primary !text-[11px] !py-1 !px-2.5"
              >
                شروع
              </button>
            </div>
          </div>
          <div className="kds-row [--kds-row-color:var(--color-info-500)]">
            <div className="kds-row-timer">
              <span className="kds-timer kds-timer-ok">0:02</span>
              <span className="kds-status-label">New</span>
            </div>
            <div className="kds-row-main">
              <div className="kds-row-head">
                <span className="flex items-center gap-1.5 text-[13px] font-bold">
                  <i className="icon-globe text-[12px] u-color-color-info-600" />
                  Online #4819
                </span>
                <span className="kds-station-pill">آنلاین</span>
                <span className="kds-station-pill">5 items</span>
                <span className="kds-station-pill font-semibold">$42.75</span>
              </div>
              <p className="kds-row-items">
                <b>1×</b> BBQ Burger · <b>2×</b> Loaded Fries · <b>2×</b> Iced
                Tea
              </p>
              <div className="flex items-center gap-1.5 mt-1.5 p-1.5 rounded-lg text-[10.5px] font-medium u-background-color-danger-100_color-color-danger-700">
                <i className="icon-triangle-alert text-[11px]" />
                Peanut allergy – no sauce
              </div>
            </div>
            <div className="kds-row-meta">
              <span className="text-[10.5px] u-color-text-tertiary">
                Fired 2 min ago
              </span>
              <ImageWithBasePath
                src="assets/img/avatar/avatar-19.jpg"
                className="size-5 rounded-full"
                alt="Staff profile photo for Online order 4819"
              />
            </div>
            <div className="kds-row-actions">
              <button
                type="button"
                className="btn btn-primary !text-[11px] !py-1 !px-2.5"
              >
                شروع
              </button>
            </div>
          </div>
          <div className="kds-row [--kds-row-color:var(--color-info-500)]">
            <div className="kds-row-timer">
              <span className="kds-timer kds-timer-ok">0:01</span>
              <span className="kds-status-label">New</span>
            </div>
            <div className="kds-row-main">
              <div className="kds-row-head">
                <span className="flex items-center gap-1.5 text-[13px] font-bold">
                  <i className="icon-globe text-[12px] u-color-color-info-600" />
                  Online #4823
                </span>
                <span className="kds-station-pill">آنلاین</span>
                <span className="kds-station-pill">2 items</span>
                <span className="kds-station-pill font-semibold">$18.50</span>
              </div>
              <p className="kds-row-items">
                <b>1×</b> Caesar Salad · <b>1×</b> Iced Tea
              </p>
            </div>
            <div className="kds-row-meta">
              <span className="text-[10.5px] u-color-text-tertiary">
                Just now
              </span>
              <ImageWithBasePath
                src="assets/img/avatar/avatar-19.jpg"
                className="size-5 rounded-full"
                alt="Staff profile photo for latest order"
              />
            </div>
            <div className="kds-row-actions">
              <button
                type="button"
                className="btn btn-primary !text-[11px] !py-1 !px-2.5"
              >
                شروع
              </button>
            </div>
          </div>
        </div>
        {/* ============ Chef Workload ============ */}
        <div className="surface-card p-4">
          <div className="flex items-center justify-between mb-3.5">
            <h2 className="font-display font-bold text-[13.5px]">
              Chef Workload
            </h2>
            <span className="text-[11px] u-color-text-tertiary">
              Tickets in progress by chef
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            <div className="flex items-center gap-2.5">
              <ImageWithBasePath
                src="assets/img/avatar/avatar-19.jpg"
                className="size-9 rounded-full shrink-0"
                alt="Marco Diaz profile photo"
              />
              <div className="min-w-0 flex-1">
                <p className="text-[12.5px] font-semibold truncate">
                  Marco Diaz
                </p>
                <p className="text-[10.5px] u-color-text-tertiary">
                  Grill · 3 active
                </p>
              </div>
              <span className="badge-soft badge-danger !text-[10px]">Busy</span>
            </div>
            <div className="flex items-center gap-2.5">
              <ImageWithBasePath
                src="assets/img/avatar/avatar-11.jpg"
                className="size-9 rounded-full shrink-0"
                alt="Priya Sharma profile photo"
              />
              <div className="min-w-0 flex-1">
                <p className="text-[12.5px] font-semibold truncate">
                  Priya Sharma
                </p>
                <p className="text-[10.5px] u-color-text-tertiary">
                  Fry · 2 active
                </p>
              </div>
              <span className="badge-soft badge-warning !text-[10px]">
                متوسط
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <ImageWithBasePath
                src="assets/img/avatar/avatar-09.jpg"
                className="size-9 rounded-full shrink-0"
                alt="Owen Ng profile photo"
              />
              <div className="min-w-0 flex-1">
                <p className="text-[12.5px] font-semibold truncate">Owen Ng</p>
                <p className="text-[10.5px] u-color-text-tertiary">
                  Salad · 1 active
                </p>
              </div>
              <span className="badge-soft badge-success !text-[10px]">
                روشن
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <ImageWithBasePath
                src="assets/img/avatar/avatar-05.jpg"
                className="size-9 rounded-full shrink-0"
                alt="Aisha Rahman profile photo"
              />
              <div className="min-w-0 flex-1">
                <p className="text-[12.5px] font-semibold truncate">
                  Aisha Rahman
                </p>
                <p className="text-[10.5px] u-color-text-tertiary">
                  Bar · 3 active
                </p>
              </div>
              <span className="badge-soft badge-danger !text-[10px]">Busy</span>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default KdsQueue;
