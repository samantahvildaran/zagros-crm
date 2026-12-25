import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";

const CourseBuilder = () => {
  return (
    <main className="p-4 lg:p-6 max-w-full mx-auto w-full">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-3">
          <Link to={all_routes.courseCatalog} className="header-icon-btn" aria-label="بازگشت">
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">Course Builder</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">Drag blocks to structure your course</p>
          </div>
        </div>
        <button type="button" className="btn btn-primary !text-[12.5px]">
          <i className="icon-check text-[13px]" />
          Publish Course
        </button>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-4">
          <div className="surface-card p-4">
            <h2 className="text-[11.5px] font-semibold uppercase tracking-wide mb-3 u-color-text-tertiary">Content Blocks</h2>
            <div className="space-y-2">
              <div className="flex items-center gap-2 p-2.5 rounded-lg cursor-grab u-background-surface-sunken">
                <i className="icon-grip-vertical text-[12px] u-color-text-tertiary" />
                <i className="icon-play-circle text-[13px] u-color-color-primary-600" />
                <span className="text-[12px] font-medium">Video Lesson</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-lg cursor-grab u-background-surface-sunken">
                <i className="icon-grip-vertical text-[12px] u-color-text-tertiary" />
                <i className="icon-file-text text-[13px] u-color-color-primary-600" />
                <span className="text-[12px] font-medium">Reading Material</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-lg cursor-grab u-background-surface-sunken">
                <i className="icon-grip-vertical text-[12px] u-color-text-tertiary" />
                <i className="icon-file-question text-[13px] u-color-color-primary-600" />
                <span className="text-[12px] font-medium">Quiz</span>
              </div>
            </div>
          </div>
        </div>
        <div className="lg:col-span-8">
          <div className="surface-card !p-0 overflow-hidden">
            <div className="p-4 border-b u-border-color-border-subtle">
              <h2 className="font-display font-bold text-[14px]">Chapter 1: Getting Started</h2>
            </div>
            <div className="p-3 space-y-2">
              <div className="flex items-center gap-3 p-3 rounded-lg u-background-surface-sunken">
                <i className="icon-grip-vertical text-[13px] u-color-text-tertiary" />
                <i className="icon-play-circle text-[14px] u-color-color-primary-600" />
                <span className="text-[12.5px] font-medium flex-1">Introduction to React Patterns</span>
                <span className="text-[11px] u-color-text-tertiary">12 min</span>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg u-background-surface-sunken">
                <i className="icon-grip-vertical text-[13px] u-color-text-tertiary" />
                <i className="icon-file-text text-[14px] u-color-color-primary-600" />
                <span className="text-[12.5px] font-medium flex-1">Reading: Component Composition</span>
                <span className="text-[11px] u-color-text-tertiary">8 min</span>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg u-background-color-primary-50_border-1-5px-dashed-color-primar">
                <i className="icon-plus text-[13px] u-color-color-primary-600" />
                <span className="text-[12.5px] font-medium">Drop a block here</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default CourseBuilder;
