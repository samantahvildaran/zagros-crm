import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { all_routes } from "../../../routes/all_routes";

const DECLARED = [
  { icon: "icon-milk", label: "Dairy" },
  { icon: "icon-wheat", label: "Gluten" },
];

const MAY_CONTAIN = [{ icon: "icon-nut", label: "Nuts" }];

type MatrixEntry = {
  icon: string;
  label: string;
  // "declared" is highlighted, "trace" is the neutral cross-contamination tile,
  // "none" is the dimmed one.
  state: "declared" | "trace" | "none";
};

const MATRIX: MatrixEntry[] = [
  { icon: "icon-milk", label: "Dairy", state: "declared" },
  { icon: "icon-wheat", label: "Gluten", state: "declared" },
  { icon: "icon-egg", label: "Eggs", state: "none" },
  { icon: "icon-fish", label: "Fish", state: "none" },
  { icon: "icon-shell", label: "Shellfish", state: "none" },
  { icon: "icon-nut", label: "Nuts", state: "trace" },
  { icon: "icon-bean", label: "Soy", state: "none" },
];

const TILE = {
  declared: "bg-[var(--color-warning-50)]",
  trace: "bg-[var(--color-neutral-100)]",
  none: "bg-[var(--surface-sunken)] opacity-[0.5]",
};
const TILE_ICON = {
  declared: "text-[var(--color-warning-600)]",
  trace: "text-[var(--text-secondary)]",
  none: "text-[var(--text-tertiary)]",
};

const MenuAllergens = () => (
  <>
    <Breadcrumb title="منو" />
    <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
      <div className="flex items-center gap-3">
        <Link
          to={all_routes.menuBuilder}
          className="header-icon-btn"
          aria-label="بازگشت"
        >
          <i className="icon-arrow-left text-[15px]" />
        </Link>
        <div>
          <h1 className="font-display font-bold text-[19px]">Allergens</h1>
          <p className="text-[12px] mt-0.5 u-color-text-tertiary">
            Caesar Salad · Allergen declaration
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 p-3.5 rounded-lg text-[12.5px] font-medium bg-[var(--color-warning-50)] text-[var(--color-warning-700)]">
        <i className="icon-triangle-alert text-[14px]" />
        This item contains 2 declared allergens and 1 cross-contamination risk
      </div>

      <div className="surface-card p-5">
        <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-3 text-[var(--text-tertiary)]">
          Declared Allergens
        </p>
        <div className="flex flex-wrap gap-1.5">
          {DECLARED.map((item) => (
            <span key={item.label} className="badge-soft badge-warning">
              <i className={`${item.icon} text-[10px] me-1`} />
              {item.label}
            </span>
          ))}
        </div>
        <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-3 mt-5 text-[var(--text-tertiary)]">
          May Contain (Cross-Contamination)
        </p>
        <div className="flex flex-wrap gap-1.5">
          {MAY_CONTAIN.map((item) => (
            <span key={item.label} className="badge-soft badge-neutral">
              <i className={`${item.icon} text-[10px] me-1`} />
              {item.label}
            </span>
          ))}
        </div>
      </div>

      <div className="surface-card p-5">
        <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-3 text-[var(--text-tertiary)]">
          Full Allergen Matrix
        </p>
        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
          {MATRIX.map((entry) => (
            <div
              key={entry.label}
              className={`flex flex-col items-center gap-1.5 p-3 rounded-lg ${TILE[entry.state]}`}
            >
              <i className={`${entry.icon} text-[16px] ${TILE_ICON[entry.state]}`} />
              <span className="text-[10px] font-semibold text-center">
                {entry.label}
                {entry.state === "trace" && (
                  <span className="block text-[var(--text-tertiary)]">(trace)</span>
                )}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="surface-card p-5 mnal-cx-1">
        <p className="text-[12.5px] font-semibold mb-1 flex items-center gap-2">
          <i className="icon-info text-[13px] text-[var(--color-primary-600)]" />
          Kitchen Preparation Note
        </p>
        <p className="text-[11.5px] text-[var(--text-tertiary)]">
          Prepared in a kitchen that also handles tree nuts. Guests with severe
          allergies should notify staff before ordering.
        </p>
      </div>
    </main>
  </>
);

export default MenuAllergens;
