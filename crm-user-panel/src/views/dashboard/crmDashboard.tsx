import { useState, type ReactNode } from "react";
import Chart from "react-apexcharts";
import { Link } from "react-router-dom";
import Breadcrumb from "../../components/breadcrumb/breadcrumb";
import Carousel from "../../components/carousel/Carousel";
import ImageWithBasePath from "../../components/image-with-base-path";
import { useChartPalette } from "../../hooks/useChartPalette";
import { useKanban, type KanbanColumn } from "../../hooks/useKanban";
import { all_routes } from "../../routes/all_routes";
import {
  dealSourcesOptions,
  dealSourcesSeries,
  regionRevenueOptions,
  regionRevenueSeries,
  revenueTrendOptions,
  revenueTrendSeries,
  statSparklineOptions,
  statSparklines,
} from "./charts/crmDashboardCharts";
import CrmDashboardModal, { type CrmDeal } from "./modal/crmDashboardModal";

const topDeals: CrmDeal[] = [
  {
    name: "Cascade Retail Grp",
    initials: "CR",
    initialsClass: "badge-solid-danger",
    location: "Chicago, IL",
    dealType: "Renewal+",
    value: "$210,000",
    probability: 92,
    owner: "Renee Foster",
    ownerAvatar: "assets/img/avatar/avatar-15.jpg",
    industry: "Retail",
    expectedClose: "Aug 4, 2026",
  },
  {
    name: "Vantage Retail",
    initials: "VR",
    initialsClass: "badge-solid-warning",
    location: "Austin, TX",
    dealType: "Expansion",
    value: "$142,500",
    probability: 68,
    owner: "Marco Diaz",
    ownerAvatar: "assets/img/avatar/avatar-12.jpg",
    industry: "Retail",
    expectedClose: "Aug 18, 2026",
  },
  {
    name: "Northwind Corp",
    initials: "NW",
    initialsClass: "badge-solid-success",
    location: "Seattle, WA",
    dealType: "New\n              Business",
    value: "$96,000",
    probability: 81,
    owner: "Renee Foster",
    ownerAvatar: "assets/img/avatar/avatar-18.jpg",
    industry: "Technology",
    expectedClose: "Aug 11, 2026",
  },
  {
    name: "Meridian Labs",
    initials: "ML",
    initialsClass: "u-background-6d28d9_color-fff",
    location: "Boston, MA",
    dealType: "New\n              Business",
    value: "$54,200",
    probability: 54,
    owner: "Marco Diaz",
    ownerAvatar: "assets/img/avatar/avatar-21.jpg",
    industry: "Biotech",
    expectedClose: "Sep 2, 2026",
  },
  {
    name: "BrightPath Inc",
    initials: "BP",
    initialsClass: "badge-solid-info",
    location: "Denver, CO",
    dealType: "Closed Won",
    value: "$27,800",
    probability: 95,
    owner: "Carlos Mendez",
    ownerAvatar: "assets/img/avatar/avatar-07.jpg",
    industry: "Education",
    expectedClose: "Jul 21, 2026",
  },
  {
    name: "Orbit Logistics",
    initials: "OL",
    initialsClass: "badge-solid-primary",
    location: "Miami, FL",
    dealType: "Renewal",
    value: "$27,800",
    probability: 22,
    owner: "Nora Whitfield",
    ownerAvatar: "assets/img/avatar/avatar-25.jpg",
    industry: "Logistics",
    expectedClose: "Sep 15, 2026",
  },
  {
    name: "Solace Health",
    initials: "SH",
    initialsClass: "badge-solid-success",
    location: "Portland, OR",
    dealType: "Expansion",
    value: "$68,900",
    probability: 76,
    owner: "Priya Sharma",
    ownerAvatar: "assets/img/avatar/avatar-15.jpg",
    industry: "Healthcare",
    expectedClose: "Aug 25, 2026",
  },
  {
    name: "Halcyon Freight",
    initials: "HF",
    initialsClass: "u-background-6d28d9_color-fff",
    location: "Dallas, TX",
    dealType: "New\n              Business",
    value: "$118,400",
    probability: 47,
    owner: "Carlos Mendez",
    ownerAvatar: "assets/img/avatar/avatar-21.jpg",
    industry: "Logistics",
    expectedClose: "Sep 9, 2026",
  },
];

type PipelineCard = { id: string; name: string; content: ReactNode };

