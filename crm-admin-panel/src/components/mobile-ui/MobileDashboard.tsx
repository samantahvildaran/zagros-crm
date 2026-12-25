"use client";

import {
  Bell,
  BellOff,
  BriefcaseBusiness,
  CheckSquare,
  ChevronDown,
  ChevronLeft,
  Home,
  LogOut,
  ShoppingCart,
  TrendingUp,
  Truck,
  WalletCards,
  X,
} from "lucide-react";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import MobileQuoteOverview, { type QuoteOverview } from "./MobileQuoteOverview";
import MobileAccounting from "./MobileAccounting";
import MobileInbox from "./MobileInbox";
import MobileOperations from "./MobileOperations";
import MobileSales from "./MobileSales";
import MobileShipments from "./MobileShipments";
import { ConversionGaugeChart, DailySalesBarChart, RevenueBarChart } from "./MobileReportCharts";
import { BRAND } from "@/lib/brand";
import { authApi } from "@/lib/api-client";
import { removeAuthCookie } from "@/lib/utils";
import MobileSkeleton from "./MobileSkeleton";

type Tab =
  | "home"
  | "sales"
  | "operations"
  | "shipments"
  | "inbox"
  | "accounting";

type NotificationState = NotificationPermission | "unsupported";

const NOTIFICATION_PROMPT_SEEN_KEY = "crm-mobile-notification-prompt-seen-v1";

type SalesSummary = {
  quoteOverview?: QuoteOverview;
  monthlySales?: { month: string; totalRial: number; meterage?: number }[];
  dailySales?: { day: string; totalRial: number; quoteCount: number; meterage?: number }[];
  periodSales?: {
    today?: { amountRial: number; quoteCount: number; meterage: number };
    week?: { amountRial: number; quoteCount: number; meterage: number };
    month?: { amountRial: number; quoteCount: number; meterage: number };
  };
};

type HomeChartPeriod = "monthly" | "daily";

const homeChartPeriodLabels: Record<HomeChartPeriod, string> = {
  monthly: "ماهانه",
  daily: "۷ روزه",
};

type CustomerConversion = {
  total: number;
  paid: number;
  percent: number;
};

type TaskItem = {
  id: string;
  title: string;
  description?: string | null;
  startAt: string;
  completedAt?: string | null;
  completionStatus?: "done" | "failed" | null;
  assignedUser?: { firstName?: string; familyName?: string } | null;
};

const navTabs: { id: Exclude<Tab, "accounting">; label: string; icon: typeof Home }[] = [
  { id: "home", label: "خانه", icon: Home },
  { id: "sales", label: "فروش", icon: ShoppingCart },
  { id: "operations", label: "کارپردازی", icon: BriefcaseBusiness },
  { id: "shipments", label: "بارگیری‌ها", icon: Truck },
  { id: "inbox", label: "کارتابل", icon: CheckSquare },
];

const validTabs: Tab[] = [
  "home",
  "sales",
  "operations",
  "shipments",
  "inbox",
  "accounting",
];

const tabTitles: Record<Tab, string> = {
  home: "خانه",
  sales: "فروش",
  operations: "کارپردازی",
  shipments: "بارگیری‌ها",
  inbox: "کارتابل",
  accounting: "حسابداری",
};

const faNumber = (value: number) =>
  new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 0 }).format(
    Number(value || 0),
  );

const taskName = (task: TaskItem) => {
  const user = task.assignedUser;
  if (!user) return "بدون مسئول";
  return `${user.firstName || ""} ${user.familyName || ""}`.replace(/\s+/g, " ").trim() || "بدون مسئول";
};


