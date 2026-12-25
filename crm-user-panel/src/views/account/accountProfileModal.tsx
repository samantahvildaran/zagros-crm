import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import Modal from "../../components/modal/Modal";
import { apiGet, apiPatch, apiPost } from "../../core/api/apiClient";

const LABEL =
  "text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary";

export type AccountProfileUser = {
  id: string;
  firstName?: string;
  familyName?: string;
  username?: string | null;
  jobTitle?: string | null;
  mobile?: string;
  email?: string | null;
  avatar?: string | null;
  status?: string;
  mobileValidated?: boolean;
  personType?: string;
  nationalCode?: string | null;
  birthDay?: string | null;
  birthMonth?: string | null;
  birthYear?: string | null;
  businessName?: string | null;
  businessType?: string | null;
  businessActivity?: string | null;
  province?: string | null;
  city?: string | null;
  homeAddress?: string | null;
  companyName?: string | null;
  companyNationalId?: string | null;
  registrationNumber?: string | null;
  companyPhone?: string | null;
  postalCode?: string | null;
  companyProvince?: string | null;
  companyCity?: string | null;
  companyAddress?: string | null;
  createdAt?: string;
  updatedAt?: string;
  lastLoginAt?: string | null;
};

type ProfileResponse = { success: boolean; user: AccountProfileUser };
type ProfileUpdateResponse = { message?: string; user: AccountProfileUser };

type FormState = {
  firstName: string;
  familyName: string;
  jobTitle: string;
  email: string;
  nationalCode: string;
  province: string;
  city: string;
  homeAddress: string;
  businessName: string;
  businessType: string;
  businessActivity: string;
};

const EMPTY_FORM: FormState = {
  firstName: "",
  familyName: "",
  jobTitle: "",
  email: "",
  nationalCode: "",
  province: "",
  city: "",
  homeAddress: "",
  businessName: "",
  businessType: "",
  businessActivity: "",
};

const toForm = (user: AccountProfileUser | null): FormState => ({
  firstName: user?.firstName || "",
  familyName: user?.familyName || "",
  jobTitle: user?.jobTitle || "",
  email: user?.email || "",
  nationalCode: user?.nationalCode || "",
  province: user?.province || "",
  city: user?.city || "",
  homeAddress: user?.homeAddress || "",
  businessName: user?.businessName || "",
  businessType: user?.businessType || "",
  businessActivity: user?.businessActivity || "",
});

