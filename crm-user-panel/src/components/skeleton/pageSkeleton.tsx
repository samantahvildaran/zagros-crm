import type { ReactElement } from "react";

// Suspense fallback shown while a lazy page chunk loads. Add dashboard / table /
// form variants here as those pages are ported.
export type SkeletonVariant = "blank";

const STAT_CARDS = [0, 1, 2, 3];
const ROWS = [0, 1, 2, 3, 4, 5];

/**
 * Renders as <main> so `.app-main > main { flex: 1 }` sizes it to the content
 * region only — the sidebar, topbar and footer stay put while the chunk loads.
 *
 * The blocks trace the shape most pages share (header, stat strip, toolbar,
 * list card) so the layout barely shifts when the real page swaps in. `.skeleton`
 * carries the design system's shimmer and pauses under prefers-reduced-motion.
 */
const ContentLoader = () => (
  <main
    className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full"
    role="status"
    aria-busy="true"
  >
    <span className="sr-only">در حال بارگذاری صفحه…</span>

    {/* Page header: title, subtitle and two actions */}
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="space-y-2">
        <div className="skeleton h-[18px] w-48" />
        <div className="skeleton h-3 w-64" />
      </div>
      <div className="flex items-center gap-2">
        <div className="skeleton h-9 w-24 rounded-lg" />
        <div className="skeleton h-9 w-32 rounded-lg" />
      </div>
    </div>

    {/* Summary strip */}
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
      {STAT_CARDS.map((card) => (
        <div key={card} className="surface-card p-4 flex items-center gap-3">
          <div className="skeleton size-9 rounded-lg shrink-0" />
          <div className="flex-1 space-y-2">
            <div className="skeleton h-2.5 w-20" />
            <div className="skeleton h-4 w-14" />
          </div>
        </div>
      ))}
    </div>

    {/* Toolbar */}
    <div className="surface-card p-3">
      <div className="flex flex-wrap items-center gap-2.5">
        <div className="skeleton h-9 flex-1 min-w-[200px] rounded-lg" />
        <div className="skeleton h-9 w-36 rounded-lg" />
        <div className="skeleton h-9 w-28 rounded-lg" />
      </div>
    </div>

    {/* List card */}
    <div className="surface-card !p-0 overflow-hidden">
      <div className="flex items-center gap-3 p-4 border-b u-border-color-border-subtle">
        <div className="skeleton h-3.5 w-40" />
        <div className="skeleton h-3.5 w-16 ms-auto" />
      </div>
      <div className="divide-y divide-[var(--border-subtle)]">
        {ROWS.map((row) => (
          <div key={row} className="flex items-center gap-3 px-4 py-3.5">
            <div className="skeleton size-9 rounded-full shrink-0" />
            <div className="min-w-0 flex-1 space-y-2">
              <div className="skeleton h-3 w-1/3" />
              <div className="skeleton h-2.5 w-1/2" />
            </div>
            <div className="skeleton h-5 w-16 rounded-full shrink-0 hidden sm:block" />
            <div className="skeleton h-3 w-20 shrink-0 hidden lg:block" />
          </div>
        ))}
      </div>
    </div>
  </main>
);

const skeletons: Record<SkeletonVariant, ReactElement> = {
  blank: <ContentLoader />,
};

interface PageSkeletonProps {
  variant?: SkeletonVariant;
}

const PageSkeleton = ({ variant = "blank" }: PageSkeletonProps) => skeletons[variant];

export default PageSkeleton;
