import FilterDrawer from "../../../components/filter-drawer/FilterDrawer";
import FilterRangeSlider from "../../../components/filter-drawer/FilterRangeSlider";
import { TAG_ACTIVE_BG, toggleButtonStyle, type FilterDrawerState } from "../../../components/filter-drawer/useFilterDrawer";
import Select from "../../../components/select/Select";
import { PATIENT_FILTERS } from "./patientsData";

const SECTION_TITLE =
  "flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wide mb-2.5 u-color-text-tertiary";
const CHECK_LABEL =
  "flex items-center gap-2 text-[12.5px] font-medium p-2 rounded-lg cursor-pointer u-background-surface-sunken";
const CHECK_INPUT = "filter-check size-4 rounded u-accent-color-color-primary-600";
const selectOptions = (values: string[]) => values.map((value) => ({ value, label: value }));

interface PatientsFilterDrawerProps {
  open: boolean;
  onClose: () => void;
  filters: FilterDrawerState;
  resultCount: number;
}

export const PatientsFilterDrawer = ({ open, onClose, filters, resultCount }: PatientsFilterDrawerProps) => (
  <FilterDrawer open={open} onClose={onClose} filters={filters} resultCount={resultCount}>
    <div className="surface-card p-3.5">
      <p className={SECTION_TITLE}>
        <i className="icon-toggle-right text-[12px]" />
        Patient Status
      </p>
      <div className="grid grid-cols-2 gap-2">
        {PATIENT_FILTERS.checks.Status.options.map((status) => (
          <label key={status} className={CHECK_LABEL}>
            <input
              type="checkbox"
              className={CHECK_INPUT}
              checked={filters.isChecked("Status", status)}
              onChange={() => filters.toggleCheck("Status", status)}
            />
            {status}
          </label>
        ))}
      </div>
    </div>

    <div className="surface-card p-3.5">
      <p className={SECTION_TITLE}>
        <i className="icon-hospital text-[12px]" />
        واحد
      </p>
      <Select
        aria-label="واحد"
        options={selectOptions(PATIENT_FILTERS.selects.department.options)}
        value={filters.values.selects.department}
        onChange={(value) => filters.setSelect("department", value ?? "All Departments")}
      />
    </div>

    <div className="surface-card p-3.5">
      <p className={SECTION_TITLE}>
        <i className="icon-stethoscope text-[12px]" />
        Attending Doctor
      </p>
      <Select
        aria-label="Attending Doctor"
        options={selectOptions(PATIENT_FILTERS.selects.doctor.options)}
        value={filters.values.selects.doctor}
        onChange={(value) => filters.setSelect("doctor", value ?? "All Doctors")}
      />
    </div>

    <FilterRangeSlider
      label="Patient Age"
      icon="icon-cake"
      min={PATIENT_FILTERS.ranges.age.min}
      max={PATIENT_FILTERS.ranges.age.max}
      value={filters.values.ranges.age}
      onChange={(value) => filters.setRange("age", value)}
    />

    <div className="surface-card p-3.5">
      <p className={SECTION_TITLE}>
        <i className="icon-tag text-[12px]" />
        Admission Type
      </p>
      <div className="flex flex-wrap gap-1.5">
        {PATIENT_FILTERS.tags.options.map((tag, index) => {
          const active = filters.values.tags.includes(tag);
          return (
            <button
              key={tag}
              type="button"
              aria-pressed={active}
              className={`tag-btn${active ? " is-active" : ""} px-2.5 py-1 rounded-full text-[11px] ${
                index === 0 ? "font-semibold" : "font-medium"
              }`}
              style={toggleButtonStyle(active, TAG_ACTIVE_BG)}
              onClick={() => filters.toggleTag(tag)}
            >
              {tag}
            </button>
          );
        })}
      </div>
    </div>
  </FilterDrawer>
);
