import { Link } from "react-router-dom";
import { all_routes } from "../../routes/all_routes";

interface BreadcrumbProps {
  title: string;
  parent?: { label: string; to: string };
}

// Page heading strip between the topbar and <main>.
const Breadcrumb = ({ title, parent = { label: "Dashboards", to: all_routes.dashboard } }: BreadcrumbProps) => {
  return (
    <div className="px-4 lg:px-6 py-3 border-b border-[var(--border-subtle)] bg-[var(--surface-sunken)]">
      <div className="flex flex-wrap items-center justify-between gap-2 max-w-[1600px] mx-auto">
        <h2 className="font-display font-bold text-[13px] tracking-wide uppercase">{title}</h2>
        <nav aria-label="مسیر راهنما" className="flex items-center gap-1.5 text-[12px] font-medium">
          <Link to={parent.to} className="text-[var(--color-primary-600)]">
            {parent.label}
          </Link>
          <span className="text-[var(--text-tertiary)]">/</span>
          <span className="text-[var(--text-tertiary)]" aria-current="page">
            {title}
          </span>
        </nav>
      </div>
    </div>
  );
};

export default Breadcrumb;
