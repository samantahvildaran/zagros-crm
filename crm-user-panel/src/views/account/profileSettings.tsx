import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../components/image-with-base-path";
import { apiAssetUrl, apiDelete, apiGet } from "../../core/api/apiClient";
import { all_routes } from "../../routes/all_routes";
import { resolveProfileAvatar } from "../../utils/profileAvatar";

type UserProfile = {
  id: string;
  firstName?: string;
  familyName?: string;
  email?: string;
  mobile?: string;
  avatar?: string | null;
  status?: string;
  mobileValidated?: boolean;
  createdAt?: string;
  lastLoginAt?: string;
  province?: string | null;
  city?: string | null;
  businessName?: string | null;
  companyName?: string | null;
};

type ProfileResponse = { success: boolean; user: UserProfile };

type SecuritySummary = {
  status?: string;
  mobileValidated?: boolean;
  hasPassword?: boolean;
  activeSessions?: number;
  lastLoginAt?: string | null;
  createdAt?: string | null;
  updatedAt?: string | null;
};

type SettingsSectionId = "security" | "sessions";

type AccountSession = {
  id: string;
  userAgent: string | null;
  ipAddress: string | null;
  createdAt: string;
  lastActiveAt: string;
  expiresAt: string;
  current: boolean;
};

const sessionDevice = (userAgent: string | null) => {
  const agent = userAgent || "";
  const browser = /Edg\//i.test(agent) ? "Edge" : /Firefox\//i.test(agent) ? "Firefox" : /OPR\//i.test(agent) ? "Opera" : /Chrome\//i.test(agent) ? "Chrome" : /Safari\//i.test(agent) ? "Safari" : "مرورگر ناشناس";
  const device = /Android/i.test(agent) ? "Android" : /iPhone|iPad|iPod/i.test(agent) ? "iOS" : /Windows/i.test(agent) ? "Windows" : /Macintosh|Mac OS X/i.test(agent) ? "macOS" : /Linux/i.test(agent) ? "Linux" : "دستگاه ناشناس";
  return `${browser} · ${device}`;
};

const SETTINGS_NAV: Array<{ id: SettingsSectionId; label: string; icon: string }> = [
  { id: "security", label: "امنیت", icon: "icon-shield-check" },
  { id: "sessions", label: "نشست‌ها", icon: "icon-monitor" },
];