// Deal Pipeline board, card markup.
const pipelineColumns: KanbanColumn<PipelineCard>[] = [
  {
    stage: "new",
    cards: [
      {
        id: "new-1",
        name: "Halcyon Freight",
        content: (
          <>
            <p className="text-[12px] font-semibold truncate">Halcyon Freight</p>
            <p className="font-display font-bold text-[13.5px] mt-0.5">$38,000</p>
            <div className="flex flex-wrap gap-1 mt-1.5">
              <span className="badge-soft badge-neutral !text-[9px]">لجستیک</span>
            </div>
            <div className="flex items-center justify-between mt-2">
              <ImageWithBasePath
                src="assets/img/avatar/avatar-09.jpg"
                className="size-5 rounded-full"
                alt="Halcyon Freight deal owner profile photo"
              />
              <span className="text-[10px] font-semibold u-color-text-tertiary">28%</span>
            </div>
          </>
        ),
      },
      {
        id: "new-2",
        name: "Aurora Biotech",
        content: (
          <>
            <p className="text-[12px] font-semibold truncate">Aurora Biotech</p>
            <p className="font-display font-bold text-[13.5px] mt-0.5">$61,500</p>
            <div className="flex flex-wrap gap-1 mt-1.5">
              <span className="badge-soft badge-neutral !text-[9px]">Biotech</span>
              <span className="badge-soft badge-info !text-[9px]">Hot</span>
            </div>
            <div className="flex items-center justify-between mt-2">
              <ImageWithBasePath
                src="assets/img/avatar/avatar-11.jpg"
                className="size-5 rounded-full"
                alt="Aurora Biotech deal owner profile photo"
              />
              <span className="text-[10px] font-semibold u-color-text-tertiary">22%</span>
            </div>
          </>
        ),
      },
      {
        id: "new-3",
        name: "Prime Fixtures Co.",
        content: (
          <>
            <p className="text-[12px] font-semibold truncate">Prime Fixtures Co.</p>
            <p className="font-display font-bold text-[13.5px] mt-0.5">$19,800</p>
            <div className="flex flex-wrap gap-1 mt-1.5">
              <span className="badge-soft badge-neutral !text-[9px]">خرده‌فروشی</span>
            </div>
            <div className="flex items-center justify-between mt-2">
              <ImageWithBasePath
                src="assets/img/avatar/avatar-14.jpg"
                className="size-5 rounded-full"
                alt="Prime Fixtures Co. deal owner profile photo"
              />
              <span className="text-[10px] font-semibold u-color-text-tertiary">18%</span>
            </div>
          </>
        ),
      },
    ],
  },
  {
    stage: "qualified",
    cards: [
      {
        id: "qualified-1",
        name: "Meridian Labs",
        content: (
          <>
            <p className="text-[12px] font-semibold truncate">Meridian Labs</p>
            <p className="font-display font-bold text-[13.5px] mt-0.5">$54,200</p>
            <div className="flex flex-wrap gap-1 mt-1.5">
              <span className="badge-soft badge-neutral !text-[9px]">Biotech</span>
              <span className="badge-soft badge-info !text-[9px]">Watching</span>
            </div>
            <div className="flex items-center justify-between mt-2">
              <ImageWithBasePath
                src="assets/img/avatar/avatar-21.jpg"
                className="size-5 rounded-full"
                alt="Meridian Labs deal owner profile photo"
              />
              <span className="text-[10px] font-semibold u-color-text-tertiary">54%</span>
            </div>
          </>
        ),
      },
      {
        id: "qualified-2",
        name: "Solace Health",
        content: (
          <>
            <p className="text-[12px] font-semibold truncate">Solace Health</p>
            <p className="font-display font-bold text-[13.5px] mt-0.5">$18,400</p>
            <div className="flex flex-wrap gap-1 mt-1.5">
              <span className="badge-soft badge-warning !text-[9px]">در معرض خطر</span>
            </div>
            <div className="flex items-center justify-between mt-2">
              <ImageWithBasePath
                src="assets/img/avatar/avatar-15.jpg"
                className="size-5 rounded-full"
                alt="Solace Health deal owner profile photo"
              />
              <span className="text-[10px] font-semibold u-color-text-tertiary">54%</span>
            </div>
          </>
        ),
      },
      {
        id: "qualified-3",
        name: "Silverline Media",
        content: (
          <>
            <p className="text-[12px] font-semibold truncate">Silverline Media</p>
            <p className="font-display font-bold text-[13.5px] mt-0.5">$44,700</p>
            <div className="flex flex-wrap gap-1 mt-1.5">
              <span className="badge-soft badge-neutral !text-[9px]">Media</span>
            </div>
            <div className="flex items-center justify-between mt-2">
              <ImageWithBasePath
                src="assets/img/avatar/avatar-03.jpg"
                className="size-5 rounded-full"
                alt="Silverline Media deal owner profile photo"
              />
              <span className="text-[10px] font-semibold u-color-text-tertiary">47%</span>
            </div>
          </>
        ),
      },
    ],
  },
  {
    stage: "proposal",
    cards: [
      {
        id: "proposal-1",
        name: "Vantage Retail",
        content: (
          <>
            <p className="text-[12px] font-semibold truncate">Vantage Retail</p>
            <p className="font-display font-bold text-[13.5px] mt-0.5">$142,500</p>
            <div className="flex flex-wrap gap-1 mt-1.5">
              <span className="badge-soft badge-neutral !text-[9px]">خرده‌فروشی</span>
              <span className="badge-soft badge-warning !text-[9px]">متوسط</span>
            </div>
            <div className="flex items-center justify-between mt-2">
              <ImageWithBasePath
                src="assets/img/avatar/avatar-12.jpg"
                className="size-5 rounded-full"
                alt="Vantage Retail deal owner profile photo"
              />
              <span className="text-[10px] font-semibold u-color-text-tertiary">68%</span>
            </div>
          </>
        ),
      },
      {
        id: "proposal-2",
        name: "Cobalt Insurance",
        content: (
          <>
            <p className="text-[12px] font-semibold truncate">Cobalt Insurance</p>
            <p className="font-display font-bold text-[13.5px] mt-0.5">$88,900</p>
            <div className="flex flex-wrap gap-1 mt-1.5">
              <span className="badge-soft badge-neutral !text-[9px]">بیمه</span>
            </div>
            <div className="flex items-center justify-between mt-2">
              <ImageWithBasePath
                src="assets/img/avatar/avatar-17.jpg"
                className="size-5 rounded-full"
                alt="Cobalt Insurance deal owner profile photo"
              />
              <span className="text-[10px] font-semibold u-color-text-tertiary">63%</span>
            </div>
          </>
        ),
      },
    ],
  },
  {
    stage: "negotiation",
    cards: [
      {
        id: "negotiation-1",
        name: "Cascade Retail Grp",
        content: (
          <>
            <p className="text-[12px] font-semibold truncate">Cascade Retail Grp</p>
            <p className="font-display font-bold text-[13.5px] mt-0.5">$210,000</p>
            <div className="flex flex-wrap gap-1 mt-1.5">
              <span className="badge-soft badge-neutral !text-[9px]">خرده‌فروشی</span>
              <span className="badge-soft badge-danger !text-[9px]">اولویت بالا</span>
            </div>
            <div className="flex items-center justify-between mt-2">
              <ImageWithBasePath
                src="assets/img/avatar/avatar-15.jpg"
                className="size-5 rounded-full"
                alt="Cascade Retail Grp deal owner profile photo"
              />
              <span className="text-[10px] font-semibold u-color-text-tertiary">92%</span>
            </div>
          </>
        ),
      },
      {
        id: "negotiation-2",
        name: "Orbit Logistics",
        content: (
          <>
            <p className="text-[12px] font-semibold truncate">Orbit Logistics</p>
            <p className="font-display font-bold text-[13.5px] mt-0.5">$27,800</p>
            <div className="flex flex-wrap gap-1 mt-1.5">
              <span className="badge-soft badge-danger !text-[9px]">در معرض خطر</span>
            </div>
            <div className="flex items-center justify-between mt-2">
              <ImageWithBasePath
                src="assets/img/avatar/avatar-25.jpg"
                className="size-5 rounded-full"
                alt="Orbit Logistics deal owner profile photo"
              />
              <span className="text-[10px] font-semibold u-color-text-tertiary">22%</span>
            </div>
          </>
        ),
      },
    ],
  },
  {
    stage: "won",
    cards: [
      {
        id: "won-1",
        name: "Northwind Corp",
        content: (
          <>
            <p className="text-[12px] font-semibold truncate">Northwind Corp</p>
            <p className="font-display font-bold text-[13.5px] mt-0.5">$96,000</p>
            <div className="flex flex-wrap gap-1 mt-1.5">
              <span className="badge-soft badge-success !text-[9px]">برنده‌شده</span>
            </div>
            <div className="flex items-center justify-between mt-2">
              <ImageWithBasePath
                src="assets/img/avatar/avatar-18.jpg"
                className="size-5 rounded-full"
                alt="Northwind Corp deal owner profile photo"
              />
              <span className="text-[10px] font-semibold u-color-color-success-600">100%</span>
            </div>
          </>
        ),
      },
      {
        id: "won-2",
        name: "BrightPath Inc",
        content: (
          <>
            <p className="text-[12px] font-semibold truncate">BrightPath Inc</p>
            <p className="font-display font-bold text-[13.5px] mt-0.5">$27,800</p>
            <div className="flex flex-wrap gap-1 mt-1.5">
              <span className="badge-soft badge-success !text-[9px]">برنده‌شده</span>
            </div>
            <div className="flex items-center justify-between mt-2">
              <ImageWithBasePath
                src="assets/img/avatar/avatar-07.jpg"
                className="size-5 rounded-full"
                alt="BrightPath Inc deal owner profile photo"
              />
              <span className="text-[10px] font-semibold u-color-color-success-600">100%</span>
            </div>
          </>
        ),
      },
    ],
  },
];

