import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useFullscreen } from "../../hooks/useFullscreen";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { signOut } from "../../redux/slices/authSlice";
import { openMobileSidebar, setThemeMode } from "../../redux/slices/layoutSlice";
import { all_routes } from "../../routes/all_routes";
import { resolveProfileAvatar } from "../../utils/profileAvatar";
import { resolveTheme, type ThemeMode } from "../../utils/theme";
import ImageWithBasePath from "../image-with-base-path";
import { useUnifiedHeaderInbox } from "./useUnifiedHeaderInbox";
import CommandPalette from "./commandPalette";
import Modal from "../modal/Modal";
import DiscSummary from "../../views/account/DiscSummary";
import WalletBalances from "../../views/account/walletBalances";
import { useProfileSummary, uptimeText } from "./useProfileSummary";
import {
  appsGrid,
  exploreColumns,
  exploreFeatured,
  explorePageCount,
  exploreQuickLinks,
  profileLinks,
  quickCreateLinks,
  themeIcon,
  themeOptions,
} from "./headerData";

const dropdownMenu =
  "hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 hidden transition-[opacity,margin] duration";
const menuItem =
  "flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium hover:bg-[var(--surface-sunken)]";
const toolbarChip = "grid place-items-center size-7 rounded-full transition-transform hover:scale-105";

const themeToastLabel: Record<ThemeMode, string> = {
  light: "Light mode activated",
  dark: "Dark mode activated",
  system: "Switched to system theme",
};

