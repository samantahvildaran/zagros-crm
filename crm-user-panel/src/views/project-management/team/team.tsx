import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import FilterDrawer from "../../../components/filter-drawer/FilterDrawer";
import {
  matchesGroup,
  matchesSelect,
  RATING_ACTIVE_BG,
  toggleButtonStyle,
  useFilterDrawer,
  type FilterValues,
} from "../../../components/filter-drawer/useFilterDrawer";
import ImageWithBasePath from "../../../components/image-with-base-path";
import ExportModal from "../../../components/import-export/ExportModal";
import ImportModal from "../../../components/import-export/ImportModal";
import ActionModal, { type ActionRequest } from "../../../components/modal/ActionModal";
import ShareModal from "../../../components/modal/ShareModal";
import Select from "../../../components/select/Select";
import { usePrelineDropdowns } from "../../../hooks/usePrelineDropdowns";
import { all_routes } from "../../../routes/all_routes";
import {
  DEPARTMENT_OPTIONS,
  MEMBERS,
  REMOVE_MEMBER,
  shareLink,
  STATUS_BADGE,
  STATUS_OPTIONS,
  TEAM_FILTERS,
  type Member,
} from "./teamData";

const SECTION_TITLE =
  "flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wide mb-2.5 u-color-text-tertiary";
const CHECK_LABEL =
  "flex items-center gap-2 text-[12.5px] font-medium p-2 rounded-lg cursor-pointer u-background-surface-sunken";
const MENU_ITEM =
  "flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]";
const MENU_BUTTON = `w-full ${MENU_ITEM} text-start`;
const BULK_BUTTON = "btn btn-outline !text-[12px] !py-1.5";

const matchesDrawer = (member: Member, values: FilterValues | null) =>
  !values ||
  (matchesGroup(values.checks.Status, member.status) &&
    matchesSelect(values.selects.department, "All Departments", member.department) &&
    (!values.rating || member.rating >= parseFloat(values.rating)));

