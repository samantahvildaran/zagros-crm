import { Link } from "react-router-dom"
import { all_routes } from "../../../routes/all_routes"

const BookingPayment = () => {
  return (
    <><main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
  <div className="flex items-center gap-3">
    <Link
      to={all_routes.bookingDetails}
      className="header-icon-btn"
      aria-label="بازگشت"
    >
      <i className="icon-arrow-left text-[15px]" />
    </Link>
    <div>
      <h1 className="font-display font-bold text-[19px]">Payment Details</h1>
      <p className="text-[12px] mt-0.5 text-tertiary">BK-7712 · Renee Foster</p>
    </div>
  </div>
  <div className="surface-card p-5">
    <h2 className="font-display font-bold text-[14px] mb-4">Payment Summary</h2>
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
      <div>
        <p className="text-[11px] text-tertiary">مجموع</p>
        <p className="text-[14px] font-semibold mt-0.5">$2,840.00</p>
      </div>
      <div>
        <p className="text-[11px] text-tertiary">پرداخت‌شده</p>
        <p className="text-[14px] font-semibold mt-0.5 text-success-600">
          $2,840.00
        </p>
      </div>
      <div>
        <p className="text-[11px] text-tertiary">روش</p>
        <p className="text-[14px] font-semibold mt-0.5">Visa ****9021</p>
      </div>
      <div>
        <p className="text-[11px] text-tertiary">وضعیت</p>
        <p className="text-[14px] font-semibold mt-0.5">
          <span className="badge-soft badge-success">پرداخت‌شده</span>
        </p>
      </div>
    </div>
  </div>
  <div className="surface-card !p-0 overflow-hidden">
    <h2 className="font-display font-bold text-[14px] p-5 pb-0">
      Transaction Log
    </h2>
    <div className="overflow-x-auto scroll-thin p-5">
      <table className="data-table w-full min-w-[480px]">
        <thead>
          <tr>
            <th scope="col">مرجع</th>
            <th scope="col">مبلغ</th>
            <th scope="col">روش</th>
            <th scope="col">تاریخ</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="font-semibold">PAY-99201</td>
            <td>$2,840.00</td>
            <td>Visa ****9021</td>
            <td className="text-tertiary">Jul 15, 2026</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
  <div className="surface-card p-5">
    <h2 className="font-display font-bold text-[14px] mb-4">Refund</h2>
    <div className="flex items-center justify-between p-3 rounded-lg bg-sunken">
      <span className="text-[12.5px]">No refunds issued for this booking</span>
      <button type="button" className="btn btn-outline !text-[11.5px] !py-1.5">
        ثبت بازپرداخت
      </button>
    </div>
  </div>
</main>
</>
  )
}

export default BookingPayment