import type { RouteItem } from "../../core/data/interface";
import { all_routes } from "../all_routes";
import { lazyRoute } from "../lazyRoute";

const route = all_routes;

export const seoAnalyticsRoutes: RouteItem[] = [
  {
    id: "309",
    path: route.keywordsList,
    name: "KeywordsList",
    element: lazyRoute(
      () => import("../../views/seo-analytics/keywords/keywordsList"),
      "blank",
    ),
    meta_title: "Keyword Rankings",
  },
  {
    id: "310",
    path: route.keywordsGrid,
    name: "KeywordsGrid",
    element: lazyRoute(
      () => import("../../views/seo-analytics/keywords/keywordsGrid"),
      "blank",
    ),
    meta_title: "Keyword Rankings",
  },
  {
    id: "311",
    path: route.keywordAdd,
    name: "KeywordAdd",
    element: lazyRoute(
      () => import("../../views/seo-analytics/keywords/keywordAdd"),
      "blank",
    ),
    meta_title: "Add Keyword",
  },
  {
    id: "312",
    path: route.keywordEdit,
    name: "KeywordEdit",
    element: lazyRoute(
      () => import("../../views/seo-analytics/keywords/keywordEdit"),
      "blank",
    ),
    meta_title: "Edit Keyword",
  },
  {
    id: "313",
    path: route.keywordDetails,
    name: "KeywordDetails",
    element: lazyRoute(
      () => import("../../views/seo-analytics/keywords/keywordDetails"),
      "blank",
    ),
    meta_title: "Keyword Details",
  },
  {
    id: "314",
    path: route.keywordRankingHistory,
    name: "KeywordRankingHistory",
    element: lazyRoute(
      () => import("../../views/seo-analytics/keywords/keywordRankingHistory"),
      "blank",
    ),
    meta_title: "Ranking History",
  },
  {
    id: "315",
    path: route.competitorKeywords,
    name: "CompetitorKeywords",
    element: lazyRoute(
      () => import("../../views/seo-analytics/keywords/competitorKeywords"),
      "blank",
    ),
    meta_title: "Competitor Keywords",
  },
  {
    id: "316",
    path: route.backlinksList,
    name: "BacklinksList",
    element: lazyRoute(
      () => import("../../views/seo-analytics/backlinks/backlinksList"),
      "blank",
    ),
    meta_title: "Backlinks",
  },
  {
    id: "317",
    path: route.backlinksGrid,
    name: "BacklinksGrid",
    element: lazyRoute(
      () => import("../../views/seo-analytics/backlinks/backlinksGrid"),
      "blank",
    ),
    meta_title: "Backlinks",
  },
  {
    id: "318",
    path: route.backlinkAdd,
    name: "BacklinkAdd",
    element: lazyRoute(
      () => import("../../views/seo-analytics/backlinks/backlinkAdd"),
      "blank",
    ),
    meta_title: "Add Backlink",
  },
  {
    id: "319",
    path: route.backlinkEdit,
    name: "BacklinkEdit",
    element: lazyRoute(
      () => import("../../views/seo-analytics/backlinks/backlinkEdit"),
      "blank",
    ),
    meta_title: "Edit Backlink",
  },
  {
    id: "320",
    path: route.backlinkDetails,
    name: "BacklinkDetails",
    element: lazyRoute(
      () => import("../../views/seo-analytics/backlinks/backlinkDetails"),
      "blank",
    ),
    meta_title: "Backlink Details",
  },
  {
    id: "321",
    path: route.referringDomains,
    name: "ReferringDomains",
    element: lazyRoute(
      () => import("../../views/seo-analytics/backlinks/referringDomains"),
      "blank",
    ),
    meta_title: "Referring Domains",
  },
  {
    id: "322",
    path: route.anchorTextReport,
    name: "AnchorTextReport",
    element: lazyRoute(
      () => import("../../views/seo-analytics/backlinks/anchorTextReport"),
      "blank",
    ),
    meta_title: "Anchor Text Report",
  },
  {
    id: "323",
    path: route.siteAuditsList,
    name: "SiteAuditsList",
    element: lazyRoute(
      () => import("../../views/seo-analytics/site-audit/siteAuditsList"),
      "blank",
    ),
    meta_title: "Site Audit",
  },
  {
    id: "324",
    path: route.runAudit,
    name: "RunAudit",
    element: lazyRoute(
      () => import("../../views/seo-analytics/site-audit/runAudit"),
      "blank",
    ),
    meta_title: "Run New Audit",
  },
  {
    id: "325",
    path: route.trafficOverview,
    name: "TrafficOverview",
    element: lazyRoute(
      () => import("../../views/seo-analytics/traffic/trafficOverview"),
      "blank",
    ),
    meta_title: "Traffic Overview",
  },
  {
    id: "326",
    path: route.trafficSources,
    name: "TrafficSources",
    element: lazyRoute(
      () => import("../../views/seo-analytics/traffic/trafficSources"),
      "blank",
    ),
    meta_title: "Traffic Sources",
  },
  {
    id: "327",
    path: route.trafficSegmentEdit,
    name: "TrafficSegmentEdit",
    element: lazyRoute(
      () => import("../../views/seo-analytics/traffic/trafficSegmentEdit"),
      "blank",
    ),
    meta_title: "Edit Audience Segment",
  },
  {
    id: "328",
    path: route.audienceDetails,
    name: "AudienceDetails",
    element: lazyRoute(
      () => import("../../views/seo-analytics/traffic/audienceDetails"),
      "blank",
    ),
    meta_title: "Audience Details",
  },
];