const formatDateTime = (value?: string | null) =>
  value
    ? new Date(value).toLocaleString("fa-IR", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "—";

const ProfileSettings = () => {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [security, setSecurity] = useState<SecuritySummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [sessions, setSessions] = useState<AccountSession[] | null>(null);
  const [sessionsLoading, setSessionsLoading] = useState(true);
  const [sessionsError, setSessionsError] = useState("");
  const [sessionsRetry, setSessionsRetry] = useState(0);
  const [terminatingId, setTerminatingId] = useState("");
  const [terminationError, setTerminationError] = useState("");
  const [terminationMessage, setTerminationMessage] = useState("");

  const terminateSession = async (session: AccountSession) => {
    if (session.current || terminatingId) return;
    setTerminatingId(session.id);
    setTerminationError("");
    setTerminationMessage("");
    try {
      await apiDelete(`/auth/sessions/${encodeURIComponent(session.id)}`);
      setSessions(previous => previous?.filter(item => item.id !== session.id) ?? null);
      setTerminationMessage(`نشست ${sessionDevice(session.userAgent)} پایان یافت.`);
      setSessionsRetry(value => value + 1);
    } catch (reason) {
      setTerminationError(reason instanceof Error ? reason.message : "پایان‌دادن به نشست ناموفق بود.");
    } finally {
      setTerminatingId("");
    }
  };

  useEffect(() => {
    let active = true;

    Promise.all([
      apiGet<ProfileResponse>("/auth/profile"),
      apiGet<{ security?: SecuritySummary }>("/users/profile/security"),
    ])
      .then(([profileResponse, securityResponse]) => {
        if (!active) return;
        setProfile(profileResponse.user || null);
        setSecurity(securityResponse.security || null);
      })
      .catch((e) => {
        if (!active) return;
        setError(e instanceof Error ? e.message : "دریافت تنظیمات ناموفق بود.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    let fetching = false;
    const refresh = async () => {
      if (fetching) return;
      fetching = true;
      setSessionsLoading(true);
      setSessionsError("");
      try {
        const response = await apiGet<{ sessions: AccountSession[]; total: number }>("/auth/sessions");
        if (active) setSessions(response.sessions);
      } catch (e) {
        if (active) setSessionsError(e instanceof Error ? e.message : "دریافت نشست‌ها ناموفق بود.");
      } finally {
        fetching = false;
        if (active) setSessionsLoading(false);
      }
    };
    const onFocus = () => { void refresh(); };
    void refresh();
    window.addEventListener("focus", onFocus);
    return () => { active = false; window.removeEventListener("focus", onFocus); };
  }, [sessionsRetry]);

  const fullName =
    `${profile?.firstName || ""} ${profile?.familyName || ""}`.trim() ||
    "کاربر راداسافت";
  const avatarUrl = resolveProfileAvatar(profile?.avatar ? apiAssetUrl(profile.avatar) : null);
  const accountLocation = [profile?.province, profile?.city]
    .filter(Boolean)
    .join("، ");
  const sessionCount = sessions?.length ?? Number(security?.activeSessions || 0);

  const securityRows = useMemo(
    () => [
      {
        label: "شماره موبایل",
        value: security?.mobileValidated ? "تأیید شده" : "تأیید نشده",
        badge: security?.mobileValidated ? "badge-success" : "badge-warning",
      },
      {
        label: "رمز عبور",
        value: security?.hasPassword ? "تنظیم شده" : "تنظیم نشده",
        badge: security?.hasPassword ? "badge-success" : "badge-warning",
      },
    ],
    [security],
  );

  return (
    <>
      <Breadcrumb title="تنظیمات" />

      <main className="p-4 lg:p-6 space-y-4 min-w-0 self-stretch box-border" dir="rtl">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              className="header-icon-btn shrink-0"
              aria-label="بازگشت"
              onClick={() => window.history.back()}
            >
              <i className="icon-arrow-left text-[15px]" />
            </button>
            <div className="min-w-0">
              <h1 className="font-display font-bold text-[19px]">تنظیمات</h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                امنیت حساب و نشست‌های فعال
              </p>
            </div>
          </div>

        </div>

        {error ? (
          <div
            role="alert"
            className="surface-card p-3 text-[12px] u-color-color-danger-600 border-[var(--color-danger-200)]"
          >
            <div className="flex items-start gap-2 min-w-0">
              <i className="icon-circle-alert text-[14px] mt-0.5 shrink-0" />
              <span className="min-w-0 break-words">{error}</span>
            </div>
          </div>
        ) : null}

        {loading ? (
          <div className="space-y-4">
            <div className="surface-card h-32 animate-pulse" />
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start min-w-0">
              <div className="surface-card h-80 animate-pulse xl:col-span-3 min-w-0" />
              <div className="space-y-4 xl:col-span-9 min-w-0">
                <div className="surface-card h-72 animate-pulse" />
                <div className="surface-card h-48 animate-pulse" />
              </div>
            </div>
          </div>
        ) : (
          <>
            <section className="surface-card p-4 lg:p-5 min-w-0">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between min-w-0">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="relative shrink-0">
                    <ImageWithBasePath
                      src={avatarUrl}
                      className="size-12 rounded-full object-cover"
                      alt={`${fullName} profile avatar`}
                      loading="eager"
                    />
                    <span className="absolute bottom-0 end-0 size-3 rounded-full bg-[var(--color-success-500)] border-2 border-[var(--surface-raised)]" />
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-display font-bold text-[14.5px] truncate">
                        {fullName}
                      </h2>
                      <span
                        className={`badge-soft ${
                          profile?.status === "active" ? "badge-success" : "badge-neutral"
                        }`}
                      >
                        {profile?.status === "active" ? "فعال" : "حساب کاربری"}
                      </span>
                    </div>
                    <p className="text-[11.5px] mt-1 u-color-text-tertiary break-all">
                      {profile?.email || profile?.mobile || "—"}
                    </p>
                    {accountLocation ? (
                      <p className="text-[11px] mt-0.5 u-color-text-tertiary truncate">
                        {accountLocation}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 lg:w-[420px] max-w-full min-w-0">
                  <div className="rounded-lg p-3 u-background-surface-sunken min-w-0">
                    <p className="text-[10.5px] u-color-text-tertiary">موبایل</p>
                    <p className="text-[12px] font-semibold mt-1 truncate">
                      {security?.mobileValidated ? "تأیید شده" : "تأیید نشده"}
                    </p>
                  </div>
                  <div className="rounded-lg p-3 u-background-surface-sunken min-w-0">
                    <p className="text-[10.5px] u-color-text-tertiary">نشست فعال</p>
                    <p className="text-[12px] font-semibold mt-1">
                      {sessionCount.toLocaleString("fa-IR")}
                    </p>
                  </div>
                  <div className="rounded-lg p-3 u-background-surface-sunken min-w-0">
                    <p className="text-[10.5px] u-color-text-tertiary">رمز عبور</p>
                    <p className="text-[12px] font-semibold mt-1 truncate">
                      {security?.hasPassword ? "تنظیم شده" : "تنظیم نشده"}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start min-w-0">
              <aside className="xl:col-span-3 min-w-0 xl:sticky xl:top-[76px]">
                <div className="surface-card p-3 min-w-0">
                  <nav
                    className="grid grid-cols-2 gap-1 sm:grid-cols-4 xl:grid-cols-1"
                    aria-label="بخش‌های تنظیمات"
                  >
                    {SETTINGS_NAV.map((item) => (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        className={`flex items-center gap-2.5 px-3 py-2 rounded-md text-[12.5px] font-medium transition-colors min-w-0 hover:bg-[var(--surface-sunken)] u-color-text-secondary`}
                      >
                        <i className={`${item.icon} text-[13px] shrink-0`} />
                        <span className="min-w-0 break-words">{item.label}</span>
                      </a>
                    ))}
                  </nav>
                </div>
              </aside>

              <div className="xl:col-span-9 min-w-0 space-y-4">

                <section id="security" className="surface-card p-4 lg:p-5 scroll-mt-24 min-w-0">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between mb-4 min-w-0">
                    <div className="min-w-0">
                      <h2 className="font-display font-bold text-[14px]">امنیت حساب</h2>
                      <p className="text-[11.5px] mt-1 u-color-text-tertiary">
                        وضعیت تأیید هویت و دسترسی‌های امنیتی
                      </p>
                    </div>
                    <Link
                      to={all_routes.userSecurity}
                      className="btn btn-outline !text-[12px] shrink-0 self-start"
                    >
                      <i className="icon-shield-check text-[12px]" />
                      مدیریت امنیت
                    </Link>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 min-w-0">
                    {securityRows.map((row) => (
                      <div
                        key={row.label}
                        className="flex items-center justify-between gap-3 p-3 rounded-lg u-background-surface-sunken min-w-0"
                      >
                        <span className="text-[12px] font-medium min-w-0 break-words">
                          {row.label}
                        </span>
                        <span className={`badge-soft ${row.badge} shrink-0`}>
                          {row.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3 min-w-0">
                    <div className="p-3 rounded-lg border border-[var(--border-subtle)] min-w-0">
                      <p className="text-[11px] u-color-text-tertiary">آخرین ورود</p>
                      <p className="text-[12px] font-semibold mt-1 break-words" dir="ltr">
                        {formatDateTime(security?.lastLoginAt || profile?.lastLoginAt)}
                      </p>
                    </div>
                    <div className="p-3 rounded-lg border border-[var(--border-subtle)] min-w-0">
                      <p className="text-[11px] u-color-text-tertiary">وضعیت حساب</p>
                      <p className="text-[12px] font-semibold mt-1">
                        {security?.status === "active" || profile?.status === "active"
                          ? "فعال"
                          : "نیازمند بررسی"}
                      </p>
                    </div>
                  </div>
                </section>

                <section id="sessions" className="surface-card p-4 lg:p-5 scroll-mt-24 min-w-0">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between mb-4 min-w-0">
                    <div className="min-w-0">
                      <h2 className="font-display font-bold text-[14px]">نشست‌های فعال</h2>
                      <p className="text-[11.5px] mt-1 u-color-text-tertiary">
                        دستگاه‌ها و مرورگرهای واردشده به حساب شما
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0 self-start">
                      <span className="badge-soft badge-success">{sessionCount.toLocaleString("fa-IR")} نشست فعال</span>
                      <button type="button" className="btn btn-outline btn-sm !text-[11px]" disabled={sessionsLoading} onClick={() => setSessionsRetry(value => value + 1)}>تازه‌سازی</button>
                    </div>
                  </div>

                  {sessionsLoading ? <p role="status" className="text-[12px] u-color-text-tertiary">در حال دریافت نشست‌ها…</p> : null}
                  {sessionsError ? <p role="alert" className="text-[12px] u-color-color-danger-600">{sessionsError}</p> : null}
                  {terminationError ? <p role="alert" className="mb-3 text-[12px] u-color-color-danger-600">{terminationError}</p> : null}
                  {terminationMessage ? <p role="status" className="mb-3 text-[12px] u-color-color-success-600">{terminationMessage}</p> : null}
                  <div className="space-y-3">
                    {sessions?.map(session => <div key={session.id} className="flex items-start gap-3 p-3 rounded-lg u-background-surface-sunken min-w-0">
                      <span className="grid place-items-center size-9 rounded-lg shrink-0 bg-[var(--surface-raised)]"><i className={`${/Mobile|Android|iPhone|iPad/i.test(session.userAgent || "") ? "icon-smartphone" : "icon-laptop"} text-[14px]`} /></span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="text-[12.5px] font-semibold" dir="ltr">{sessionDevice(session.userAgent)}</p>
                          {session.current ? <span className="badge-soft badge-success">نشست فعلی</span> : null}
                        </div>
                        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2 text-[11px] u-color-text-tertiary">
                          <div><dt>آدرس IP</dt><dd dir="ltr" className="break-all">{session.ipAddress || "—"}</dd></div>
                          <div><dt>آخرین فعالیت</dt><dd>{formatDateTime(session.lastActiveAt)}</dd></div>
                          <div><dt>زمان ورود</dt><dd>{formatDateTime(session.createdAt)}</dd></div>
                          <div><dt>اعتبار نشست تا</dt><dd>{formatDateTime(session.expiresAt)}</dd></div>
                        </dl>
                        {!session.current ? <button
                          type="button"
                          className="btn btn-outline btn-sm mt-3 !text-[11.5px] !text-[var(--color-danger-600)]"
                          aria-label={`پایان نشست ${sessionDevice(session.userAgent)}، ورود ${formatDateTime(session.createdAt)}`}
                          disabled={Boolean(terminatingId) || sessionsLoading}
                          onClick={() => void terminateSession(session)}
                        >
                          <i aria-hidden="true" className={terminatingId === session.id ? "icon-loader" : "icon-log-out"} />
                          {terminatingId === session.id ? "در حال پایان‌دادن…" : "پایان نشست"}
                        </button> : null}
                      </div>
                    </div>)}
                  </div>
                  {!sessionsLoading && !sessionsError && sessions?.length === 0 ? <p className="text-[12px] u-color-text-tertiary">نشست فعالی ثبت نشده است.</p> : null}
                </section>

              </div>
            </div>
          </>
        )}
      </main>
    </>
  );
};

export default ProfileSettings;
