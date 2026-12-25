import { useState } from "react";
import Select from "../../../components/select/Select";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../../components/image-with-base-path";
import { all_routes } from "../../../routes/all_routes";
import { DOCTORS, DOCTOR_SPECIALTIES } from "./doctorDirectoryData";

const ALL_SPECIALTIES = "All Specialties";

const DoctorDirectory = () => {
  const [search, setSearch] = useState("");
  const [specialty, setSpecialty] = useState(ALL_SPECIALTIES);

  const term = search.trim().toLowerCase();
  const visibleDoctors = DOCTORS.filter(
    (doctor) =>
      (!term || doctor.name.toLowerCase().includes(term) || doctor.specialty.toLowerCase().includes(term)) &&
      (specialty === ALL_SPECIALTIES || doctor.specialty === specialty),
  );

  return (
    <>
      <Breadcrumb title="پزشکان" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display font-bold text-[19px]">Doctor Directory</h1>
            <p className="text-[12px] mt-0.5 text-tertiary">48 physicians across 12 departments</p>
          </div>
          <Link to={all_routes.doctorAdd} className="btn btn-primary !text-[12.5px]">
            <i className="icon-plus text-[13px]" />
            Add Doctor
          </Link>
        </div>
        <div className="surface-card p-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 min-w-[200px]">
              <i className="icon-search absolute top-1/2 -translate-y-1/2 start-3 text-[14px] text-tertiary" />
              <input
                type="text"
                placeholder="Search doctors…"
                className="w-full ps-9 pe-3 py-2 rounded-lg text-[12.5px] outline-none bg-sunken-bordered"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>
            <Select
              options={[
                { value: ALL_SPECIALTIES, label: ALL_SPECIALTIES },
                ...DOCTOR_SPECIALTIES.map((option) => ({ value: option, label: option })),
              ]}
              value={specialty}
              onChange={(value) => setSpecialty(value ?? "")}
            />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {visibleDoctors.map((doctor) => (
            <div key={doctor.id} className="surface-card p-4 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <Link to={all_routes.doctorProfile} className="flex items-center gap-3 min-w-0">
                  <ImageWithBasePath
                    src={doctor.photo}
                    className="size-12 rounded-full shrink-0 object-cover"
                    alt={`${doctor.name} profile photo`}
                  />
                  <div className="min-w-0">
                    <p className="text-[13px] font-semibold truncate">{doctor.name}</p>
                    <p className="text-[11.5px] text-tertiary truncate">
                      {doctor.specialty} · {doctor.credentials}
                    </p>
                  </div>
                </Link>
                <span className={doctor.availabilityBadgeClass}>{doctor.availabilityLabel}</span>
              </div>
              <div className="flex items-center gap-1.5 mt-2.5">
                <i className="icon-star text-[12px] text-warning-500" />
                <span className="text-[12px] font-semibold">{doctor.rating.toFixed(1)}</span>
                <span className="text-[11px] text-tertiary">({doctor.reviews} reviews)</span>
                <span className="text-[11px] text-tertiary">· {doctor.yearsExp} yrs exp</span>
              </div>
              <div className="mt-3 pt-3 space-y-1 text-[11.5px] text-tertiary border-t u-border-color-border-subtle">
                <p className="flex items-center gap-1.5 truncate">
                  <i className="icon-map-pin text-[12px] shrink-0" />
                  {doctor.location}
                </p>
                <p className="flex items-center gap-1.5">
                  <i className="icon-calendar-days text-[12px] shrink-0" />
                  Next slot: {doctor.nextSlot}
                </p>
                <p className="flex items-center gap-1.5">
                  <i className="icon-badge-check text-[12px] shrink-0" />
                  Consultation fee: ${doctor.fee}
                </p>
              </div>
              <div className="flex items-center gap-2 mt-3">
                <Link to={all_routes.doctorProfile} className="btn btn-outline !text-[11.5px] flex-1 !py-1.5">
                  View Profile
                </Link>
                <Link to={all_routes.appointmentAdd} className="btn btn-primary !text-[11.5px] flex-1 !py-1.5">
                  Book
                </Link>
              </div>
            </div>
          ))}
        </div>
      </main>
    </>
  );
};

export default DoctorDirectory;
