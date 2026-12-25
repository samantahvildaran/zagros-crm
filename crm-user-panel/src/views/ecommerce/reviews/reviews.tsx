import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import DateRangeButton from "../../../components/date-range-picker/DateRangeButton";
import type { DateRange } from "../../../components/date-range-picker/rangePresets";
import FilterDrawer from "../../../components/filter-drawer/FilterDrawer";
import {
  matchesGroup,
  matchesSelect,
  RATING_ACTIVE_BG,
  toggleButtonStyle,
  useFilterDrawer,
  type FilterValues,
} from "../../../components/filter-drawer/useFilterDrawer";
import ImageWithBasePath from "../../../components/image-with-base-path";
import ConfirmDeleteModal, { type DeleteRequest } from "../../../components/modal/ConfirmDeleteModal";
import Select from "../../../components/select/Select";
import { usePrelineDropdowns } from "../../../hooks/usePrelineDropdowns";
import { all_routes } from "../../../routes/all_routes";
import { AiModerationModal } from "./reviewsModal";

type ReviewStatus = "Pending" | "Approved" | "Flagged" | "Spam";

type Review = {
  id: number;
  name: string;
  avatar: string;
  alt: string;
  product: string;
  category: string;
  stars: number;
  status: ReviewStatus;
  // Shown after "Flagged ·" on the badge (the AI's reason).
  flagNote?: string;
  text: string;
  date: string;
  verified: boolean;
  // Not shown on the card; the drawer's "With Photos" filters by it.
  photos: boolean;
  reply?: string;
};

const REVIEWS: Review[] = [
  {
    id: 1,
    name: "Hannah Lee",
    avatar: "avatar-15",
    alt: "Hannah Lee, reviewer",
    product: "Smart Watch Ultra",
    category: "Electronics",
    stars: 5,
    status: "Pending",
    date: "Jul 19, 2026",
    verified: true,
    photos: true,
    text: "Absolutely love this watch! Battery lasts days and the sleep tracking is spot on. Would buy again.",
  },
  {
    id: 2,
    name: "David Kim",
    avatar: "avatar-15",
    alt: "David Kim, reviewer",
    product: "Cascade Jacket",
    category: "Fashion",
    stars: 3,
    status: "Approved",
    date: "Jul 17, 2026",
    verified: true,
    photos: false,
    text: "Runs a little small — ordered a large and it fits like a medium. Fabric quality is great though.",
  },
  {
    id: 3,
    name: "guest_9284",
    avatar: "avatar-03",
    alt: "Guest reviewer avatar, guest_9284",
    product: "Aurora Headset",
    category: "Electronics",
    stars: 1,
    status: "Flagged",
    flagNote: "Suspected Spam",
    date: "Jul 16, 2026",
    verified: false,
    photos: false,
    text: "Check out my store for cheaper prices!! bit.ly/xxxxx…",
  },
  {
    id: 4,
    name: "Aiko Tanaka",
    avatar: "avatar-28",
    alt: "Aiko Tanaka, reviewer",
    product: "Halo Smart Lamp",
    category: "Home & Living",
    stars: 5,
    status: "Approved",
    date: "Jul 14, 2026",
    verified: true,
    photos: true,
    text: "Sets the mood perfectly for movie nights. App connectivity is seamless and setup took under 2 minutes.",
  },
];

const STATUS_BADGE: Record<ReviewStatus, { tone: string; icon: string }> = {
  Pending: { tone: "badge-warning", icon: "icon-clock-4" },
  Approved: { tone: "badge-success", icon: "icon-check-check" },
  Flagged: { tone: "badge-danger", icon: "icon-shield-alert" },
  Spam: { tone: "badge-neutral", icon: "icon-x-circle" },
};

// The drawer's status names for the review states.
const DRAWER_STATUS: Record<string, ReviewStatus> = {
  Published: "Approved",
  Pending: "Pending",
  Flagged: "Flagged",
  Removed: "Spam",
};

const REVIEW_FILTERS = {
  rating: { options: ["4+", "3+", "2+", "1+"], initial: "4+" },
  checks: {
    Status: { options: ["Published", "Pending", "Flagged", "Removed"], initial: ["Pending"] },
    Media: { options: ["With Photos", "Verified Buyer"] },
  },
  selects: { category: { options: ["All Categories", "Electronics", "Fashion", "Home & Living", "Beauty", "Sports"] } },
};
const DEFAULT_RANGE: DateRange = [new Date(2026, 6, 1), new Date(2026, 6, 20)];

