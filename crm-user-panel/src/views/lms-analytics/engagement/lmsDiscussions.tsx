import { Link } from "react-router-dom";
import ImageWithBasePath from "../../../components/image-with-base-path";
import { all_routes } from "../../../routes/all_routes";

const LmsDiscussions = () => {
  return (
    <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
      <div className="flex items-center gap-3">
        <Link to={all_routes.lmsActivityFeed} className="header-icon-btn" aria-label="بازگشت">
          <i className="icon-arrow-left text-[15px]" />
        </Link>
        <div>
          <h1 className="font-display font-bold text-[19px]">Discussions</h1>
          <p className="text-[12px] mt-0.5 u-color-text-tertiary">Advanced React Patterns · Lesson 3.2</p>
        </div>
      </div>
      <div className="surface-card p-5 space-y-4">
        <div className="flex items-start gap-2.5">
          <ImageWithBasePath src="assets/img/avatar/avatar-15.jpg" className="size-8 rounded-full shrink-0" alt="Liam Sanders avatar" />
          <div className="flex-1">
            <p className="text-[12.5px] font-semibold">Liam Sanders</p>
            <p className="text-[12.5px] mt-1">Does anyone know if render props are still relevant now that hooks exist?</p>
            <p className="text-[10.5px] mt-1 u-color-text-tertiary">2 hours ago · 3 replies</p>
          </div>
        </div>
        <div className="flex items-start gap-2.5 ps-8">
          <ImageWithBasePath src="assets/img/avatar/avatar-03.jpg" className="size-8 rounded-full shrink-0" alt="Jordan Blake avatar" />
          <div className="flex-1">
            <p className="text-[12.5px] font-semibold">Jordan Blake</p>
            <p className="text-[12.5px] mt-1">Mostly replaced by hooks, but still useful for libraries with runtime children like react-window.</p>
            <p className="text-[10.5px] mt-1 u-color-text-tertiary">1 hour ago</p>
          </div>
        </div>
      </div>
    </main>
  );
};

export default LmsDiscussions;