const CommonHeader = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const user = useAppSelector((state) => state.auth.user);
  const { themeMode } = useAppSelector((state) => state.layout);
  const { isFullscreen, toggleFullscreen } = useFullscreen();

  const inbox = useUnifiedHeaderInbox();
  const [inboxFilter, setInboxFilter] = useState<"all" | "letters" | "notifications">("all");
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [selectedNotificationId, setSelectedNotificationId] = useState<string | null>(null);
  const [walletOpen, setWalletOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [profileRefresh, setProfileRefresh] = useState(0);
  const profileSummary = useProfileSummary(user?.id, profileRefresh);
  const statValue = (value: number | undefined) =>
    value !== undefined ? value.toLocaleString("fa-IR") : profileSummary ? "—" : "…";
  const [toast, setToast] = useState<{ mode: ThemeMode; visible: boolean } | null>(null);

  // Older notification links open the header modal on the dashboard, never a standalone page.
  useEffect(() => {
    if (new URLSearchParams(location.search).get("notifications") === "1") {
      setSelectedNotificationId(null);
      setNotificationsOpen(true);
    }
  }, [location.search]);

  const closeNotifications = () => {
    setNotificationsOpen(false);
    setSelectedNotificationId(null);
    const query = new URLSearchParams(location.search);
    if (query.has("notifications")) {
      query.delete("notifications");
      navigate({ pathname: location.pathname, search: query.toString() ? `?${query}` : "" }, { replace: true });
    }
  };

  const openNotifications = (id: string | null = null) => {
    setSelectedNotificationId(id);
    setNotificationsOpen(true);
    if (id) {
      const notification = inbox.items.find((item) => item.kind === "notification" && item.id === id);
      if (notification) void inbox.markNotificationRead(notification).catch(() => {});
    }
  };

  const notificationItems = inbox.items.filter((item) => item.kind === "notification");
  const selectedNotification = notificationItems.find((item) => item.id === selectedNotificationId);
  const unreadNotifications = notificationItems.filter((item) => item.unread).length;

  // Resolve old /my-wallet URLs to the same header modal without a 404.
  useEffect(() => {
    if (new URLSearchParams(location.search).get("wallet") === "1") setWalletOpen(true);
  }, [location.search]);

  const closeWallet = () => {
    setWalletOpen(false);
    const query = new URLSearchParams(location.search);
    if (query.has("wallet")) {
      query.delete("wallet");
      navigate({ pathname: location.pathname, search: query.toString() ? `?${query}` : "" }, { replace: true });
    }
  };

  // ⌘K / Ctrl+K toggles the command palette from anywhere.
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((open) => !open);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (!toast?.visible) return;
    const timer = setTimeout(() => setToast((current) => current && { ...current, visible: false }), 2200);
    return () => clearTimeout(timer);
  }, [toast]);

  const changeTheme = (mode: ThemeMode) => {
    dispatch(setThemeMode(mode));
    // Mount hidden first, then show on the next frame so the slide-up transition runs.
    setToast((current) => ({ mode, visible: current?.visible ?? false }));
    requestAnimationFrame(() => requestAnimationFrame(() => setToast({ mode, visible: true })));
  };

  const handleSignOut = () => {
    dispatch(signOut());
    navigate(all_routes.login, { replace: true });
  };

  const renderQuickCreate = () =>
    quickCreateLinks.map((link) => (
      <Link key={link.label} to={all_routes[link.routeKey]} className={menuItem}>
        <i className={`${link.icon} text-[15px] text-[var(--color-primary-600)]`} />
        {link.label}
      </Link>
    ));

  return (
    <>
      <header className="app-header">
        {/* Premium accent line */}
        <div className="absolute inset-x-0 bottom-0 h-px pointer-events-none [background:linear-gradient(90deg,transparent,var(--color-primary-500)_20%,var(--color-accent-500)_50%,var(--color-primary-500)_80%,transparent)] opacity-[0.55]" />
        <div className="flex items-center gap-3 px-4 lg:px-6 h-16">
          {/* Mobile sidebar toggle */}
          <button
            type="button"
            id="mobileSidebarBtn"
            className="header-icon-btn lg:hidden"
            aria-label="باز کردن منو"
            onClick={() => dispatch(openMobileSidebar())}
          >
            <i className="icon-menu text-[18px]" />
          </button>

          {/* Mobile logo (shown next to the sidebar toggle on small screens) */}
          <Link to={all_routes.dashboard} className="lg:hidden shrink-0" aria-label="راداسافت">
            <ImageWithBasePath
              src="icon/radasoft-icon.png"
              alt="لوگوی راداسافت"
              className="size-8 rounded-full object-cover"
            />
          </Link>

          {/* Global search */}
          <button
            type="button"
            id="headerSearchBar"
            onClick={() => setPaletteOpen(true)}
            className="group hidden md:flex items-center gap-2.5 w-full max-w-[240px] xl:max-w-[280px] h-10 pe-3.5 ps-1.5 rounded-full transition-all hover:shadow-[var(--shadow-sm)] bg-[var(--surface-sunken)] border border-[var(--border-subtle)]"
          >
            <span className="grid place-items-center size-7 rounded-full shrink-0 transition-colors bg-[color-mix(in_oklab,var(--color-primary-500)_16%,transparent)] text-[var(--color-primary-600)]">
              <i className="icon-search text-[13px]" />
            </span>
            <span className="text-[13px] flex-1 text-start truncate font-medium text-[var(--text-tertiary)]">
              جستجوی سفارش‌ها، مشتریان، محصولات…
            </span>
            <kbd className="text-[10px] font-semibold px-1.5 py-0.5 rounded-md shrink-0 transition-colors group-hover:border-[var(--color-primary-400)] bg-[var(--surface-raised)] text-[var(--text-tertiary)] border border-[var(--border-default)]">
              ⌘K
            </kbd>
          </button>

          {/* Explore + Apps */}
          <div className="hidden lg:flex items-center gap-0.5 h-10 px-1 rounded-full bg-[var(--surface-sunken)] border border-[var(--border-subtle)]">
            <div className="hs-dropdown [--placement:bottom-start] relative">
              <button
                type="button"
                className="hs-dropdown-toggle flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12.5px] font-semibold transition-colors hover:bg-[var(--surface-sunken)]"
                aria-haspopup="menu"
                aria-expanded="false"
              >
                <i className="icon-layout-grid text-[13px]" />
                کاوش
                <i className="icon-chevron-down text-[9px] opacity-70" />
              </button>
              <div
                className={`${dropdownMenu} mt-3 w-[840px] max-w-[calc(100vw-2rem)] surface-card !p-0 overflow-hidden z-50 shadow-[var(--shadow-xl)]`}
                role="menu"
                aria-orientation="vertical"
              >
                {/* Explore header */}
                <div className="flex items-center gap-3 px-5 py-4 border-b border-[var(--border-subtle)] [background:linear-gradient(180deg,var(--surface-sunken),transparent)]">
                  <span className="grid place-items-center size-9 rounded-xl shrink-0 bg-[var(--color-primary-600)] shadow-[0_6px_16px_-4px_color-mix(in_oklab,var(--color-primary-600)_55%,transparent)]">
                    <i className="icon-layout-grid text-[16px] text-white" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-display font-bold text-[15px] leading-tight">راداسافت</p>
                    <p className="text-[11.5px] text-[var(--text-tertiary)]">
                      دسترسی به صفحه‌های پنل
                    </p>
                  </div>
                </div>

                {/* Quick links */}
                <div className="flex items-center gap-2 px-5 py-3 border-b overflow-x-auto scroll-thin border-[var(--border-subtle)]">
                  <span className="text-[10.5px] font-semibold uppercase tracking-wide shrink-0 text-[var(--text-tertiary)]">
                    دسترسی سریع
                  </span>
                  {exploreQuickLinks.map((link) => (
                    <Link
                      key={link.label}
                      to={all_routes[link.routeKey]}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11.5px] font-medium shrink-0 transition-colors hover:bg-[var(--surface-sunken)] border border-[var(--border-subtle)]"
                    >
                      <i className={`${link.icon} text-[11px] ${link.tone}`} />
                      {link.label}
                    </Link>
                  ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr_1fr_200px]">
                  {exploreColumns.map((column) => (
                    <div key={column.title} className="p-5 lg:border-e border-[var(--border-subtle)]">
                      <p className="flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-wide mb-3 text-[var(--text-tertiary)]">
                        <i className={`${column.icon} text-[11px]`} />
                        {column.title}
                      </p>
                      <ul className="space-y-0.5">
                        {column.links.map((link) => (
                          <li key={link.label}>
                            <Link
                              to={all_routes[link.routeKey]}
                              className="group flex items-center gap-2.5 px-2 py-2 -mx-2 rounded-lg text-[13px] font-medium transition-colors hover:bg-[var(--surface-sunken)]"
                            >
                              <span className={`icon-chip ${link.tone} size-8 shrink-0`}>
                                <i className={`${link.icon} text-[13px]`} />
                              </span>
                              <span className="flex-1">{link.label}</span>
                              <i className="icon-arrow-up-right text-[11px] opacity-0 -translate-x-1 transition-all group-hover:opacity-60 group-hover:translate-x-0 text-[var(--text-tertiary)]" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                  <div className="p-4 flex flex-col">
                    <div className="rounded-2xl p-4 text-white relative overflow-hidden flex flex-col items-start flex-1 [background:linear-gradient(155deg,var(--color-primary-700),var(--color-primary-950))]">
                      <span className="absolute -top-8 -end-8 size-24 rounded-full bg-[rgb(255_255_255_/_0.08)] blur-[2px]" />
                      <span className="absolute -bottom-10 -start-6 size-20 rounded-full bg-[var(--color-accent-500)] opacity-[0.18] blur-[6px]" />
                      <span className="grid place-items-center size-9 rounded-xl mb-3 relative bg-[rgb(255_255_255_/_0.16)]">
                        <i className={`${exploreFeatured.icon} text-[16px]`} />
                      </span>
                      <p className="text-[13px] font-semibold leading-snug relative">{exploreFeatured.label}</p>
                      <p className="text-[11.5px] mt-1.5 relative text-[rgb(255_255_255_/_0.75)]">
                        پرسش‌های خود را با دستیار هوش مصنوعی مطرح کنید.
                      </p>
                      <Link
                        to={all_routes[exploreFeatured.routeKey]}
                        className="inline-flex items-center justify-center gap-1.5 w-full text-[11.5px] font-semibold mt-4 py-2 rounded-lg relative transition-colors hover:bg-white/90 bg-[#fff] text-[var(--color-primary-800)]"
                      >
                        شروع گفتگو<i className="icon-arrow-up-right text-[10px]" />
                      </Link>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between px-5 py-3 border-t border-[var(--border-subtle)] bg-[var(--surface-sunken)]">
                  <p className="text-[11px] text-[var(--text-tertiary)]">
                    <span className="font-semibold text-[var(--text-primary)]">{explorePageCount.toLocaleString("fa-IR")}</span> صفحه در دسترس
                  </p>
                  <Link
                    to={all_routes.dashboard}
                    className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[var(--color-primary-600)]"
                  >
                    رفتن به داشبورد<i className="icon-arrow-right text-[10px]" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="hs-dropdown [--placement:bottom-start] relative">
              <button
                type="button"
                className="hs-dropdown-toggle flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12.5px] font-semibold transition-colors hover:bg-[var(--surface-sunken)]"
                aria-haspopup="menu"
                aria-expanded="false"
              >
                <i className="icon-grip text-[13px]" />
                برنامه‌ها
                <i className="icon-chevron-down text-[9px] opacity-70" />
              </button>
              <div
                className={`${dropdownMenu} mt-3 w-[340px] surface-card !p-0 overflow-hidden z-50`}
                role="menu"
                aria-orientation="vertical"
              >
                <div className="flex items-center justify-between px-4 py-3.5 border-b border-[var(--border-subtle)]">
                  <div>
                    <p className="font-display font-bold text-[14px]">برنامه‌ها</p>
                    <p className="text-[11px] mt-0.5 text-[var(--text-tertiary)]">رفتن به یکی از برنامه‌های فضای کاری</p>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2 p-4">
                  {appsGrid.map((app) => (
                    <Link
                      key={app.label}
                      to={all_routes[app.routeKey]}
                      className="flex flex-col items-center gap-1.5 p-2 rounded-lg text-center hover:bg-[var(--surface-sunken)]"
                    >
                      <span className={`grid place-items-center size-11 rounded-xl ${app.tone}`}>
                        <i className={`${app.icon} text-[18px]`} />
                      </span>
                      <span className="text-[11.5px] font-medium">{app.label}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="ms-auto flex items-center gap-2.5 lg:gap-3">
            {/* Quick actions (desktop) */}
            <div className="hs-dropdown [--placement:bottom-end] relative hidden sm:block">
              <button
                type="button"
                className="hs-dropdown-toggle inline-flex items-center gap-2 h-10 ps-3.5 pe-3 rounded-full text-[12.5px] font-semibold text-white transition-all hover:shadow-[0_10px_20px_-8px_var(--color-primary-600)] hover:-translate-y-px bg-[var(--color-primary-600)] shadow-[0_6px_14px_-6px_color-mix(in_oklab,var(--color-primary-600)_60%,transparent)]"
                aria-haspopup="menu"
                aria-expanded="false"
              >
                <i className="icon-plus text-[13px]" />
                <span>ایجاد سریع</span>
                <i className="icon-chevron-down text-[9px] opacity-80" />
              </button>
              <div
                className={`${dropdownMenu} mt-2 w-56 surface-card p-1.5 z-50`}
                role="menu"
                aria-orientation="vertical"
              >
                {renderQuickCreate()}
              </div>
            </div>

            {/* Quick actions (mobile) */}
            <div className="hs-dropdown [--placement:bottom-end] relative sm:hidden">
              <button
                type="button"
                className="hs-dropdown-toggle header-icon-btn"
                aria-haspopup="menu"
                aria-expanded="false"
                aria-label="ایجاد سریع"
              >
                <i className="icon-plus text-[17px]" />
              </button>
              <div
                className={`${dropdownMenu} mt-2 w-56 surface-card p-1.5 z-50`}
                role="menu"
                aria-orientation="vertical"
              >
                {renderQuickCreate()}
              </div>
            </div>

            {/* Theme switcher (always visible, incl. mobile) */}
            <div className="hs-dropdown [--placement:bottom-end] [--auto-close:inside] relative">
              <button
                type="button"
                className={`hs-dropdown-toggle ${toolbarChip} bg-[color-mix(in_oklab,var(--color-warning-500)_16%,transparent)] text-[var(--color-warning-600)]`}
                aria-haspopup="menu"
                aria-expanded="false"
                aria-label="پوسته"
              >
                <i className={`${themeIcon[themeMode]} text-[13.5px]`} />
              </button>
              <div
                className={`${dropdownMenu} mt-2 w-44 surface-card p-1.5 z-50`}
                role="menu"
                aria-orientation="vertical"
              >
                {themeOptions.map((option) => (
                  <button
                    key={option.mode}
                    type="button"
                    aria-pressed={themeMode === option.mode}
                    onClick={() => changeTheme(option.mode)}
                    className={`theme-option w-full ${menuItem}`}
                  >
                    <i className={`${option.icon} text-[15px]`} />
                    {option.label}
                    <i
                      className={`icon-check text-[12px] ms-auto ${themeMode === option.mode ? "opacity-100" : "opacity-0"}`}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Soft elevated toolbar: each icon in its own tinted chip */}
            <div className="flex items-center gap-1 h-10 px-1.5 rounded-full bg-[var(--surface-raised)] border border-[var(--border-subtle)] shadow-[var(--shadow-sm)]">
            {/* Wallet: opens the panel's own modal, including on mobile. */}
            <button
              type="button"
              className={`${toolbarChip} shrink-0 bg-[color-mix(in_oklab,var(--color-success-500)_16%,transparent)] text-[var(--color-success-600)]`}
              aria-label="مشاهده کیف پول"
              aria-haspopup="dialog"
              aria-expanded={walletOpen}
              title="مشاهده کیف پول"
              onClick={() => setWalletOpen(true)}
            >
              <i className="icon-wallet text-[13.5px]" />

            </button>

              {/* Fullscreen */}
              <button
                type="button"
                className="hidden sm:grid place-items-center size-7 rounded-full transition-transform hover:scale-105 bg-[color-mix(in_oklab,var(--text-tertiary)_14%,transparent)] text-[var(--text-secondary)]"
                aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
                aria-pressed={isFullscreen}
                onClick={() => toggleFullscreen()}
              >
                <i className={`${isFullscreen ? "icon-minimize-2" : "icon-maximize"} text-[13.5px]`} />
              </button>

              {/* Unified inbox: live letters and notifications from the backend */}
              <div className="hs-dropdown [--placement:bottom-end] relative">
                <button
                  type="button"
                  className={`hs-dropdown-toggle relative ${toolbarChip} bg-[color-mix(in_oklab,var(--color-danger-500)_14%,transparent)] text-[var(--color-danger-600)]`}
                  aria-haspopup="menu"
                  aria-label={`پیام‌ها و اعلان‌ها، ${inbox.unread.toLocaleString("fa-IR")} خوانده‌نشده`}
                  onClick={() => void inbox.refresh()}
                >
                  <i className="icon-bell text-[13.5px]" />
                  {inbox.unread > 0 && <span className="absolute -top-1 -end-1 min-w-4 h-4 px-0.5 rounded-full grid place-items-center bg-[var(--color-danger-500)] text-white text-[9px] font-bold">{inbox.unread > 99 ? "+۹۹" : inbox.unread.toLocaleString("fa-IR")}</span>}
                </button>
                <div className={`${dropdownMenu} mt-2 w-[min(25rem,calc(100vw-2rem))] surface-card !p-0 overflow-hidden z-50 shadow-[var(--shadow-xl)]`} role="menu" dir="rtl">
                  <div className="px-4 pt-4 pb-3 [background:linear-gradient(155deg,var(--color-primary-700),var(--color-primary-950)_75%)] text-white">
                    <div className="flex items-center justify-between gap-3">
                      <h2 className="font-display font-bold text-[14px]">پیام‌ها و اعلان‌ها</h2>
                      <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px]">{inbox.unread.toLocaleString("fa-IR")} خوانده‌نشده</span>
                    </div>
                    <div className="mt-3 flex items-center gap-1.5">
                      {([
                        ["all", "همه"], ["letters", "پیام‌ها"], ["notifications", "اعلان‌ها"],
                      ] as const).map(([filter, text]) => (
                        <button key={filter} type="button" onClick={() => setInboxFilter(filter)}
                          className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${inboxFilter === filter ? "bg-white text-[var(--color-primary-800)]" : "bg-white/15 text-white"}`}>
                          {text}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="max-h-[420px] overflow-y-auto scroll-thin">
                    {inbox.loading && inbox.items.length === 0 ? <p className="p-5 text-center text-xs text-[var(--text-tertiary)]">در حال دریافت…</p> : null}
                    {inbox.error && <p className="px-4 py-2 text-xs text-[var(--color-danger-600)]">{inbox.error}</p>}
                    {inbox.items.filter(item => inboxFilter === "all" || (inboxFilter === "letters" ? item.kind === "letter" : item.kind === "notification")).map(item => {
                      const itemContent = (
                        <>
                          {item.unread && <span className="absolute start-1.5 top-5 size-1.5 rounded-full bg-[var(--color-primary-500)]" />}
                          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[var(--surface-sunken)] text-[var(--color-primary-600)]">
                            <i className={item.kind === "letter" ? "icon-mail text-[16px]" : "icon-bell text-[16px]"} />
                          </span>
                          <span className="min-w-0 flex-1 text-start">
                            <span className="flex items-start justify-between gap-2">
                              <strong className="break-words text-[12.5px]">{item.title}</strong>
                              <small className="shrink-0 text-[9px] text-[var(--text-tertiary)]">{new Date(item.time).toLocaleDateString("fa-IR")}</small>
                            </span>
                            <span className="mt-1 block whitespace-pre-wrap break-words text-[11.5px] leading-5 text-[var(--text-secondary)]">{item.body}</span>
                            <small className="mt-1 block text-[var(--color-primary-600)]">{item.kind === "letter" ? "پیام" : "اعلان"}</small>
                          </span>
                        </>
                      );
                      const commonClasses = "relative flex w-full items-start gap-3 border-b border-[var(--border-subtle)] px-4 py-3 text-start transition-colors hover:bg-[var(--surface-sunken)]";
                      return item.kind === "letter" ? (
                        <Link key={`letter:${item.id}`} to={item.href} className={commonClasses}>
                          {itemContent}
                        </Link>
                      ) : (
                        <button key={`notification:${item.id}`} type="button" className={commonClasses}
                          onClick={() => openNotifications(item.id)}>
                          {itemContent}
                        </button>
                      );
                    })}
                    {!inbox.loading && !inbox.error && inbox.items.filter(item => inboxFilter === "all" || (inboxFilter === "letters" ? item.kind === "letter" : item.kind === "notification")).length === 0 &&
                      <p className="p-6 text-center text-xs text-[var(--text-tertiary)]">موردی برای نمایش وجود ندارد.</p>}
                  </div>
                  <div className="flex items-center justify-between border-t border-[var(--border-subtle)] px-3 py-2.5 text-[11px] font-semibold text-[var(--color-primary-600)]">
                    <button type="button" onClick={() => openNotifications()}>مشاهده همه اعلان‌ها</button>
                    <Link to={all_routes.email}>صندوق پیام‌ها</Link>
                  </div>
                </div>
              </div>
            </div>

            {/* User profile */}
            {user && (
              <div className="hs-dropdown [--placement:bottom-end] relative">
                <button
                  type="button"
                  className="hs-dropdown-toggle flex items-center gap-2 h-10 ps-1 pe-2.5 rounded-full transition-colors hover:bg-[var(--surface-sunken)] border border-[var(--border-subtle)]"
                  aria-haspopup="menu"
                  aria-expanded="false"
                  aria-label="منوی حساب کاربری"
                  onClick={() => setProfileRefresh((value) => value + 1)}
                >
                  <span className="relative shrink-0 rounded-full p-[2px] max-[991px]:p-0 [background:conic-gradient(from_180deg,var(--color-primary-500),var(--color-accent-500),var(--color-primary-500))] max-[991px]:[background:none]">
                    <ImageWithBasePath
                      src={resolveProfileAvatar(user.avatar)}
                      alt="User profile avatar"
                      className="size-7 rounded-full object-cover block border-[2px] border-[var(--surface-base)] max-[991px]:border-0"
                    />
                  </span>
                  <span className="hidden lg:flex flex-col items-start leading-none">
                    <span className="text-[12px] font-semibold">{user.firstName}</span>
                    <span className="text-[10px] text-[var(--text-tertiary)]">{user.role}</span>
                  </span>
                  <i className="hidden lg:block icon-chevron-down text-[10px] text-[var(--text-tertiary)]" />
                </button>
                <div
                  className={`${dropdownMenu} mt-2 w-72 surface-card !p-0 overflow-hidden z-50`}
                  role="menu"
                  aria-orientation="vertical"
                >
                  {/* Profile header card */}
                  <div className="relative px-4 pt-4 pb-3.5 overflow-hidden [background:linear-gradient(155deg,var(--color-primary-700),var(--color-primary-950)_75%)]">
                    <span className="absolute -top-8 -end-8 size-24 rounded-full pointer-events-none bg-[rgb(255_255_255_/_0.08)] blur-[2px]" />
                    <span className="absolute -bottom-10 -start-6 size-20 rounded-full pointer-events-none bg-[var(--color-accent-500)] opacity-[0.18] blur-[6px]" />
                    <div className="relative flex items-center gap-3">
                      <span className="relative shrink-0">
                        <ImageWithBasePath
                          src={resolveProfileAvatar(user.avatar)}
                          alt={`${user.firstName} ${user.lastName} profile avatar`}
                          className="size-11 rounded-full object-cover border-[2px] border-[rgb(255_255_255_/_0.25)]"
                        />
                        <span className="absolute bottom-0 end-0 size-2.5 rounded-full bg-[var(--color-success-500)] border-[2px] border-[var(--color-primary-800)]" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-1.5">
                          <span className="block text-[14px] font-display font-bold text-white truncate">
                            {user.firstName} {user.lastName}
                          </span>
                        </span>
                        <span className="block text-[11.5px] truncate text-[rgb(255_255_255_/_0.72)]">
                          {user.email}
                        </span>
                      </span>
                    </div>
                    {/* Mini stat row */}
                    <div className="relative grid grid-cols-3 gap-2 mt-3.5">
                      {[
                        [
                          statValue(profileSummary?.data?.tasksToday),
                          "وظایف امروز",
                          "وظایف واگذارشده به شما که تاریخ شروع آن‌ها امروز به وقت تهران است",
                        ],
                        [
                          statValue(profileSummary?.data?.unreadMessages),
                          "پیام‌های خوانده‌نشده",
                          "پیام‌های خوانده‌نشده در صندوق ورودی شما",
                        ],
                        [
                          profileSummary?.data ? uptimeText(profileSummary.data.uptimeSeconds) : statValue(undefined),
                          "زمان فعالیت سرور",
                          "زمان سپری‌شده از آخرین راه‌اندازی سرور",
                        ],
                      ].map(([value, label, description]) => (
                        <div key={label} title={profileSummary && !profileSummary.data ? "دریافت آمار ناموفق بود" : description} className="rounded-lg px-1 py-1.5 text-center bg-[rgb(255_255_255_/_0.08)]">
                          <p className="font-display font-bold text-[12px] text-white leading-none">{value}</p>
                          <p className="text-[9.5px] leading-[14px] mt-1 text-[rgb(255_255_255_/_0.65)]">{label}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="p-1.5">
                    <DiscSummary menu />
                    {profileLinks.map((link) => link.routeKey === "myWallet" ? (
                      <button key={link.label} type="button" className={`w-full text-start ${menuItem}`} onClick={() => setWalletOpen(true)}>
                        <span className={`grid place-items-center size-7 rounded-lg shrink-0 ${link.chipClass}`}><i className={`${link.icon} text-[13.5px]`} /></span>
                        {link.label}
                      </button>
                    ) : (
                      <Link key={link.label} to={all_routes[link.routeKey]} className={menuItem}>
                        <span className={`grid place-items-center size-7 rounded-lg shrink-0 ${link.chipClass}`}>
                          <i className={`${link.icon} text-[13.5px]`} />
                        </span>
                        {link.label}
                      </Link>
                    ))}
                  </div>
                  <div className="mx-3 h-px bg-[var(--border-subtle)]" />
                  <div className="p-1.5">
                    <button
                      type="button"
                      onClick={handleSignOut}
                      className={`w-full ${menuItem} text-[var(--color-danger-600)]`}
                    >
                      <span className="grid place-items-center size-7 rounded-lg shrink-0 bg-[color-mix(in_oklab,var(--color-danger-500)_12%,transparent)]">
                        <i className="icon-log-out text-[13.5px]" />
                      </span>
                      خروج
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      <Modal open={notificationsOpen} onClose={closeNotifications} labelledBy="header-notifications-title" dialogClassName="!w-full !max-w-[600px] !max-h-[85dvh] !overflow-hidden">
        <div dir="rtl" className="flex max-h-[85dvh] min-w-0 flex-col text-[var(--text-primary)]">
          <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[var(--border-subtle)] px-4 py-3.5 sm:px-5">
            <button type="button" className="header-icon-btn !h-8 !w-8 shrink-0" onClick={closeNotifications} aria-label="بستن اعلان‌ها">
              <i className="icon-x text-[15px]" />
            </button>
            <div className="flex items-center gap-2">
              {selectedNotification && (
                <button type="button" className="header-icon-btn !h-8 !w-8" onClick={() => setSelectedNotificationId(null)} aria-label="بازگشت به اعلان‌ها">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0" style={{ transform: "none" }}>
                    <path d="M5 12h14m-6-6 6 6-6 6" />
                  </svg>
                </button>
              )}
            </div>
            <div className="flex min-w-0 flex-1 items-center gap-2.5">
              <span className="grid size-9 shrink-0 place-items-center rounded-[5px] bg-[var(--surface-sunken)] text-[var(--color-primary-600)]">
                <i className="icon-bell text-[17px]" aria-hidden="true" />
              </span>
              <div>
                <h2 id="header-notifications-title" className="font-display text-[15px] font-bold leading-6">{selectedNotification ? "جزئیات اعلان" : "اعلان‌ها"}</h2>
                {!selectedNotification && <p className="text-[11px] text-[var(--text-tertiary)]">{unreadNotifications.toLocaleString("fa-IR")} اعلان خوانده‌نشده</p>}
              </div>
            </div>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain scroll-thin px-4 py-4 sm:px-5">
            {selectedNotification ? (
              <article className="space-y-3" key={selectedNotification.id}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="break-words text-[14px] font-bold">{selectedNotification.title}</h3>
                  <span className="text-[11px] text-[var(--text-tertiary)]">{new Date(selectedNotification.time).toLocaleString("fa-IR")}</span>
                </div>
                <p className="whitespace-pre-wrap break-words text-[13px] leading-7 text-[var(--text-secondary)]">{selectedNotification.body || "متنی برای این اعلان ثبت نشده است."}</p>
              </article>
            ) : (
              <div className="space-y-2">
                {inbox.loading && !notificationItems.length && <p className="py-8 text-center text-[12px] text-[var(--text-tertiary)]">در حال دریافت اعلان‌ها…</p>}
                {inbox.error && <p className="text-[12px] text-[var(--color-danger-600)]">{inbox.error}</p>}
                {notificationItems.map((item) => (
                  <button key={item.id} type="button" onClick={() => openNotifications(item.id)}
                    className={`block w-full rounded-lg border border-[var(--border-subtle)] px-3 py-3 text-right transition-colors hover:bg-[var(--surface-sunken)] ${item.unread ? "bg-[color-mix(in_oklab,var(--color-primary-500)_5%,transparent)]" : ""}`}>
                    <span className="flex items-center justify-between gap-2">
                      <strong className="break-words text-[12.5px]">{item.title}</strong>
                      <small className="shrink-0 text-[10px] text-[var(--text-tertiary)]">{new Date(item.time).toLocaleString("fa-IR")}</small>
                    </span>
                    <span className="mt-1 block line-clamp-3 whitespace-pre-wrap break-words text-[12px] leading-6 text-[var(--text-secondary)]">{item.body}</span>
                    {item.unread && <span className="mt-1.5 inline-block text-[10px] font-semibold text-[var(--color-primary-600)]">جدید</span>}
                  </button>
                ))}
                {!inbox.loading && notificationItems.length === 0 && !inbox.error && <p className="py-8 text-center text-[12px] text-[var(--text-tertiary)]">اعلانی برای نمایش وجود ندارد.</p>}
              </div>
            )}
          </div>
          {!selectedNotification && notificationItems.length > 0 && (
            <div className="flex shrink-0 items-center justify-between gap-3 border-t border-[var(--border-subtle)] px-4 py-3 sm:px-5">
              <button type="button" className="text-[12px] font-semibold text-[var(--color-primary-600)]"
                onClick={() => void inbox.readAllNotifications().catch(() => {})}>علامت‌گذاری همه به‌عنوان خوانده‌شده</button>
              <span className="text-[11px] text-[var(--text-tertiary)]">{notificationItems.length.toLocaleString("fa-IR")} اعلان</span>
            </div>
          )}
        </div>
      </Modal>

      <Modal open={walletOpen} onClose={closeWallet} labelledBy="wallet-modal-title" dialogClassName="!w-full !max-w-[790px] !max-h-[88dvh] !overflow-hidden">
        <div dir="rtl" className="flex max-h-[88dvh] min-w-0 flex-col text-[var(--text-primary)]">
          <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[var(--border-subtle)] px-4 py-3.5 sm:px-5">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="grid size-9 shrink-0 place-items-center rounded-[5px] bg-[var(--surface-sunken)] text-[var(--color-primary-600)]"><i className="icon-wallet text-[17px]" aria-hidden="true" /></span>
              <h2 id="wallet-modal-title" className="font-display text-[15px] font-bold leading-6">کیف پول من</h2>
            </div>
            <button type="button" className="header-icon-btn !h-8 !w-8 shrink-0" onClick={closeWallet} aria-label="بستن کیف پول"><i className="icon-x text-[15px]" /></button>
          </div>
          <div className="min-h-0 overflow-y-auto overscroll-contain px-4 py-4 sm:px-5">
            {walletOpen && <WalletBalances embedded />}
          </div>
        </div>
      </Modal>
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onToggleTheme={() => changeTheme(resolveTheme(themeMode) === "dark" ? "light" : "dark")}
      />

      {/* Theme change toast */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-6 start-1/2 z-[100] flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-[12.5px] font-semibold shadow-xl transition-all duration-300 bg-[var(--surface-raised)] border border-[var(--border-default)] text-[var(--text-primary)] pointer-events-none"
          style={{
            transform: toast.visible ? "translate(-50%, 0)" : "translate(-50%, 12px)",
            opacity: toast.visible ? 1 : 0,
          }}
        >
          <i className={`${themeIcon[toast.mode]} text-[15px] text-[var(--color-primary-600)]`} />
          {themeToastLabel[toast.mode]}
        </div>
      )}
    </>
  );
};

export default CommonHeader;
