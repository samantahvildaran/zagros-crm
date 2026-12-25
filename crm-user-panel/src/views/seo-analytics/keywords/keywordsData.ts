export type Keyword = {
  name: string;
  domain: string;
  rank: number;
  // The "Change" cell: its colour class, arrow and value.
  change: string;
  changeClass: string;
  changeIcon: string;
  volume: string;
  difficulty: number;
  // The difficulty bar's width + colour utility class.
  barClass: string;
};

export const KEYWORDS: Keyword[] = [
  {
    name: "admin dashboard template",
    domain: "dreamsadmin.com",
    rank: 3,
    change: "+4",
    changeClass: "u-color-color-success-600",
    changeIcon: "icon-trending-up",
    volume: "8,400/mo",
    difficulty: 62,
    barClass: "u-width-62_background-color-warning-500",
  },
  {
    name: "react tailwind template",
    domain: "dreamsadmin.com",
    rank: 11,
    change: "-2",
    changeClass: "u-color-color-danger-600",
    changeIcon: "icon-trending-down",
    volume: "5,100/mo",
    difficulty: 78,
    barClass: "w-[78%] bg-[var(--color-danger-500)]",
  },
  {
    name: "erp software for hospitals",
    domain: "dreamserp.com",
    rank: 6,
    change: "0",
    changeClass: "u-color-text-tertiary",
    changeIcon: "icon-minus",
    volume: "2,900/mo",
    difficulty: 41,
    barClass: "w-[41%] bg-[var(--color-success-500)]",
  },
  {
    name: "free crm software",
    domain: "dreamserp.com",
    rank: 2,
    change: "+6",
    changeClass: "u-color-color-success-600",
    changeIcon: "icon-trending-up",
    volume: "12,300/mo",
    difficulty: 85,
    barClass: "w-[85%] bg-[var(--color-danger-500)]",
  },
  {
    name: "bootstrap admin template",
    domain: "dreamsadmin.com",
    rank: 18,
    change: "-5",
    changeClass: "u-color-color-danger-600",
    changeIcon: "icon-trending-down",
    volume: "3,600/mo",
    difficulty: 55,
    barClass: "u-width-55_background-color-warning-500",
  },
  {
    name: "hospital management system",
    domain: "dreamserp.com",
    rank: 4,
    change: "+9",
    changeClass: "u-color-color-success-600",
    changeIcon: "icon-trending-up",
    volume: "6,700/mo",
    difficulty: 48,
    barClass: "u-width-48_background-color-success-500",
  },
  {
    name: "vue js dashboard ui kit",
    domain: "dreamsadmin.com",
    rank: 9,
    change: "0",
    changeClass: "u-color-text-tertiary",
    changeIcon: "icon-minus",
    volume: "4,200/mo",
    difficulty: 63,
    barClass: "w-[63%] bg-[var(--color-warning-500)]",
  },
  {
    name: "patient portal software",
    domain: "dreamserp.com",
    rank: 14,
    change: "+3",
    changeClass: "u-color-color-success-600",
    changeIcon: "icon-trending-up",
    volume: "1,900/mo",
    difficulty: 37,
    barClass: "w-[37%] bg-[var(--color-success-500)]",
  },
  {
    name: "angular admin panel",
    domain: "dreamsadmin.com",
    rank: 7,
    change: "-1",
    changeClass: "u-color-color-danger-600",
    changeIcon: "icon-trending-down",
    volume: "5,800/mo",
    difficulty: 70,
    barClass: "u-width-70_background-color-warning-500",
  },
  {
    name: "clinic appointment booking app",
    domain: "dreamserp.com",
    rank: 21,
    change: "+12",
    changeClass: "u-color-color-success-600",
    changeIcon: "icon-trending-up",
    volume: "2,400/mo",
    difficulty: 29,
    barClass: "w-[29%] bg-[var(--color-success-500)]",
  },
];

export type KeywordCard = {
  name: string;
  domain: string;
  rank: string;
  tier: string;
  tierLabel: string;
  trendClass: string;
  trendIcon: string;
  trendText: string;
  // The card's inline sparkline.
  points: string;
  stroke: string;
};