function ConversionGauge({ data }: { data: CustomerConversion }) {
  const percent = Math.max(0, Math.min(100, Number(data.percent || 0)));

  const status =
    percent < 20
      ? "ضعیف"
      : percent < 40
        ? "متوسط"
        : percent < 60
          ? "خوب"
          : percent < 80
            ? "خیلی خوب"
            : "عالی";

  const statusClass =
    percent < 20
      ? "weak"
      : percent < 40
        ? "medium"
        : percent < 60
          ? "good"
          : percent < 80
            ? "very-good"
            : "excellent";

  return (
    <article className="reference-conversion-card reference-card crm-master-card crm-performance-card">
      <div className="crm-performance-heading">
        <h2>نرخ تبدیل مشتری پرداخت‌شده</h2>
      </div>

      <ConversionGaugeChart percent={percent} />

      <div className="crm-performance-status">
        <span>وضعیت عملکرد</span>
        <strong className={`is-${statusClass}`}>{status}</strong>
      </div>

      <div className="reference-conversion-summary">
        <strong>
          {faNumber(data.paid)} مشتری پرداخت‌شده از {faNumber(data.total)} مشتری
        </strong>
      </div>
    </article>
  );
}

function HomeView({ setTab }: { setTab: (tab: Tab) => void }) {
  const [sales, setSales] = useState<SalesSummary | null>(null);
  const [salesError, setSalesError] = useState("");
  const loadSales = useCallback(async () => {
    setSalesError("");
    try {
      const response = await fetch("/mobile/api/sales-summary", { cache: "no-store", credentials: "same-origin" });
      const data = await response.json();
      if (!response.ok) throw new Error("دریافت گزارش فروش انجام نشد؛ دوباره تلاش کنید.");
      setSales(data);
    } catch (error) {
      setSalesError(error instanceof Error ? error.message : "دریافت گزارش فروش انجام نشد");
    }
  }, []);
  const [tasks, setTasks] = useState<TaskItem[]>([]);
  const [chartMetric, setChartMetric] = useState<"amount" | "meterage">("amount");
  const [chartPeriod, setChartPeriod] = useState<HomeChartPeriod>("monthly");
  const [chartPeriodOpen, setChartPeriodOpen] = useState(false);
  const chartFilterRef = useRef<HTMLDivElement>(null);
  const chartMetricRef = useRef<HTMLDivElement>(null);
  const [chartMetricIndicator, setChartMetricIndicator] = useState({ left: 0, width: 0, ready: false });
  const [conversion, setConversion] = useState<CustomerConversion>({
    total: 0,
    paid: 0,
    percent: 0,
  });
  const [initialLoading, setInitialLoading] = useState(true);

  useLayoutEffect(() => {
    const container = chartMetricRef.current;
    if (!container) return;

    const updateIndicator = () => {
      const active = container.querySelector<HTMLButtonElement>("button[aria-pressed='true']");
      if (!active) return;
      const containerRect = container.getBoundingClientRect();
      const activeRect = active.getBoundingClientRect();
      setChartMetricIndicator({
        left: activeRect.left - containerRect.left,
        width: activeRect.width,
        ready: true,
      });
    };

    const frame = window.requestAnimationFrame(updateIndicator);
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(updateIndicator) : null;
    observer?.observe(container);
    return () => {
      window.cancelAnimationFrame(frame);
      observer?.disconnect();
    };
  }, [chartMetric, sales]);

  useEffect(() => {
    const loadInitial = async () => {
      const conversionRequest = fetch("/mobile/api/customer-conversion", {
      cache: "no-store",
      credentials: "same-origin",
      })
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (data) {
          setConversion({
            total: Number(data.total || 0),
            paid: Number(data.paid || 0),
            percent: Number(data.percent || 0),
          });
        }
      })
      .catch(() => undefined);

      const from = new Date().toISOString().slice(0, 10);
      const until = new Date(Date.now() + 86400000).toISOString().slice(0, 10);

      const tasksRequest = fetch(
      `/mobile/api/tasks?completion=open&from=${from}&to=${until}&limit=5`,
      {
        cache: "no-store",
        credentials: "same-origin",
      },
      )
      .then((response) => (response.ok ? response.json() : null))
      .then((data) =>
        setTasks(Array.isArray(data?.items) ? data.items : []),
      )
        .catch(() => undefined);

      await Promise.allSettled([loadSales(), conversionRequest, tasksRequest]);
      setInitialLoading(false);
    };

    void loadInitial();
  }, [loadSales]);

  useEffect(() => {
    const closeFilters = (event: PointerEvent) => {
      const target = event.target as Node;

      if (chartFilterRef.current && !chartFilterRef.current.contains(target)) {
        setChartPeriodOpen(false);
      }
    };

    document.addEventListener("pointerdown", closeFilters);
    return () => document.removeEventListener("pointerdown", closeFilters);
  }, []);

  return (
    <section className="reference-home crm-master-home">
      {initialLoading ? <MobileSkeleton variant="home" /> : null}
      {!initialLoading ? <>
      <div className="crm-floating-shortcuts">
        <button
          type="button"
          className="ios-press"
          onClick={() => setTab("sales")}
        >
          <TrendingUp size={23} />
          <strong>فروش</strong>
        </button>

        <button
          type="button"
          className="ios-press"
          onClick={() => setTab("accounting")}
        >
          <WalletCards size={23} />
          <strong>حسابداری</strong>
        </button>
      </div>

      <div className="crm-home-flow">
        {sales?.quoteOverview ? <MobileQuoteOverview overview={sales.quoteOverview} /> : <div className="reference-card reference-empty" role={salesError ? "alert" : "status"}>{salesError || (sales ? "خلاصه پیش‌فاکتورها در گزارش سرور موجود نیست." : "در حال دریافت خلاصه پیش‌فاکتورها…")}{salesError && <button type="button" className="reference-blue-action mt-3" onClick={() => void loadSales()}>تلاش مجدد</button>}</div>}

        {sales?.monthlySales?.length || sales?.dailySales?.length ? (
          <article className="mobile-report-card reference-card crm-master-card crm-sales-chart-card">
            <div className="mobile-report-card-head">
              <div>
                <span className="crm-card-kicker">گزارش</span>
                <h2>روند فروش</h2>
              </div>

              <div className="crm-home-filter crm-chart-filter" ref={chartFilterRef}>
                <button
                  type="button"
                  className={`crm-card-chip ios-press ${chartPeriodOpen ? "is-open" : ""}`}
                  onClick={() => {
                    setChartPeriodOpen((value) => !value);
                  }}
                  aria-haspopup="listbox"
                  aria-expanded={chartPeriodOpen}
                >
                  {homeChartPeriodLabels[chartPeriod]}
                  <ChevronDown size={13} />
                </button>

                {chartPeriodOpen ? (
                  <div className="crm-home-filter-menu" role="listbox">
                    {(["monthly", "daily"] as HomeChartPeriod[]).map((key) => (
                      <button
                        type="button"
                        key={key}
                        className={chartPeriod === key ? "active" : ""}
                        onClick={() => {
                          setChartPeriod(key);
                          setChartPeriodOpen(false);
                        }}
                        role="option"
                        aria-selected={chartPeriod === key}
                      >
                        {homeChartPeriodLabels[key]}
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>

            <div
              className="reference-segmented mobile-sales-metric"
              role="group"
              aria-label="معیار نمودار فروش"
              ref={chartMetricRef}
            >
              <span
                className={`mobile-sales-metric-indicator ${chartMetricIndicator.ready ? "is-ready" : ""}`}
                aria-hidden="true"
                style={{ left: chartMetricIndicator.left, width: chartMetricIndicator.width }}
              />
              <button type="button" aria-pressed={chartMetric === "amount"} className={chartMetric === "amount" ? "active" : ""} onClick={() => setChartMetric("amount")}>مبلغ (ریال)</button>
              <button type="button" aria-pressed={chartMetric === "meterage"} className={chartMetric === "meterage" ? "active" : ""} onClick={() => setChartMetric("meterage")}>متراژ (متر)</button>
            </div>
            {chartPeriod === "monthly" ? (
              <RevenueBarChart metric={chartMetric} data={sales.monthlySales || []} height={205} />
            ) : (
              <DailySalesBarChart metric={chartMetric} data={sales.dailySales || []} />
            )}
          </article>
        ) : null}

        <ConversionGauge data={conversion} />

        <article className="crm-master-card crm-tasks-card">
          <div className="mobile-report-card-head">
            <div>
              <span className="crm-card-kicker">امروز</span>
              <h2>تسک‌ها</h2>
            </div>
            <button
              className="reference-text-button ios-press"
              onClick={() => setTab("inbox")}
            >
              همه <ChevronLeft size={14} />
            </button>
          </div>

          <div className="reference-home-task-list mobile-stagger-list">
            {tasks.length ? (
              tasks.map((task, index) => (
                <button
                  type="button"
                  className="reference-home-task ios-press"
                  key={task.id}
                  onClick={() => setTab("inbox")}
                >
                  <span className={`reference-home-task-icon tone-${index % 5}`}>
                    {faNumber(index + 1)}
                  </span>
                  <div>
                    <strong>{task.title}</strong>
                    <small>
                      {taskName(task)} ·{" "}
                      {new Date(task.startAt).toLocaleDateString("fa-IR", {
                        month: "short",
                        day: "numeric",
                      })}
                    </small>
                  </div>
                  <ChevronLeft size={15} />
                </button>
              ))
            ) : (
              <div className="reference-empty">
                تسک فعالی برای امروز ثبت نشده است.
              </div>
            )}
          </div>
        </article>
      </div>
      </> : null}
    </section>
  );
}

export default function MobileDashboard({ initialTab }: { initialTab?: string }) {
  const valid = (value: string | null): Tab =>
    validTabs.includes(value as Tab) ? (value as Tab) : "home";

  const [tab, setTabState] = useState<Tab>(() => valid(initialTab || null));
  const [tabDirection, setTabDirection] = useState<"forward" | "backward">("forward");
  const [notificationState, setNotificationState] = useState<NotificationState>("default");
  const [notificationBannerVisible, setNotificationBannerVisible] = useState(false);
  const [logoutOpen, setLogoutOpen] = useState(false);
  const [logoutClosing, setLogoutClosing] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const bottomNavRef = useRef<HTMLElement>(null);
  const [bottomNavIndicator, setBottomNavIndicator] = useState({ left: 0, width: 0, ready: false });

  const indexFor = (value: Tab) => {
    const index = navTabs.findIndex((item) => item.id === value);
    return index < 0 ? 0 : index;
  };

  const setTab = (next: Tab) => {
    if (next === tab) return;
    setTabDirection(indexFor(next) >= indexFor(tab) ? "forward" : "backward");
    setTabState(next);
    window.history.pushState({ mobileTab: next }, "", `/mobile?tab=${next}`);
  };

  useLayoutEffect(() => {
    const nav = bottomNavRef.current;
    if (!nav) return;
    const initialMeasurement = !bottomNavIndicator.ready;
    let allowTransition = !initialMeasurement;

    const updateIndicator = () => {
      const active = nav.querySelector<HTMLButtonElement>("button.active");
      if (!active) return;

      const navRect = nav.getBoundingClientRect();
      const activeRect = active.getBoundingClientRect();
      setBottomNavIndicator({
        left: activeRect.left - navRect.left,
        width: activeRect.width,
        ready: allowTransition,
      });
    };

    updateIndicator();
    const frame = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(updateIndicator);
    });
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(updateIndicator) : null;
    observer?.observe(nav);
    const active = nav.querySelector<HTMLButtonElement>("button.active");
    if (active) observer?.observe(active);
    void document.fonts?.ready.then(updateIndicator);
    const settleTimer = initialMeasurement
      ? window.setTimeout(() => {
          allowTransition = true;
          updateIndicator();
        }, 280)
      : null;

    return () => {
      window.cancelAnimationFrame(frame);
      if (settleTimer) window.clearTimeout(settleTimer);
      observer?.disconnect();
    };
  }, [tab, bottomNavIndicator.ready]);

  useEffect(() => {
    document.documentElement.classList.add("mobile-route-active");
    document.body.classList.add("mobile-route-active");

    const initial = valid(new URLSearchParams(window.location.search).get("tab"));
    setTabState(initial);
    window.history.replaceState({ mobileTab: initial }, "", `/mobile?tab=${initial}`);

    const onPop = () => {
      const next = valid(new URLSearchParams(window.location.search).get("tab"));
      setTabState((current) => {
        setTabDirection(indexFor(next) >= indexFor(current) ? "forward" : "backward");
        return next;
      });
    };

    window.addEventListener("popstate", onPop);

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/mobile-sw.js", { scope: "/mobile" })
        .catch(() => undefined);
    }

    let notificationPromptSeen = false;

    try {
      notificationPromptSeen =
        window.localStorage.getItem(NOTIFICATION_PROMPT_SEEN_KEY) === "1";
    } catch {
      notificationPromptSeen = false;
    }

    const markNotificationPromptSeen = () => {
      try {
        window.localStorage.setItem(NOTIFICATION_PROMPT_SEEN_KEY, "1");
      } catch {
        // Storage can be unavailable in restrictive/private browser modes.
      }
    };

    if (!("Notification" in window)) {
      setNotificationState("unsupported");

      if (!notificationPromptSeen) {
        setNotificationBannerVisible(true);
        markNotificationPromptSeen();
      }
    } else {
      setNotificationState(Notification.permission);

      if (
        Notification.permission !== "granted" &&
        !notificationPromptSeen
      ) {
        setNotificationBannerVisible(true);
        markNotificationPromptSeen();
      }
    }

    return () => {
      window.removeEventListener("popstate", onPop);
      document.documentElement.classList.remove("mobile-route-active");
      document.body.classList.remove("mobile-route-active");
    };
  }, []);

  const requestNotifications = async () => {
    // The explanatory banner is one-time only. Manual taps on the bell
    // update/request permission without bringing that banner back.
    setNotificationBannerVisible(false);

    try {
      window.localStorage.setItem(NOTIFICATION_PROMPT_SEEN_KEY, "1");
    } catch {
      // Ignore storage failures; permission flow should still continue.
    }

    if (!("Notification" in window)) {
      setNotificationState("unsupported");
      return;
    }

    if (Notification.permission === "denied") {
      setNotificationState("denied");
      return;
    }

    const permission = await Notification.requestPermission();
    setNotificationState(permission);
  };

  const closeLogout = () => {
    if (loggingOut || logoutClosing) return;
    setLogoutClosing(true);
    window.setTimeout(() => {
      setLogoutOpen(false);
      setLogoutClosing(false);
    }, 220);
  };

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await authApi.logout();
    } catch {
      // Local session still must be cleared.
    } finally {
      try {
        localStorage.removeItem("auth_token");
        localStorage.removeItem("admin_token");
      } catch {}
      removeAuthCookie();
      window.location.href = "/mobile/login";
    }
  };

  const notificationGranted = notificationState === "granted";

  return (
    <div className={`mobile-shell reference-mobile-shell is-${tab}`} dir="rtl">
      <header
        className="mobile-header reference-mobile-header crm-master-header is-inner"
      >
        <div className="crm-header-side crm-header-side-left">
          <button
            type="button"
            className="reference-header-button logout ios-press"
            onClick={() => {
              setLogoutClosing(false);
              setLogoutOpen(true);
            }}
            aria-label="خروج از حساب"
          >
            <LogOut size={19} />
          </button>

          <button
            type="button"
            className={`reference-header-button ios-press ${
              notificationGranted ? "is-enabled" : ""
            }`}
            onClick={requestNotifications}
            aria-label="تنظیم اعلان‌ها"
          >
            <Bell size={19} />
            {!notificationGranted ? <span className="notification-dot" /> : null}
          </button>
        </div>

        {tab !== "home" ? <strong className="crm-header-title">{tabTitles[tab]}</strong> : null}

        <div className="crm-header-side crm-header-side-right">
          <span className="crm-header-brand">
            <img src={BRAND.logo} alt={BRAND.name} />
          </span>
        </div>
      </header>

      <main className="mobile-content reference-mobile-content">
        {notificationBannerVisible ? (
          <section className="mobile-notification-banner reference-notification-banner">
            <span className="notification-banner-icon">
              {notificationState === "denied" || notificationState === "unsupported" ? <BellOff size={17} /> : <Bell size={17} />}
            </span>
            <div>
              <strong>{notificationState === "denied" ? "اعلان مرورگر مسدود است" : notificationState === "unsupported" ? "اعلان مرورگر پشتیبانی نمی‌شود" : "اعلان‌ها فعال نیستند"}</strong>
              <p>{notificationState === "default" ? "برای دریافت رویدادهای مهم اعلان‌ها را فعال کنید." : "اعلان‌های داخل پنل همچنان در دسترس هستند."}</p>
              {notificationState === "default" ? <button className="notification-enable ios-press" onClick={requestNotifications}>فعال‌سازی</button> : null}
            </div>
            <button className="notification-close ios-press" onClick={() => setNotificationBannerVisible(false)} aria-label="بستن"><X size={14} /></button>
          </section>
        ) : null}

        <div
          key={tab}
          className={`mobile-page-transition ${tabDirection === "forward" ? "mobile-page-forward" : "mobile-page-backward"}`}
        >
          {tab === "home" ? (
            <HomeView setTab={setTab} />
          ) : tab === "sales" ? (
            <MobileSales />
          ) : tab === "operations" ? (
            <MobileOperations />
          ) : tab === "shipments" ? (
            <MobileShipments />
          ) : tab === "accounting" ? (
            <MobileAccounting />
          ) : (
            <MobileInbox onNewTask={() => setTab("operations")} />
          )}
        </div>
      </main>

      <nav className="bottom-nav reference-bottom-nav" ref={bottomNavRef}>
        <span
          className={`mobile-bottom-nav-indicator ${bottomNavIndicator.ready ? "is-ready" : ""}`}
          aria-hidden="true"
          style={{ left: bottomNavIndicator.left, width: bottomNavIndicator.width }}
        />
        {navTabs.map(({ id, label, icon: Icon }) => {
          const active = tab === id || (tab === "accounting" && id === "home");

          return (
            <button
              key={id}
              className={active ? "active" : ""}
              onClick={() => setTab(id)}
            >
              <Icon size={19} />
              <span>{label}</span>
            </button>
          );
        })}
      </nav>

      {logoutOpen ? (
        <div
          className={`mobile-modal-backdrop reference-modal-backdrop ${logoutClosing ? "is-closing" : ""}`}
          role="dialog"
          aria-modal="true"
          onClick={loggingOut ? undefined : closeLogout}
        >
          <section className={`mobile-modal-card reference-confirm-modal ${logoutClosing ? "is-closing" : ""}`} onClick={(event) => event.stopPropagation()}>
            <div className="reference-confirm-icon"><LogOut size={21} /></div>
            <h3>خروج از حساب</h3>
            <p>مطمئن هستید که می‌خواهید از پنل همراه خارج شوید؟</p>
            <div className="reference-confirm-actions">
              <button className="logout-cancel ios-press" disabled={loggingOut} onClick={closeLogout}>انصراف</button>
              <button className="logout-confirm ios-press" disabled={loggingOut} onClick={handleLogout}><LogOut size={15} />{loggingOut ? "در حال خروج..." : "خروج"}</button>
            </div>
          </section>
        </div>
      ) : null}
    </div>
  );
}


