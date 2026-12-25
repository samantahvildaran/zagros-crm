import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { all_routes } from "../../../routes/all_routes";

type TakeawayOrder = {
  no: string;
  customer: string;
  items: string;
  total: string;
  status: string;
  badge: string;
};

const TAKEAWAY_ORDERS: TakeawayOrder[] = [
  {
    no: "TA-4821",
    customer: "Walk-in",
    items: "2 items",
    total: "$28.00",
    status: "Ready for Pickup",
    badge: "badge-success",
  },
  {
    no: "TA-4818",
    customer: "Phone order · Diane W.",
    items: "4 items",
    total: "$46.50",
    status: "Preparing",
    badge: "badge-warning",
  },
];

const OrderTakeaway = () => (
  <>
    <Breadcrumb title="سفارش‌ها" />
    <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link
            to={all_routes.orderBoard}
            className="header-icon-btn"
            aria-label="بازگشت"
          >
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">
              Takeaway Orders
            </h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              6 orders awaiting pickup
            </p>
          </div>
        </div>
        <Link
          to={all_routes.orderTakeawayAdd}
          className="btn btn-primary !text-[12.5px]"
        >
          <i className="icon-plus text-[13px]" />
          New Takeaway Order
        </Link>
      </div>

      <div className="surface-card !p-0 overflow-hidden">
        <div className="overflow-x-auto scroll-thin">
          <table className="data-table w-full min-w-[700px]">
            <thead>
              <tr>
                <th scope="col">Order #</th>
                <th scope="col">مشتری</th>
                <th scope="col">موارد</th>
                <th scope="col">مجموع</th>
                <th scope="col">وضعیت</th>
              </tr>
            </thead>
            <tbody>
              {TAKEAWAY_ORDERS.map((order) => (
                <tr key={order.no}>
                  <td className="font-semibold">{order.no}</td>
                  <td className="u-color-text-tertiary">{order.customer}</td>
                  <td className="u-color-text-tertiary">{order.items}</td>
                  <td>{order.total}</td>
                  <td>
                    <span className={`badge-soft ${order.badge}`}>
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  </>
);

export default OrderTakeaway;
