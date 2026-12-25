import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";

const LearningPath = () => {
  return (
    <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
  <div className="flex items-center gap-3">
    <Link to={all_routes.learnerProfile} className="header-icon-btn" aria-label="بازگشت">
      <i className="icon-arrow-left text-[15px]" />
    </Link>
    <div>
      <h1 className="font-display font-bold text-[19px]">Learning Path</h1>
      <p className="text-[12px] mt-0.5 u-color-text-tertiary">
        Jordan Blake · Frontend Engineering Track
      </p>
    </div>
  </div>
  <div className="surface-card p-5">
    <div className="timeline-rail">
      <div className="relative ps-4 pb-4">
        <span className="timeline-dot badge-solid-success" />
        <p className="text-[12.5px] font-semibold">JavaScript Fundamentals</p>
        <p className="text-[11px] mt-0.5 u-color-text-tertiary">
          Completed Mar 2026
        </p>
      </div>
      <div className="relative ps-4 pb-4">
        <span className="timeline-dot badge-solid-success" />
        <p className="text-[12.5px] font-semibold">React Fundamentals</p>
        <p className="text-[11px] mt-0.5 u-color-text-tertiary">
          Completed May 2026
        </p>
      </div>
      <div className="relative ps-4 pb-4">
        <span className="timeline-dot badge-solid-primary" />
        <p className="text-[12.5px] font-semibold">Advanced React Patterns</p>
        <p className="text-[11px] mt-0.5 u-color-text-tertiary">
          In progress · 68% complete
        </p>
      </div>
      <div className="relative ps-4">
        <span className="timeline-dot badge-solid-neutral" />
        <p className="text-[12.5px] font-semibold u-color-text-tertiary">
          System Design Basics
        </p>
        <p className="text-[11px] mt-0.5 u-color-text-tertiary">
          Locked — unlocks after current course
        </p>
      </div>
    </div>
  </div>
</main>

  )
}

export default LearningPath