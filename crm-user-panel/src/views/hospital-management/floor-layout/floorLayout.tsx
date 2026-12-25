import { useState } from "react";
import Select from "../../../components/select/Select";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../../components/image-with-base-path";
import { all_routes } from "../../../routes/all_routes";
import { BED_TONE_CLASSES, BEDS, FLOOR_OPTIONS, WARD_ROOMS } from "./floorLayoutData";
import { BedDetailModal } from "./floorLayoutModal";

const FloorLayout = () => {
  const [selectedBedId, setSelectedBedId] = useState<string | null>(null);

  return (
    <>
      <Breadcrumb title="بخش‌ها و تخت‌ها" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        {/* ============ Page Title ============ */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display font-bold text-[19px]">Floor Layout</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              Live occupancy map · updated 2 min ago
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Select
              options={[
                ...FLOOR_OPTIONS.map((option) => ({ value: option, label: option })),
              ]}
              defaultValue={FLOOR_OPTIONS[0]}
            />
            <Link to={all_routes.bedAllocation} className="btn btn-primary !text-[12.5px]">
              <i className="icon-plus text-[13px]" />
              Allocate Bed
            </Link>
          </div>
        </div>
        {/* ============ Summary Strip ============ */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
          <div className="surface-card p-4 flex items-center gap-3">
            <div className="size-9 rounded-lg grid place-items-center shrink-0 u-background-color-primary-50">
              <i className="icon-bed-double text-[16px] u-color-color-primary-600" />
            </div>
            <div>
              <p className="text-[11px] u-color-text-tertiary">Total Beds</p>
              <p className="text-[19px] font-display font-bold leading-tight">12</p>
            </div>
          </div>
          <div className="surface-card p-4 u-border-color-color-danger-200">
            <p className="text-[11px] flex items-center gap-1.5 u-color-color-danger-600">
              <span className="size-2 rounded-full u-background-color-danger-500" />
              اشغال
            </p>
            <div className="flex items-end justify-between mt-1">
              <p className="text-[19px] font-display font-bold leading-none">6</p>
              <span className="text-[10.5px] font-semibold u-color-color-danger-600">
                50%
              </span>
            </div>
            <div className="h-1.5 rounded-full mt-2 overflow-hidden u-background-surface-sunken">
              <div className="h-full rounded-full u-width-50_background-color-danger-500" />
            </div>
          </div>
          <div className="surface-card p-4 u-border-color-color-success-200">
            <p className="text-[11px] flex items-center gap-1.5 u-color-color-success-600">
              <span className="size-2 rounded-full u-background-color-success-500" />
              در دسترس
            </p>
            <div className="flex items-end justify-between mt-1">
              <p className="text-[19px] font-display font-bold leading-none">3</p>
              <span className="text-[10.5px] font-semibold u-color-color-success-600">
                25%
              </span>
            </div>
            <div className="h-1.5 rounded-full mt-2 overflow-hidden u-background-surface-sunken">
              <div className="h-full rounded-full w-[25%] bg-[var(--color-success-500)]" />
            </div>
          </div>
          <div className="surface-card p-4 u-border-color-color-warning-200">
            <p className="text-[11px] flex items-center gap-1.5 u-color-color-warning-600">
              <span className="size-2 rounded-full u-background-color-warning-500" />
              Cleaning
            </p>
            <div className="flex items-end justify-between mt-1">
              <p className="text-[19px] font-display font-bold leading-none">2</p>
              <span className="text-[10.5px] font-semibold u-color-color-warning-600">
                17%
              </span>
            </div>
            <div className="h-1.5 rounded-full mt-2 overflow-hidden u-background-surface-sunken">
              <div className="h-full rounded-full w-[17%] bg-[var(--color-warning-500)]" />
            </div>
          </div>
          <div className="surface-card p-4">
            <p className="text-[11px] flex items-center gap-1.5 u-color-text-tertiary">
              <span className="size-2 rounded-full u-background-text-tertiary" />
              Maintenance
            </p>
            <div className="flex items-end justify-between mt-1">
              <p className="text-[19px] font-display font-bold leading-none">1</p>
              <span className="text-[10.5px] font-semibold u-color-text-tertiary">
                8%
              </span>
            </div>
            <div className="h-1.5 rounded-full mt-2 overflow-hidden u-background-surface-sunken">
              <div className="h-full rounded-full w-[8%] bg-[var(--text-tertiary)]" />
            </div>
          </div>
        </div>
        {/* ============ Floor Map ============ */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
          <div className="surface-card p-5 xl:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div>
                <h2 className="font-display font-bold text-[14px]">
                  Ward Map · Rooms 301–306
                </h2>
                <span className="text-[11px] flex items-center gap-1.5 mt-0.5 u-color-text-tertiary">
                  <i className="icon-door-open text-[12px]" />
                  Nurse station · East wing · 2 staff on duty
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  className="btn btn-outline !text-[11.5px] !py-1.5"
                  type="button"
                  onClick={() => window.location.reload()}
                >
                  <i className="icon-refresh-cw text-[12px]" />
                  تازه‌سازی
                </button>
              </div>
            </div>
            {/* Compass / orientation strip */}
            <div className="rounded-xl flex items-center justify-center gap-2 py-2 mb-4 text-[10.5px] font-medium bg-[var(--surface-sunken)] text-[var(--text-tertiary)] border-[1px_dashed_var(--border-subtle)]">
              <i className="icon-arrow-up text-[11px]" />
              Corridor A · Elevator bank 30 m · Emergency exit · South stairwell
            </div>
            <div id="wardMapGrid" className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {WARD_ROOMS.map((room) => (
                <div
                  key={room.number}
                  className="rounded-xl p-3.5 transition-shadow hover:shadow-sm u-border-1px-dashed-border-default_background-surface-sunken"
                >
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="text-[11.5px] font-semibold flex items-center gap-1.5">
                      <i className="icon-door-closed text-[12px] u-color-text-tertiary" />
                      Room {room.number}
                    </span>
                    <span className={`badge-soft ${room.badgeClass} text-[9.5px]`}>
                      {room.badgeLabel}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {room.bedIds.map((bedId) => {
                      const bed = BEDS[bedId];
                      const tone = BED_TONE_CLASSES[bed.tone];
                      return (
                        <div
                          key={bedId}
                          className={`rounded-lg p-3 text-center cursor-pointer is-interactive ${
                            room.bedIds.length === 1 ? "col-span-2 " : ""
                          }${tone.tile}`}
                          onClick={() => setSelectedBedId(bedId)}
                        >
                          <i className={`${bed.icon} text-[16px] ${tone.text}`} />
                          <p className="text-[11px] font-semibold mt-1">{bedId}</p>
                          <p className={`text-[10px] ${tone.text}`}>{bed.statusLabel}</p>
                          <p
                            className={`text-[9.5px] mt-1 u-color-text-tertiary${
                              bed.tileTruncate ? " truncate" : ""
                            }`}
                          >
                            {bed.tileMeta}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-4 text-[11.5px] mt-5 pt-4 u-color-text-tertiary_border-top-1px-solid-border-subtle">
              <span className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-full u-background-color-danger-500" />
                اشغال
              </span>
              <span className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-full u-background-color-success-500" />
                در دسترس
              </span>
              <span className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-full u-background-color-warning-500" />
                Cleaning
              </span>
              <span className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-full u-background-text-tertiary" />
                Maintenance
              </span>
            </div>
          </div>
          {/* ============ Right Rail ============ */}
          <div className="xl:col-span-4 space-y-4">
            {/* ============ Staff on Duty ============ */}
            <div className="surface-card p-4">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-display font-bold text-[13.5px]">
                  Staff on Duty
                </h2>
                <span className="badge-soft badge-primary !text-[10px]">
                  2 active
                </span>
              </div>
              <div className="space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-03.jpg"
                    className="size-9 rounded-full shrink-0"
                    alt="Aisha Rahman profile photo"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold truncate">
                      Aisha Rahman, RN
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      Charge Nurse · East wing
                    </p>
                  </div>
                  <span className="badge-soft badge-success !text-[9.5px] shrink-0">
                    On floor
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-12.jpg"
                    className="size-9 rounded-full shrink-0"
                    alt="Owen Ng profile photo"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold truncate">
                      Owen Ng, RN
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      Bedside Nurse · Rooms 301–303
                    </p>
                  </div>
                  <span className="badge-soft badge-success !text-[9.5px] shrink-0">
                    On floor
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-15.jpg"
                    className="size-9 rounded-full shrink-0"
                    alt="Dr. James Miller profile photo"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold truncate">
                      Dr. James Miller
                    </p>
                    <p className="text-[11px] u-color-text-tertiary">
                      Attending · Cardiology
                    </p>
                  </div>
                  <span className="badge-soft badge-warning !text-[9.5px] shrink-0">
                    On call
                  </span>
                </div>
              </div>
            </div>
            {/* ============ Alerts & Turnovers ============ */}
            <div className="surface-card p-4">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-display font-bold text-[13.5px]">
                  Alerts &amp; Turnovers
                </h2>
                <span className="badge-soft badge-warning !text-[10px]">
                  3 pending
                </span>
              </div>
              <div className="space-y-2.5">
                <div className="flex items-start gap-2.5">
                  <span className="grid place-items-center size-7 rounded-lg shrink-0 u-background-color-warning-100_color-color-warning-700">
                    <i className="icon-spray-can text-[13px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12px] font-medium">Bed 302-B cleaning</p>
                    <p className="text-[10.5px] u-color-text-tertiary">
                      ETA 15 min · Housekeeping Team B
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="grid place-items-center size-7 rounded-lg shrink-0 u-background-color-warning-100_color-color-warning-700">
                    <i className="icon-spray-can text-[13px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12px] font-medium">Bed 305-B cleaning</p>
                    <p className="text-[10.5px] u-color-text-tertiary">
                      ETA 8 min · Housekeeping Team A
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="grid place-items-center size-7 rounded-lg shrink-0 u-background-color-danger-100_color-color-danger-700">
                    <i className="icon-wrench text-[13px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12px] font-medium">Bed 304-A motor fault</p>
                    <p className="text-[10.5px] u-color-text-tertiary">
                      Ticket #482 · Facilities notified
                    </p>
                  </div>
                </div>
              </div>
            </div>
            {/* ============ Ward Comparison ============ */}
            <div className="surface-card p-4">
              <h2 className="font-display font-bold text-[13.5px] mb-3">
                Ward Comparison
              </h2>
              <div className="space-y-2.5">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[12px] font-medium">Cardiology · 3F</span>
                    <span className="text-[11.5px] font-semibold u-color-color-danger-600">
                      50%
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                    <div className="h-full rounded-full u-width-50_background-color-danger-500" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[12px] font-medium">Pediatrics · 2F</span>
                    <span className="text-[11.5px] font-semibold u-color-color-warning-600">
                      68%
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                    <div className="h-full rounded-full w-[68%] bg-[var(--color-warning-500)]" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[12px] font-medium">ICU · 4F</span>
                    <span className="text-[11.5px] font-semibold u-color-color-danger-600">
                      92%
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                    <div className="h-full rounded-full w-[92%] bg-[var(--color-danger-500)]" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[12px] font-medium">General · 1F</span>
                    <span className="text-[11.5px] font-semibold u-color-color-success-600">
                      34%
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                    <div className="h-full rounded-full w-[34%] bg-[var(--color-success-500)]" />
                  </div>
                </div>
              </div>
            </div>
            {/* ============ Today's Movement ============ */}
            <div className="surface-card p-4">
              <h2 className="font-display font-bold text-[13.5px] mb-3">
                Today’s Movement
              </h2>
              <div className="step-rail">
                <div className="flex items-start gap-2.5 pb-3.5">
                  <span className="icon-chip is-success size-6 shrink-0">
                    <i className="icon-arrow-down-right text-[10px]" />
                  </span>
                  <div>
                    <p className="text-[12px] font-medium">
                      N. Osei admitted · Bed 305-A
                    </p>
                    <p className="text-[10.5px] u-color-text-tertiary">
                      2:20 PM · Acute abdominal pain
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 pb-3.5">
                  <span className="icon-chip is-success size-6 shrink-0">
                    <i className="icon-arrow-down-right text-[10px]" />
                  </span>
                  <div>
                    <p className="text-[12px] font-medium">
                      T. Wexler admitted · Room 303
                    </p>
                    <p className="text-[10.5px] u-color-text-tertiary">
                      11:05 AM · Post-op recovery
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="grid place-items-center size-6 rounded-full shrink-0 u-background-surface-sunken_color-text-tertiary">
                    <i className="icon-arrow-up-right text-[10px]" />
                  </span>
                  <div>
                    <p className="text-[12px] font-medium">
                      Bed 302-A discharged · cleared
                    </p>
                    <p className="text-[10.5px] u-color-text-tertiary">
                      9:10 AM · Ready for next admission
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <BedDetailModal bedId={selectedBedId} onClose={() => setSelectedBedId(null)} />
    </>
  );
};

export default FloorLayout;
