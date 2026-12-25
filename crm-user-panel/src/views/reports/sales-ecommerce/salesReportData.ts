export interface ProductSale {
  image: string;
  name: string;
  alt: string;
  sku: string;
  category: string;
  channel: string;
  units: number;
  revenue: string;
  badge: string;
  icon: string;
  growth: string;
  lastSale: string;
}

export const COLUMNS = [
  "Product",
  "Category",
  "Channel",
  "Units Sold",
  "Revenue",
  "Growth",
  "Last Sale",
] as const;

export const productSales: ProductSale[] = [
  {
    image: "assets/img/product/product-2.png",
    name: "Wireless Headphones",
    alt: "Wireless Headphones",
    sku: "SKU-48121",
    category: "Electronics",
    channel: "Online Store",
    units: 284,
    revenue: "$36,636.00",
    badge: "badge-success",
    icon: "icon-arrow-up-right",
    growth: "18.4%",
    lastSale: "Jul 26, 2026",
  },
  {
    image: "assets/img/product/product-8.png",
    name: "Leather Backpack",
    alt: "Leather Backpack",
    sku: "SKU-70884",
    category: "Fashion",
    channel: "Marketplace",
    units: 142,
    revenue: "$11,928.00",
    badge: "badge-success",
    icon: "icon-arrow-up-right",
    growth: "6.1%",
    lastSale: "Jul 25, 2026",
  },
  {
    image: "assets/img/product/product-1.png",
    name: "Smart Watch Series 5",
    alt: "Smart Watch Series 5",
    sku: "SKU-48120",
    category: "Electronics",
    channel: "Online Store",
    units: 118,
    revenue: "$23,600.00",
    badge: "badge-danger",
    icon: "icon-arrow-down-right",
    growth: "3.2%",
    lastSale: "Jul 24, 2026",
  },
  {
    image: "assets/img/product/product-7.png",
    name: "Ceramic Coffee Mug Set",
    alt: "Ceramic Coffee Mug Set",
    sku: "SKU-61207",
    category: "Home & Living",
    channel: "Retail",
    units: 261,
    revenue: "$5,220.00",
    badge: "badge-success",
    icon: "icon-arrow-up-right",
    growth: "22.7%",
    lastSale: "Jul 26, 2026",
  },
  {
    image: "assets/img/product/product-9.png",
    name: "Yoga Mat Pro",
    alt: "Yoga Mat Pro",
    sku: "SKU-77310",
    category: "Sports",
    channel: "Online Store",
    units: 96,
    revenue: "$4,320.00",
    badge: "badge-success",
    icon: "icon-arrow-up-right",
    growth: "4.5%",
    lastSale: "Jul 22, 2026",
  },
  {
    image: "assets/img/product/product-4.png",
    name: "Bluetooth Speaker Mini",
    alt: "Bluetooth Speaker Mini",
    sku: "SKU-48199",
    category: "Electronics",
    channel: "Marketplace",
    units: 174,
    revenue: "$8,700.00",
    badge: "badge-success",
    icon: "icon-arrow-up-right",
    growth: "9.3%",
    lastSale: "Jul 23, 2026",
  },
  {
    image: "assets/img/product/product-10.png",
    name: "Stainless Steel Water Bottle",
    alt: "Stainless Steel Water Bottle",
    sku: "SKU-77365",
    category: "Sports",
    channel: "Retail",
    units: 203,
    revenue: "$4,060.00",
    badge: "badge-success",
    icon: "icon-arrow-up-right",
    growth: "2.9%",
    lastSale: "Jul 21, 2026",
  },
  {
    image: "assets/img/product/product-3.png",
    name: "Running Shoes – Trail",
    alt: "Running Shoes - Trail",
    sku: "SKU-32209",
    category: "Fashion",
    channel: "Online Store",
    units: 87,
    revenue: "$10,440.00",
    badge: "badge-danger",
    icon: "icon-arrow-down-right",
    growth: "5.6%",
    lastSale: "Jul 19, 2026",
  },
  {
    image: "assets/img/product/product-6.png",
    name: "Desk Organizer Set",
    alt: "Desk Organizer Set",
    sku: "SKU-55123",
    category: "Home & Living",
    channel: "Retail",
    units: 132,
    revenue: "$3,960.00",
    badge: "badge-success",
    icon: "icon-arrow-up-right",
    growth: "7.4%",
    lastSale: "Jul 20, 2026",
  },
  {
    image: "assets/img/product/product-5.png",
    name: "Wireless Charging Pad",
    alt: "Wireless Charging Pad",
    sku: "SKU-19044",
    category: "Electronics",
    channel: "Online Store",
    units: 159,
    revenue: "$6,360.00",
    badge: "badge-success",
    icon: "icon-arrow-up-right",
    growth: "11.2%",
    lastSale: "Jul 18, 2026",
  },
  {
    image: "assets/img/product/product-1.png",
    name: "Aromatherapy Diffuser",
    alt: "Aromatherapy Diffuser",
    sku: "SKU-61299",
    category: "Home & Living",
    channel: "Marketplace",
    units: 74,
    revenue: "$3,700.00",
    badge: "badge-danger",
    icon: "icon-arrow-down-right",
    growth: "2.4%",
    lastSale: "Jul 17, 2026",
  },
];

export type SalesColumn = (typeof COLUMNS)[number];

export const CELL_CLASS: Record<SalesColumn, string | undefined> = {
  Product: undefined,
  Category: "u-color-text-tertiary",
  Channel: "u-color-text-tertiary",
  "Units Sold": undefined,
  Revenue: "font-semibold",
  Growth: undefined,
  "Last Sale": "u-color-text-tertiary",
};

export const cellText = (product: ProductSale, column: SalesColumn) => {
  switch (column) {
    case "Product":
      return product.name;
    case "Category":
      return product.category;
    case "Channel":
      return product.channel;
    case "Units Sold":
      return String(product.units);
    case "Revenue":
      return product.revenue;
    case "Growth":
      return product.growth;
    case "Last Sale":
      return product.lastSale;
  }
};
