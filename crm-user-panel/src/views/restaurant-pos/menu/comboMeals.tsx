import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { all_routes } from "../../../routes/all_routes";

const STATS = [
  { label: "Active Combos", value: "4" },
  { label: "Orders This Week", value: "312" },
  { label: "Avg Savings", value: "$3.85" },
  { label: "Top Combo", value: "Lunch Special" },
];

type Combo = {
  id: string;
  name: string;
  icon: string;
  iconColor: string;
  savings: string;
  savingsBadge: string;
  items: string;
  price: string;
  wasPrice: string;
  sold: string;
  // The right-hand note in the footer, when the combo has one.
  note: string | null;
  paused: boolean;
};

const COMBOS: Combo[] = [
  {
    id: "CB-1",
    name: "Lunch Special",
    icon: "icon-flame",
    iconColor: "text-[var(--color-warning-600)]",
    savings: "$4.50 savings",
    savingsBadge: "badge-success",
    items: "Margherita Pizza (S) + Caesar Salad + Sparkling Water",
    price: "$26.00",
    wasPrice: "$30.50",
    sold: "142 sold this week",
    note: "11am–3pm only",
    paused: false,
  },
  {
    id: "CB-2",
    name: "Family Feast",
    icon: "icon-users",
    iconColor: "text-[var(--color-primary-600)]",
    savings: "$9.00 savings",
    savingsBadge: "badge-success",
    items: "2× Large Pizza + Garlic Bread + 4× Soft Drink",
    price: "$54.00",
    wasPrice: "$63.00",
    sold: "86 sold this week",
    note: null,
    paused: false,
  },
  {
    id: "CB-3",
    name: "Date Night Duo",
    icon: "icon-moon",
    iconColor: "text-[var(--color-accent-600)]",
    savings: "$6.00 savings",
    savingsBadge: "badge-success",
    items: "2× Pasta + Garlic Bread + Bottle of Wine",
    price: "$48.00",
    wasPrice: "$54.00",
    sold: "54 sold this week",
    note: null,
    paused: false,
  },
  {
    id: "CB-4",
    name: "Kids Combo",
    icon: "icon-child",
    iconColor: "text-[var(--text-tertiary)]",
    savings: "$2.00 savings",
    savingsBadge: "badge-neutral",
    items: "Mini Pizza + Juice Box + Ice Cream Cup",
    price: "$9.50",
    wasPrice: "$11.50",
    sold: "30 sold last week",
    note: null,
    paused: true,
  },
];

const ComboMeals = () => (
  <>
    <Breadcrumb title="منو" />
    <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link
            to={all_routes.menuBuilder}
            className="header-icon-btn"
            aria-label="بازگشت"
          >
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">Combo Meals</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              Bundled deals across the menu
            </p>
          </div>
        </div>
        <Link
          to={all_routes.comboMealAdd}
          className="btn btn-primary !text-[12.5px]"
        >
          <i className="icon-plus text-[13px]" />
          Create Combo
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {STATS.map((stat) => (
          <div key={stat.label} className="surface-card p-4">
            <p className="text-[11px] text-[var(--text-tertiary)]">{stat.label}</p>
            <p className="text-[19px] font-bold mt-0.5">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {COMBOS.map((combo) => (
          <div
            key={combo.id}
            className={`surface-card p-4${combo.paused ? " opacity-[0.65]" : ""}`}
          >
            <div className="flex items-center justify-between">
              <p className="text-[13px] font-semibold flex items-center gap-2">
                <i className={`${combo.icon} text-[12px] ${combo.iconColor}`} />
                {combo.name}
                {combo.paused && (
                  <span className="badge-soft badge-neutral !text-[10px]">
                    Paused
                  </span>
                )}
              </p>
              <span className={`badge-soft ${combo.savingsBadge}`}>
                {combo.savings}
              </span>
            </div>
            <p className="text-[11.5px] mt-1.5 text-[var(--text-tertiary)]">
              {combo.items}
            </p>
            <p className="text-[15px] font-bold mt-2">
              {combo.price}{" "}
              <span className="text-[11px] font-normal line-through text-[var(--text-tertiary)]">
                {combo.wasPrice}
              </span>
            </p>
            <div className="flex items-center justify-between mt-3 pt-3 border-t text-[11px] border-[var(--border-subtle)] text-[var(--text-tertiary)]">
              <span>{combo.sold}</span>
              {combo.note && (
                <span className="badge-soft badge-neutral !text-[10px]">
                  {combo.note}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </main>
  </>
);

export default ComboMeals;
