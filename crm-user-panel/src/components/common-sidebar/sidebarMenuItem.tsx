import { Link } from "react-router-dom";
import type { Language } from "../../utils/json/sidebarTranslations";
import { isSidebarGroup, type SidebarItem } from "../../utils/json/sidebarMenu";
import { itemPath, translateLabel } from "../../utils/sidebar";

interface SidebarMenuItemProps {
  item: SidebarItem;
  depth: number;
  // Labels of the open groups from the top level down (one open group per level).
  openTrail: string[];
  activePath?: string;
  language: Language;
  onToggleGroup: (depth: number, label: string) => void;
}

const SidebarMenuItem = ({ item, depth, openTrail, activePath, language, onToggleGroup }: SidebarMenuItemProps) => {
  const nested = depth > 0;
  const label = translateLabel(item.label, language);

  if (isSidebarGroup(item)) {
    const isOpen = openTrail[depth] === item.label;
    return (
      <li className={`has-submenu${isOpen ? " is-open" : ""}`}>
        <button
          type="button"
          className={`sidebar-link w-full${nested ? " !text-[12.5px]" : ""}`}
          aria-expanded={isOpen}
          onClick={() => onToggleGroup(depth, item.label)}
        >
          {item.icon && <i className={`${item.icon} text-[16px]`} />}
          <span className="sidebar-label">{label}</span>
          <i className="icon-chevron-right sidebar-chevron text-[11px]" />
        </button>
        <ul className="sidebar-submenu">
          {item.children.map((child) => (
            <SidebarMenuItem
              key={child.label}
              item={child}
              depth={depth + 1}
              openTrail={openTrail}
              activePath={activePath}
              language={language}
              onToggleGroup={onToggleGroup}
            />
          ))}
        </ul>
      </li>
    );
  }

  const content = (
    <>
      {item.icon && <i className={`${item.icon} text-[16px]`} />}
      <span className="sidebar-label">{label}</span>
      {item.badge && <span className={`sidebar-badge ${item.badgeClass} sidebar-meta`}>{item.badge}</span>}
    </>
  );
  const linkClass = `sidebar-link${nested ? " !text-[12.5px]" : ""}`;

  if (item.externalUrl) {
    return (
      <li>
        <a href={item.externalUrl} target="_blank" rel="noreferrer" className={linkClass}>
          {content}
        </a>
      </li>
    );
  }

  const path = itemPath(item);
  const isActive = !!path && path === activePath;
  return (
    <li>
      <Link
        to={path ?? "#"}
        className={`${linkClass}${isActive ? " is-active" : ""}`}
        aria-current={isActive ? "page" : undefined}
      >
        {content}
      </Link>
    </li>
  );
};

export default SidebarMenuItem;
