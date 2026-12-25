import { useState } from "react";
import Select from "../../../components/select/Select";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../../components/image-with-base-path";
import { all_routes } from "../../../routes/all_routes";

interface BedOption {
  id: string;
  label: string;
  meta: string;
  rate: string;
}

const BED_OPTIONS: BedOption[] = [
  { id: "303", label: "Bed 303", meta: "Single · Window · Telemetry", rate: "$620 / night" },
  { id: "308", label: "Bed 308", meta: "Double · O2 outlet", rate: "$480 / night" },
  { id: "312", label: "Bed 312", meta: "Single · Isolation-ready", rate: "$710 / night" },
];

const EQUIPMENT_OPTIONS = ["Cardiac monitor", "Oxygen concentrator", "IV pump", "Wheelchair access"];

const BedAllocation = () => {
  const [selectedBedId, setSelectedBedId] = useState(BED_OPTIONS[0].id);
  const [equipment, setEquipment] = useState<string[]>(["Cardiac monitor"]);
  const [notes, setNotes] = useState("");
  const selectedBed = BED_OPTIONS.find((bed) => bed.id === selectedBedId) ?? BED_OPTIONS[0];

  const toggleEquipment = (item: string) => {
    setEquipment((current) => (current.includes(item) ? current.filter((entry) => entry !== item) : [...current, item]));
  };

  return (
    <>
      <Breadcrumb title="Bed Allocation" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex items-center gap-3 mb-1">
          <Link to={all_routes.floorLayout} className="header-icon-btn" aria-label="بازگشت">
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">Bed Allocation</h1>
            <p className="text-[12px] mt-0.5 text-tertiary">Assign an available bed to a patient</p>
          </div>
        </div>
        <form className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="xl:col-span-8 space-y-4">
            {/* ============ Patient ============ */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">بیمار</h2>
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary" htmlFor="bedAllocation_1">
                  Select Patient
                </label>
                <Select
                  inputId="bedAllocation_1"
                  options={[
                    { value: "Renee Foster · Admitted Jul 21", label: "Renee Foster · Admitted Jul 21" },
                    { value: "K. Ferro · Admitted Jul 24", label: "K. Ferro · Admitted Jul 24" },
                    { value: "T. Wexler · Admitted Jul 25", label: "T. Wexler · Admitted Jul 25" },
                  ]}
                  defaultValue="Renee Foster · Admitted Jul 21"
                />
              </div>
              <div className="flex items-start gap-3 mt-4 p-3 rounded-lg u-background-surface-sunken">
                <ImageWithBasePath
                  src="assets/img/avatar/avatar-22.jpg"
                  className="size-11 rounded-full shrink-0 object-cover"
                  alt="Renee Foster patient photo"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="text-[13px] font-semibold">Renee Foster</p>
                    <span className="badge-soft badge-danger !text-[9.5px] !py-0.5 !px-1.5">اولویت بالا</span>
                  </div>
                  <p className="text-[11px] text-tertiary mt-0.5">42F · MRN-8752 · Admitted Jul 21, 2026</p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-3 text-[11.5px]">
                    <div>
                      <p className="text-[10px] text-tertiary uppercase tracking-wide">Diagnosis</p>
                      <p className="font-semibold mt-0.5">Acute pancreatitis</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-tertiary uppercase tracking-wide">Attending</p>
                      <p className="font-semibold mt-0.5">Dr. A. Kessler</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-tertiary uppercase tracking-wide">Mobility</p>
                      <p className="font-semibold mt-0.5">Wheelchair</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-tertiary uppercase tracking-wide">حساسیت‌ها</p>
                      <p className="font-semibold mt-0.5 u-color-color-danger-600">Penicillin</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* ============ Ward & Bed ============ */}
            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-3.5">
                <h2 className="font-display font-bold text-[14px]">Ward &amp; Bed</h2>
                <span className="badge-soft badge-info !text-[10px]">14 / 18 beds occupied</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary" htmlFor="bedAllocation_2">
                    Ward
                  </label>
                  <Select
                    inputId="bedAllocation_2"
                    options={[
                      { value: "Cardiology Ward · 3rd Floor", label: "Cardiology Ward · 3rd Floor" },
                      { value: "General Ward · 1st Floor", label: "General Ward · 1st Floor" },
                      { value: "ICU · 2nd Floor", label: "ICU · 2nd Floor" },
                    ]}
                    defaultValue="Cardiology Ward · 3rd Floor"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary" htmlFor="bedAllocation_3">
                    Room Type
                  </label>
                  <Select
                    inputId="bedAllocation_3"
                    options={[
                      { value: "Any", label: "Any" },
                      { value: "Single", label: "Single" },
                      { value: "Double", label: "Double" },
                      { value: "Isolation", label: "Isolation" },
                    ]}
                    defaultValue="Any"
                  />
                </div>
              </div>
              <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 mt-4 block text-tertiary">
                Available Bed
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mt-1.5 select-card-group">
                {BED_OPTIONS.map((bed) => {
                  const active = bed.id === selectedBedId;
                  return (
                    <button
                      key={bed.id}
                      type="button"
                      className={`select-card p-3 rounded-lg text-start${active ? " is-active u-background-color-primary-50_border-1-5px-solid-color-primary" : " bg-sunken-transparent-border"}`}
                      onClick={() => setSelectedBedId(bed.id)}
                    >
                      <span className="flex items-center justify-between">
                        <span className="block text-[12.5px] font-semibold">{bed.label}</span>
                        <i
                          className={`select-card-check icon-check-circle text-[13px] u-color-color-primary-600${active ? "" : " hidden"}`}
                        />
                      </span>
                      <span className="block text-[10.5px] text-tertiary mt-1">{bed.meta}</span>
                      <span className="block text-[10.5px] text-tertiary">{bed.rate}</span>
                    </button>
                  );
                })}
              </div>
            </div>
            {/* ============ Allocation Preferences ============ */}
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">Allocation Preferences</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary" htmlFor="bedAllocation_4">
                    اولویت
                  </label>
                  <Select
                    inputId="bedAllocation_4"
                    options={[
                      { value: "High · clinically urgent", label: "High · clinically urgent" },
                      { value: "Standard", label: "Standard" },
                      { value: "Low · elective", label: "Low · elective" },
                    ]}
                    defaultValue="High · clinically urgent"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary" htmlFor="bedAllocation_5">
                    Insurance / Billing
                  </label>
                  <Select
                    inputId="bedAllocation_5"
                    options={[
                      { value: "Private · BlueShield PPO", label: "Private · BlueShield PPO" },
                      { value: "Medicare", label: "Medicare" },
                      { value: "Self-pay", label: "Self-pay" },
                    ]}
                    defaultValue="Private · BlueShield PPO"
                  />
                </div>
              </div>
              <div className="mt-4">
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 block text-tertiary">
                  Required Equipment
                </label>
                <div className="flex flex-wrap gap-2">
                  {EQUIPMENT_OPTIONS.map((item) => (
                    <label
                      key={item}
                      className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11.5px] font-medium cursor-pointer u-background-surface-sunken"
                    >
                      <input type="checkbox" checked={equipment.includes(item)} onChange={() => toggleEquipment(item)} />
                      {item}
                    </label>
                  ))}
                </div>
              </div>
              <div className="mt-4">
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                  Notes for Housekeeping / Transfer Team
                </label>
                <textarea
                  rows={3}
                  className="w-full field-control"
                  placeholder="e.g. patient requires bariatric transfer assistance…"
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                />
              </div>
            </div>
          </div>
          {/* ============ Right Rail: Summary ============ */}
          <div className="xl:col-span-4 space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">Allocation Summary</h2>
              <div className="space-y-2.5 text-[12.5px]">
                <div className="flex items-center justify-between">
                  <span className="text-tertiary">بیمار</span>
                  <span className="font-semibold">Renee Foster</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-tertiary">بخش</span>
                  <span className="font-semibold">Cardiology · 3F</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-tertiary">Bed</span>
                  <span className="font-semibold">{selectedBed.label.replace("Bed ", "")} · {selectedBed.meta.split(" · ")[0]}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-tertiary">نرخ</span>
                  <span className="font-semibold">{selectedBed.rate}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-tertiary">اولویت</span>
                  <span className="badge-soft badge-danger !text-[10px]">زیاد</span>
                </div>
              </div>
              <div className="ai-callout rounded-xl p-3 mt-4">
                <p className="text-[12px] leading-snug font-medium">
                  <i className="icon-sparkle text-[12px] me-1" />
                  Bed 303 matches all required equipment and is closest to the nursing station for high-priority
                  monitoring.
                </p>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">Recent Allocations</h2>
              <ul className="space-y-3">
                <li className="flex items-start gap-2.5">
                  <i className="icon-bed text-[13px] mt-0.5 u-color-color-success-500" />
                  <div>
                    <p className="text-[12px] font-medium">T. Wexler assigned to Bed 303</p>
                    <p className="text-[10.5px] text-tertiary">25 min ago · Dr. Patel</p>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <i className="icon-bed text-[13px] mt-0.5 u-color-color-success-500" />
                  <div>
                    <p className="text-[12px] font-medium">N. Osei assigned to Bed 305-A</p>
                    <p className="text-[10.5px] text-tertiary">2 hr ago · Dr. Kessler</p>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <i className="icon-arrow-right-left text-[13px] mt-0.5 u-color-color-info-500" />
                  <div>
                    <p className="text-[12px] font-medium">M. Quist transferred from ICU to Bed 306</p>
                    <p className="text-[10.5px] text-tertiary">5 hr ago · Charge Nurse</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </form>
      </main>
      <div className="sticky bottom-0 z-40 border-t bg-raised-border-color">
        <div className="px-4 lg:px-6 py-4 flex items-center justify-between gap-2">
          <Link to={all_routes.floorLayout} className="btn btn-outline !text-[12.5px] order-last ms-auto">
            انصراف
          </Link>
          <button type="button" className="btn btn-primary !text-[12.5px]">
            <i className="icon-check text-[13px]" />
            Confirm Allocation
          </button>
        </div>
      </div>
    </>
  );
};

export default BedAllocation;
