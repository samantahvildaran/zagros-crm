import type { FilterDrawerConfig } from "../../../components/filter-drawer/useFilterDrawer";

export const PRODUCT_LIST_FILTERS = {
  checks: {
    Status: {
      options: ["Active", "Low Stock", "Out of Stock", "Draft"],
      initial: ["Active", "Low Stock"],
    },
  },
  selects: {
    category: {
      options: [
        "All Categories",
        "Electronics",
        "Accessories",
        "Home & Kitchen",
        "Furniture",
        "Apparel",
        "Sports & Fitness",
      ],
    },
  },
} satisfies FilterDrawerConfig;

export const PRICE_BOUNDS = { min: 0, max: 300 };
