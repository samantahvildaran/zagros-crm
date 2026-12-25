import { useState } from "react";
import { Link } from "react-router-dom";
import ImageWithBasePath from "../../../components/image-with-base-path";
import { all_routes } from "../../../routes/all_routes";
import {
  ACTIVE_NOW,
  ACTIVITY_GROUPS,
  FILTER_TABS,
  TOP_LEARNERS,
  TRENDING_DISCUSSIONS,
  type ActivityItem,
  type ActivityType,
} from "./lmsActivityFeedData";

const LmsActivityFeed = () => {
  const [filter, setFilter] = useState<"all" | ActivityType>("all");

  const renderLink = (item: ActivityItem) =>
    item.link &&
    (item.link.target === "discussions" ? (
      <Link to={all_routes.lmsDiscussions} className="font-semibold u-color-color-primary-600">
        {item.link.label}
      </Link>
    ) : (
      <span className="font-semibold u-color-color-primary-600">{item.link.label}</span>
    ));

  const filteredGroups = ACTIVITY_GROUPS.map((group) => ({
    ...group,
    items: group.items.filter((item) => filter === "all" || item.type === filter),
  })).filter((group) => group.items.length > 0);

  return (
    <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
      {/* ============ Header ============ */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display font-bold text-[19px]">Activity Feed</h1>
          <p className="text-[12px] mt-0.5 u-color-text-tertiary">What&apos;s happening across your courses</p>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => window.location.reload()}>
            <i className="icon-refresh-cw text-[13px]" />
            تازه‌سازی
          </button>
        </div>
      </div>
      {/* ============ Stats ============ */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="surface-card p-4">
          <div className="flex items-center gap-2.5">
            <span className="icon-chip is-primary size-9">
              <i className="icon-activity text-[15px]" />
            </span>
            <div>
              <p className="text-[11px] u-color-text-tertiary">Events Today</p>
              <p className="text-[16px] font-display font-bold">37</p>
            </div>
          </div>
        </div>
        <div className="surface-card p-4">
          <div className="flex items-center gap-2.5">
            <span className="icon-chip is-success size-9">
              <i className="icon-check-circle-2 text-[15px]" />
            </span>
            <div>
              <p className="text-[11px] u-color-text-tertiary">Completions</p>
              <p className="text-[16px] font-display font-bold">6</p>
            </div>
          </div>
        </div>
        <div className="surface-card p-4">
          <div className="flex items-center gap-2.5">
            <span className="icon-chip is-warning size-9">
              <i className="icon-award text-[15px]" />
            </span>
            <div>
              <p className="text-[11px] u-color-text-tertiary">Badges Earned</p>
              <p className="text-[16px] font-display font-bold">4</p>
            </div>
          </div>
        </div>
        <div className="surface-card p-4">
          <div className="flex items-center gap-2.5">
            <span className="icon-chip is-info size-9">
              <i className="icon-message-square text-[15px]" />
            </span>
            <div>
              <p className="text-[11px] u-color-text-tertiary">Discussion Posts</p>
              <p className="text-[16px] font-display font-bold">11</p>
            </div>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
        <div className="xl:col-span-8 space-y-4">
          {/* ============ Filter Tabs ============ */}
          <div className="surface-card !p-1.5 flex flex-wrap items-center gap-1">
            {FILTER_TABS.map((tabItem) => (
              <button
                key={tabItem.key}
                type="button"
                className={
                  filter === tabItem.key
                    ? "px-3 py-1.5 rounded-lg text-[12px] font-semibold u-background-color-primary-50_color-color-primary-600"
                    : "px-3 py-1.5 rounded-lg text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
                }
                onClick={() => setFilter(tabItem.key)}
              >
                {tabItem.label}
              </button>
            ))}
          </div>
          {filteredGroups.length === 0 && (
            <p className="text-center text-[12.5px] py-8 u-color-text-tertiary">No activity in this category yet.</p>
          )}
          {filteredGroups.map((group) => (
            <div key={group.label}>
              <p className="text-[11px] font-semibold uppercase tracking-wide mb-2 u-color-text-tertiary">{group.label}</p>
              <div className="space-y-2.5">
                {group.items.map((item) => (
                  <div key={item.id} className="surface-card py-4 pe-4 ps-5 flex items-start gap-3">
                    <ImageWithBasePath src={item.avatar} className="size-9 rounded-full shrink-0" alt={`${item.name} avatar`} />
                    <div className="min-w-0 flex-1">
                      <p className="text-[12.5px]">
                        <span className="font-semibold">{item.name}</span> {item.prefix}{" "}
                        {renderLink(item)}
                        {item.suffix}
                      </p>
                      <p className="text-[11px] mt-0.5 u-color-text-tertiary">{item.time}</p>
                    </div>
                    <span className={`badge-soft ${item.badgeClass} shrink-0`}>{item.badgeLabel}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
          <button type="button" className="btn btn-outline !text-[12.5px] w-full justify-center">
            <i className="icon-refresh-cw text-[12px]" />
            Load Earlier Activity
          </button>
        </div>
        {/* Right rail */}
        <div className="xl:col-span-4 space-y-4">
          {/* ============ Active Now ============ */}
          <div className="surface-card p-5">
            <div className="flex items-center justify-between mb-3.5">
              <h2 className="font-display font-bold text-[13px]">Active Now</h2>
              <span className="flex items-center gap-1.5 text-[11px] font-semibold u-color-color-success-600">
                <span className="size-1.5 rounded-full u-background-color-success-500" />
                18 online
              </span>
            </div>
            <div className="flex items-center -space-x-2">
              {ACTIVE_NOW.map((avatar) => (
                <ImageWithBasePath key={avatar} src={avatar} className="size-8 rounded-full border-2 u-border-color-fff" alt="Learner avatar" />
              ))}
              <span className="grid place-items-center size-8 rounded-full border-2 u-border-color-fff text-[10px] font-semibold u-background-surface-sunken">
                +13
              </span>
            </div>
          </div>
          {/* ============ Top Learners This Week ============ */}
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[13px] mb-3.5">Top Learners This Week</h2>
            <div className="space-y-3">
              {TOP_LEARNERS.map((learner, index) => (
                <div key={learner.name} className="flex items-center gap-2.5">
                  <span className="text-[11px] font-semibold w-4 u-color-text-tertiary">{index + 1}</span>
                  <ImageWithBasePath src={learner.avatar} className="size-8 rounded-full" alt={`${learner.name} avatar`} />
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold truncate">{learner.name}</p>
                    <p className="text-[11px] u-color-text-tertiary">{learner.hours}</p>
                  </div>
                  <span className="badge-soft badge-warning !text-[10px]">
                    <i className="icon-flame text-[8px]" />
                    {learner.streak}
                  </span>
                </div>
              ))}
            </div>
          </div>
          {/* ============ Trending Discussions ============ */}
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[13px] mb-3.5">Trending Discussions</h2>
            <div className="space-y-3">
              {TRENDING_DISCUSSIONS.map((discussion) => (
                <Link key={discussion.title} to={all_routes.lmsDiscussions} className="block">
                  <p className="text-[12.5px] font-semibold">{discussion.title}</p>
                  <p className="text-[11px] mt-0.5 u-color-text-tertiary">{discussion.detail}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default LmsActivityFeed;
