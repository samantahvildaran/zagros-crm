import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";

const Assignments = () => {
  return (
    <>
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              to={all_routes.classWorkspace}
              className="header-icon-btn"
              aria-label="بازگشت"
            >
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">
                Assignments
              </h1>
              <p className="text-[12px] mt-0.5 text-tertiary">Grade 10-A</p>
            </div>
          </div>
          <Link
            to={all_routes.assignmentAdd}
            className="btn btn-primary !text-[12.5px]"
          >
            <i className="icon-plus text-[13px]" />
            Create Assignment
          </Link>
        </div>
        <div className="space-y-3">
          <div className="surface-card p-4 flex items-center justify-between">
            <div>
              <p className="text-[12.5px] font-semibold">
                Quadratic Equations Problem Set
              </p>
              <p className="text-[11px] text-tertiary">
                Mathematics · Due Jul 25, 2026
              </p>
            </div>
            <span className="badge-soft badge-warning">28/32 Submitted</span>
          </div>
          <div className="surface-card p-4 flex items-center justify-between">
            <div>
              <p className="text-[12.5px] font-semibold">
                Lab Report: Newton's Laws
              </p>
              <p className="text-[11px] text-tertiary">
                Physics · Due Jul 20, 2026
              </p>
            </div>
            <span className="badge-soft badge-success">32/32 Submitted</span>
          </div>
        </div>
      </main>
    </>
  );
};

export default Assignments;
