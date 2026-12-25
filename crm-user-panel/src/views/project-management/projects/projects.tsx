import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ExportModal from "../../../components/import-export/ExportModal";
import { all_routes } from "../../../routes/all_routes";
import { PROJECTS } from "./projectsData";

const Projects = () => {
  const [exportOpen, setExportOpen] = useState(false);

  return (
    <>
      <Breadcrumb title="پروژه‌ها" />
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        {/* ============ Page Title ============ */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display font-bold text-[21px]">پروژه‌ها</h1>
            <p className="text-[12.5px] mt-1 u-color-text-tertiary">18 active projects · $2.4M total budget</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setExportOpen(true)}>
              <i className="icon-file-down text-[13px]" />
              خروجی
            </button>
            <Link to={all_routes.projectAdd} className="btn btn-primary !text-[12.5px]">
              <i className="icon-plus text-[13px]" />
              New Project
            </Link>
          </div>
        </div>

        {/* ============ Project Cards ============ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {PROJECTS.map((project) => (
            <div key={project.id} className="surface-card p-4">
              <div className="flex items-start justify-between gap-2 mb-3">
                <span
                  className={`size-9 rounded-2xl ${project.tile} text-white flex items-center justify-center text-[16px] ring-2 ring-white/25`}
                >
                  <i className="icon-layers" />
                </span>
                <span className={`badge-soft ${project.status.badge}`}>{project.status.label}</span>
              </div>
              <p className="text-[14px] font-display font-bold">{project.name}</p>
              <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
                {project.client} ·{" "}
                <span className={`badge-soft ${project.priority.badge} !text-[10px] !py-0 align-middle`}>
                  {project.priority.label}
                </span>
              </p>
              <div className="mt-3">
                <span className="text-[10.5px] u-color-text-tertiary font-medium">{project.tasks}</span>
              </div>
              <div className="mt-2">
                <div className="flex items-center justify-between text-[10px] u-color-text-tertiary mb-1">
                  <span>بودجه</span>
                  <span>{project.budget}</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden bg-sunken">
                  <div className={`h-full rounded-full ${project.budgetBar}`} />
                </div>
              </div>
              <div className="flex items-center justify-between mt-3.5 pt-3.5 border-t u-border-color-border-subtle">
                <span className="text-[11.5px] u-color-text-tertiary">{project.lead} · Lead</span>
                <div className="text-end">
                  <p className="text-[12.5px] font-semibold leading-none">{project.due}</p>
                  <p className="text-[10.5px] mt-1 u-color-text-tertiary">سررسید</p>
                </div>
              </div>
              <div className="flex items-center gap-2 mt-3.5">
                <Link to={all_routes.projectDetails} className="btn btn-outline !text-[11.5px] !py-1.5 flex-1">
                  <i className="icon-eye text-[12px]" />
                  مشاهده
                </Link>
                <Link to={all_routes.projectAdd} className="header-icon-btn !size-8" aria-label="ویرایش">
                  <i className="icon-edit text-[13px]" />
                </Link>
                <Link to={all_routes.projectProgressReport} className="header-icon-btn !size-8" aria-label="Analytics">
                  <i className="icon-bar-chart-2 text-[13px]" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </main>

      <ExportModal open={exportOpen} onClose={() => setExportOpen(false)} entity="Projects" />
    </>
  );
};

export default Projects;
