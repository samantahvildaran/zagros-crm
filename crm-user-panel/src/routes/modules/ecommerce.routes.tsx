import type { RouteItem } from "../../core/data/interface";
import { all_routes } from "../all_routes";
import { lazyRoute } from "../lazyRoute";

const route = all_routes;

export const ecommerceRoutes: RouteItem[] = [
  {
    id: "71",
    path: route.storefront,
    name: "Storefront",
    element: lazyRoute(
      () => import("../../views/ecommerce/storefront/storefront"),
      "blank",
    ),
    meta_title: "Storefront",
  },
  {
    id: "72",
    path: route.productsList,
    name: "ProductsList",
    element: lazyRoute(
      () => import("../../views/ecommerce/products/productsList"),
      "blank",
    ),
    meta_title: "Products",
  },
  {
    id: "73",
    path: route.productsGrid,
    name: "ProductsGrid",
    element: lazyRoute(
      () => import("../../views/ecommerce/products/productsGrid"),
      "blank",
    ),
    meta_title: "Products",
  },
  {
    id: "74",
    path: route.productDetails,
    name: "ProductDetails",
    element: lazyRoute(
      () => import("../../views/ecommerce/products/productDetails"),
      "blank",
    ),
    meta_title: "Product Details",
  },
  {
    id: "75",
    path: route.productAdd,
    name: "ProductAdd",
    element: lazyRoute(
      () => import("../../views/ecommerce/products/productAdd"),
      "blank",
    ),
    meta_title: "Add Product",
  },
  {
    id: "76",
    path: route.orders,
    name: "Orders",
    element: lazyRoute(
      () => import("../../views/ecommerce/orders/orders"),
      "blank",
    ),
    meta_title: "Orders",
  },
  {
    id: "77",
    path: route.orderView,
    name: "OrderView",
    element: lazyRoute(
      () => import("../../views/ecommerce/orders/orderView"),
      "blank",
    ),
    meta_title: "Order #ORD-20481",
  },
  {
    id: "78",
    path: route.orderAdd,
    name: "OrderAdd",
    element: lazyRoute(
      () => import("../../views/ecommerce/orders/orderAdd"),
      "blank",
    ),
    meta_title: "Create Order",
  },
  {
    id: "79",
    path: route.categories,
    name: "Categories",
    element: lazyRoute(
      () => import("../../views/ecommerce/categories/categories"),
      "blank",
    ),
    meta_title: "Categories",
  },
  {
    id: "80",
    path: route.categoryDetails,
    name: "CategoryDetails",
    element: lazyRoute(
      () => import("../../views/ecommerce/categories/categoryDetails"),
      "blank",
    ),
    meta_title: "Category Details",
  },
  {
    id: "81",
    path: route.addCategories,
    name: "AddCategories",
    element: lazyRoute(
      () => import("../../views/ecommerce/categories/addCategories"),
      "blank",
    ),
    meta_title: "Add Category",
  },
  {
    id: "82",
    path: route.reviews,
    name: "Reviews",
    element: lazyRoute(
      () => import("../../views/ecommerce/reviews/reviews"),
      "blank",
    ),
    meta_title: "Reviews",
  },
  {
    id: "406",
    path: route.notificationSettings,
    name: "NotificationSettings",
    element: lazyRoute(
      () => import("../../views/ecommerce/storefront/notificationSettings"),
      "blank",
    ),
    meta_title: "Notification Settings",
  },
  {
    id: "436",
    path: route.bannersHeroSliders,
    name: "BannersHeroSliders",
    element: lazyRoute(
      () => import("../../views/ecommerce/storefront/bannersHeroSliders"),
      "blank",
    ),
    meta_title: "Banners & Hero Sliders",
  },
  {
    id: "437",
    path: route.bannerSlideAdd,
    name: "BannerSlideAdd",
    element: lazyRoute(
      () => import("../../views/ecommerce/storefront/bannerSlideAdd"),
      "blank",
    ),
    meta_title: "Add Slide",
  },
  {
    id: "438",
    path: route.domainSettings,
    name: "DomainSettings",
    element: lazyRoute(
      () => import("../../views/ecommerce/storefront/domainSettings"),
      "blank",
    ),
    meta_title: "Domain Settings",
  },
  {
    id: "439",
    path: route.domainAdd,
    name: "DomainAdd",
    element: lazyRoute(
      () => import("../../views/ecommerce/storefront/domainAdd"),
      "blank",
    ),
    meta_title: "Add Domain",
  },
  {
    id: "440",
    path: route.shippingZones,
    name: "ShippingZones",
    element: lazyRoute(
      () => import("../../views/ecommerce/storefront/shippingZones"),
      "blank",
    ),
    meta_title: "Shipping Zones",
  },
  {
    id: "441",
    path: route.shippingZoneAdd,
    name: "ShippingZoneAdd",
    element: lazyRoute(
      () => import("../../views/ecommerce/storefront/shippingZoneAdd"),
      "blank",
    ),
    meta_title: "Add Shipping Zone",
  },
  {
    id: "442",
    path: route.storeCurrencies,
    name: "StoreCurrencies",
    element: lazyRoute(
      () => import("../../views/ecommerce/storefront/storeCurrencies"),
      "blank",
    ),
    meta_title: "Currencies",
  },
  {
    id: "443",
    path: route.currencyAdd,
    name: "CurrencyAdd",
    element: lazyRoute(
      () => import("../../views/ecommerce/storefront/currencyAdd"),
      "blank",
    ),
    meta_title: "Add Currency",
  },
  {
    id: "444",
    path: route.storeLanguages,
    name: "StoreLanguages",
    element: lazyRoute(
      () => import("../../views/ecommerce/storefront/storeLanguages"),
      "blank",
    ),
    meta_title: "Store Languages",
  },
  {
    id: "445",
    path: route.languageAdd,
    name: "LanguageAdd",
    element: lazyRoute(
      () => import("../../views/ecommerce/storefront/languageAdd"),
      "blank",
    ),
    meta_title: "Add Language",
  },
  {
    id: "446",
    path: route.storefrontLandingPages,
    name: "StorefrontLandingPages",
    element: lazyRoute(
      () => import("../../views/ecommerce/storefront/storefrontLandingPages"),
      "blank",
    ),
    meta_title: "Landing Pages",
  },
  {
    id: "447",
    path: route.landingPageAdd,
    name: "LandingPageAdd",
    element: lazyRoute(
      () => import("../../views/ecommerce/storefront/landingPageAdd"),
      "blank",
    ),
    meta_title: "New Landing Page",
  },
  {
    id: "448",
    path: route.taxSettings,
    name: "TaxSettings",
    element: lazyRoute(
      () => import("../../views/ecommerce/storefront/taxSettings"),
      "blank",
    ),
    meta_title: "Tax Settings",
  },
  {
    id: "449",
    path: route.taxRegionAdd,
    name: "TaxRegionAdd",
    element: lazyRoute(
      () => import("../../views/ecommerce/storefront/taxRegionAdd"),
      "blank",
    ),
    meta_title: "Add Tax Region",
  },
  {
    id: "450",
    path: route.themeCustomizer,
    name: "ThemeCustomizer",
    element: lazyRoute(
      () => import("../../views/ecommerce/storefront/themeCustomizer"),
      "blank",
    ),
    meta_title: "Theme Customizer",
  },
  {
    id: "451",
    path: route.productExplorer,
    name: "ProductExplorer",
    element: lazyRoute(
      () => import("../../views/ecommerce/products/productExplorer"),
      "blank",
    ),
    meta_title: "Product Explorer",
  },
  {
    id: "452",
    path: route.productList,
    name: "ProductList",
    element: lazyRoute(
      () => import("../../views/ecommerce/products/productList"),
      "blank",
    ),
    meta_title: "Product List",
  },
  {
    id: "453",
    path: route.productGrid,
    name: "ProductGrid",
    element: lazyRoute(
      () => import("../../views/ecommerce/products/productGrid"),
      "blank",
    ),
    meta_title: "Product Grid",
  },
  {
    id: "454",
    path: route.productCategories,
    name: "ProductCategories",
    element: lazyRoute(
      () => import("../../views/ecommerce/products/productCategories"),
      "blank",
    ),
    meta_title: "Categories",
  },
  {
    id: "455",
    path: route.productBrands,
    name: "ProductBrands",
    element: lazyRoute(
      () => import("../../views/ecommerce/products/productBrands"),
      "blank",
    ),
    meta_title: "Brands",
  },
  {
    id: "456",
    path: route.brandAdd,
    name: "BrandAdd",
    element: lazyRoute(
      () => import("../../views/ecommerce/products/brandAdd"),
      "blank",
    ),
    meta_title: "Add Brand",
  },
  {
    id: "457",
    path: route.productCollections,
    name: "ProductCollections",
    element: lazyRoute(
      () => import("../../views/ecommerce/products/productCollections"),
      "blank",
    ),
    meta_title: "Collections",
  },
  {
    id: "458",
    path: route.collectionAdd,
    name: "CollectionAdd",
    element: lazyRoute(
      () => import("../../views/ecommerce/products/collectionAdd"),
      "blank",
    ),
    meta_title: "Create Collection",
  },
  {
    id: "459",
    path: route.productMediaLibrary,
    name: "ProductMediaLibrary",
    element: lazyRoute(
      () => import("../../views/ecommerce/products/productMediaLibrary"),
      "blank",
    ),
    meta_title: "Media Library",
  },
  {
    id: "460",
    path: route.orderWorkspace,
    name: "OrderWorkspace",
    element: lazyRoute(
      () => import("../../views/ecommerce/orders/orderWorkspace"),
      "blank",
    ),
    meta_title: "Order Workspace",
  },
];
