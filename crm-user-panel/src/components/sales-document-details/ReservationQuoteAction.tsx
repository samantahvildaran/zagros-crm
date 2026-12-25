import { Link } from "react-router-dom";
import { all_routes } from "../../routes/all_routes";

/** Opening the pre-filled form must not mutate the approved reservation. */
export default function ReservationQuoteAction({ id, status }: { id: number; status?: string }) {
  if (status !== "approved" || !Number.isInteger(id) || id <= 0) return null;

  return <div data-document-control>
    <Link className="btn btn-primary btn-sm !text-[11.5px]" to={`${all_routes.quotationAdd}?reservationId=${id}`}>
      تبدیل به پیش‌فاکتور
    </Link>
  </div>;
}
