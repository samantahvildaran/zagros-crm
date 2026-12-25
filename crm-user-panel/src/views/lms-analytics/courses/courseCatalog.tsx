import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import ImageWithBasePath from "../../../components/image-with-base-path";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";
import { CATEGORIES, CONTINUE_LEARNING, COURSES, LEARNING_PATHS, SORT_OPTIONS, TOP_INSTRUCTORS, TRENDING } from "./courseCatalogData";

const SORT_OPTION_LIST = SORT_OPTIONS.map((value) => ({ value, label: value }));

const CourseCatalog = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<string | null>(null);
  const [sort, setSort] = useState(SORT_OPTIONS[0]);

  const visibleCourses = useMemo(() => {
    const filtered = COURSES.filter(
      (course) =>
        (course.title.toLowerCase().includes(search.toLowerCase()) || course.instructor.toLowerCase().includes(search.toLowerCase())) &&
        (!category || course.category === category),
    );
    if (sort === "Sort: Highest Rated") return [...filtered].sort((a, b) => Number(b.rating) - Number(a.rating));
    return filtered;
  }, [search, category, sort]);

  return (
    <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
      {/* ============ Page Title ============ */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-[21px]">Course Catalog</h1>
          <p className="text-[12.5px] mt-1 u-color-text-tertiary">86 published courses · 128.4K enrollments</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link to={all_routes.courseLessons} className="btn btn-outline !text-[12.5px]">
            <i className="icon-play text-[13px]" />
            Continue Learning
          </Link>
          <Link to={all_routes.courseBuilder} className="btn btn-primary !text-[12.5px]">
            <i className="icon-plus text-[13px]" />
            Create Course
          </Link>
        </div>
      </div>
      {/* ============ Continue Learning (spotlight strip) ============ */}
      <div className="surface-card !p-0 overflow-hidden">
        <div className="flex items-center justify-between p-4 pb-0">
          <h2 className="font-display font-bold text-[15px]">Continue Learning</h2>
          <Link to={all_routes.learnerProfile} className="text-[11.5px] font-semibold u-color-color-primary-600">
            My Learning
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4">
          {CONTINUE_LEARNING.map((course) => (
            <Link
              key={course.title}
              to={all_routes.courseLessons}
              className="flex items-center gap-3 p-3 rounded-lg u-background-surface-sunken"
            >
              <span className={`grid place-items-center size-11 rounded-lg shrink-0 ${course.gradientClass}`}>
                <i className="icon-book-open-check text-[18px] u-color-fff" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[12.5px] font-semibold truncate">{course.title}</p>
                <div className="h-1.5 rounded-full overflow-hidden mt-1.5 u-background-border-subtle">
                  <div className={`h-full rounded-full ${course.barClass}`} style={{ width: `${course.progress}%` }} />
                </div>
              </div>
              <span className="text-[11.5px] font-semibold shrink-0">{course.progress}%</span>
            </Link>
          ))}
        </div>
      </div>
      {/* ============ Category Overview ============ */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.name}
            type="button"
            className={`surface-card is-interactive p-3.5 text-center${category === cat.name ? " u-border-color-color-primary-300" : ""}`}
            onClick={() => setCategory((current) => (current === cat.name ? null : cat.name))}
          >
            <span className={`grid place-items-center size-9 rounded-lg mx-auto ${cat.chipClass}`}>
              <i className={`${cat.icon} text-[16px]`} />
            </span>
            <span className="block text-[12px] font-semibold mt-2">{cat.name}</span>
            <span className="block text-[10.5px] u-color-text-tertiary">{cat.count} courses</span>
          </button>
        ))}
        <button
          type="button"
          className={`surface-card is-interactive p-3.5 text-center${category === null ? " u-border-color-color-primary-300" : ""}`}
          onClick={() => setCategory(null)}
        >
          <span className="grid place-items-center size-9 rounded-lg mx-auto u-background-surface-sunken_color-text-tertiary">
            <i className="icon-grid-2x2 text-[16px]" />
          </span>
          <span className="block text-[12px] font-semibold mt-2">مشاهده همه</span>
          <span className="block text-[10.5px] u-color-text-tertiary">86 courses</span>
        </button>
      </div>
      {/* ============ Filters ============ */}
      <div className="surface-card p-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative flex-1 min-w-[200px]">
            <i className="icon-search absolute top-1/2 -translate-y-1/2 start-3 text-[14px] u-color-text-tertiary" />
            <input
              type="text"
              placeholder="Search courses or instructors…"
              className="w-full ps-9 pe-3 py-2 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
          <Select aria-label="Sort" options={SORT_OPTION_LIST} value={sort} onChange={(value) => setSort(value ?? SORT_OPTIONS[0])} />
        </div>
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        {/* ============ Course List ============ */}
        <div className="xl:col-span-8 space-y-3">
          {visibleCourses.map((course) => (
            <Link
              key={course.id}
              to={all_routes.courseLessons}
              className="surface-card is-interactive p-3.5 flex items-center gap-3.5 block"
            >
              <span className={`grid place-items-center size-16 rounded-lg shrink-0 ${course.gradientClass}`}>
                <i className="icon-book-open-check text-[22px] u-color-fff" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="text-[13.5px] font-semibold truncate">{course.title}</p>
                  {course.badge && (
                    <span className={`badge-soft ${course.badge.className} !text-[9.5px] shrink-0`}>
                      {course.badge.icon && <i className={`${course.badge.icon} text-[9px]`} />}
                      {course.badge.label}
                    </span>
                  )}
                </div>
                <p className="text-[11.5px] mt-0.5 flex items-center gap-1.5 u-color-text-tertiary">
                  <ImageWithBasePath src={course.avatar} className="size-4 rounded-full" alt={`${course.instructor} profile photo`} />
                  {course.instructor} · {course.category}
                </p>
              </div>
              <div className="hidden sm:flex flex-col items-end gap-1 shrink-0 text-end">
                <span className="flex items-center gap-1">
                  <i className="icon-star text-[11px] u-color-color-warning-500" />
                  <span className="text-[12px] font-semibold">{course.rating}</span>
                </span>
                <span className="text-[11px] u-color-text-tertiary">{course.enrolled}</span>
              </div>
            </Link>
          ))}
          <div className="flex items-center justify-center pt-2">
            <button type="button" className="btn btn-outline !text-[12.5px]">
              Load More Courses
            </button>
          </div>
        </div>
        {/* ============ Right Rail ============ */}
        <div className="xl:col-span-4 space-y-4">
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[13px] mb-3">Learning Paths</h2>
            <div className="space-y-2">
              {LEARNING_PATHS.map((path) => (
                <Link
                  key={path.name}
                  to={all_routes.learningPath}
                  className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-[var(--surface-sunken)]"
                >
                  <span className={`icon-chip ${path.icon} size-8 shrink-0`}>
                    <i className="icon-route text-[13px]" />
                  </span>
                  <span className="text-[12px] font-medium flex-1">{path.name}</span>
                  <span className="text-[10.5px] u-color-text-tertiary">{path.count}</span>
                </Link>
              ))}
            </div>
          </div>
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[13px] mb-3">Top Instructors</h2>
            <div className="space-y-2.5">
              {TOP_INSTRUCTORS.map((instructor) => (
                <div key={instructor.name} className="flex items-center gap-2.5">
                  <ImageWithBasePath src={instructor.avatar} className="size-8 rounded-full object-cover" alt={`${instructor.name} profile photo`} />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[12px] font-semibold truncate">{instructor.name}</span>
                    <span className="block text-[10.5px] u-color-text-tertiary">{instructor.detail}</span>
                  </span>
                  <span className="header-icon-btn !size-7 opacity-40" aria-hidden="true">
                    <i className="icon-chevron-right text-[12px]" />
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[13px] mb-3">Trending This Week</h2>
            <div className="space-y-2.5">
              {TRENDING.map((item, index) => (
                <div key={item.title} className="flex items-center gap-2.5">
                  <span className="grid place-items-center size-6 rounded-md text-[11px] font-bold shrink-0 u-background-color-primary-50_color-color-primary-600">
                    {index + 1}
                  </span>
                  <span className="flex-1 text-[12px] font-medium truncate">{item.title}</span>
                  <span className="text-[10.5px] flex items-center gap-1 u-color-color-success-600">
                    <i className="icon-arrow-up-right text-[9px]" />
                    {item.change}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className="ai-callout p-5 rounded-2xl relative overflow-hidden">
            <div className="absolute -top-8 -end-8 size-28 rounded-full opacity-[0.12] blur-2xl pointer-events-none u-background-linear-gradient-135deg-color-primary-600-color-ac" />
            <div className="flex items-start gap-3 relative">
              <span className="grid place-items-center size-9 rounded-lg shrink-0 text-white shadow-sm u-background-linear-gradient-135deg-color-primary-600-color-ac">
                <i className="icon-sparkles text-[15px]" />
              </span>
              <div>
                <h3 className="font-display font-bold text-[13px]">AI Recommendation</h3>
                <p className="text-[11.5px] mt-1">
                  Based on enrollment trends, adding a &quot;TypeScript Deep Dive&quot; course could capture 2,800+ interested
                  learners currently searching unmatched terms.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default CourseCatalog;