export const KEYWORD_CARDS: KeywordCard[] = [
  {
    name: "admin dashboard template",
    domain: "dreamsadmin.com",
    rank: "3",
    tier: "badge-success",
    tierLabel: "Top 3",
    trendClass: "u-color-color-success-600",
    trendIcon: "icon-trending-up",
    trendText: "+4 this week",
    points: "0,20 12,18 24,22 36,14 48,10 60,6 70,4",
    stroke: "color-success-500",
  },
  {
    name: "react tailwind template",
    domain: "dreamsadmin.com",
    rank: "11",
    tier: "badge-warning",
    tierLabel: "Top 20",
    trendClass: "u-color-color-danger-600",
    trendIcon: "icon-trending-down",
    trendText: "-2 this week",
    points: "0,6 12,10 24,8 36,14 48,18 60,20 70,24",
    stroke: "color-danger-500",
  },
  {
    name: "erp software for hospitals",
    domain: "dreamserp.com",
    rank: "6",
    tier: "badge-success",
    tierLabel: "Top 10",
    trendClass: "u-color-text-tertiary",
    trendIcon: "icon-minus",
    trendText: "No change",
    points: "0,14 12,14 24,15 36,13 48,14 60,14 70,14",
    stroke: "text-tertiary",
  },
  {
    name: "crypto portfolio tracker ui",
    domain: "dreamsadmin.com",
    rank: "28",
    tier: "badge-danger",
    tierLabel: "Page 3",
    trendClass: "u-color-color-danger-600",
    trendIcon: "icon-trending-down",
    trendText: "-9 this week",
    points: "0,4 12,8 24,10 36,16 48,20 60,24 70,26",
    stroke: "color-danger-500",
  },
  {
    name: "hotel booking dashboard ui kit",
    domain: "dreamsadmin.com",
    rank: "4",
    tier: "badge-success",
    tierLabel: "Top 5",
    trendClass: "u-color-color-success-600",
    trendIcon: "icon-trending-up",
    trendText: "+1 this week",
    points: "0,10 12,10 24,8 36,9 48,6 60,5 70,4",
    stroke: "color-success-500",
  },
  {
    name: "school management system demo",
    domain: "dreamserp.com",
    rank: "13",
    tier: "badge-warning",
    tierLabel: "Top 15",
    trendClass: "u-color-color-success-600",
    trendIcon: "icon-trending-up",
    trendText: "+2 this week",
    points: "0,20 12,18 24,20 36,16 48,14 60,10 70,8",
    stroke: "color-success-500",
  },
  {
    name: "free crm software",
    domain: "dreamserp.com",
    rank: "2",
    tier: "badge-success",
    tierLabel: "Top 3",
    trendClass: "u-color-color-success-600",
    trendIcon: "icon-trending-up",
    trendText: "+6 this week",
    points: "0,22 12,18 24,16 36,12 48,8 60,6 70,4",
    stroke: "color-success-500",
  },
  {
    name: "bootstrap admin template",
    domain: "dreamsadmin.com",
    rank: "18",
    tier: "badge-warning",
    tierLabel: "Top 20",
    trendClass: "u-color-color-danger-600",
    trendIcon: "icon-trending-down",
    trendText: "-5 this week",
    points: "0,6 12,10 24,12 36,16 48,18 60,22 70,24",
    stroke: "color-danger-500",
  },
  {
    name: "hospital management system",
    domain: "dreamserp.com",
    rank: "4",
    tier: "badge-success",
    tierLabel: "Top 5",
    trendClass: "u-color-color-success-600",
    trendIcon: "icon-trending-up",
    trendText: "+9 this week",
    points: "0,24 12,20 24,16 36,12 48,10 60,6 70,4",
    stroke: "color-success-500",
  },
  {
    name: "vue js dashboard ui kit",
    domain: "dreamsadmin.com",
    rank: "9",
    tier: "badge-warning",
    tierLabel: "Top 10",
    trendClass: "u-color-text-tertiary",
    trendIcon: "icon-minus",
    trendText: "No change",
    points: "0,14 12,15 24,13 36,14 48,15 60,14 70,14",
    stroke: "text-tertiary",
  },
  {
    name: "patient portal software",
    domain: "dreamserp.com",
    rank: "14",
    tier: "badge-warning",
    tierLabel: "Top 15",
    trendClass: "u-color-color-success-600",
    trendIcon: "icon-trending-up",
    trendText: "+3 this week",
    points: "0,20 12,19 24,17 36,15 48,13 60,11 70,10",
    stroke: "color-success-500",
  },
  {
    name: "angular admin panel",
    domain: "dreamsadmin.com",
    rank: "7",
    tier: "badge-warning",
    tierLabel: "Top 10",
    trendClass: "u-color-color-danger-600",
    trendIcon: "icon-trending-down",
    trendText: "-1 this week",
    points: "0,8 12,10 24,9 36,12 48,14 60,15 70,16",
    stroke: "color-danger-500",
  },
];

export const KEYWORD_DOMAINS = ["dreamsadmin.com", "dreamserp.com"];
export const SEARCH_ENGINES = ["Google", "Bing"];
export const DIFFICULTY_BANDS = [
  "Any",
  "Easy (0-40)",
  "Medium (41-70)",
  "Hard (71-100)",
];

// Which band a difficulty score falls in.
export const bandOf = (difficulty: number) => {
  if (difficulty <= 40) return "Easy (0-40)";
  return difficulty <= 70 ? "Medium (41-70)" : "Hard (71-100)";
};

export type KeywordFilters = {
  rankMin: string;
  rankMax: string;
  difficulty: string;
};

export const EMPTY_KEYWORD_FILTERS: KeywordFilters = {
  rankMin: "",
  rankMax: "",
  difficulty: "Any",
};
