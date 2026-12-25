import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { signOut } from "../../redux/slices/authSlice";
import { setSidebarCollapsed } from "../../redux/slices/layoutSlice";
import { all_routes } from "../../routes/all_routes";
import { sidebarMenu } from "../../utils/json/sidebarMenu";
import { resolveProfileAvatar } from "../../utils/profileAvatar";
import { findActiveLinkPath, findGroupTrail, translateLabel } from "../../utils/sidebar";
import ImageWithBasePath from "../image-with-base-path";
import SidebarMenuItem from "./sidebarMenuItem";

const allMenuItems = sidebarMenu.flatMap((section) => section.items);

const CommonSidebar = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { pathname, search } = useLocation();
  const user = useAppSelector((state) => state.auth.user);
  const { language, sidebarCollapsed, mobileSidebarOpen } = useAppSelector((state) => state.layout);
  const navRef = useRef<HTMLElement>(null);

  const [hoverExpanded, setHoverExpanded] = useState(false);

  const activePath = findActiveLinkPath(sidebarMenu, pathname, search);
  const activeTrail = activePath ? (findGroupTrail(allMenuItems, activePath) ?? []) : [];

  // On navigation, open exactly the groups that lead to the active link; toggling afterwards is up to the
  // user until the page changes.
  const [openTrail, setOpenTrail] = useState(activeTrail);
  const [trailPath, setTrailPath] = useState(pathname);
  if (trailPath !== pathname) {
    setTrailPath(pathname);
    setOpenTrail(activeTrail);
  }

  // Centre the active menu link once its submenu has finished expanding (300ms transition).
  // Only the menu scrolls; scrollIntoView would move the page too.
  useEffect(() => {
    const timer = setTimeout(() => {
      const nav = navRef.current;
      const link = nav?.querySelector<HTMLElement>('a[aria-current="page"]');
      if (!nav || !link) return;
      const offset = link.getBoundingClientRect().top - nav.getBoundingClientRect().top;
      nav.scrollBy({ top: offset - (nav.clientHeight - link.offsetHeight) / 2, behavior: "smooth" });
    }, 320);
    return () => clearTimeout(timer);
  }, [activePath]);

  const t = (label: string) => translateLabel(label, language);

  const toggleGroup = (depth: number, label: string) => {
    if (sidebarCollapsed) dispatch(setSidebarCollapsed(false));
    setOpenTrail((trail) => (trail[depth] === label ? trail.slice(0, depth) : [...trail.slice(0, depth), label]));
  };

  const handleSignOut = () => {
    dispatch(signOut());
    navigate(all_routes.login, { replace: true });
  };

  return (
    <aside
      className={`app-sidebar sidebar-pattern scroll-thin${hoverExpanded ? " is-hover-expanded" : ""}${mobileSidebarOpen ? " is-mobile-open" : ""}`}
      id="appSidebar"
      aria-label="نوار کناری"
      onMouseEnter={() => sidebarCollapsed && setHoverExpanded(true)}
      onMouseLeave={() => setHoverExpanded(false)}
    >
      {/* Logo + collapse toggle */}
      <div className="flex items-center justify-between h-16 px-4 shrink-0 border-b border-[var(--sidebar-border)]">
        <Link to={all_routes.dashboard} className="flex items-center gap-2.5 min-w-0 rounded-xl px-2.5 py-1.5">
          <ImageWithBasePath
            src="icon/radasoft-icon.png"
            alt="لوگوی راداسافت"
            className="size-9 rounded-full object-cover shrink-0"
          />
          <span className="sidebar-logo-full font-display font-extrabold text-[16px] text-[var(--text-primary)]">راداسافت</span>
          <ImageWithBasePath
            src="icon/radasoft-icon.png"
            alt="لوگوی راداسافت"
            className="sidebar-logo-small size-8 rounded-full object-cover shrink-0 hidden"
          />
        </Link>
        <button
          type="button"
          id="sidebarCollapseBtn"
          className="header-icon-btn !text-[var(--text-tertiary)] hover:!text-[var(--text-primary)] hover:!bg-[var(--surface-sunken)] !size-8 shrink-0"
          aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-pressed={sidebarCollapsed}
          onClick={() => dispatch(setSidebarCollapsed(!sidebarCollapsed))}
        >
          <i className="icon-panel-left-close text-[17px]" />
        </button>
      </div>

      {/* Main navigation */}
      <nav ref={navRef} className="sidebar-inner flex-1 overflow-y-auto scroll-thin px-3 pb-4 mt-1" aria-label="پیمایش نوار کناری">
        <ul id="sidebarMenu" aria-label="پیمایش اصلی">
          {sidebarMenu.map((section, sectionIndex) => [
            section.title !== "Main" && section.title !== "Applications" ? <li key={`title-${section.title}`} className="sidebar-group-title">
              {t(section.title)}
            </li> : null,
            sectionIndex > 0 ? <li key={`divider-${section.title}`} className="sidebar-section-divider" aria-hidden="true" /> : null,
            ...section.items.map((item) => (
              <SidebarMenuItem
                key={`${section.title}-${item.label}`}
                item={item}
                depth={0}
                openTrail={openTrail}
                activePath={activePath}
                language={language}
                onToggleGroup={toggleGroup}
              />
            )),
          ])}
        </ul>
      </nav>

      {/* User profile / logout */}
      {user && (
        <div className="p-3 border-t shrink-0 border-[var(--sidebar-border)]">
          <div
            id="sidebarUserTrigger"
            className="w-full flex items-center gap-2.5 rounded-lg p-2 transition-colors bg-[var(--surface-sunken)]"
          >
            <div className="flex items-center gap-2.5 min-w-0 flex-1">
              <span className="relative shrink-0">
                <ImageWithBasePath
                  src={resolveProfileAvatar(user.avatar)}
                  alt="User profile avatar"
                  className="size-8 rounded-full object-cover border-[1.5px] border-[var(--border-default)]"
                />
                <span className="absolute -bottom-0.5 -end-0.5 size-2.5 rounded-full bg-[var(--color-success-500)] border-2 border-[var(--sidebar-bg)]" />
              </span>
              <span className="workspace-text text-left min-w-0">
                <span className="flex items-center gap-1.5">
                  <span className="block text-[12.5px] font-semibold text-[var(--text-primary)] truncate">
                    {user.firstName} {user.lastName}
                  </span>
                </span>
                <span className="block text-[10.5px] truncate text-[var(--sidebar-text)]">{user.role}</span>
              </span>
            </div>
            <button
              type="button"
              onClick={handleSignOut}
              className="workspace-text header-icon-btn !text-[var(--text-tertiary)] hover:!text-[var(--text-primary)] hover:!bg-[var(--surface-base)] !size-7 shrink-0"
              title="خروج"
              aria-label="خروج"
            >
              <i className="icon-log-out text-[14px]" />
            </button>
          </div>
        </div>
      )}
    </aside>
  );
};

export default CommonSidebar;

