import { Navigate, Route, Routes } from "react-router-dom";
import type { RouteItem } from "../core/data/interface";
import AuthLayout from "../layout/authLayout";
import PublicLayout from "../layout/publicLayout";
import { all_routes } from "./all_routes";
import { ProtectedRoute, SessionRoute } from "./authGuards";
import {
  authRoutes,
  errorRoutes,
  notFoundRoute,
  protectedRoutes,
  sessionRoutes,
} from "./router.link";

const renderRoutes = (routes: RouteItem[]) =>
  routes.map((route) => <Route path={route.path} element={route.element} key={route.id} />);

const ALLRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to={all_routes.dashboard} replace />} />

      <Route element={<AuthLayout />}>
        {renderRoutes(authRoutes)}
        <Route element={<SessionRoute />}>{renderRoutes(sessionRoutes)}</Route>
        {renderRoutes(errorRoutes)}
        {/* Keep unknown URLs in place and show the shared footer. */}
        <Route path="*" element={notFoundRoute} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<PublicLayout />}>{renderRoutes(protectedRoutes)}</Route>
      </Route>

    </Routes>
  );
};

export default ALLRoutes;
