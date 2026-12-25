import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { all_routes } from "../../../routes/all_routes";

const TableReservations = () => {
  return (
    <>
      <Breadcrumb title="رزروها" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              to={all_routes.tableFloorMap}
              className="header-icon-btn"
              aria-label="بازگشت"
            >
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">
                Table Reservations
              </h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                Today's bookings
              </p>
            </div>
          </div>
          <Link
            to={all_routes.reservationAdd}
            className="btn btn-primary !text-[12.5px]"
          >
            <i className="icon-plus text-[13px]" />
            رزرو جدید
          </Link>
        </div>
        <div className="surface-card !p-0 overflow-hidden">
          <div className="overflow-x-auto scroll-thin">
            <table className="data-table w-full min-w-[600px]">
              <thead>
                <tr>
                  <th scope="col">زمان</th>
                  <th scope="col">Table</th>
                  <th scope="col">Guest</th>
                  <th scope="col">Party Size</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="font-semibold">6:00 PM</td>
                  <td className="u-color-text-tertiary">T2</td>
                  <td className="u-color-text-tertiary">Ahmed Hassan</td>
                  <td className="u-color-text-tertiary">3</td>
                </tr>
                <tr>
                  <td className="font-semibold">6:30 PM</td>
                  <td className="u-color-text-tertiary">T7</td>
                  <td className="u-color-text-tertiary">Elena Petrova</td>
                  <td className="u-color-text-tertiary">5</td>
                </tr>
                <tr>
                  <td className="font-semibold">7:00 PM</td>
                  <td className="u-color-text-tertiary">T3</td>
                  <td className="u-color-text-tertiary">Renee Foster</td>
                  <td className="u-color-text-tertiary">4</td>
                </tr>
                <tr>
                  <td className="font-semibold">7:00 PM</td>
                  <td className="u-color-text-tertiary">T13</td>
                  <td className="u-color-text-tertiary">David Kim</td>
                  <td className="u-color-text-tertiary">2</td>
                </tr>
                <tr>
                  <td className="font-semibold">7:15 PM</td>
                  <td className="u-color-text-tertiary">T5</td>
                  <td className="u-color-text-tertiary">Sofia Rossi</td>
                  <td className="u-color-text-tertiary">6</td>
                </tr>
                <tr>
                  <td className="font-semibold">7:45 PM</td>
                  <td className="u-color-text-tertiary">T10</td>
                  <td className="u-color-text-tertiary">Thabo Nkosi</td>
                  <td className="u-color-text-tertiary">2</td>
                </tr>
                <tr>
                  <td className="font-semibold">8:00 PM</td>
                  <td className="u-color-text-tertiary">T17</td>
                  <td className="u-color-text-tertiary">Grace Okafor</td>
                  <td className="u-color-text-tertiary">4</td>
                </tr>
                <tr>
                  <td className="font-semibold">8:00 PM</td>
                  <td className="u-color-text-tertiary">T9</td>
                  <td className="u-color-text-tertiary">Lucas Meyer</td>
                  <td className="u-color-text-tertiary">3</td>
                </tr>
                <tr>
                  <td className="font-semibold">8:30 PM</td>
                  <td className="u-color-text-tertiary">T14</td>
                  <td className="u-color-text-tertiary">Marcus Lee</td>
                  <td className="u-color-text-tertiary">2</td>
                </tr>
                <tr>
                  <td className="font-semibold">9:00 PM</td>
                  <td className="u-color-text-tertiary">T4</td>
                  <td className="u-color-text-tertiary">Priya Nair</td>
                  <td className="u-color-text-tertiary">5</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </>
  );
};

export default TableReservations;
