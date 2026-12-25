import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";

const MAIL_FOLDERS = [
  { name: "صندوق ورودی", icon: "icon-inbox" },
  { name: "ستاره‌دار", icon: "icon-star" },
  { name: "به‌تعویق‌افتاده", icon: "icon-alarm-clock" },
  { name: "ارسال‌شده", icon: "icon-send" },
  { name: "پیش‌نویس‌ها", icon: "icon-edit-3" },
  { name: "مهم", icon: "icon-flag" },
  { name: "زمان‌بندی‌شده", icon: "icon-clock" },
];
const OTHER_FOLDERS = [
  { name: "همه پیام‌ها", icon: "icon-mail" },
  { name: "هرزنامه", icon: "icon-alert-triangle" },
  { name: "سطل زباله", icon: "icon-trash-2" },
];
const LABELS = [
  { name: "شخصی", dot: "u-background-color-success-500" },
  { name: "مشتری", dot: "u-background-color-accent-500" },
  { name: "بازاریابی", dot: "u-background-color-info-500" },
  { name: "سازمانی", dot: "u-background-color-info-500" },
];

const ITEM = "flex items-center gap-2 px-3 py-2 rounded-lg text-[12.5px]";
const itemTone = (active: boolean) =>
  active ? "font-semibold u-background-surface-sunken_color-color-primary-600" : "u-color-text-secondary";

type EmailSidebarProps = { active: string; showCompose?: boolean };

const folderUrl = (folder: string) => `${all_routes.email}?folder=${encodeURIComponent(folder)}`;

const EmailSidebar = ({ active, showCompose = false }: EmailSidebarProps) => (
  <div className="surface-card p-4">
    {showCompose && (
      <Link to={all_routes.emailCompose} className="btn btn-primary w-full !text-[12.5px] mb-4">
        <i className="icon-edit-3 text-[13px]" />
        پیام جدید
      </Link>
    )}
    <div className="mb-4">
      <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 u-color-text-tertiary">پیام‌ها</p>
      <div className="space-y-1">
        {MAIL_FOLDERS.map((folder) => (
          <Link key={folder.name} to={folderUrl(folder.name)} className={`${ITEM} ${itemTone(active === folder.name)}`}>
            <i className={`${folder.icon} text-[14px]`} /> {folder.name}
          </Link>
        ))}
      </div>
    </div>
    <div className="mb-4 pt-3 border-t u-border-color-border-subtle">
      <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 u-color-text-tertiary">سایر موارد</p>
      <div className="space-y-1">
        {OTHER_FOLDERS.map((folder) => (
          <Link key={folder.name} to={folderUrl(folder.name)} className={`${ITEM} ${itemTone(active === folder.name)}`}>
            <i className={`${folder.icon} text-[14px]`} /> {folder.name}
          </Link>
        ))}
      </div>
    </div>
    <div className="pt-3 border-t u-border-color-border-subtle">
      <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 u-color-text-tertiary">برچسب‌ها</p>
      <div className="space-y-1">
        {LABELS.map((label) => (
          <Link key={label.name} to={folderUrl(`برچسب: ${label.name}`)} className={`${ITEM} ${itemTone(active === `برچسب: ${label.name}`)}`} >
            <span className={`size-2 rounded-full ${label.dot}`} /> {label.name}
          </Link>
        ))}
      </div>
    </div>
  </div>
);

export default EmailSidebar;
