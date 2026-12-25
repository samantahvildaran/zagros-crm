import { Outlet, useLocation } from "react-router-dom";
import AuthFooter from "../components/common-footer/AuthFooter";
import { all_routes } from "../routes/all_routes";

// Login retains its full-screen layout; other auth pages share a footer.
const AuthLayout = () => {
  const { pathname } = useLocation();
  if (pathname === all_routes.login) return <Outlet />;

  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-1 flex flex-col [&>div]:flex-1 [&>div]:!min-h-0">
        <Outlet />
      </div>
      <AuthFooter />
    </div>
  );
};

export default AuthLayout;
