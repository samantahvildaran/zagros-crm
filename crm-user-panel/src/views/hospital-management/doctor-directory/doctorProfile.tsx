import { useState } from "react";
import { image_path } from "../../../environment";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../../components/image-with-base-path";
import { all_routes } from "../../../routes/all_routes";
import { AvailabilityModal, ScheduleModal } from "./doctorDirectoryModal";

const DoctorProfile = () => {
  const [scheduleOpen, setScheduleOpen] = useState(false);
  const [availabilityOpen, setAvailabilityOpen] = useState(false);

  return (
    <>
      <Breadcrumb title="Doctor Profile" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        {/* ============ Hero ============ */}
        <div className="surface-card !p-0 overflow-hidden animate-rise-in">
          <div className="relative">
            <div className="h-28 lg:h-36 w-full bg-cover bg-center" style={{ backgroundImage: `url(${image_path}assets/img/doctor/doctor-profile-hero.jpg)` }} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/10" />
            <Link
              to={all_routes.doctorDirectory}
              className="header-icon-btn !text-white/80 hover:!text-white hover:!bg-white/10 absolute top-4 start-4"
              aria-label="بازگشت"
            >
              <i className="icon-arrow-left text-[16px]" />
            </Link>
            <div className="absolute inset-x-0 bottom-0 p-5 lg:p-6 flex flex-wrap items-end justify-between gap-4">
              <div className="flex items-end gap-3.5">
                <ImageWithBasePath
                  src="assets/img/doctor/doctor-profile-hero.jpg"
                  className="size-16 rounded-full object-cover shrink-0 shadow-[0_0_0_3px_rgb(255_255_255_/_0.5)]"
                  alt="Dr. Amara Chen profile photo"
                />
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h1 className="font-display font-bold text-[20px] u-color-fff">
                      Dr. Amara Chen
                    </h1>
                    <span className="badge-soft badge-success !bg-white/15 !text-white">
                      <i className="icon-circle-dot text-[9px]" />
                      Available Today
                    </span>
                  </div>
                  <p className="text-[12.5px] mt-1 u-color-rgb-255-255-255-0-72">
                    Cardiology · Radasoft General Hospital · 14 years experience ·
                    License #MD-88421
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-end gap-2 px-5 lg:px-6 py-3 border-b border-[var(--border-subtle)]">
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => setScheduleOpen(true)}
            >
              <i className="icon-calendar-days text-[13px]" />
              زمان‌بندی
            </button>
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => setAvailabilityOpen(true)}
            >
              <i className="icon-clock text-[13px]" />
              Availability
            </button>
            <Link to={all_routes.consultation} className="btn btn-primary !text-[12.5px]">
              <i className="icon-stethoscope text-[13px]" />
              Start Consultation
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-5 divide-x divide-[var(--border-subtle)]">
            <div className="p-4 lg:p-5">
              <p className="text-[11px] u-color-text-tertiary">Patients Treated</p>
              <p className="text-[17px] font-display font-bold mt-1">3,140</p>
            </div>
            <div className="p-4 lg:p-5">
              <p className="text-[11px] u-color-text-tertiary">This Month</p>
              <p className="text-[17px] font-display font-bold mt-1">86 visits</p>
            </div>
            <div className="p-4 lg:p-5">
              <p className="text-[11px] u-color-text-tertiary">Success Rate</p>
              <p className="text-[17px] font-display font-bold mt-1 u-color-color-success-600">
                98.2%
              </p>
            </div>
            <div className="p-4 lg:p-5">
              <p className="text-[11px] u-color-text-tertiary">Avg. Response</p>
              <p className="text-[17px] font-display font-bold mt-1">12 min</p>
            </div>
            <div className="p-4 lg:p-5">
              <p className="text-[11px] u-color-text-tertiary">امتیاز</p>
              <p className="text-[17px] font-display font-bold mt-1 u-color-color-primary-600">
                4.9
                <span className="text-[11px] font-normal u-color-text-tertiary">
                  /5
                </span>
              </p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="xl:col-span-8 space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">درباره</h2>
              <p className="text-[12.5px] u-color-text-secondary">
                Dr. Chen specializes in interventional cardiology with a focus on
                minimally invasive procedures. She completed her fellowship at Johns
                Hopkins and has published 24 peer-reviewed papers.
              </p>
              <div className="flex flex-wrap items-center gap-1.5 mt-4">
                <span className="badge-soft badge-primary !text-[11px]">
                  Interventional Cardiology
                </span>
                <span className="badge-soft badge-primary !text-[11px]">
                  Angioplasty
                </span>
                <span className="badge-soft badge-primary !text-[11px]">
                  Heart Failure
                </span>
                <span className="badge-soft badge-primary !text-[11px]">
                  Cardiac Rehab
                </span>
                <span className="badge-soft badge-primary !text-[11px]">
                  Preventive Cardiology
                </span>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Education &amp; Experience
              </h2>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <span className="icon-chip is-primary size-8 shrink-0">
                    <i className="icon-stethoscope text-[14px]" />
                  </span>
                  <div>
                    <p className="text-[12.5px] font-semibold">
                      Senior Cardiologist · Radasoft General Hospital
                    </p>
                    <p className="text-[11.5px] u-color-text-tertiary">
                      2018 – Present · 8 yrs
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <span className="icon-chip is-info size-8 shrink-0">
                    <i className="icon-graduation-cap text-[14px]" />
                  </span>
                  <div>
                    <p className="text-[12.5px] font-semibold">
                      Fellowship, Interventional Cardiology · Johns Hopkins
                    </p>
                    <p className="text-[11.5px] u-color-text-tertiary">2015 – 2018</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <span className="icon-chip is-warning size-8 shrink-0">
                    <i className="icon-graduation-cap text-[14px]" />
                  </span>
                  <div>
                    <p className="text-[12.5px] font-semibold">
                      M.D., Internal Medicine · Yale School of Medicine
                    </p>
                    <p className="text-[11.5px] u-color-text-tertiary">2009 – 2013</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Patient Volume &amp; Outcomes
              </h2>
              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between text-[12px] mb-1">
                    <span className="font-medium">
                      Consultation Load (this month)
                    </span>
                    <span className="u-color-text-tertiary">86 / 100</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                    <div className="h-full rounded-full u-background-color-primary-500 w-[86%]" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-[12px] mb-1">
                    <span className="font-medium">Procedure Success Rate</span>
                    <span className="u-color-text-tertiary">98.2%</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                    <div className="h-full rounded-full u-background-color-success-500 w-[98%]" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-[12px] mb-1">
                    <span className="font-medium">Patient Satisfaction</span>
                    <span className="u-color-text-tertiary">4.9 / 5</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                    <div className="h-full rounded-full u-background-color-warning-500 w-[98%]" />
                  </div>
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display font-bold text-[14px]">
                  Patient Reviews
                </h2>
                <Link
                  to={all_routes.doctorReviews}
                  className="text-[11.5px] font-semibold u-color-color-primary-600"
                >
                  View all 212 →
                </Link>
              </div>
              <div className="flex items-center gap-2 mb-3">
                <i className="icon-star text-[16px] u-color-color-warning-500" />
                <span className="text-[18px] font-bold">4.9</span>
                <span className="text-[12px] u-color-text-tertiary">
                  out of 5 · 212 reviews
                </span>
              </div>
              <div className="space-y-3">
                <div className="pb-3 u-border-bottom-1px-solid-border-subtle">
                  <div className="flex items-center gap-1 mb-1">
                    <i className="icon-star text-[12px] u-color-color-warning-500" />
                    <i className="icon-star text-[12px] u-color-color-warning-500" />
                    <i className="icon-star text-[12px] u-color-color-warning-500" />
                    <i className="icon-star text-[12px] u-color-color-warning-500" />
                    <i className="icon-star text-[12px] u-color-color-warning-500" />
                  </div>
                  <p className="text-[12.5px] italic u-color-text-secondary">
                    "Dr. Chen took the time to explain every step of my procedure.
                    Exceptional bedside manner."
                  </p>
                  <p className="text-[11px] mt-1 u-color-text-tertiary">
                    Patient, Jul 2026
                  </p>
                </div>
                <div>
                  <div className="flex items-center gap-1 mb-1">
                    <i className="icon-star text-[12px] u-color-color-warning-500" />
                    <i className="icon-star text-[12px] u-color-color-warning-500" />
                    <i className="icon-star text-[12px] u-color-color-warning-500" />
                    <i className="icon-star text-[12px] u-color-color-warning-500" />
                    <i className="icon-star text-[12px] u-color-text-tertiary" />
                  </div>
                  <p className="text-[12.5px] italic u-color-text-secondary">
                    "Very knowledgeable and answered all my questions. Wait time was a
                    bit long."
                  </p>
                  <p className="text-[11px] mt-1 u-color-text-tertiary">
                    Patient, Jun 2026
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="xl:col-span-4 space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">تماس</h2>
              <div className="space-y-2.5 text-[12.5px]">
                <p className="flex items-center gap-2">
                  <i className="icon-mail text-[13px] u-color-text-tertiary" />
                  amara.chen@dreamshospital.com
                </p>
                <p className="flex items-center gap-2">
                  <i className="icon-phone text-[13px] u-color-text-tertiary" />
                  +1 (415) 555-0142
                </p>
                <p className="flex items-center gap-2">
                  <i className="icon-map-pin text-[13px] u-color-text-tertiary" />
                  Cardiology Wing · Room 304
                </p>
                <p className="flex items-center gap-2">
                  <i className="icon-badge-check text-[13px] u-color-text-tertiary" />
                  License #MD-88421
                </p>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">
                Weekly Availability
              </h2>
              <div className="space-y-2 text-[12px]">
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">Mon – Wed</span>
                  <span className="font-medium">8:00 AM – 4:00 PM</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">Thu – Fri</span>
                  <span className="font-medium">10:00 AM – 6:00 PM</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">Saturday</span>
                  <span className="font-medium">9:00 AM – 1:00 PM</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">Sunday</span>
                  <span className="font-medium u-color-color-danger-600">بسته</span>
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">
                Upcoming Appointments
              </h2>
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ImageWithBasePath
                      src="assets/img/avatar/avatar-05.jpg"
                      className="size-7 rounded-full"
                      alt="R. Danso profile photo"
                    />
                    <div>
                      <p className="text-[12px] font-semibold">R. Danso</p>
                      <p className="text-[10.5px] u-color-text-tertiary">Follow-up</p>
                    </div>
                  </div>
                  <span className="text-[11px] font-medium u-color-text-tertiary">
                    2:30 PM
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ImageWithBasePath
                      src="assets/img/avatar/avatar-18.jpg"
                      className="size-7 rounded-full"
                      alt="T. Wexler patient photo"
                    />
                    <div>
                      <p className="text-[12px] font-semibold">T. Wexler</p>
                      <p className="text-[10.5px] u-color-text-tertiary">
                        New consultation
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] font-medium u-color-text-tertiary">
                    3:15 PM
                  </span>
                </div>
              </div>
              <button
                type="button"
                className="text-[11.5px] font-semibold block mt-3 u-color-color-primary-600"
                onClick={() => setScheduleOpen(true)}
              >
                View full schedule →
              </button>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">واحد</h2>
              <div className="flex items-center gap-2.5">
                <span className="icon-chip is-neutral size-10 shrink-0">
                  <i className="icon-heart-pulse text-[16px]" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[13px] font-semibold truncate">
                    Cardiology
                  </span>
                  <span className="block text-[11.5px] truncate u-color-text-tertiary">
                    12 physicians · Wing C, Floor 3
                  </span>
                </span>
              </div>
              <div className="pt-3 mt-3 space-y-1.5 text-[12px] u-border-top-1px-solid-border-subtle">
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-user text-[12px]" />
                  Department Head: Dr. Owen Marsh
                </p>
                <p className="flex items-center gap-2 u-color-text-tertiary">
                  <i className="icon-bed text-[12px]" />
                  18 beds · 4 cath labs
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <ScheduleModal open={scheduleOpen} onClose={() => setScheduleOpen(false)} />
      <AvailabilityModal open={availabilityOpen} onClose={() => setAvailabilityOpen(false)} />
    </>
  );
};

export default DoctorProfile;
