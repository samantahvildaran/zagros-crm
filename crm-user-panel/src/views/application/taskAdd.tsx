import { Navigate } from "react-router-dom";
import { all_routes } from "../../routes/all_routes";

// مسیر قدیمی افزودن وظیفه به فرم واقعی برد متصل است، نه داده‌های نمونه.
export default function TaskAdd() {
  return <Navigate to={`${all_routes.kanbanBoard}?create=1`} replace />;
}