const RATING_OPTIONS = ["All Ratings", "5 stars", "4 stars", "3 stars", "2 stars", "1 star"].map((value) => ({
  value,
  label: value,
}));
const STATUS_OPTIONS = ["All Statuses", "Pending", "Approved", "Flagged", "Spam"].map((value) => ({
  value,
  label: value,
}));

const RATING_BARS = [
  { stars: 5, bar: "u-width-68_background-color-success-500", pct: "68%" },
  { stars: 4, bar: "w-[21%] bg-[var(--color-success-500)]", pct: "21%" },
  { stars: 3, bar: "u-width-6_background-color-warning-500", pct: "6%" },
  { stars: 2, bar: "u-width-3_background-color-danger-500", pct: "3%" },
  { stars: 1, bar: "u-width-2_background-color-danger-500", pct: "2%" },
];
const QUEUE = [
  { label: "Pending", icon: "icon-clock-4", tone: "badge-warning", count: "31" },
  { label: "Approved", icon: "icon-check-check", tone: "badge-success", count: "2,340" },
  { label: "Flagged", icon: "icon-shield-alert", tone: "badge-danger", count: "12" },
  { label: "Spam", icon: "icon-x-circle", tone: "badge-neutral", count: "35" },
];
const KEYWORDS = [
  { label: "battery life", tone: "badge-success" },
  { label: "fast shipping", tone: "badge-success" },
  { label: "packaging", tone: "badge-neutral" },
  { label: "sizing", tone: "badge-warning" },
  { label: "late delivery", tone: "badge-danger" },
  { label: "build quality", tone: "badge-success" },
];
const RECENT = [
  {
    chip: "is-success",
    icon: "icon-check",
    text: "Approved review on ",
    product: "Aurora Headset",
    meta: "Amelia Hart · 12 min ago",
  },
  {
    chip: "is-danger",
    icon: "icon-shield-alert",
    text: "Flagged review on ",
    product: "Cascade Jacket",
    meta: "AI Moderation · 40 min ago",
  },
  {
    chip: "is-neutral",
    icon: "icon-x-circle",
    text: "Marked spam on ",
    product: "Flex Resistance Set",
    meta: "AI Moderation · 2 hours ago",
  },
  {
    chip: "is-success",
    icon: "icon-check",
    text: "Approved review on ",
    product: "Smart Watch Ultra",
    meta: "Marcus Lee · Yesterday",
  },
];

const GHOST = "btn btn-ghost !text-[11.5px] !py-1";
const MENU_ITEM =
  "w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start";
const SECTION_TITLE =
  "flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wide mb-2.5 u-color-text-tertiary";
const reviewDay = (review: Review) => new Date(review.date).getTime();

const matchesDrawer = (review: Review, filters: FilterValues | null, range: DateRange | null) => {
  if (!filters) return true;
  const minStars = filters.rating ? Number(filters.rating.replace("+", "")) : 0;
  const media = filters.checks.Media ?? [];
  return (
    review.stars >= minStars &&
    matchesGroup(
      (filters.checks.Status ?? []).map((status) => DRAWER_STATUS[status]),
      review.status,
    ) &&
    (!media.includes("With Photos") || review.photos) &&
    (!media.includes("Verified Buyer") || review.verified) &&
    matchesSelect(filters.selects.category, "All Categories", review.category) &&
    (!range || (reviewDay(review) >= range[0].getTime() && reviewDay(review) <= range[1].getTime()))
  );
};

const Stars = ({ count }: { count: number }) => (
  <div className="flex items-center gap-0.5 mt-0.5 u-color-color-warning-500">
    {Array.from({ length: 5 }, (_, index) => (
      <i key={index} className={`icon-star text-[11px]${index < count ? "" : " u-opacity-35"}`} />
    ))}
  </div>
);

