import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import CommonFooter from "../components/common-footer/commonFooter";
import CommonHeader from "../components/common-header/commonHeader";
import CommonSidebar from "../components/common-sidebar/commonSidebar";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { closeMobileSidebar } from "../redux/slices/layoutSlice";

// Admin shell (sidebar + topbar + page + footer).
const PublicLayout = () => {
  const dispatch = useAppDispatch();
  const { pathname } = useLocation();
  const { sidebarCollapsed, mobileSidebarOpen } = useAppSelector((state) => state.layout);

  useEffect(() => {
    dispatch(closeMobileSidebar());
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [dispatch, pathname]);

  return (
    <>
      <div className={`app-shell${sidebarCollapsed ? " is-collapsed" : ""}`}>
        <CommonSidebar />
        <div className="app-main">
          <CommonHeader />
          <Outlet />
          <CommonFooter />
        </div>
      </div>
      {mobileSidebarOpen && (
        <div className="sidebar-backdrop" aria-hidden="true" onClick={() => dispatch(closeMobileSidebar())} />
      )}
    </>
  );
};

export default PublicLayout;
