import { useState } from "react";
import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";
import Select from "../../../components/select/Select";
import DraftSavedModal from "../../../components/modal/DraftSavedModal";
import PublishResultModal from "../../../components/modal/PublishResultModal";
import type { PublishResult } from "../../../components/modal/PublishResultModal";

const RoleAdd = () => {
  const [name, setName] = useState("");
  const [draftOpen, setDraftOpen] = useState(false);
  const [result, setResult] = useState<PublishResult | null>(null);

  const publish = () =>
    setResult(
      name.trim()
        ? { published: true, name: name.trim() }
        : { published: false, errors: ["Role Name is required."] },
    );

  return (
   <>
  <main className="p-4 lg:p-6 max-w-full w-full mx-auto">
    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
      <div className="flex items-center gap-3">
        <Link
          to={all_routes.roleBuilder}
          className="header-icon-btn"
          aria-label="بازگشت"
        >
          <i className="icon-arrow-left text-[15px]" />
        </Link>
        <div>
          <h1 className="font-display font-bold text-[19px]">Create Role</h1>
          <p className="text-[12px] mt-0.5 u-color-text-tertiary">
            Define a new access role and its permissions
          </p>
        </div>
      </div>
      <span className="badge-soft badge-neutral">
        <i className="icon-file-edit text-[10px]" />
        ذخیره‌نشده
      </span>
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-4 items-start">
      <div className="space-y-4">
        <div className="surface-card p-5">
          <h2 className="font-display font-bold text-[14px] mb-4">
            Role Details
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                Role Name <span className="u-color-color-danger-600">*</span>
              </label>
              <input
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="e.g. Warehouse Supervisor"
                className="w-full field-control"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                توضیحات
              </label>
              <textarea
                rows={3}
                placeholder="What can users with this role do…"
                className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle"
                defaultValue=""
              />
            </div>
            <div>
              <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="useraccess_roleAdd_1">
                Clone Permissions From
              </label>
              <Select
                inputId="useraccess_roleAdd_1"
                options={[
                  { value: "Start from scratch", label: "Start from scratch" },
                  { value: "Admin", label: "Admin" },
                  { value: "Manager", label: "Manager" },
                  { value: "Staff", label: "Staff" },
                  { value: "Read-only", label: "Read-only" },
                ]}
                defaultValue="Start from scratch"
              />
            </div>
          </div>
        </div>
        <div className="surface-card p-5">
          <h2 className="font-display font-bold text-[14px] mb-4">
            Module Permissions
          </h2>
          <div className="space-y-2.5">
            <div className="flex items-center justify-between p-2.5 rounded-lg u-background-surface-sunken">
              <span className="text-[12.5px] font-medium">داشبورد</span>
              <div className="flex items-center gap-3 text-[11.5px]">
                <label className="flex items-center gap-1.5">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="size-3.5 rounded u-accent-color-color-primary-600"
                  />
                  مشاهده
                </label>
                <label className="flex items-center gap-1.5">
                  <input
                    type="checkbox"
                    className="size-3.5 rounded u-accent-color-color-primary-600"
                  />
                  ویرایش
                </label>
              </div>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-lg u-background-surface-sunken">
              <span className="text-[12.5px] font-medium">سفارش‌ها</span>
              <div className="flex items-center gap-3 text-[11.5px]">
                <label className="flex items-center gap-1.5">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="size-3.5 rounded u-accent-color-color-primary-600"
                  />
                  مشاهده
                </label>
                <label className="flex items-center gap-1.5">
                  <input
                    type="checkbox"
                    className="size-3.5 rounded u-accent-color-color-primary-600"
                  />
                  ویرایش
                </label>
                <label className="flex items-center gap-1.5">
                  <input
                    type="checkbox"
                    className="size-3.5 rounded u-accent-color-color-primary-600"
                  />
                  حذف
                </label>
              </div>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-lg u-background-surface-sunken">
              <span className="text-[12.5px] font-medium">موجودی</span>
              <div className="flex items-center gap-3 text-[11.5px]">
                <label className="flex items-center gap-1.5">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="size-3.5 rounded u-accent-color-color-primary-600"
                  />
                  مشاهده
                </label>
                <label className="flex items-center gap-1.5">
                  <input
                    type="checkbox"
                    className="size-3.5 rounded u-accent-color-color-primary-600"
                  />
                  ویرایش
                </label>
                <label className="flex items-center gap-1.5">
                  <input
                    type="checkbox"
                    className="size-3.5 rounded u-accent-color-color-primary-600"
                  />
                  حذف
                </label>
              </div>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-lg u-background-surface-sunken">
              <span className="text-[12.5px] font-medium">صورتحساب</span>
              <div className="flex items-center gap-3 text-[11.5px]">
                <label className="flex items-center gap-1.5">
                  <input
                    type="checkbox"
                    className="size-3.5 rounded u-accent-color-color-primary-600"
                  />
                  مشاهده
                </label>
                <label className="flex items-center gap-1.5">
                  <input
                    type="checkbox"
                    className="size-3.5 rounded u-accent-color-color-primary-600"
                  />
                  ویرایش
                </label>
              </div>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-lg u-background-surface-sunken">
              <span className="text-[12.5px] font-medium">User Management</span>
              <div className="flex items-center gap-3 text-[11.5px]">
                <label className="flex items-center gap-1.5">
                  <input
                    type="checkbox"
                    className="size-3.5 rounded u-accent-color-color-primary-600"
                  />
                  مشاهده
                </label>
                <label className="flex items-center gap-1.5">
                  <input
                    type="checkbox"
                    className="size-3.5 rounded u-accent-color-color-primary-600"
                  />
                  ویرایش
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Right rail */}
      <div className="space-y-4">
        <div className="surface-card p-5">
          <h2 className="font-display font-bold text-[13px] mb-3">وضعیت</h2>
          <div className="space-y-2">
            <label className="radio-option flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken">
              <input
                type="radio"
                name="roleStatus"
                defaultChecked
                className="u-accent-color-color-primary-600"
              />
              <span className="text-[12.5px] font-medium">فعال</span>
            </label>
            <label className="radio-option flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken">
              <input
                type="radio"
                name="roleStatus"
                className="u-accent-color-color-primary-600"
              />
              <span className="text-[12.5px] font-medium">پیش‌نویس</span>
            </label>
          </div>
        </div>
        <div className="surface-card p-4 u-background-color-primary-50_border-color-color-primary-200">
          <p className="flex items-center gap-2 text-[12.5px] font-semibold u-color-color-primary-700">
            <i className="icon-sparkle text-[13px]" />
            AI Suggestion
          </p>
          <p className="text-[11.5px] mt-1.5 u-color-text-secondary">
            Cloning permissions from a similar role cuts setup time by nearly
            half.
          </p>
        </div>
      </div>
    </div>
  </main>
  <div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle">
    <div className="mx-auto p-4 flex items-center justify-between gap-2">
      <Link to={all_routes.roleBuilder} className="btn btn-outline !text-[12.5px] order-last ms-auto">
        انصراف
      </Link>
      <div className="flex items-center gap-2">
        <button
          type="button"
          className="btn btn-outline !text-[12.5px]"
          onClick={() => setDraftOpen(true)}
        >
          <i className="icon-save text-[13px]" />
          ذخیره به‌عنوان پیش‌نویس
        </button>
        <button
          type="button"
          className="btn btn-primary !text-[12.5px]"
          onClick={publish}
        >
          <i className="icon-check text-[13px]" />
          Create Role
        </button>
      </div>
    </div>
  </div>
      <DraftSavedModal
        open={draftOpen}
        onClose={() => setDraftOpen(false)}
        message="Your progress has been saved. You can come back and finish this role anytime."
        goLabel="Go to Roles"
        goTo={all_routes.roleBuilder}
      />
      <PublishResultModal
        result={result}
        onClose={() => setResult(null)}
        onAddAnother={() => {
          setResult(null);
          setName("");
        }}
        successTitle="Role created"
        successMessage={(roleName) =>
          `"${roleName}" is now available to assign to users.`
        }
        failTitle="Can't create yet"
        failMessage="Please fix the following before creating this role:"
        viewLabel="View Roles"
        viewTo={all_routes.roleBuilder}
      />
</>

  )
}

export default RoleAdd