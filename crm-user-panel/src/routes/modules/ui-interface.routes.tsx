import type { RouteItem } from "../../core/data/interface";
import { all_routes } from "../all_routes";
import { lazyRoute } from "../lazyRoute";

const route = all_routes;

export const uiInterfaceRoutes: RouteItem[] = [
  {
    id: "21",
    path: route.uiAlerts,
    name: "UiAlerts",
    element: lazyRoute(
      () => import("../../views/ui-interface/base-ui/uiAlerts"),
      "blank",
    ),
    meta_title: "Alerts",
  },
  {
    id: "22",
    path: route.uiAccordion,
    name: "UiAccordion",
    element: lazyRoute(
      () => import("../../views/ui-interface/base-ui/uiAccordion"),
      "blank",
    ),
    meta_title: "Accordion",
  },
  {
    id: "23",
    path: route.uiAvatar,
    name: "UiAvatar",
    element: lazyRoute(
      () => import("../../views/ui-interface/base-ui/uiAvatar"),
      "blank",
    ),
    meta_title: "Avatar",
  },
  {
    id: "24",
    path: route.uiBadges,
    name: "UiBadges",
    element: lazyRoute(
      () => import("../../views/ui-interface/base-ui/uiBadges"),
      "blank",
    ),
    meta_title: "Badge",
  },
  {
    id: "25",
    path: route.uiButtons,
    name: "UiButtons",
    element: lazyRoute(
      () => import("../../views/ui-interface/base-ui/uiButtons"),
      "blank",
    ),
    meta_title: "Buttons",
  },
  {
    id: "26",
    path: route.uiButtonsGroup,
    name: "UiButtonsGroup",
    element: lazyRoute(
      () => import("../../views/ui-interface/base-ui/uiButtonsGroup"),
      "blank",
    ),
    meta_title: "Buttons Group",
  },
  {
    id: "27",
    path: route.uiBreadcrumb,
    name: "UiBreadcrumb",
    element: lazyRoute(
      () => import("../../views/ui-interface/base-ui/uiBreadcrumb"),
      "blank",
    ),
    meta_title: "Breadcrumb",
  },
  {
    id: "28",
    path: route.uiCards,
    name: "UiCards",
    element: lazyRoute(
      () => import("../../views/ui-interface/base-ui/uiCards"),
      "blank",
    ),
    meta_title: "Cards",
  },
  {
    id: "29",
    path: route.uiColors,
    name: "UiColors",
    element: lazyRoute(
      () => import("../../views/ui-interface/base-ui/uiColors"),
      "blank",
    ),
    meta_title: "Colors",
  },
  {
    id: "30",
    path: route.uiCollapse,
    name: "UiCollapse",
    element: lazyRoute(
      () => import("../../views/ui-interface/base-ui/uiCollapse"),
      "blank",
    ),
    meta_title: "Collapse",
  },
  {
    id: "31",
    path: route.uiDropdowns,
    name: "UiDropdowns",
    element: lazyRoute(
      () => import("../../views/ui-interface/base-ui/uiDropdowns"),
      "blank",
    ),
    meta_title: "Dropdowns",
  },
  {
    id: "32",
    path: route.uiGrid,
    name: "UiGrid",
    element: lazyRoute(
      () => import("../../views/ui-interface/base-ui/uiGrid"),
      "blank",
    ),
    meta_title: "Grid",
  },
  {
    id: "33",
    path: route.uiImages,
    name: "UiImages",
    element: lazyRoute(
      () => import("../../views/ui-interface/base-ui/uiImages"),
      "blank",
    ),
    meta_title: "Image",
  },
  {
    id: "34",
    path: route.uiModals,
    name: "UiModals",
    element: lazyRoute(
      () => import("../../views/ui-interface/base-ui/uiModals"),
      "blank",
    ),
    meta_title: "Modals",
  },
  {
    id: "35",
    path: route.uiOffcanvas,
    name: "UiOffcanvas",
    element: lazyRoute(
      () => import("../../views/ui-interface/base-ui/uiOffcanvas"),
      "blank",
    ),
    meta_title: "Offcanvas",
  },
  {
    id: "36",
    path: route.uiPagination,
    name: "UiPagination",
    element: lazyRoute(
      () => import("../../views/ui-interface/base-ui/uiPagination"),
      "blank",
    ),
    meta_title: "Pagination",
  },
  {
    id: "37",
    path: route.uiPopovers,
    name: "UiPopovers",
    element: lazyRoute(
      () => import("../../views/ui-interface/base-ui/uiPopovers"),
      "blank",
    ),
    meta_title: "Popovers",
  },
  {
    id: "38",
    path: route.uiProgress,
    name: "UiProgress",
    element: lazyRoute(
      () => import("../../views/ui-interface/base-ui/uiProgress"),
      "blank",
    ),
    meta_title: "Progress",
  },
  {
    id: "39",
    path: route.uiNavTabs,
    name: "UiNavTabs",
    element: lazyRoute(
      () => import("../../views/ui-interface/base-ui/uiNavTabs"),
      "blank",
    ),
    meta_title: "Nav Tabs",
  },
  {
    id: "40",
    path: route.uiTypography,
    name: "UiTypography",
    element: lazyRoute(
      () => import("../../views/ui-interface/base-ui/uiTypography"),
      "blank",
    ),
    meta_title: "Typography",
  },
  {
    id: "41",
    path: route.uiDragula,
    name: "UiDragula",
    element: lazyRoute(
      () => import("../../views/ui-interface/advanced-ui/uiDragula"),
      "blank",
    ),
    meta_title: "Dragula",
  },
  {
    id: "42",
    path: route.uiClipboard,
    name: "UiClipboard",
    element: lazyRoute(
      () => import("../../views/ui-interface/advanced-ui/uiClipboard"),
      "blank",
    ),
    meta_title: "Clipboard",
  },
  {
    id: "43",
    path: route.uiRangeslider,
    name: "UiRangeslider",
    element: lazyRoute(
      () => import("../../views/ui-interface/advanced-ui/uiRangeslider"),
      "blank",
    ),
    meta_title: "Range Slider",
  },
  {
    id: "44",
    path: route.uiLightbox,
    name: "UiLightbox",
    element: lazyRoute(
      () => import("../../views/ui-interface/advanced-ui/uiLightbox"),
      "blank",
    ),
    meta_title: "Lightbox",
  },
  {
    id: "45",
    path: route.formElements,
    name: "FormElements",
    element: lazyRoute(
      () => import("../../views/ui-interface/forms/formElements"),
      "blank",
    ),
    meta_title: "Form Elements",
  },
  {
    id: "46",
    path: route.formSelect2,
    name: "FormSelect2",
    element: lazyRoute(
      () => import("../../views/ui-interface/forms/formSelect2"),
      "blank",
    ),
    meta_title: "Form Select",
  },
  {
    id: "47",
    path: route.formPickers,
    name: "FormPickers",
    element: lazyRoute(
      () => import("../../views/ui-interface/forms/formPickers"),
      "blank",
    ),
    meta_title: "Form Pickers",
  },
  {
    id: "48",
    path: route.tablesBasic,
    name: "TablesBasic",
    element: lazyRoute(
      () => import("../../views/ui-interface/tables/tablesBasic"),
      "blank",
    ),
    meta_title: "Basic Tables",
  },
  {
    id: "49",
    path: route.dataTables,
    name: "DataTables",
    element: lazyRoute(
      () => import("../../views/ui-interface/tables/dataTables"),
      "blank",
    ),
    meta_title: "Data Tables",
  },
  {
    id: "50",
    path: route.chartApex,
    name: "ChartApex",
    element: lazyRoute(
      () => import("../../views/ui-interface/charts/chartApex"),
      "blank",
    ),
    meta_title: "Chart Apex",
  },
  {
    id: "51",
    path: route.chartJs,
    name: "ChartJs",
    element: lazyRoute(
      () => import("../../views/ui-interface/charts/chartJs"),
      "blank",
    ),
    meta_title: "Chart JS",
  },
  {
    id: "52",
    path: route.iconFontawesome,
    name: "IconFontawesome",
    element: lazyRoute(
      () => import("../../views/ui-interface/icons/iconFontawesome"),
      "blank",
    ),
    meta_title: "Fontawesome Icon",
  },
  {
    id: "53",
    path: route.iconLucide,
    name: "IconLucide",
    element: lazyRoute(
      () => import("../../views/ui-interface/icons/iconLucide"),
      "blank",
    ),
    meta_title: "Lucide Icon",
  },
  {
    id: "54",
    path: route.iconPhosphor,
    name: "IconPhosphor",
    element: lazyRoute(
      () => import("../../views/ui-interface/icons/iconPhosphor"),
      "blank",
    ),
    meta_title: "Phosphor Icon",
  },
];
