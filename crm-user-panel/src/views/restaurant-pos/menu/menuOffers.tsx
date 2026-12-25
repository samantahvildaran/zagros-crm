import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { all_routes } from "../../../routes/all_routes";

const OFFERS = [
  {
    id: "OF-1",
    title: "20% off all desserts",
    window: "Weekdays 2-5 PM",
    status: "Active",
    badge: "badge-success",
    chip: "is-success",
  },
];

const MenuOffers = () => (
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
            <h1 className="font-display font-bold text-[19px]">Offers</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              Active promotions
            </p>
          </div>
        </div>
        <Link
          to={all_routes.menuOfferAdd}
          className="btn btn-primary !text-[12.5px]"
        >
          <i className="icon-plus text-[13px]" />
          Create Offer
        </Link>
      </div>

      {OFFERS.map((offer) => (
        <div
          key={offer.id}
          className="surface-card p-4 flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <span className={`icon-chip ${offer.chip} size-10`}>
              <i className="icon-tag text-[17px]" />
            </span>
            <div>
              <p className="text-[12.5px] font-semibold">{offer.title}</p>
              <p className="text-[11px] u-color-text-tertiary">{offer.window}</p>
            </div>
          </div>
          <span className={`badge-soft ${offer.badge}`}>{offer.status}</span>
        </div>
      ))}
    </main>
  </>
);

export default MenuOffers;