const QUICK_FILTERS = ["Enterprise", "Mid-Market", "SMB", "At Risk", "Renewal", "Hot Lead"];

const CrmDashboard = () => {
  const palette = useChartPalette();
  const sparklines = statSparklines(palette);
  const [selectedDeal, setSelectedDeal] = useState<CrmDeal | null>(null);
  const [activeFilters, setActiveFilters] = useState(["Enterprise"]);
  const pipelineBoard = useKanban(pipelineColumns);

  const toggleFilter = (filter: string) =>
    setActiveFilters((filters) =>
      filters.includes(filter) ? filters.filter((item) => item !== filter) : [...filters, filter],
    );
  const pipelineCards = (stage: string) => pipelineBoard.columns.find((column) => column.stage === stage)?.cards ?? [];
  const renderPipelineCard = (card: PipelineCard) => (
    <div
      key={card.id}
      {...pipelineBoard.getCardProps(card)}
      aria-label={card.name}
      className={`surface-card is-interactive p-2.5 cursor-move${pipelineBoard.isDragging(card.id) ? " is-dragging" : ""}`}
    >
      {card.content}
    </div>
  );

  return (
    <>
      <Breadcrumb title="مدیریت ارتباط با مشتری" />
      <main className="p-4 lg:p-6 space-y-5 max-w-full mx-auto w-full">
        {/* ============ Compact Workspace Toolbar ============ */}
        <div className="surface-card p-3.5 lg:p-4 animate-rise-in">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="font-display font-bold text-[18px]">Deals Workspace</h1>
                <span className="badge-soft badge-success !text-[10px]">
                  <span className="size-1.5 rounded-full inline-block me-1 bg-[var(--color-success-500)] [animation:var(--animate-count-pulse)]" />
                  زنده
                </span>
              </div>
              <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
                312 open deals · $1.86M pipeline · Enterprise + Mid-Market
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button type="button" className="btn btn-primary !text-[12px]">
                <i className="icon-plus text-[13px]" />
                New Deal
              </button>
            </div>
          </div>
        </div>
        {/* ============ Compact Stat Strip ============ */}
        <div className="surface-card animate-rise-in overflow-hidden">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-x divide-y lg:divide-y-0 divide-[var(--border-subtle)] u-border-color-border-subtle">
            <div className="p-3.5">
              <p className="text-[10px] u-color-text-tertiary">Pipeline Value</p>
              <div className="flex items-end justify-between gap-1">
                <p className="font-display font-bold text-[17px] mt-0.5 counter-up">$1.86M</p>
                <div className="w-14">
                  <Chart
                    type="bar"
                    height={26}
                    options={statSparklineOptions(sparklines.pipeline.color, sparklines.pipeline.type)}
                    series={[{ data: sparklines.pipeline.data }]}
                  />
                </div>
              </div>
              <p className="text-[10px] mt-0.5 u-color-color-success-600">
                <i className="icon-arrow-up-right text-[8px]" />
                +9.4%
              </p>
            </div>
            <div className="p-3.5">
              <p className="text-[10px] u-color-text-tertiary">Active Deals</p>
              <div className="flex items-end justify-between gap-1">
                <p className="font-display font-bold text-[17px] mt-0.5 counter-up">312</p>
                <div className="w-14">
                  <Chart
                    type="line"
                    height={26}
                    options={statSparklineOptions(sparklines.deals.color, sparklines.deals.type)}
                    series={[{ data: sparklines.deals.data }]}
                  />
                </div>
              </div>
              <p className="text-[10px] mt-0.5 u-color-color-success-600">
                <i className="icon-arrow-up-right text-[8px]" />
                +8.5%
              </p>
            </div>
            <div className="p-3.5">
              <p className="text-[10px] u-color-text-tertiary">نرخ موفقیت</p>
              <div className="flex items-end justify-between gap-1">
                <p className="font-display font-bold text-[17px] mt-0.5 counter-up">59%</p>
                <div className="w-14">
                  <Chart
                    type="line"
                    height={26}
                    options={statSparklineOptions(sparklines.winRate.color, sparklines.winRate.type)}
                    series={[{ data: sparklines.winRate.data }]}
                  />
                </div>
              </div>
              <p className="text-[10px] mt-0.5 u-color-color-success-600">
                <i className="icon-arrow-up-right text-[8px]" />
                +3 pts
              </p>
            </div>
            <div className="p-3.5">
              <p className="text-[10px] u-color-text-tertiary">Avg Deal Size</p>
              <p className="font-display font-bold text-[17px] mt-0.5 counter-up">$8,420</p>
              <p className="text-[10px] mt-0.5 u-color-color-success-600">
                <i className="icon-arrow-up-right text-[8px]" />
                +6.1%
              </p>
            </div>
            <div className="p-3.5">
              <p className="text-[10px] u-color-text-tertiary">Avg Sales Cycle</p>
              <p className="font-display font-bold text-[17px] mt-0.5 counter-up">38 days</p>
              <p className="text-[10px] mt-0.5 u-color-text-tertiary">-2 days vs plan</p>
            </div>
            <div className="p-3.5">
              <p className="text-[10px] u-color-text-tertiary">Closing This Week</p>
              <p className="font-display font-bold text-[17px] mt-0.5 counter-up">14 · $268K</p>
              <p className="text-[10px] mt-0.5 u-color-color-warning-600-var-color-warning-500">5 need action</p>
            </div>
          </div>
        </div>
        {/* ============ Top Deals — horizontal scroll cards ============ */}
        <div className="animate-rise-in">
          <div className="flex items-center justify-between mb-2.5 px-0.5">
            <h2 className="font-display font-bold text-[14px]">Top Deals</h2>
            <Link to={all_routes.deals} className="text-[11px] font-semibold u-color-color-primary-600">
              View All Deals
            </Link>
          </div>
          <div className="relative px-3">
            <Carousel
              className="top-deals-slider"
              prevClassName="top-deals-arrow top-deals-arrow--prev"
              nextClassName="top-deals-arrow top-deals-arrow--next"
            >
              <div>
                <div
                  className="surface-card is-interactive p-4 h-full cursor-pointer"
                  tabIndex={0}
                  aria-label={`View deal ${topDeals[0].name}`}
                  onClick={() => setSelectedDeal(topDeals[0])}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setSelectedDeal(topDeals[0]);
                    }
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span className="grid place-items-center size-9 rounded-lg badge-solid-danger text-[11px] font-bold">
                      CR
                    </span>
                    <span className="badge-soft badge-danger !text-[10px]">92%</span>
                  </div>
                  <p className="font-display font-bold text-[13.5px] mt-2.5 truncate">Cascade Retail Grp</p>
                  <p className="text-[10.5px] truncate u-color-text-tertiary">
                    <i className="icon-map-pin text-[9px]" /> Chicago, IL · Renewal+
                  </p>
                  <p className="font-display font-bold text-[16px] mt-2 counter-up">$210,000</p>
                  <div className="flex items-center gap-1.5 mt-2.5">
                    <ImageWithBasePath
                      src="assets/img/avatar/avatar-15.jpg"
                      className="size-5 rounded-full"
                      alt="Renee Foster profile photo"
                    />
                    <span className="text-[10.5px] truncate u-color-text-tertiary">Renee Foster</span>
                  </div>
                </div>
              </div>
              <div>
                <div
                  className="surface-card is-interactive p-4 h-full cursor-pointer"
                  tabIndex={0}
                  aria-label={`View deal ${topDeals[1].name}`}
                  onClick={() => setSelectedDeal(topDeals[1])}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setSelectedDeal(topDeals[1]);
                    }
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span className="grid place-items-center size-9 rounded-lg badge-solid-warning text-[11px] font-bold">
                      VR
                    </span>
                    <span className="badge-soft badge-warning !text-[10px]">68%</span>
                  </div>
                  <p className="font-display font-bold text-[13.5px] mt-2.5 truncate">Vantage Retail</p>
                  <p className="text-[10.5px] truncate u-color-text-tertiary">
                    <i className="icon-map-pin text-[9px]" /> Austin, TX · Expansion
                  </p>
                  <p className="font-display font-bold text-[16px] mt-2 counter-up">$142,500</p>
                  <div className="flex items-center gap-1.5 mt-2.5">
                    <ImageWithBasePath
                      src="assets/img/avatar/avatar-12.jpg"
                      className="size-5 rounded-full"
                      alt="Marco Diaz profile photo"
                    />
                    <span className="text-[10.5px] truncate u-color-text-tertiary">Marco Diaz</span>
                  </div>
                </div>
              </div>
              <div>
                <div
                  className="surface-card is-interactive p-4 h-full cursor-pointer"
                  tabIndex={0}
                  aria-label={`View deal ${topDeals[2].name}`}
                  onClick={() => setSelectedDeal(topDeals[2])}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setSelectedDeal(topDeals[2]);
                    }
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span className="grid place-items-center size-9 rounded-lg badge-solid-success text-[11px] font-bold">
                      NW
                    </span>
                    <span className="badge-soft badge-success !text-[10px]">81%</span>
                  </div>
                  <p className="font-display font-bold text-[13.5px] mt-2.5 truncate">Northwind Corp</p>
                  <p className="text-[10.5px] truncate u-color-text-tertiary">
                    <i className="icon-map-pin text-[9px]" /> Seattle, WA · New Business
                  </p>
                  <p className="font-display font-bold text-[16px] mt-2 counter-up">$96,000</p>
                  <div className="flex items-center gap-1.5 mt-2.5">
                    <ImageWithBasePath
                      src="assets/img/avatar/avatar-18.jpg"
                      className="size-5 rounded-full"
                      alt="Renee Foster profile photo"
                    />
                    <span className="text-[10.5px] truncate u-color-text-tertiary">Renee Foster</span>
                  </div>
                </div>
              </div>
              <div>
                <div
                  className="surface-card is-interactive p-4 h-full cursor-pointer"
                  tabIndex={0}
                  aria-label={`View deal ${topDeals[3].name}`}
                  onClick={() => setSelectedDeal(topDeals[3])}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setSelectedDeal(topDeals[3]);
                    }
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span className="grid place-items-center size-9 rounded-lg text-[11px] font-bold u-background-6d28d9_color-fff">
                      ML
                    </span>
                    <span className="badge-soft badge-info !text-[10px]">54%</span>
                  </div>
                  <p className="font-display font-bold text-[13.5px] mt-2.5 truncate">Meridian Labs</p>
                  <p className="text-[10.5px] truncate u-color-text-tertiary">
                    <i className="icon-map-pin text-[9px]" /> Boston, MA · New Business
                  </p>
                  <p className="font-display font-bold text-[16px] mt-2 counter-up">$54,200</p>
                  <div className="flex items-center gap-1.5 mt-2.5">
                    <ImageWithBasePath
                      src="assets/img/avatar/avatar-21.jpg"
                      className="size-5 rounded-full"
                      alt="Marco Diaz profile photo"
                    />
                    <span className="text-[10.5px] truncate u-color-text-tertiary">Marco Diaz</span>
                  </div>
                </div>
              </div>
              <div>
                <div
                  className="surface-card is-interactive p-4 h-full cursor-pointer"
                  tabIndex={0}
                  aria-label={`View deal ${topDeals[4].name}`}
                  onClick={() => setSelectedDeal(topDeals[4])}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setSelectedDeal(topDeals[4]);
                    }
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span className="grid place-items-center size-9 rounded-lg badge-solid-info text-[11px] font-bold">
                      BP
                    </span>
                    <span className="badge-soft badge-success !text-[10px]">95%</span>
                  </div>
                  <p className="font-display font-bold text-[13.5px] mt-2.5 truncate">BrightPath Inc</p>
                  <p className="text-[10.5px] truncate u-color-text-tertiary">
                    <i className="icon-map-pin text-[9px]" /> Denver, CO · Closed Won
                  </p>
                  <p className="font-display font-bold text-[16px] mt-2 counter-up">$27,800</p>
                  <div className="flex items-center gap-1.5 mt-2.5">
                    <ImageWithBasePath
                      src="assets/img/avatar/avatar-07.jpg"
                      className="size-5 rounded-full"
                      alt="Carlos Mendez profile photo"
                    />
                    <span className="text-[10.5px] truncate u-color-text-tertiary">Carlos Mendez</span>
                  </div>
                </div>
              </div>
              <div>
                <div
                  className="surface-card is-interactive p-4 h-full cursor-pointer"
                  tabIndex={0}
                  aria-label={`View deal ${topDeals[5].name}`}
                  onClick={() => setSelectedDeal(topDeals[5])}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setSelectedDeal(topDeals[5]);
                    }
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span className="grid place-items-center size-9 rounded-lg badge-solid-primary text-[11px] font-bold">
                      OL
                    </span>
                    <span className="badge-soft badge-danger !text-[10px]">22%</span>
                  </div>
                  <p className="font-display font-bold text-[13.5px] mt-2.5 truncate">Orbit Logistics</p>
                  <p className="text-[10.5px] truncate u-color-text-tertiary">
                    <i className="icon-map-pin text-[9px]" /> Miami, FL · Renewal
                  </p>
                  <p className="font-display font-bold text-[16px] mt-2 counter-up">$27,800</p>
                  <div className="flex items-center gap-1.5 mt-2.5">
                    <ImageWithBasePath
                      src="assets/img/avatar/avatar-25.jpg"
                      className="size-5 rounded-full"
                      alt="Nora Whitfield profile photo"
                    />
                    <span className="text-[10.5px] truncate u-color-text-tertiary">Nora Whitfield</span>
                  </div>
                </div>
              </div>
              <div>
                <div
                  className="surface-card is-interactive p-4 h-full cursor-pointer"
                  tabIndex={0}
                  aria-label={`View deal ${topDeals[6].name}`}
                  onClick={() => setSelectedDeal(topDeals[6])}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setSelectedDeal(topDeals[6]);
                    }
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span className="grid place-items-center size-9 rounded-lg badge-solid-success text-[11px] font-bold">
                      SH
                    </span>
                    <span className="badge-soft badge-warning !text-[10px]">76%</span>
                  </div>
                  <p className="font-display font-bold text-[13.5px] mt-2.5 truncate">Solace Health</p>
                  <p className="text-[10.5px] truncate u-color-text-tertiary">
                    <i className="icon-map-pin text-[9px]" /> Portland, OR · Expansion
                  </p>
                  <p className="font-display font-bold text-[16px] mt-2 counter-up">$68,900</p>
                  <div className="flex items-center gap-1.5 mt-2.5">
                    <ImageWithBasePath
                      src="assets/img/avatar/avatar-15.jpg"
                      className="size-5 rounded-full"
                      alt="Priya Sharma profile photo"
                    />
                    <span className="text-[10.5px] truncate u-color-text-tertiary">Priya Sharma</span>
                  </div>
                </div>
              </div>
              <div>
                <div
                  className="surface-card is-interactive p-4 h-full cursor-pointer"
                  tabIndex={0}
                  aria-label={`View deal ${topDeals[7].name}`}
                  onClick={() => setSelectedDeal(topDeals[7])}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setSelectedDeal(topDeals[7]);
                    }
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span className="grid place-items-center size-9 rounded-lg text-[11px] font-bold u-background-6d28d9_color-fff">
                      HF
                    </span>
                    <span className="badge-soft badge-info !text-[10px]">47%</span>
                  </div>
                  <p className="font-display font-bold text-[13.5px] mt-2.5 truncate">Halcyon Freight</p>
                  <p className="text-[10.5px] truncate u-color-text-tertiary">
                    <i className="icon-map-pin text-[9px]" /> Dallas, TX · New Business
                  </p>
                  <p className="font-display font-bold text-[16px] mt-2 counter-up">$118,400</p>
                  <div className="flex items-center gap-1.5 mt-2.5">
                    <ImageWithBasePath
                      src="assets/img/avatar/avatar-21.jpg"
                      className="size-5 rounded-full"
                      alt="Carlos Mendez profile photo"
                    />
                    <span className="text-[10.5px] truncate u-color-text-tertiary">Carlos Mendez</span>
                  </div>
                </div>
              </div>
            </Carousel>
          </div>
        </div>
        {/* ============ Workspace: Left Rail + Pipeline Board ============ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Left Rail */}
          <aside className="lg:col-span-3 space-y-4" aria-label="Pipeline stages">
            <div className="surface-card p-4 animate-rise-in">
              <h2 className="font-display font-bold text-[13px] mb-3">Pipeline Stages</h2>
              <ul className="space-y-1">
                <li>
                  <Link
                    to="#"
                    className="flex items-center justify-between rounded-lg px-2.5 py-2 text-[12px] font-semibold bg-[color-mix(in_oklab,var(--color-primary-500)_10%,transparent)] text-[var(--color-primary-600)]"
                  >
                    <span className="flex items-center gap-2">
                      <span className="size-2 rounded-full u-background-4338ca" />
                      New
                    </span>
                    <span>12 · $184K</span>
                  </Link>
                </li>
                <li>
                  <Link
                    to="#"
                    className="flex items-center justify-between rounded-lg px-2.5 py-2 text-[12px] font-medium u-color-text-secondary"
                  >
                    <span className="flex items-center gap-2">
                      <span className="size-2 rounded-full u-background-color-info-500" />
                      واجد شرایط
                    </span>
                    <span className="u-color-text-tertiary">18 · $412K</span>
                  </Link>
                </li>
                <li>
                  <Link
                    to="#"
                    className="flex items-center justify-between rounded-lg px-2.5 py-2 text-[12px] font-medium u-color-text-secondary"
                  >
                    <span className="flex items-center gap-2">
                      <span className="size-2 rounded-full u-background-color-warning-500" />
                      پیشنهاد
                    </span>
                    <span className="u-color-text-tertiary">14 · $528K</span>
                  </Link>
                </li>
              </ul>
            </div>
            <div className="surface-card p-4 animate-rise-in">
              <h2 className="font-display font-bold text-[13px] mb-3">Quick Filters</h2>
              <div className="flex flex-wrap gap-1.5">
                {QUICK_FILTERS.map((filter) => {
                  const active = activeFilters.includes(filter);
                  return (
                    <button
                      key={filter}
                      type="button"
                      aria-pressed={active}
                      className={`quick-filter-chip badge-soft ${active ? "badge-primary" : "badge-neutral"} !text-[10px]${active ? " is-active" : ""}`}
                      onClick={() => toggleFilter(filter)}
                    >
                      {active && <i className="icon-check text-[9px]" />}
                      {filter}
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="surface-card p-4 animate-rise-in">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-display font-bold text-[13px]">Top Reps</h2>
                <span className="badge-soft badge-neutral !text-[10px]">Quarter</span>
              </div>
              <ul className="space-y-2.5">
                <li className="flex items-center gap-2 py-1">
                  <span className="grid place-items-center size-5 rounded-full text-[9px] font-bold shrink-0 bg-[color-mix(in_oklab,var(--color-warning-500)_18%,transparent)] text-[var(--color-warning-600,var(--color-warning-500))]">
                    1
                  </span>
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-15.jpg"
                    className="size-7 rounded-full shrink-0"
                    alt="Renee Foster profile photo, rank 1"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[11.5px] font-semibold truncate">Renee Foster</p>
                    <div className="h-1 rounded-full overflow-hidden mt-1 u-background-surface-sunken">
                      <div className="h-full rounded-full w-full bg-[var(--color-warning-500)]" />
                    </div>
                  </div>
                  <span className="text-[10.5px] font-bold shrink-0">142%</span>
                </li>
                <li className="flex items-center gap-2 py-1">
                  <span className="grid place-items-center size-5 rounded-full text-[9px] font-bold shrink-0 u-background-surface-sunken_color-text-tertiary">
                    2
                  </span>
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-25.jpg"
                    className="size-7 rounded-full shrink-0"
                    alt="Marco Diaz profile photo, rank 2"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[11.5px] font-semibold truncate">Marco Diaz</p>
                    <div className="h-1 rounded-full overflow-hidden mt-1 u-background-surface-sunken">
                      <div className="h-full rounded-full u-width-91_background-color-primary-500" />
                    </div>
                  </div>
                  <span className="text-[10.5px] font-bold shrink-0">128%</span>
                </li>
                <li className="flex items-center gap-2 py-1">
                  <span className="grid place-items-center size-5 rounded-full text-[9px] font-bold shrink-0 u-background-surface-sunken_color-text-tertiary">
                    3
                  </span>
                  <ImageWithBasePath
                    src="assets/img/avatar/avatar-07.jpg"
                    className="size-7 rounded-full shrink-0"
                    alt="Carlos Mendez profile photo, rank 3"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[11.5px] font-semibold truncate">Carlos Mendez</p>
                    <div className="h-1 rounded-full overflow-hidden mt-1 u-background-surface-sunken">
                      <div className="h-full rounded-full w-[79%] bg-[var(--color-primary-500)]" />
                    </div>
                  </div>
                  <span className="text-[10.5px] font-bold shrink-0">104%</span>
                </li>
              </ul>
            </div>
          </aside>
          {/* Kanban Pipeline Board */}
          <div className="lg:col-span-9 surface-card p-4 lg:p-5 animate-rise-in">
            <div className="flex items-center justify-between gap-2 mb-3.5">
              <div>
                <h2 className="font-display font-bold text-[15px]">Deal Pipeline Board</h2>
                <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                  Drag deals across stages · 60 active opportunities
                </p>
              </div>
              <span className="badge-soft badge-info !text-[10.5px]">31% lead → close</span>
            </div>
            <div className="flex gap-3.5 overflow-x-auto scroll-thin pb-1.5">
              {/* New */}
              <div className="shrink-0 rounded-xl p-2.5 u-width-250px_background-surface-sunken">
                <div className="flex items-center justify-between px-1 mb-2">
                  <span className="text-[11.5px] font-bold flex items-center gap-1.5">
                    <span className="size-2 rounded-full u-background-4338ca" />
                    New
                  </span>
                  <span className="text-[10.5px] font-semibold u-color-text-tertiary">12 · $184K</span>
                </div>
                <div
                  className={`space-y-2${pipelineBoard.isDropTarget("new") ? " is-drop-target" : ""}`}
                  {...pipelineBoard.getListProps("new")}
                >
                  {pipelineCards("new").map(renderPipelineCard)}
                </div>
              </div>
              {/* Qualified */}
              <div className="shrink-0 rounded-xl p-2.5 u-width-250px_background-surface-sunken">
                <div className="flex items-center justify-between px-1 mb-2">
                  <span className="text-[11.5px] font-bold flex items-center gap-1.5">
                    <span className="size-2 rounded-full u-background-color-info-500" />
                    واجد شرایط
                  </span>
                  <span className="text-[10.5px] font-semibold u-color-text-tertiary">18 · $412K</span>
                </div>
                <div
                  className={`space-y-2${pipelineBoard.isDropTarget("qualified") ? " is-drop-target" : ""}`}
                  {...pipelineBoard.getListProps("qualified")}
                >
                  {pipelineCards("qualified").map(renderPipelineCard)}
                </div>
              </div>
              {/* Proposal */}
              <div className="shrink-0 rounded-xl p-2.5 u-width-250px_background-surface-sunken">
                <div className="flex items-center justify-between px-1 mb-2">
                  <span className="text-[11.5px] font-bold flex items-center gap-1.5">
                    <span className="size-2 rounded-full u-background-color-warning-500" />
                    پیشنهاد
                  </span>
                  <span className="text-[10.5px] font-semibold u-color-text-tertiary">14 · $528K</span>
                </div>
                <div
                  className={`space-y-2${pipelineBoard.isDropTarget("proposal") ? " is-drop-target" : ""}`}
                  {...pipelineBoard.getListProps("proposal")}
                >
                  {pipelineCards("proposal").map(renderPipelineCard)}
                </div>
              </div>
              {/* Negotiation */}
              <div className="shrink-0 rounded-xl p-2.5 u-width-250px_background-surface-sunken">
                <div className="flex items-center justify-between px-1 mb-2">
                  <span className="text-[11.5px] font-bold flex items-center gap-1.5">
                    <span className="size-2 rounded-full u-background-6d28d9" />
                    Negotiation
                  </span>
                  <span className="text-[10.5px] font-semibold u-color-text-tertiary">9 · $396K</span>
                </div>
                <div
                  className={`space-y-2${pipelineBoard.isDropTarget("negotiation") ? " is-drop-target" : ""}`}
                  {...pipelineBoard.getListProps("negotiation")}
                >
                  {pipelineCards("negotiation").map(renderPipelineCard)}
                </div>
              </div>
              {/* Won */}
              <div className="shrink-0 rounded-xl p-2.5 w-[250px] bg-[color-mix(in_oklab,var(--color-success-500)_6%,var(--surface-sunken))]">
                <div className="flex items-center justify-between px-1 mb-2">
                  <span className="text-[11.5px] font-bold flex items-center gap-1.5">
                    <span className="size-2 rounded-full u-background-color-success-500" />
                    برنده
                  </span>
                  <span className="text-[10.5px] font-semibold u-color-text-tertiary">7 · $340K</span>
                </div>
                <div
                  className={`space-y-2${pipelineBoard.isDropTarget("won") ? " is-drop-target" : ""}`}
                  {...pipelineBoard.getListProps("won")}
                >
                  {pipelineCards("won").map(renderPipelineCard)}
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* ============ Revenue Analytics + Deal Sources + Regional Revenue ============ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="surface-card is-interactive p-5 lg:p-6 animate-rise-in lg:col-span-5 flex flex-col">
            <div className="flex items-center justify-between gap-2 mb-1">
              <h2 className="font-display font-bold text-[14px]">Revenue Analytics</h2>
              <span className="badge-soft badge-neutral !text-[10px]">Actual vs Forecast</span>
            </div>
            <p className="text-[11px] mb-1 u-color-text-tertiary">MRR trending 8% above plan</p>
            <div className="flex-1">
              <Chart type="line" height={240} options={revenueTrendOptions(palette)} series={revenueTrendSeries} />
            </div>
          </div>
          <div className="surface-card is-interactive p-5 animate-rise-in lg:col-span-3">
            <div className="flex items-center justify-between mb-1">
              <h2 className="font-display font-bold text-[14px]">Deal Sources</h2>
              <span className="badge-soft badge-neutral !text-[10px]">648 leads</span>
            </div>
            <p className="text-[11px] mb-1 u-color-text-tertiary">Where opportunities originate</p>
            <div className="mx-auto">
              <Chart type="donut" height={220} options={dealSourcesOptions(palette)} series={dealSourcesSeries} />
            </div>
          </div>
          <div className="surface-card is-interactive p-5 animate-rise-in lg:col-span-4">
            <div className="flex items-center justify-between mb-1">
              <h2 className="font-display font-bold text-[14px]">Revenue by Region</h2>
              <span className="badge-soft badge-neutral !text-[10px]">This quarter</span>
            </div>
            <p className="text-[11px] mb-1 u-color-text-tertiary">North America leads; APAC fastest growing</p>
            <Chart type="bar" height={240} options={regionRevenueOptions(palette)} series={regionRevenueSeries} />
          </div>
        </div>
        {/* ============ Recent Deals Table ============ */}
        <div className="surface-card is-interactive p-5 animate-rise-in">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div>
              <h2 className="font-display font-bold text-[15px]">Recent Deals</h2>
              <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                312 opportunities · saved view: "Enterprise Pipeline"
              </p>
            </div>
          </div>
          <div className="overflow-x-auto scroll-thin -mx-1">
            <table className="data-table w-full min-w-[980px]">
              <thead>
                <tr>
                  <th scope="col">Deal Name</th>
                  <th scope="col">مرحله</th>
                  <th scope="col">مقدار</th>
                  <th scope="col">Tags</th>
                  <th scope="col">مالک</th>
                  <th scope="col">Probability</th>
                  <th scope="col">وضعیت</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="font-medium">Northwind Corp · New Business</td>
                  <td>
                    <span className="badge-soft badge-success !text-[10px]">برنده</span>
                  </td>
                  <td className="u-color-text-tertiary">$96,000</td>
                  <td>
                    <span className="flex flex-wrap gap-1">
                      <span className="badge-soft badge-neutral !text-[9.5px]">لجستیک</span>
                      <span className="badge-soft badge-success !text-[9.5px]">Low Risk</span>
                    </span>
                  </td>
                  <td>
                    <span className="flex items-center gap-1.5">
                      <ImageWithBasePath
                        src="assets/img/avatar/avatar-18.jpg"
                        className="size-5 rounded-full"
                        alt="Renee Foster profile photo"
                      />
                      Renee Foster
                    </span>
                  </td>
                  <td>
                    <span className="font-semibold u-color-color-success-600">100%</span>
                  </td>
                  <td>
                    <span className="badge-soft badge-success !text-[10px]">فعال</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-medium">Vantage Retail · Expansion</td>
                  <td>
                    <span className="badge-soft badge-warning !text-[10px]">مذاکره</span>
                  </td>
                  <td className="u-color-text-tertiary">$142,500</td>
                  <td>
                    <span className="flex flex-wrap gap-1">
                      <span className="badge-soft badge-neutral !text-[9.5px]">خرده‌فروشی</span>
                      <span className="badge-soft badge-warning !text-[9.5px]">متوسط</span>
                    </span>
                  </td>
                  <td>
                    <span className="flex items-center gap-1.5">
                      <ImageWithBasePath
                        src="assets/img/avatar/avatar-12.jpg"
                        className="size-5 rounded-full"
                        alt="Marco Diaz profile photo"
                      />
                      Marco Diaz
                    </span>
                  </td>
                  <td>
                    <span className="font-semibold">68%</span>
                  </td>
                  <td>
                    <span className="badge-soft badge-success !text-[10px]">فعال</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-medium">Cascade Retail Grp · Renewal+</td>
                  <td>
                    <span className="badge-soft badge-info !text-[10px]">مذاکره</span>
                  </td>
                  <td className="u-color-text-tertiary">$210,000</td>
                  <td>
                    <span className="flex flex-wrap gap-1">
                      <span className="badge-soft badge-neutral !text-[9.5px]">خرده‌فروشی</span>
                      <span className="badge-soft badge-danger !text-[9.5px]">اولویت بالا</span>
                    </span>
                  </td>
                  <td>
                    <span className="flex items-center gap-1.5">
                      <ImageWithBasePath
                        src="assets/img/avatar/avatar-15.jpg"
                        className="size-5 rounded-full"
                        alt="Renee Foster profile photo"
                      />
                      Renee Foster
                    </span>
                  </td>
                  <td>
                    <span className="font-semibold u-color-color-success-600">92%</span>
                  </td>
                  <td>
                    <span className="badge-soft badge-success !text-[10px]">فعال</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-medium">Solace Health · New Business</td>
                  <td>
                    <span className="badge-soft badge-info !text-[10px]">واجد شرایط</span>
                  </td>
                  <td className="u-color-text-tertiary">$18,400</td>
                  <td>
                    <span className="flex flex-wrap gap-1">
                      <span className="badge-soft badge-neutral !text-[9.5px]">Healthcare</span>
                      <span className="badge-soft badge-warning !text-[9.5px]">در معرض خطر</span>
                    </span>
                  </td>
                  <td>
                    <span className="flex items-center gap-1.5">
                      <ImageWithBasePath
                        src="assets/img/avatar/avatar-15.jpg"
                        className="size-5 rounded-full"
                        alt="Priya Sharma profile photo"
                      />
                      Priya Sharma
                    </span>
                  </td>
                  <td>
                    <span className="font-semibold u-color-color-warning-600-var-color-warning-500">54%</span>
                  </td>
                  <td>
                    <span className="badge-soft badge-warning !text-[10px]">رصد</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-medium">Orbit Logistics · Renewal</td>
                  <td>
                    <span className="badge-soft badge-danger !text-[10px]">مذاکره</span>
                  </td>
                  <td className="u-color-text-tertiary">$27,800</td>
                  <td>
                    <span className="flex flex-wrap gap-1">
                      <span className="badge-soft badge-neutral !text-[9.5px]">Transportation</span>
                      <span className="badge-soft badge-danger !text-[9.5px]">در معرض خطر</span>
                    </span>
                  </td>
                  <td>
                    <span className="flex items-center gap-1.5">
                      <ImageWithBasePath
                        src="assets/img/avatar/avatar-25.jpg"
                        className="size-5 rounded-full"
                        alt="Nora Whitfield profile photo"
                      />
                      Nora Whitfield
                    </span>
                  </td>
                  <td>
                    <span className="font-semibold u-color-color-danger-600">22%</span>
                  </td>
                  <td>
                    <span className="badge-soft badge-danger !text-[10px]">در معرض خطر</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-medium">BrightPath Inc · New Business</td>
                  <td>
                    <span className="badge-soft badge-success !text-[10px]">برنده</span>
                  </td>
                  <td className="u-color-text-tertiary">$27,800</td>
                  <td>
                    <span className="flex flex-wrap gap-1">
                      <span className="badge-soft badge-neutral !text-[9.5px]">آموزش</span>
                    </span>
                  </td>
                  <td>
                    <span className="flex items-center gap-1.5">
                      <ImageWithBasePath
                        src="assets/img/avatar/avatar-07.jpg"
                        className="size-5 rounded-full"
                        alt="Carlos Mendez profile photo"
                      />
                      Carlos Mendez
                    </span>
                  </td>
                  <td>
                    <span className="font-semibold u-color-color-success-600">100%</span>
                  </td>
                  <td>
                    <span className="badge-soft badge-success !text-[10px]">فعال</span>
                  </td>
                </tr>
                <tr>
                  <td className="font-medium">Meridian Labs · New Business</td>
                  <td>
                    <span className="badge-soft badge-info !text-[10px]">واجد شرایط</span>
                  </td>
                  <td className="u-color-text-tertiary">$54,200</td>
                  <td>
                    <span className="flex flex-wrap gap-1">
                      <span className="badge-soft badge-neutral !text-[9.5px]">Biotech</span>
                      <span className="badge-soft badge-info !text-[9.5px]">Watching</span>
                    </span>
                  </td>
                  <td>
                    <span className="flex items-center gap-1.5">
                      <ImageWithBasePath
                        src="assets/img/avatar/avatar-21.jpg"
                        className="size-5 rounded-full"
                        alt="Marco Diaz profile photo"
                      />
                      Marco Diaz
                    </span>
                  </td>
                  <td>
                    <span className="font-semibold u-color-color-warning-600-var-color-warning-500">61%</span>
                  </td>
                  <td>
                    <span className="badge-soft badge-warning !text-[10px]">رصد</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </main>
      <CrmDashboardModal deal={selectedDeal} onDealClose={() => setSelectedDeal(null)} />
    </>
  );
};

export default CrmDashboard;