const Team = () => {
  const [members, setMembers] = useState<Member[]>(MEMBERS);
  const [departmentFilter, setDepartmentFilter] = useState("All Departments");
  const [statusFilter, setStatusFilter] = useState("All Statuses");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [action, setAction] = useState<ActionRequest | null>(null);
  const [share, setShare] = useState({ open: false, name: MEMBERS[0].name });
  const [importOpen, setImportOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const filters = useFilterDrawer(TEAM_FILTERS);

  const matchesToolbar = (member: Member) =>
    matchesSelect(departmentFilter, "All Departments", member.department) &&
    matchesSelect(statusFilter, "All Statuses", member.status);
  const visible = members.filter((member) => matchesToolbar(member) && matchesDrawer(member, filters.applied));
  const draftCount = members.filter((member) => matchesToolbar(member) && matchesDrawer(member, filters.values)).length;
  usePrelineDropdowns(visible.map((member) => member.id).join());

  const openShare = (member: Member) => setShare({ open: true, name: member.name });
  const openRemove = (member: Member) =>
    setAction({
      ...REMOVE_MEMBER,
      onConfirm: () => setMembers((current) => current.filter((item) => item.id !== member.id)),
    });

  return (
    <>
      <Breadcrumb title="تیم" />
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        {/* ============ Page Title ============ */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display font-bold text-[21px]">تیم</h1>
            <p className="text-[12.5px] mt-1 u-color-text-tertiary">64 employees across 6 departments</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setImportOpen(true)}>
              <i className="icon-file-up text-[13px]" />
              ورود اطلاعات
            </button>
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setExportOpen(true)}>
              <i className="icon-file-down text-[13px]" />
              خروجی
            </button>
            <Link to={all_routes.employeeAdd} className="btn btn-primary !text-[12.5px]">
              <i className="icon-user-plus text-[13px]" />
              Add Member
            </Link>
          </div>
        </div>

        {/* ============ Toolbar ============ */}
        <div className="surface-card p-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <Select
              aria-label="واحد"
              options={DEPARTMENT_OPTIONS}
              value={departmentFilter}
              onChange={(value) => setDepartmentFilter(value ?? "All Departments")}
            />
            <Select
              aria-label="وضعیت"
              options={STATUS_OPTIONS}
              value={statusFilter}
              onChange={(value) => setStatusFilter(value ?? "All Statuses")}
            />
            <button
              type="button"
              className="btn btn-outline !text-[12.5px] ms-auto"
              onClick={() => setDrawerOpen(true)}
            >
              <i className="icon-sliders-horizontal text-[13px]" />
              Filters
              {filters.appliedCount > 0 && (
                <span className="badge-soft badge-primary !text-[10px] !py-0 !px-1.5">{filters.appliedCount}</span>
              )}
            </button>
          </div>
        </div>

        {/* ============ Bulk Actions Bar (hidden until rows selected) ============ */}
        <div className="hidden surface-card !p-3 u-border-color-color-primary-300">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <p className="text-[12.5px] font-semibold">
              <span>0</span> members selected
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button type="button" className={BULK_BUTTON}>
                <i className="icon-folder-kanban text-[12px]" />
                Assign to Project
              </button>
              <button type="button" className={BULK_BUTTON}>
                <i className="icon-building-2 text-[12px]" />
                Change Department
              </button>
              <button type="button" className={BULK_BUTTON}>
                <i className="icon-file-down text-[12px]" />
                خروجی
              </button>
              <button type="button" className={`${BULK_BUTTON} u-color-color-danger-600_border-color-color-danger-200`}>
                <i className="icon-trash-2 text-[12px]" />
                حذف
              </button>
            </div>
          </div>
        </div>

        {/* ============ Team Grid ============ */}
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <h2 className="text-[15px] font-display font-bold">اعضای تیم</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {visible.map((member) => (
            <div key={member.id} className="surface-card !p-0 overflow-hidden">
              <div className="p-4">
                <div className="flex items-start justify-between gap-2 mb-3">
                  <span className="flex items-center gap-2.5">
                    <span className="relative shrink-0">
                      <ImageWithBasePath
                        src={`assets/img/avatar/${member.avatar}.jpg`}
                        className="size-11 rounded-full"
                        alt={`${member.name} profile photo`}
                      />
                    </span>
                    <span>
                      <span className="block font-display font-bold text-[13.5px]">{member.name}</span>
                      <span className="block text-[11.5px] mt-0.5 u-color-text-tertiary">{member.role}</span>
                    </span>
                  </span>
                  <div className="hs-dropdown [--placement:bottom-end] relative shrink-0">
                    <button
                      type="button"
                      className="hs-dropdown-toggle header-icon-btn !size-8"
                      aria-haspopup="menu"
                      aria-expanded="false"
                      aria-label="گزینه‌های بیشتر"
                    >
                      <i className="icon-more-vertical text-[15px]" />
                    </button>
                    <div
                      className="hidden mt-1 w-44 surface-card !p-1.5 z-50 hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 transition-[opacity,margin] duration"
                      role="menu"
                      aria-orientation="vertical"
                    >
                      <Link to={all_routes.employeeDetails} className={MENU_ITEM}>
                        <i className="icon-eye text-[13px]" />
                        View Profile
                      </Link>
                      <Link to={all_routes.employeeEdit} className={MENU_ITEM}>
                        <i className="icon-edit text-[13px]" />
                        Edit Member
                      </Link>
                      <button type="button" className={MENU_BUTTON} onClick={() => openShare(member)}>
                        <i className="icon-share-2 text-[13px]" />
                        اشتراک‌گذاری
                      </button>
                      <div className="h-px my-1 u-background-border-subtle" />
                      <button
                        type="button"
                        className={`${MENU_BUTTON} u-color-color-danger-600`}
                        onClick={() => openRemove(member)}
                      >
                        <i className="icon-trash-2 text-[13px]" />
                        حذف
                      </button>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="badge-soft badge-neutral">{member.department}</span>
                  <span className={`badge-soft ${STATUS_BADGE[member.status]}`}>{member.status}</span>
                </div>
                <div className="mt-3 space-y-1.5 text-[11.5px] u-color-text-tertiary">
                  <p className="flex items-center gap-2 truncate">
                    <i className="icon-mail text-[12px] shrink-0" />
                    <span className="truncate">{member.email}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <i className="icon-phone text-[12px] shrink-0" />
                    {member.phone}
                  </p>
                  <p className="flex items-center gap-2">
                    <i className="icon-map-pin text-[12px] shrink-0" />
                    {member.location}
                  </p>
                  <p className="flex items-center gap-2">
                    <i className="icon-calendar text-[12px] shrink-0" />
                    {member.joined}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 flex-wrap mt-3">
                  {member.skills.map((skill) => (
                    <span key={skill} className={`badge-soft ${member.skillBadge} !text-[10px] !py-0 !px-1.5`}>
                      {skill}
                    </span>
                  ))}
                </div>
                <div className="mt-3.5">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] font-medium u-color-text-tertiary">Workload</span>
                    <span className="text-[11px] font-semibold">{member.workload}</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                    <div className={`h-full rounded-full ${member.workloadBar}`} />
                  </div>
                </div>
                <div className="flex items-center justify-between mt-3.5 pt-3.5 border-t u-border-color-border-subtle">
                  <div>
                    <p className="text-[15px] font-display font-bold leading-none">{member.projects}</p>
                    <p className="text-[10.5px] mt-1 u-color-text-tertiary">پروژه‌ها</p>
                  </div>
                  <div className="text-end">
                    <p className="flex items-center justify-end gap-1 text-[15px] font-display font-bold leading-none">
                      <i className="icon-star text-[12px] u-color-color-warning-500" />
                      {member.rating.toFixed(1)}
                    </p>
                    <p className="text-[10.5px] mt-1 u-color-text-tertiary">Performance</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-3.5">
                  <Link to={all_routes.employeeDetails} className="btn btn-outline !text-[11.5px] !py-1.5 flex-1">
                    <i className="icon-eye text-[12px]" />
                    مشاهده
                  </Link>
                  <Link to={all_routes.employeeEdit} className="header-icon-btn !size-8" aria-label="ویرایش">
                    <i className="icon-edit text-[13px]" />
                  </Link>
                  <button
                    type="button"
                    className="header-icon-btn !size-8"
                    aria-label="ایمیل"
                    onClick={() => openShare(member)}
                  >
                    <i className="icon-mail text-[13px]" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ============ Empty State ============ */}
        <div
          className={`${visible.length === 0 ? "flex" : "hidden"} surface-card p-10 flex-col items-center text-center`}
        >
          <span className="grid place-items-center size-14 rounded-2xl mb-4 u-background-surface-sunken">
            <i className="icon-inbox text-[24px] u-color-text-tertiary" />
          </span>
          <h3 className="font-display font-bold text-[15px]">No team members found</h3>
          <p className="text-[12.5px] mt-1 max-w-sm u-color-text-tertiary">
            Try adjusting your search or filters, or add your first team member to get started.
          </p>
          <Link to={all_routes.employeeAdd} className="btn btn-primary !text-[12.5px] mt-4">
            <i className="icon-user-plus text-[13px]" />
            Add Member
          </Link>
        </div>
      </main>

      <FilterDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} filters={filters} resultCount={draftCount}>
        <div className="surface-card p-3.5">
          <p className={SECTION_TITLE}>
            <i className="icon-toggle-right text-[12px]" />
            وضعیت
          </p>
          <div className="grid grid-cols-2 gap-2">
            {TEAM_FILTERS.checks.Status.options.map((status) => (
              <label key={status} className={CHECK_LABEL}>
                <input
                  type="checkbox"
                  className="filter-check size-4 rounded u-accent-color-color-primary-600"
                  checked={filters.isChecked("Status", status)}
                  onChange={() => filters.toggleCheck("Status", status)}
                />
                {status}
              </label>
            ))}
          </div>
        </div>
        <div className="surface-card p-3.5">
          <p className={SECTION_TITLE}>
            <i className="icon-building-2 text-[12px]" />
            واحد
          </p>
          <Select
            aria-label="واحد"
            options={DEPARTMENT_OPTIONS}
            value={filters.values.selects.department}
            onChange={(value) => filters.setSelect("department", value ?? "All Departments")}
          />
        </div>
        <div className="surface-card p-3.5">
          <p className={SECTION_TITLE}>
            <i className="icon-star text-[12px]" />
            Performance
          </p>
          <div className="flex items-center gap-1.5">
            {TEAM_FILTERS.rating.options.map((rating) => {
              const active = filters.values.rating === rating;
              return (
                <button
                  key={rating}
                  type="button"
                  className={`rating-btn${active ? " is-active" : ""} flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg text-[11.5px] font-semibold`}
                  style={toggleButtonStyle(active, RATING_ACTIVE_BG)}
                  aria-pressed={active}
                  onClick={() => filters.toggleRating(rating)}
                >
                  <i className="icon-star text-[10px]" />
                  {rating}
                </button>
              );
            })}
          </div>
        </div>
      </FilterDrawer>

      <ActionModal request={action} onClose={() => setAction(null)} />
      <ShareModal
        open={share.open}
        onClose={() => setShare((current) => ({ ...current, open: false }))}
        title="اشتراک پروفایل"
        link={shareLink(share.name)}
        showChannels={false}
      />
      <ImportModal open={importOpen} onClose={() => setImportOpen(false)} entity="Team Members" />
      <ExportModal open={exportOpen} onClose={() => setExportOpen(false)} entity="Team Members" />
    </>
  );
};

export default Team;
