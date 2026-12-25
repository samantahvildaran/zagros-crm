import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAppSelector } from "../redux/hooks";
import { all_routes } from "./all_routes";

// Where the user was headed before a guard redirected them (restored after sign-in/unlock),
// or a message for the next page.
export type RedirectState = { from?: string; notice?: string } | null;

// Signed-in, unlocked users only. Others go to login, or to the lock screen if locked.
export const ProtectedRoute = () => {
  const { user, isLocked, notice } = useAppSelector((state) => state.auth);
  const location = useLocation();
  const from = location.pathname + location.search;

  if (!user) return <Navigate to={all_routes.login} replace state={{ from, notice }} />;
  if (isLocked) return <Navigate to={all_routes.lockScreen} replace state={{ from }} />;
  return <Outlet />;
};

// The lock screen needs a session to unlock.
export const SessionRoute = () => {
  const { user, notice } = useAppSelector((state) => state.auth);
  return user ? <Outlet /> : <Navigate to={all_routes.login} replace state={{ notice }} />;
};
