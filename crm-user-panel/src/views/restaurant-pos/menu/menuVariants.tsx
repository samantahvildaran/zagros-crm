import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { all_routes } from "../../../routes/all_routes";

const SIZES = [
  { label: 'Small (8")', price: "$14.00", selected: false, note: null },
  { label: 'Medium (12")', price: "$18.00", selected: true, note: "Most popular" },
  { label: 'Large (16")', price: "$24.00", selected: false, note: null },
];

const CRUSTS = [
  { label: "Thin Crust", selected: false, extra: null },
  { label: "Classic", selected: true, extra: null },
  { label: "Stuffed Crust", selected: false, extra: "+$2.50" },
];

const TOPPINGS = [
  { label: "Extra Cheese", price: "+$1.50", selected: true },
  { label: "Mushrooms", price: "+$1.00", selected: false },
  { label: "Fresh Basil", price: "+$0.75", selected: false },
];

const MenuVariants = () => (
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
          <h1 className="font-display font-bold text-[19px]">Variants</h1>
          <p className="text-[12px] mt-0.5 u-color-text-tertiary">
            Margherita Pizza
          </p>
        </div>
      </div>

      <div className="surface-card !p-0 overflow-hidden">
        <div className="p-5 flex items-center gap-4 border-b menu-variants-header-gradient">
          <span className="grid place-items-center size-14 rounded-xl shrink-0 bg-[var(--color-warning-100)] text-[var(--color-warning-700)]">
            <i className="icon-pizza text-[24px]" />
          </span>
          <div>
            <p className="text-[14px] font-bold">Margherita Pizza</p>
            <p className="text-[11.5px] mt-0.5 text-[var(--text-tertiary)]">
              Wood-fired &middot; classic tomato &amp; mozzarella
            </p>
            <span className="badge-soft badge-warning !text-[10px] mt-1.5 inline-flex">
              <i className="icon-flame text-[9px] me-1" />
              Bestseller
            </span>
          </div>
        </div>

        <div className="p-5">
          <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2.5 text-[var(--text-tertiary)]">
            Size
          </p>
          <div className="space-y-2.5">
            {SIZES.map((size) => (
              <label
                key={size.label}
                className={`flex items-center justify-between p-3 rounded-lg cursor-pointer bg-[var(--surface-sunken)]${
                  size.selected
                    ? " shadow-[inset_0_0_0_1.5px_var(--color-primary-500)]"
                    : ""
                }`}
              >
                <span className="flex items-center gap-2.5 text-[12.5px] font-semibold">
                  <input
                    type="radio"
                    name="pizzaSize"
                    defaultChecked={size.selected}
                    className="accent-[var(--color-primary-600)]"
                  />
                  {size.label}
                  {size.note && (
                    <span className="badge-soft badge-neutral !text-[10px]">
                      {size.note}
                    </span>
                  )}
                </span>
                <span className="font-semibold text-[12.5px]">{size.price}</span>
              </label>
            ))}
          </div>

          <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2.5 mt-5 text-[var(--text-tertiary)]">
            Crust
          </p>
          <div className="flex flex-wrap gap-2">
            {CRUSTS.map((crust) => (
              <span
                key={crust.label}
                className={`badge-soft badge-neutral${
                  crust.selected
                    ? " shadow-[inset_0_0_0_1.5px_var(--color-primary-500)]"
                    : ""
                }`}
              >
                {crust.label}
                {crust.selected && <i className="icon-check text-[9px] ms-1" />}
                {crust.extra && (
                  <span className="ms-1 text-[var(--text-tertiary)]">
                    {crust.extra}
                  </span>
                )}
              </span>
            ))}
          </div>

          <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2.5 mt-5 text-[var(--text-tertiary)]">
            Extra Toppings
          </p>
          <div className="space-y-2">
            {TOPPINGS.map((topping) => (
              <label
                key={topping.label}
                className="flex items-center justify-between p-2.5 rounded-lg text-[12px] font-medium bg-[var(--surface-sunken)]"
              >
                <span className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    defaultChecked={topping.selected}
                    className="accent-[var(--color-primary-600)]"
                  />
                  {topping.label}
                </span>
                <span className="text-[var(--text-tertiary)]">{topping.price}</span>
              </label>
            ))}
          </div>

          <div className="flex items-center justify-between pt-4 mt-5 border-t border-[var(--border-subtle)]">
            <span className="text-[13px] font-semibold">مجموع</span>
            <span className="text-[17px] font-bold">$19.50</span>
          </div>
        </div>
      </div>
    </main>
  </>
);

export default MenuVariants;