const Reviews = () => {
  const [reviews, setReviews] = useState(REVIEWS);
  const [search, setSearch] = useState("");
  const [ratingFilter, setRatingFilter] = useState("All Ratings");
  const [statusFilter, setStatusFilter] = useState("All Statuses");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [rangeDraft, setRangeDraft] = useState<DateRange>(DEFAULT_RANGE);
  const [rangeApplied, setRangeApplied] = useState<DateRange | null>(null);
  const [rangeKey, setRangeKey] = useState(0);
  const [aiOpen, setAiOpen] = useState(false);
  const [deleting, setDeleting] = useState<DeleteRequest | null>(null);
  const [replying, setReplying] = useState<{ id: number; text: string } | null>(null);
  const filters = useFilterDrawer(REVIEW_FILTERS);

  const query = search.trim().toLowerCase();
  const matchesToolbar = (review: Review) =>
    (!query || [review.name, review.product, review.text].some((field) => field.toLowerCase().includes(query))) &&
    (ratingFilter === "All Ratings" || review.stars === Number(ratingFilter[0])) &&
    (statusFilter === "All Statuses" || review.status === statusFilter);
  const visible = reviews.filter(
    (review) => matchesToolbar(review) && matchesDrawer(review, filters.applied, rangeApplied),
  );
  const draftCount = reviews.filter(
    (review) => matchesToolbar(review) && matchesDrawer(review, filters.values, rangeDraft),
  ).length;
  usePrelineDropdowns(visible.map((review) => `${review.id}:${review.status}`).join());

  const setStatus = (id: number, status: ReviewStatus) =>
    setReviews((current) =>
      current.map((review) => (review.id === id ? { ...review, status, flagNote: undefined } : review)),
    );
  const askDelete = (review: Review) =>
    setDeleting({
      title: "Delete Review?",
      message: "This review will be permanently removed. This action cannot be undone.",
      onConfirm: () => setReviews((current) => current.filter((item) => item.id !== review.id)),
    });
  const sendReply = () => {
    if (!replying?.text.trim()) return;
    const text = replying.text.trim();
    setReviews((current) => current.map((review) => (review.id === replying.id ? { ...review, reply: text } : review)));
    setReplying(null);
  };

  return (
    <>
      <Breadcrumb title="دیدگاه‌ها" />
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        {/* ============ Page Title ============ */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display font-bold text-[21px]">دیدگاه‌ها</h1>
            <p className="text-[12.5px] mt-1 u-color-text-tertiary">2,418 reviews · 4.6 average rating</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setDrawerOpen(true)}>
              <i className="icon-sliders-horizontal text-[13px]" />
              Filters
              {filters.appliedCount > 0 && (
                <span className="badge-soft badge-primary !text-[10px] !py-0 !px-1.5 ms-1">{filters.appliedCount}</span>
              )}
            </button>
            <button type="button" className="btn btn-primary !text-[12.5px]" onClick={() => setAiOpen(true)}>
              <i className="icon-sparkles text-[13px]" />
              Run AI Moderation
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          {/* ============ Rating Summary ============ */}
          <div className="surface-card p-5 xl:col-span-4 self-start xl:sticky xl:top-4">
            <div className="flex items-center gap-4">
              <div className="text-center">
                <p className="text-[34px] font-display font-bold leading-none">4.6</p>
                <div className="flex items-center gap-0.5 justify-center mt-1.5 u-color-color-warning-500">
                  <i className="icon-star text-[13px]" />
                  <i className="icon-star text-[13px]" />
                  <i className="icon-star text-[13px]" />
                  <i className="icon-star text-[13px]" />
                  <i className="icon-star text-[13px] opacity-[.4]" />
                </div>
                <p className="text-[11px] mt-1 u-color-text-tertiary">2,418 reviews</p>
              </div>
              <div className="flex-1 space-y-1.5">
                {RATING_BARS.map((row) => (
                  <div key={row.stars} className="flex items-center gap-2">
                    <span className="text-[11px] w-6 u-color-text-tertiary">{row.stars}</span>
                    <div className="h-1.5 flex-1 rounded-full overflow-hidden u-background-surface-sunken">
                      <div className={`h-full rounded-full ${row.bar}`} />
                    </div>
                    <span className="text-[11px] w-8 text-end u-color-text-tertiary">{row.pct}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5 mt-5 pt-4 border-t u-border-color-border-subtle">
              {[
                { icon: "icon-smile", color: "u-color-color-success-500", value: "78%", label: "Positive" },
                { icon: "icon-meh", color: "u-color-color-warning-500", value: "14%", label: "Neutral" },
                { icon: "icon-frown", color: "u-color-color-danger-500", value: "8%", label: "Negative" },
              ].map((item) => (
                <div key={item.label} className="text-center p-2.5 rounded-lg u-background-surface-sunken">
                  <i className={`${item.icon} text-[16px] ${item.color}`} />
                  <p className="text-[13px] font-bold mt-1">{item.value}</p>
                  <p className="text-[10px] u-color-text-tertiary">{item.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-5 pt-4 border-t u-border-color-border-subtle">
              <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2.5 u-color-text-tertiary">
                Moderation Queue
              </p>
              <div className="space-y-2">
                {QUEUE.map((item) => (
                  <div key={item.label} className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-[12.5px]">
                      <i className={`${item.icon} text-[13px] u-color-text-tertiary`} />
                      {item.label}
                    </span>
                    <span className={`badge-soft ${item.tone}`}>{item.count}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 pt-4 border-t u-border-color-border-subtle">
              <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2.5 u-color-text-tertiary">
                Top Mentioned Keywords
              </p>
              <div className="flex flex-wrap gap-1.5">
                {KEYWORDS.map((keyword) => (
                  <span key={keyword.label} className={`badge-soft ${keyword.tone}`}>
                    {keyword.label}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-5 pt-4 border-t u-border-color-border-subtle">
              <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2.5 u-color-text-tertiary">
                Recent Moderation Actions
              </p>
              <div className="space-y-3">
                {RECENT.map((item) => (
                  <div key={item.meta} className="flex items-start gap-2.5">
                    <span className={`icon-chip ${item.chip} size-6 shrink-0 mt-0.5`}>
                      <i className={`${item.icon} text-[10px]`} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[12px]">
                        {item.text}
                        <span className="font-semibold">{item.product}</span>
                      </p>
                      <p className="text-[10.5px] u-color-text-tertiary">{item.meta}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Link
              to={all_routes.notificationSettings}
              className="btn btn-outline w-full justify-center !text-[12px] mt-5"
            >
              <i className="icon-bell text-[12px]" />
              Configure Alert Rules
            </Link>
          </div>

          {/* ============ Review List ============ */}
          <div className="xl:col-span-8 space-y-4">
            <div className="surface-card p-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="relative flex-1 min-w-[200px]">
                  <i className="icon-search absolute top-1/2 -translate-y-1/2 start-3 text-[14px] u-color-text-tertiary" />
                  <input
                    type="text"
                    placeholder="Search reviews or products…"
                    aria-label="Search reviews"
                    className="w-full ps-9 pe-3 py-2 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                  />
                </div>
                <Select
                  aria-label="امتیاز"
                  options={RATING_OPTIONS}
                  value={ratingFilter}
                  onChange={(value) => setRatingFilter(value ?? "All Ratings")}
                />
                <Select
                  aria-label="وضعیت"
                  options={STATUS_OPTIONS}
                  value={statusFilter}
                  onChange={(value) => setStatusFilter(value ?? "All Statuses")}
                />
              </div>
            </div>

            {visible.map((review) => {
              const badge = STATUS_BADGE[review.status];
              const isReplying = replying?.id === review.id;
              return (
                <div
                  key={review.id}
                  className={`surface-card p-4${review.status === "Flagged" ? " u-border-color-color-danger-300" : ""}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <ImageWithBasePath
                        src={`assets/img/avatar/${review.avatar}.jpg`}
                        className="size-10 rounded-full"
                        alt={review.alt}
                      />
                      <div>
                        <p className="font-semibold text-[13px]">
                          {review.name}{" "}
                          <span className="font-normal text-[11.5px] u-color-text-tertiary">on {review.product}</span>
                        </p>
                        <Stars count={review.stars} />
                      </div>
                    </div>
                    <span className={`badge-soft ${badge.tone}`}>
                      <i className={`${badge.icon} text-[9px]`} />
                      {review.status}
                      {review.flagNote && ` · ${review.flagNote}`}
                    </span>
                  </div>
                  <p className="text-[12.5px] mt-3 u-color-text-secondary">{review.text}</p>
                  {review.reply && !isReplying && (
                    <div className="mt-3 p-3 rounded-lg u-background-surface-sunken">
                      <p className="text-[11px] font-semibold flex items-center gap-1.5">
                        <i className="icon-store text-[11px] u-color-color-primary-600" />
                        Store reply <span className="font-normal u-color-text-tertiary">· Just now</span>
                      </p>
                      <p className="text-[12px] mt-1 u-color-text-secondary">{review.reply}</p>
                    </div>
                  )}
                  {isReplying && (
                    <div className="mt-3">
                      <textarea
                        rows={2}
                        autoFocus
                        aria-label={`Reply to ${review.name}`}
                        placeholder="Write a public reply…"
                        className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle"
                        value={replying.text}
                        onChange={(event) => setReplying({ id: review.id, text: event.target.value })}
                      />
                      <div className="flex items-center justify-end gap-2 mt-2">
                        <button
                          type="button"
                          className="btn btn-outline !text-[11.5px] !py-1 order-last ms-auto"
                          onClick={() => setReplying(null)}
                        >
                          انصراف
                        </button>
                        <button
                          type="button"
                          className="btn btn-primary !text-[11.5px] !py-1"
                          disabled={!replying.text.trim()}
                          onClick={sendReply}
                        >
                          <i className="icon-send text-[12px]" />
                          Post Reply
                        </button>
                      </div>
                    </div>
                  )}
                  <div className="flex items-center justify-between mt-3 pt-3 border-t u-border-color-border-subtle">
                    <span className="text-[11px] u-color-text-tertiary">
                      {review.date} · {review.verified ? "Verified Purchase" : "Unverified"}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {review.status === "Pending" && (
                        <>
                          <button type="button" className={GHOST} onClick={() => setStatus(review.id, "Approved")}>
                            <i className="icon-check-check text-[12px]" />
                            تأیید
                          </button>
                          <button type="button" className={GHOST} onClick={() => setStatus(review.id, "Flagged")}>
                            <i className="icon-flag text-[12px]" />
                            Flag
                          </button>
                        </>
                      )}
                      {review.status === "Approved" && (
                        <button
                          type="button"
                          className={GHOST}
                          onClick={() => setReplying({ id: review.id, text: review.reply ?? "" })}
                        >
                          <i className="icon-message-square text-[12px]" />
                          Reply
                        </button>
                      )}
                      {(review.status === "Flagged" || review.status === "Spam") && (
                        <button
                          type="button"
                          className={`${GHOST} u-color-color-danger-600`}
                          onClick={() => askDelete(review)}
                        >
                          <i className="icon-trash-2 text-[12px]" />
                          حذف
                        </button>
                      )}
                      <div className="hs-dropdown [--placement:bottom-end] relative">
                        <button
                          type="button"
                          className="hs-dropdown-toggle header-icon-btn !size-8"
                          aria-haspopup="menu"
                          aria-expanded="false"
                          aria-label="گزینه‌های بیشتر"
                        >
                          <i className="icon-more-vertical text-[14px]" />
                        </button>
                        <div
                          className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 hidden transition-[opacity,margin] duration mt-1 w-44 surface-card !p-1.5 z-50"
                          role="menu"
                          aria-orientation="vertical"
                        >
                          {review.status !== "Approved" && (
                            <button
                              type="button"
                              className={MENU_ITEM}
                              onClick={() => setStatus(review.id, "Approved")}
                            >
                              <i className="icon-check-check text-[13px]" />
                              تأیید
                            </button>
                          )}
                          {review.status !== "Flagged" && (
                            <button type="button" className={MENU_ITEM} onClick={() => setStatus(review.id, "Flagged")}>
                              <i className="icon-flag text-[13px]" />
                              Flag
                            </button>
                          )}
                          {review.status !== "Spam" && (
                            <button type="button" className={MENU_ITEM} onClick={() => setStatus(review.id, "Spam")}>
                              <i className="icon-x-circle text-[13px]" />
                              Mark as Spam
                            </button>
                          )}
                          <div className="h-px my-1 u-background-border-subtle" />
                          <button
                            type="button"
                            className={`${MENU_ITEM} u-color-color-danger-600`}
                            onClick={() => askDelete(review)}
                          >
                            <i className="icon-trash-2 text-[13px]" />
                            حذف
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            {visible.length === 0 && (
              <div className="surface-card p-10 flex flex-col items-center text-center">
                <span className="grid place-items-center size-14 rounded-2xl mb-4 u-background-surface-sunken">
                  <i className="icon-inbox text-[24px] u-color-text-tertiary" />
                </span>
                <h3 className="font-display font-bold text-[15px]">No reviews found</h3>
                <p className="text-[12.5px] mt-1 max-w-sm u-color-text-tertiary">
                  Try adjusting your search or filters to find the review you're looking for.
                </p>
              </div>
            )}

            <div className="flex items-center justify-center gap-1 pt-2">
              <button type="button" className="header-icon-btn !size-8" disabled aria-label="قبلی">
                <i className="icon-chevron-left text-[14px]" />
              </button>
              <button
                type="button"
                className="grid place-items-center size-8 rounded-lg text-[12px] font-semibold u-background-color-primary-600_color-fff"
                aria-current="page"
              >
                1
              </button>
              <button type="button" className="header-icon-btn !size-8 text-[12px] font-semibold">
                2
              </button>
              <button type="button" className="header-icon-btn !size-8 text-[12px] font-semibold">
                3
              </button>
              <button type="button" className="header-icon-btn !size-8" aria-label="بعدی">
                <i className="icon-chevron-right text-[14px]" />
              </button>
            </div>
          </div>
        </div>
      </main>

      <FilterDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        filters={filters}
        resultCount={draftCount}
        showEmptyNote={false}
        onApply={() => setRangeApplied(rangeDraft)}
        onReset={() => {
          setRangeDraft(DEFAULT_RANGE);
          setRangeKey((current) => current + 1);
        }}
      >
        <div className="surface-card p-3.5">
          <p className={SECTION_TITLE}>
            <i className="icon-star text-[12px]" />
            امتیاز
          </p>
          <div className="flex items-center gap-1.5">
            {REVIEW_FILTERS.rating.options.map((rating) => {
              const active = filters.values.rating === rating;
              return (
                <button
                  key={rating}
                  type="button"
                  aria-pressed={active}
                  className={`rating-btn${active ? " is-active" : ""} flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg text-[11.5px] font-semibold`}
                  style={toggleButtonStyle(active, RATING_ACTIVE_BG)}
                  onClick={() => filters.toggleRating(rating)}
                >
                  <i className="icon-star text-[10px]" />
                  {rating}
                </button>
              );
            })}
          </div>
        </div>

        <div className="surface-card p-3.5">
          <p className={SECTION_TITLE}>
            <i className="icon-toggle-right text-[12px]" />
            وضعیت
          </p>
          <div className="grid grid-cols-2 gap-2">
            {REVIEW_FILTERS.checks.Status.options.map((status) => (
              <label
                key={status}
                className="flex items-center gap-2 text-[12.5px] font-medium p-2 rounded-lg cursor-pointer u-background-surface-sunken"
              >
                <input
                  type="checkbox"
                  className="filter-check size-4 rounded u-accent-color-color-primary-600"
                  checked={filters.isChecked("Status", status)}
                  onChange={() => filters.toggleCheck("Status", status)}
                />
                {status}
              </label>
            ))}
          </div>
        </div>

        <div className="surface-card p-3.5">
          <p className={SECTION_TITLE}>
            <i className="icon-message-square text-[12px]" />
            Has Photos / Videos
          </p>
          <div className="grid grid-cols-2 gap-2">
            {REVIEW_FILTERS.checks.Media.options.map((option) => (
              <label
                key={option}
                className="flex items-center gap-2 text-[12.5px] font-medium p-2 rounded-lg cursor-pointer u-background-surface-sunken"
              >
                <input
                  type="checkbox"
                  className="filter-check size-4 rounded u-accent-color-color-primary-600"
                  checked={filters.isChecked("Media", option)}
                  onChange={() => filters.toggleCheck("Media", option)}
                />
                {option}
              </label>
            ))}
          </div>
        </div>

        <div className="surface-card p-3.5">
          <p className={SECTION_TITLE}>
            <i className="icon-shapes text-[12px]" />
            دسته‌بندی
          </p>
          <Select
            aria-label="دسته‌بندی"
            options={REVIEW_FILTERS.selects.category.options.map((value) => ({ value, label: value }))}
            value={filters.values.selects.category}
            onChange={(value) => filters.setSelect("category", value ?? "All Categories")}
          />
        </div>

        <div className="surface-card p-3.5">
          <div className="flex items-center justify-between mb-2">
            <p className="flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wide u-color-text-tertiary">
              <i className="icon-calendar-days text-[12px]" />
              بازه تاریخ
            </p>
          </div>
          <DateRangeButton
            key={rangeKey}
            label="Jul 1 – Jul 20, 2026"
            className="w-full flex items-center gap-2 py-2 px-2.5 rounded-lg text-[12.5px] font-medium u-background-surface-sunken_border-1px-solid-border-subtle"
            icon="icon-calendar-days text-[13px] u-color-text-tertiary"
            onChange={setRangeDraft}
          />
        </div>
      </FilterDrawer>

      <AiModerationModal
        open={aiOpen}
        onClose={() => setAiOpen(false)}
        onReviewFlagged={() => {
          setStatusFilter("Flagged");
          setAiOpen(false);
        }}
      />
      <ConfirmDeleteModal request={deleting} onClose={() => setDeleting(null)} />
    </>
  );
};

export default Reviews;