export const EditProfileModal = ({
  open,
  user,
  onClose,
  onSaved,
}: {
  open: boolean;
  user: AccountProfileUser | null;
  onClose: () => void;
  onSaved: (user: AccountProfileUser) => void;
}) => {
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [avatar, setAvatar] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const fileRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    setForm(toForm(user));
    setAvatar(null);
    setError("");
    if (fileRef.current) fileRef.current.value = "";
  }, [open, user]);

  const setValue = (key: keyof FormState, value: string) =>
    setForm((current) => ({ ...current, [key]: value }));

  const chooseAvatar = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    setError("");

    if (!file) {
      setAvatar(null);
      return;
    }

    if (!/^image\/(jpeg|png|webp)$/i.test(file.type)) {
      setError("تصویر پروفایل باید JPG، PNG یا WebP باشد.");
      event.target.value = "";
      setAvatar(null);
      return;
    }

    if (file.size > 100 * 1024) {
      setError("حجم تصویر پروفایل باید حداکثر ۱۰۰ کیلوبایت باشد.");
      event.target.value = "";
      setAvatar(null);
      return;
    }

    setAvatar(file);
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (saving) return;

    if (form.firstName.trim().length < 2 || form.familyName.trim().length < 2) {
      setError("نام و نام خانوادگی باید حداقل ۲ کاراکتر باشند.");
      return;
    }

    setSaving(true);
    setError("");

    try {
      const payload = Object.fromEntries(
        Object.entries(form).map(([key, value]) => [key, value.trim() || undefined]),
      );

      await apiPatch<ProfileUpdateResponse>("/users/profile", payload);

      if (avatar) {
        const body = new FormData();
        body.append("avatar", avatar);
        await apiPost<{ avatarUrl: string }>("/users/avatar", body);
      }

      const refreshed = await apiGet<ProfileResponse>("/auth/profile");
      onSaved(refreshed.user);
      onClose();
    } catch (e) {
      setError(e instanceof Error ? e.message : "ذخیره اطلاعات پروفایل ناموفق بود.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal open={open} onClose={onClose} dialogClassName="!max-w-[720px] p-5">
      <form onSubmit={submit} dir="rtl">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="font-display font-bold text-[15px]">ویرایش پروفایل</h2>
            <p className="text-[11px] mt-1 u-color-text-tertiary">
              اطلاعات این فرم مستقیماً در حساب کاربری بک‌اند ذخیره می‌شود.
            </p>
          </div>
          <button
            type="button"
            className="header-icon-btn"
            onClick={onClose}
            aria-label="بستن"
          >
            <i className="icon-x text-[16px]" />
          </button>
        </div>

        {error ? (
          <div className="p-3 rounded-lg mb-4 text-[12px] u-color-color-danger-600 u-background-surface-sunken">
            {error}
          </div>
        ) : null}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className={LABEL} htmlFor="editProfileFirstName">نام</label>
            <input
              id="editProfileFirstName"
              className="w-full field-control"
              value={form.firstName}
              onChange={(e) => setValue("firstName", e.target.value)}
              autoComplete="given-name"
              required
            />
          </div>
          <div>
            <label className={LABEL} htmlFor="editProfileFamilyName">نام خانوادگی</label>
            <input
              id="editProfileFamilyName"
              className="w-full field-control"
              value={form.familyName}
              onChange={(e) => setValue("familyName", e.target.value)}
              autoComplete="family-name"
              required
            />
          </div>
          <div>
            <label className={LABEL} htmlFor="editProfileJobTitle">سمت</label>
            <input
              id="editProfileJobTitle"
              className="w-full field-control"
              value={form.jobTitle}
              onChange={(e) => setValue("jobTitle", e.target.value)}
              maxLength={100}
            />
          </div>
          <div>
            <label className={LABEL} htmlFor="editProfileEmail">ایمیل</label>
            <input
              type="email"
              id="editProfileEmail"
              className="w-full field-control"
              value={form.email}
              onChange={(e) => setValue("email", e.target.value)}
              autoComplete="email"
            />
          </div>
          <div>
            <label className={LABEL} htmlFor="editProfileNationalCode">کد ملی</label>
            <input
              id="editProfileNationalCode"
              inputMode="numeric"
              className="w-full field-control"
              value={form.nationalCode}
              onChange={(e) => setValue("nationalCode", e.target.value)}
              maxLength={10}
            />
          </div>
          <div>
            <label className={LABEL} htmlFor="editProfileAvatar">تصویر پروفایل</label>
            <input
              ref={fileRef}
              type="file"
              id="editProfileAvatar"
              accept="image/jpeg,image/png,image/webp"
              className="w-full field-control"
              onChange={chooseAvatar}
            />
            <p className="text-[10.5px] mt-1 u-color-text-tertiary">JPG / PNG / WebP تا ۱۰۰KB</p>
          </div>
          <div>
            <label className={LABEL} htmlFor="editProfileProvince">استان</label>
            <input
              id="editProfileProvince"
              className="w-full field-control"
              value={form.province}
              onChange={(e) => setValue("province", e.target.value)}
            />
          </div>
          <div>
            <label className={LABEL} htmlFor="editProfileCity">شهر</label>
            <input
              id="editProfileCity"
              className="w-full field-control"
              value={form.city}
              onChange={(e) => setValue("city", e.target.value)}
            />
          </div>
          <div>
            <label className={LABEL} htmlFor="editProfileBusinessName">نام کسب‌وکار</label>
            <input
              id="editProfileBusinessName"
              className="w-full field-control"
              value={form.businessName}
              onChange={(e) => setValue("businessName", e.target.value)}
            />
          </div>
          <div>
            <label className={LABEL} htmlFor="editProfileBusinessType">نوع کسب‌وکار</label>
            <input
              id="editProfileBusinessType"
              className="w-full field-control"
              value={form.businessType}
              onChange={(e) => setValue("businessType", e.target.value)}
            />
          </div>
          <div className="sm:col-span-2">
            <label className={LABEL} htmlFor="editProfileBusinessActivity">زمینه فعالیت</label>
            <input
              id="editProfileBusinessActivity"
              className="w-full field-control"
              value={form.businessActivity}
              onChange={(e) => setValue("businessActivity", e.target.value)}
            />
          </div>
          <div className="sm:col-span-2">
            <label className={LABEL} htmlFor="editProfileHomeAddress">نشانی</label>
            <textarea
              id="editProfileHomeAddress"
              rows={3}
              className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none bg-sunken-bordered"
              value={form.homeAddress}
              onChange={(e) => setValue("homeAddress", e.target.value)}
            />
          </div>
        </div>

        <div className="flex items-center gap-2 w-full mt-5">
          <button
            type="button"
            className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto"
            onClick={onClose}
            disabled={saving}
          >
            انصراف
          </button>
          <button
            type="submit"
            className="btn btn-primary !text-[12.5px] flex-1"
            disabled={saving}
          >
            <i className="icon-check text-[13px]" />
            {saving ? "در حال ذخیره…" : "ذخیره تغییرات"}
          </button>
        </div>
      </form>
    </Modal>
  );
};
