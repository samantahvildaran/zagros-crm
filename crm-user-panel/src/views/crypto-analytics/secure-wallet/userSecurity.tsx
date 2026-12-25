import { useEffect, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import SuccessModal, {
  type SuccessNotice,
} from "../../../components/modal/SuccessModal";
import { apiGet, apiPost } from "../../../core/api/apiClient";
import { all_routes } from "../../../routes/all_routes";

const LABEL =
  "text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary";

type SecurityInfo = {
  id: string;
  firstName?: string;
  familyName?: string;
  mobile?: string;
  email?: string | null;
  status?: string;
  mobileValidated: boolean;
  hasPassword: boolean;
  activeSessions: number;
  lastLoginAt?: string | null;
  createdAt?: string | null;
  updatedAt?: string | null;
};

type SecurityResponse = { security: SecurityInfo };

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

const statusLabel = (status?: string) => {
  if (status === "active") return "فعال";
  if (status === "banned") return "مسدود";
  return "غیرفعال";
};

const UserSecurity = () => {
  const [security, setSecurity] = useState<SecurityInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [notice, setNotice] = useState<SuccessNotice | null>(null);

  const loadSecurity = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await apiGet<SecurityResponse>("/users/profile/security");
      setSecurity(response.security);
    } catch (e) {
      setError(e instanceof Error ? e.message : "دریافت اطلاعات امنیتی ناموفق بود.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadSecurity();
  }, []);

  const changePassword = async (event: FormEvent) => {
    event.preventDefault();
    setError("");

    if (!currentPassword) {
      setError("رمز عبور فعلی را وارد کنید.");
      return;
    }
    if (newPassword.length < 6) {
      setError("رمز عبور جدید باید حداقل ۶ کاراکتر باشد.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("تکرار رمز عبور جدید با رمز واردشده یکسان نیست.");
      return;
    }
    if (newPassword === currentPassword) {
      setError("رمز عبور جدید باید با رمز فعلی متفاوت باشد.");
      return;
    }

    setSaving(true);
    try {
      await apiPost("/auth/change-password", {
        currentPassword,
        newPassword,
      });
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setNotice({
        title: "رمز عبور تغییر کرد",
        message: "رمز عبور جدید با موفقیت در حساب شما ذخیره شد.",
      });
      await loadSecurity();
    } catch (e) {
      setError(e instanceof Error ? e.message : "تغییر رمز عبور ناموفق بود.");
    } finally {
      setSaving(false);
    }
  };

  const fullName =
    `${security?.firstName || ""} ${security?.familyName || ""}`.trim() ||
    "کاربر CRM";

  return (
    <>
      <Breadcrumb title="امنیت حساب" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full" dir="rtl">
        <div className="flex items-center gap-3">
          <Link to={all_routes.accountProfile} className="header-icon-btn" aria-label="بازگشت به پروفایل">
            <i className="icon-arrow-right text-[15px]" style={{ transform: "none" }} />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">امنیت حساب</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              {security ? `${fullName} · اطلاعات امنیتی متصل به بک‌اند` : "مدیریت رمز عبور و وضعیت امنیت حساب"}
            </p>
          </div>
        </div>

        {error ? (
          <div className="surface-card p-4 text-[12.5px] u-color-color-danger-600 flex flex-wrap items-center justify-between gap-3">
            <span>{error}</span>
            {!security ? (
              <button type="button" className="btn btn-outline !text-[12px]" onClick={() => void loadSecurity()}>
                تلاش دوباره
              </button>
            ) : null}
          </div>
        ) : null}

        {loading && !security ? (
          <div className="surface-card p-5 text-[12.5px] u-color-text-tertiary">
            در حال دریافت وضعیت امنیتی حساب از سرور…
          </div>
        ) : null}

        {security ? (
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
            <div className="xl:col-span-8 space-y-4">
              <div className="surface-card p-5">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div>
                    <h2 className="font-display font-bold text-[14px]">وضعیت امنیت حساب</h2>
                    <p className="text-[11px] mt-1 u-color-text-tertiary">مقادیر این بخش مستقیماً از حساب کاربری سرور خوانده می‌شوند.</p>
                  </div>
                  <span className={`badge-soft ${security.status === "active" ? "badge-success" : "badge-warning"}`}>
                    {statusLabel(security.status)}
                  </span>
                </div>

                <div className="divide-y divide-[var(--border-subtle)]">
                  <div className="flex items-center justify-between gap-3 py-3">
                    <span>
                      <span className="block text-[12.5px] font-medium">اعتبارسنجی شماره موبایل</span>
                      <span className="block text-[11px] mt-0.5 u-color-text-tertiary">{security.mobile || "شماره موبایل ثبت نشده"}</span>
                    </span>
                    <span className={`badge-soft ${security.mobileValidated ? "badge-success" : "badge-warning"}`}>
                      {security.mobileValidated ? "تأیید شده" : "تأیید نشده"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-3 py-3">
                    <span>
                      <span className="block text-[12.5px] font-medium">رمز عبور حساب</span>
                      <span className="block text-[11px] mt-0.5 u-color-text-tertiary">وضعیت وجود رمز عبور در حساب</span>
                    </span>
                    <span className={`badge-soft ${security.hasPassword ? "badge-success" : "badge-danger"}`}>
                      {security.hasPassword ? "تنظیم شده" : "تنظیم نشده"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-3 py-3">
                    <span>
                      <span className="block text-[12.5px] font-medium">نشست فعال سمت سرور</span>
                      <span className="block text-[11px] mt-0.5 u-color-text-tertiary">بر اساس refresh token ذخیره‌شده برای حساب</span>
                    </span>
                    <span className="badge-soft badge-neutral">{security.activeSessions.toLocaleString("fa-IR")} نشست</span>
                  </div>
                </div>
              </div>

              <form className="surface-card p-5" onSubmit={changePassword}>
                <div className="mb-4">
                  <h2 className="font-display font-bold text-[14px]">تغییر رمز عبور</h2>
                  <p className="text-[11px] mt-1 u-color-text-tertiary">رمز فعلی در بک‌اند با هش ذخیره‌شده بررسی می‌شود و رمز جدید نیز به‌صورت هش ذخیره خواهد شد.</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className={LABEL} htmlFor="securityCurrentPassword">رمز عبور فعلی</label>
                    <input
                      type="password"
                      id="securityCurrentPassword"
                      className="w-full field-control"
                      autoComplete="current-password"
                      value={currentPassword}
                      onChange={(event) => setCurrentPassword(event.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <label className={LABEL} htmlFor="securityNewPassword">رمز عبور جدید</label>
                    <input
                      type="password"
                      id="securityNewPassword"
                      className="w-full field-control"
                      autoComplete="new-password"
                      value={newPassword}
                      onChange={(event) => setNewPassword(event.target.value)}
                      minLength={6}
                      required
                    />
                  </div>
                  <div>
                    <label className={LABEL} htmlFor="securityConfirmPassword">تکرار رمز عبور جدید</label>
                    <input
                      type="password"
                      id="securityConfirmPassword"
                      className="w-full field-control"
                      autoComplete="new-password"
                      value={confirmPassword}
                      onChange={(event) => setConfirmPassword(event.target.value)}
                      minLength={6}
                      required
                    />
                  </div>
                </div>
                <button type="submit" className="btn btn-primary !text-[12.5px] mt-4" disabled={saving}>
                  <i className="icon-key-round text-[12px]" />
                  {saving ? "در حال تغییر رمز…" : "ذخیره رمز عبور جدید"}
                </button>
              </form>
            </div>

            <div className="xl:col-span-4 space-y-4">
              <div className="surface-card p-5">
                <h2 className="font-display font-bold text-[14px] mb-4">فعالیت ورود</h2>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <span className="grid place-items-center size-8 rounded-lg shrink-0 badge-solid-success"><i className="icon-log-in text-[13px]" /></span>
                    <div>
                      <p className="text-[12.5px] font-semibold">آخرین ورود ثبت‌شده</p>
                      <p className="text-[11px] mt-0.5 u-color-text-tertiary">{formatDateTime(security.lastLoginAt)}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="grid place-items-center size-8 rounded-lg shrink-0 badge-solid-info"><i className="icon-refresh-cw text-[13px]" /></span>
                    <div>
                      <p className="text-[12.5px] font-semibold">آخرین تغییر حساب</p>
                      <p className="text-[11px] mt-0.5 u-color-text-tertiary">{formatDateTime(security.updatedAt)}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="surface-card p-5">
                <h2 className="font-display font-bold text-[14px] mb-4">اطلاعات بازیابی</h2>
                <div className="space-y-3 text-[12.5px]">
                  <div className="flex items-center justify-between gap-3"><span className="u-color-text-tertiary">موبایل</span><span className="font-medium" dir="ltr">{security.mobile || "—"}</span></div>
                  <div className="flex items-center justify-between gap-3"><span className="u-color-text-tertiary">ایمیل</span><span className="font-medium truncate max-w-[190px]" dir="ltr">{security.email || "—"}</span></div>
                  <div className="flex items-center justify-between gap-3"><span className="u-color-text-tertiary">ایجاد حساب</span><span>{formatDateTime(security.createdAt)}</span></div>
                </div>
                <Link to={all_routes.forgotPassword} className="btn btn-outline w-full justify-center !text-[12.5px] mt-4">
                  <i className="icon-life-buoy text-[12px]" />
                  بازیابی رمز عبور
                </Link>
              </div>

              <div className="surface-card p-5">
                <h2 className="font-display font-bold text-[14px] mb-3">پروفایل حساب</h2>
                <p className="text-[11.5px] leading-6 u-color-text-tertiary">
                  برای اصلاح نام، ایمیل، سمت، اطلاعات کسب‌وکار یا تصویر پروفایل به صفحه پروفایل کاربری بروید.
                </p>
                <Link to={all_routes.accountProfile} className="btn btn-outline w-full justify-center !text-[12.5px] mt-4">
                  مشاهده پروفایل
                </Link>
              </div>
            </div>
          </div>
        ) : null}
      </main>

      <SuccessModal notice={notice} onClose={() => setNotice(null)} />
    </>
  );
};

export default UserSecurity;
