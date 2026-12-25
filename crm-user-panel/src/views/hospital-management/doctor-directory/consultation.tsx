import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { all_routes } from "../../../routes/all_routes";

const ConsultationPage = () => {
  return (
    <>
      <Breadcrumb title="Consultation" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link to={all_routes.doctorProfile} className="header-icon-btn" aria-label="بازگشت">
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">Consultation</h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                Renee Foster · Follow-up visit · In progress
              </p>
            </div>
          </div>
          <button type="button" className="btn btn-primary !text-[12.5px]">
            <i className="icon-check text-[13px]" />
            Complete Consultation
          </button>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="xl:col-span-8 space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">Vitals</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div>
                  <p className="text-[11px] u-color-text-tertiary">Blood Pressure</p>
                  <p className="text-[15px] font-bold mt-0.5">128/82</p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">Heart Rate</p>
                  <p className="text-[15px] font-bold mt-0.5">76 bpm</p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">دما</p>
                  <p className="text-[15px] font-bold mt-0.5">98.4°F</p>
                </div>
                <div>
                  <p className="text-[11px] u-color-text-tertiary">SpO2</p>
                  <p className="text-[15px] font-bold mt-0.5">98%</p>
                </div>
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">Clinical Notes</h2>
              <textarea
                rows={5}
                placeholder="Enter examination findings…"
                className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle"
                defaultValue="Patient reports improved chest pain since last visit. Continuing beta-blocker regimen. No new symptoms noted."
              />
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">Prescription</h2>
              <div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
                <div>
                  <p className="text-[12.5px] font-semibold">Metoprolol 50mg</p>
                  <p className="text-[11px] u-color-text-tertiary">1 tablet twice daily · 30 days</p>
                </div>
                <button type="button" className="header-icon-btn !size-7" aria-label="بستن">
                  <i className="icon-x text-[12px]" />
                </button>
              </div>
            </div>
          </div>

          <div className="xl:col-span-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">Patient Summary</h2>
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-[12.5px]">
                  <span className="u-color-text-tertiary">سن</span>
                  <span className="font-semibold">42</span>
                </div>
                <div className="flex items-center justify-between text-[12.5px]">
                  <span className="u-color-text-tertiary">حساسیت‌ها</span>
                  <span className="font-semibold">Penicillin</span>
                </div>
                <div className="flex items-center justify-between text-[12.5px]">
                  <span className="u-color-text-tertiary">Last Visit</span>
                  <span className="font-semibold">Jun 10, 2026</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default ConsultationPage;
