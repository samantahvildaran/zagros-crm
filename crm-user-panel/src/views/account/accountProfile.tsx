import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import DiscSummary from "./DiscSummary";
import Breadcrumb from "../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../components/image-with-base-path";
import SuccessModal, {
  type SuccessNotice,
} from "../../components/modal/SuccessModal";
import { apiAssetUrl, apiGet } from "../../core/api/apiClient";
import { useAppDispatch } from "../../redux/hooks";
import { sessionStarted } from "../../redux/slices/authSlice";
import { all_routes } from "../../routes/all_routes";
import { DEFAULT_PROFILE_AVATAR, resolveProfileAvatar } from "../../utils/profileAvatar";
import {
  EditProfileModal,
  type AccountProfileUser,
} from "./accountProfileModal";

const LABEL =
  "text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary";

type ProfileResponse = { success: boolean; user: AccountProfileUser };

const formatDate = (value?: string | null) =>
  value
    ? new Date(value).toLocaleDateString("fa-IR", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "—";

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

const statusMeta = (status?: string) => {
  if (status === "active") return { label: "فعال", badge: "badge-success" };
  if (status === "banned") return { label: "مسدود", badge: "badge-danger" };
  return { label: "غیرفعال", badge: "badge-neutral" };
};

const personTypeLabel = (type?: string) =>
  type === "legal" ? "شخص حقوقی" : "شخص حقیقی";

const AccountProfile = () => {
  const dispatch = useAppDispatch();
  const [profile, setProfile] = useState<AccountProfileUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editOpen, setEditOpen] = useState(false);
  const [notice, setNotice] = useState<SuccessNotice | null>(null);

  const syncAuthUser = (user: AccountProfileUser) => {
    dispatch(
      sessionStarted({
        id: String(user.id || ""),
        firstName: user.firstName || "",
        lastName: user.familyName || "",
        email: user.email || user.mobile || "",
        avatar: resolveProfileAvatar(user.avatar ? apiAssetUrl(user.avatar) : DEFAULT_PROFILE_AVATAR),
        role: user.jobTitle || "کاربر",
      }),
    );
  };

  const loadProfile = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await apiGet<ProfileResponse>("/auth/profile");
      setProfile(response.user);
      syncAuthUser(response.user);
    } catch (e) {
      setError(e instanceof Error ? e.message : "دریافت اطلاعات پروفایل ناموفق بود.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadProfile();
  }, []);

  const completeness = useMemo(() => {
    if (!profile) return 0;
    const values = [
      profile.firstName,
      profile.familyName,
      profile.mobile,
      profile.email,
      profile.jobTitle,
      profile.province,
      profile.city,
      profile.businessName || profile.companyName,
      profile.homeAddress || profile.companyAddress,
      profile.avatar,
    ];
    return Math.round((values.filter(Boolean).length / values.length) * 100);
  }, [profile]);

  const fullName =
    `${profile?.firstName || ""} ${profile?.familyName || ""}`.trim() ||
    "کاربر CRM";
  const status = statusMeta(profile?.status);
  const avatarUrl = resolveProfileAvatar(profile?.avatar ? apiAssetUrl(profile.avatar) : null);
  const location = [profile?.province, profile?.city].filter(Boolean).join("، ") || "—";
  const businessName = profile?.businessName || profile?.companyName || "—";
  const address = profile?.homeAddress || profile?.companyAddress || "—";

  const personalFields = [
    ["نام", profile?.firstName || "—"],
    ["نام خانوادگی", profile?.familyName || "—"],
    ["نام کاربری", profile?.username || "—"],
    ["نوع حساب", personTypeLabel(profile?.personType)],
    ["شماره موبایل", profile?.mobile || "—"],
    ["ایمیل", profile?.email || "—"],
    ["کد ملی", profile?.nationalCode || "—"],
    ["سمت", profile?.jobTitle || "—"],
  ];

  const businessFields = [
    ["نام کسب‌وکار / شرکت", businessName],
    ["نوع کسب‌وکار", profile?.businessType || "—"],
    ["زمینه فعالیت", profile?.businessActivity || "—"],
    ["موقعیت", location],
    ["تلفن شرکت", profile?.companyPhone || "—"],
    ["کد پستی", profile?.postalCode || "—"],
  ];

  return (
    <>
      <Breadcrumb title="پروفایل کاربری" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full" dir="rtl">
        <DiscSummary />
        {error ? (
          <div className="surface-card p-4 text-[12.5px] u-color-color-danger-600 flex items-center justify-between gap-3">
            <span>{error}</span>
            <button type="button" className="btn btn-outline !text-[12px]" onClick={() => void loadProfile()}>
              تلاش دوباره
            </button>
          </div>
        ) : null}

        {loading ? (
          <div className="surface-card p-5 text-[12.5px] u-color-text-tertiary">
            در حال دریافت اطلاعات واقعی حساب از سرور…
          </div>
        ) : null}

        {!loading && profile ? (
          <>
            <div className="surface-card !p-0 overflow-hidden animate-rise-in">
              <div className="relative min-h-44 lg:min-h-48 [background:linear-gradient(135deg,var(--color-primary-700),var(--color-primary-950)_70%)]">
                <span className="absolute -top-16 -end-10 size-44 rounded-full bg-white/10 blur-sm" />
                <span className="absolute -bottom-20 start-1/4 size-52 rounded-full bg-white/5 blur-md" />

                <div className="relative p-4 lg:p-5 flex items-start justify-between gap-3">
                  <button
                    type="button"
                    className="header-icon-btn !bg-black/20 !text-white/80 hover:!text-white hover:!bg-black/30"
                    aria-label="بازگشت"
                    onClick={() => window.history.back()}
                  >
                    <i className="icon-arrow-right text-[15px]" style={{ transform: "none" }} />
                  </button>
                  <div className="flex items-center gap-2">
                    <Link to={all_routes.userSecurity} className="btn btn-glass !text-[12.5px]">
                      <i className="icon-shield-check text-[13px]" />
                      امنیت حساب
                    </Link>
                    <button
                      type="button"
                      className="btn !text-[12.5px] u-background-fff_color-color-primary-700"
                      onClick={() => setEditOpen(true)}
                    >
                      <i className="icon-pencil text-[13px]" />
                      ویرایش پروفایل
                    </button>
                  </div>
                </div>

                <div className="relative px-4 pb-5 lg:px-5 flex items-end gap-4">
                  <ImageWithBasePath
                    src={avatarUrl}
                    className="size-20 rounded-2xl object-cover ring-4 ring-white/20 shadow-lg"
                    alt={`${fullName} profile avatar`}
                    loading="eager"
                  />
                  <div className="pb-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h1 className="font-display font-bold text-[20px] text-white">{fullName}</h1>
                      <span className={`badge-soft ${status.badge} !bg-white/15 !text-white`}>
                        <i className="icon-badge-check text-[9px]" />
                        {status.label}
                      </span>
                    </div>
                    <p className="text-[12.5px] mt-1 text-white/70">
                      {profile.jobTitle || "کاربر CRM"} &middot; {businessName}
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4 lg:p-5">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] u-color-text-tertiary pb-4 mb-4 border-b u-border-color-border-subtle">
                  <span className="flex items-center gap-1.5"><i className="icon-phone text-[11px]" />{profile.mobile || "—"}</span>
                  <span className="flex items-center gap-1.5"><i className="icon-mail text-[11px]" />{profile.email || "ایمیل ثبت نشده"}</span>
                  <span className="flex items-center gap-1.5"><i className="icon-map-pin text-[11px]" />{location}</span>
                  <span className="flex items-center gap-1.5"><i className="icon-calendar text-[11px]" />عضویت از {formatDate(profile.createdAt)}</span>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                  <div className="p-3 rounded-xl bg-sunken">
                    <span className={`grid place-items-center size-8 rounded-lg mb-2 ${profile.mobileValidated ? "badge-solid-success" : "badge-solid-warning"}`}><i className="icon-smartphone text-[14px]" /></span>
                    <p className="text-[14px] font-display font-bold">{profile.mobileValidated ? "تأیید شده" : "تأیید نشده"}</p>
                    <p className="text-[11px] u-color-text-tertiary mt-0.5">شماره موبایل</p>
                  </div>
                  <div className="p-3 rounded-xl bg-sunken">
                    <span className="grid place-items-center size-8 rounded-lg mb-2 badge-solid-accent"><i className="icon-clock text-[14px]" /></span>
                    <p className="text-[12px] font-display font-bold">{formatDateTime(profile.lastLoginAt)}</p>
                    <p className="text-[11px] u-color-text-tertiary mt-0.5">آخرین ورود</p>
                  </div>
                  <div className="p-3 rounded-xl bg-sunken">
                    <span className="grid place-items-center size-8 rounded-lg mb-2 badge-solid-info"><i className="icon-user-round text-[14px]" /></span>
                    <p className="text-[14px] font-display font-bold">{personTypeLabel(profile.personType)}</p>
                    <p className="text-[11px] u-color-text-tertiary mt-0.5">نوع حساب</p>
                  </div>
                  <div className="p-3 rounded-xl bg-sunken flex items-center gap-3">
                    <div className="relative shrink-0 size-11 rounded-full grid place-items-center account-profile-donut">
                      <div className="absolute inset-1 rounded-full grid place-items-center u-background-surface-card">
                        <span className="text-[10px] font-bold">{completeness}%</span>
                      </div>
                    </div>
                    <p className="text-[11px] u-color-text-tertiary">تکمیل<br />پروفایل</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
              <div className="xl:col-span-8 space-y-4">
                <div className="surface-card p-5">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h2 className="font-display font-bold text-[14px]">اطلاعات شخصی</h2>
                      <p className="text-[11px] mt-1 u-color-text-tertiary">اطلاعات ثبت‌شده برای حساب کاربری شما</p>
                    </div>
                    <button type="button" className="text-[12px] font-semibold text-primary-600" onClick={() => setEditOpen(true)}>
                      <i className="icon-pencil text-[12px]" /> ویرایش
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {personalFields.map(([label, value]) => (
                      <div key={label}>
                        <p className={LABEL}>{label}</p>
                        <div className="w-full field-control u-background-surface-sunken min-h-9 flex items-center">{value}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="surface-card p-5">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h2 className="font-display font-bold text-[14px]">اطلاعات کسب‌وکار و نشانی</h2>
                      <p className="text-[11px] mt-1 u-color-text-tertiary">اطلاعات واقعی ذخیره‌شده در پروفایل بک‌اند</p>
                    </div>
                    <button type="button" className="text-[12px] font-semibold text-primary-600" onClick={() => setEditOpen(true)}>
                      <i className="icon-pencil text-[12px]" /> ویرایش
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {businessFields.map(([label, value]) => (
                      <div key={label}>
                        <p className={LABEL}>{label}</p>
                        <div className="w-full field-control u-background-surface-sunken min-h-9 flex items-center">{value}</div>
                      </div>
                    ))}
                    <div className="sm:col-span-2">
                      <p className={LABEL}>نشانی</p>
                      <div className="w-full min-h-20 p-3 rounded-lg text-[12.5px] u-background-surface-sunken_border-1px-solid-border-subtle">{address}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="xl:col-span-4 space-y-4">
                <div className="surface-card p-5">
                  <h2 className="font-display font-bold text-[14px] mb-4">وضعیت حساب</h2>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between"><span className="text-[12.5px] font-medium">وضعیت کاربر</span><span className={`badge-soft ${status.badge}`}>{status.label}</span></div>
                    <div className="flex items-center justify-between"><span className="text-[12.5px] font-medium">تأیید موبایل</span><span className={`badge-soft ${profile.mobileValidated ? "badge-success" : "badge-warning"}`}>{profile.mobileValidated ? "تأیید شده" : "تأیید نشده"}</span></div>
                    <div className="flex items-center justify-between"><span className="text-[12.5px] font-medium">آخرین بروزرسانی</span><span className="text-[12px] u-color-text-tertiary">{formatDate(profile.updatedAt)}</span></div>
                  </div>
                  <Link to={all_routes.userSecurity} className="btn btn-outline w-full justify-center !text-[12.5px] mt-4">
                    <i className="icon-shield-check text-[12px]" />
                    مدیریت امنیت حساب
                  </Link>
                </div>

                <div className="surface-card p-5">
                  <h2 className="font-display font-bold text-[14px] mb-4">دسترسی سریع</h2>
                  <div className="grid grid-cols-1 gap-2">
                    <Link to={all_routes.profileSettings} className="btn btn-outline justify-start !text-[12.5px]"><i className="icon-settings text-[12px]" /> تنظیمات حساب</Link>
                    <Link to={all_routes.userSecurity} className="btn btn-outline justify-start !text-[12.5px]"><i className="icon-lock text-[12px]" /> امنیت و رمز عبور</Link>
                  </div>
                </div>
              </div>
            </div>
          </>
        ) : null}
      </main>

      <EditProfileModal
        open={editOpen}
        user={profile}
        onClose={() => setEditOpen(false)}
        onSaved={(user) => {
          setProfile(user);
          syncAuthUser(user);
          setNotice({
            title: "پروفایل به‌روزرسانی شد",
            message: "اطلاعات حساب شما با موفقیت در سرور ذخیره شد.",
          });
        }}
      />
      <SuccessModal notice={notice} onClose={() => setNotice(null)} />
    </>
  );
};

export default AccountProfile;
