export interface CatalogProduct {
  name: string;
  category: string;
  price: number;
  stock: number;
  status: string;
  badge: string;
}

export const CATALOG_PRODUCTS: CatalogProduct[] = [
  {
    name: "Wireless Headphones",
    category: "Electronics",
    price: 129.0,
    stock: 842,
    status: "Active",
    badge: "badge-success",
  },
  {
    name: "Leather Backpack",
    category: "Accessories",
    price: 84.0,
    stock: 12,
    status: "Low Stock",
    badge: "badge-warning",
  },
  {
    name: "Stainless Steel Water Bottle",
    category: "Home & Kitchen",
    price: 24.0,
    stock: 1204,
    status: "Active",
    badge: "badge-success",
  },
  {
    name: "Ergonomic Office Chair",
    category: "Furniture",
    price: 249.0,
    stock: 36,
    status: "Active",
    badge: "badge-success",
  },
  {
    name: "Smart Fitness Tracker",
    category: "Electronics",
    price: 89.0,
    stock: 0,
    status: "Out of Stock",
    badge: "badge-danger",
  },
  {
    name: "Organic Cotton T-Shirt",
    category: "Apparel",
    price: 19.0,
    stock: 612,
    status: "Active",
    badge: "badge-success",
  },
  {
    name: "Ceramic Coffee Mug Set",
    category: "Home & Kitchen",
    price: 32.0,
    stock: 8,
    status: "Low Stock",
    badge: "badge-warning",
  },
  {
    name: "Bluetooth Portable Speaker",
    category: "Electronics",
    price: 59.0,
    stock: 418,
    status: "Active",
    badge: "badge-success",
  },
  {
    name: "Yoga Mat Pro",
    category: "Sports & Fitness",
    price: 44.0,
    stock: 92,
    status: "Draft",
    badge: "badge-neutral",
  },
  {
    name: "Genuine Leather Wallet",
    category: "Accessories",
    price: 56.0,
    stock: 156,
    status: "Active",
    badge: "badge-success",
  },
];

export const formatPrice = (price: number) =>
  `$${price.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
