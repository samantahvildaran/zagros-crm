export type DineInTile = {
  name: string;
  category: string;
  price: number;
  image: string;
  priceLabel: string;
  rating: string;
  prepTime: string;
  badge: { cls: string; icon: string; text: string } | null;
};

export const DINEIN_CATEGORIES = [
  "All",
  "Starters",
  "Mains",
  "Sides",
  "Desserts",
  "Beverages",
];

export const DINEIN_TILES: DineInTile[] = [
  {
    name: "Margherita Pizza",
    category: "Mains",
    price: 18.0,
    image: "assets/img/food/margherita-pizza.jpg",
    priceLabel: "$18.00",
    rating: "4.8",
    prepTime: "14 min",
    badge: { cls: "badge-neutral", icon: "icon-star", text: "Popular" },
  },
  {
    name: "Caesar Salad",
    category: "Starters",
    price: 12.5,
    image: "assets/img/food/caesar-salad.jpg",
    priceLabel: "$12.50",
    rating: "4.5",
    prepTime: "8 min",
    badge: null,
  },
  {
    name: "Grilled Salmon",
    category: "Mains",
    price: 26.0,
    image: "assets/img/food/grilled-salmon.jpg",
    priceLabel: "$26.00",
    rating: "4.6",
    prepTime: "18 min",
    badge: { cls: "badge-warning", icon: "icon-fish", text: "Fish" },
  },
  {
    name: "Sparkling Water",
    category: "Beverages",
    price: 4.0,
    image: "assets/img/food/mango-lassi.jpg",
    priceLabel: "$4.00",
    rating: "4.3",
    prepTime: "",
    badge: null,
  },
  {
    name: "Spicy Buffalo Wings",
    category: "Starters",
    price: 10.75,
    image: "assets/img/food/buffalo-wings.jpg",
    priceLabel: "$10.75",
    rating: "4.7",
    prepTime: "12 min",
    badge: { cls: "badge-danger", icon: "icon-flame", text: "Spicy" },
  },
  {
    name: "Fettuccine Alfredo",
    category: "Mains",
    price: 16.5,
    image: "assets/img/food/fettuccine-alfredo.jpg",
    priceLabel: "$16.50",
    rating: "4.4",
    prepTime: "15 min",
    badge: null,
  },
  {
    name: "Truffle Fries",
    category: "Sides",
    price: 7.5,
    image: "assets/img/food/truffle-fries.jpg",
    priceLabel: "$7.50",
    rating: "4.6",
    prepTime: "9 min",
    badge: null,
  },
  {
    name: "Chocolate Lava Cake",
    category: "Desserts",
    price: 8.5,
    image: "assets/img/food/chocolate-lava-cake.jpg",
    priceLabel: "$8.50",
    rating: "4.9",
    prepTime: "10 min",
    badge: { cls: "badge-neutral", icon: "icon-star", text: "Popular" },
  },
  {
    name: "Cappuccino",
    category: "Beverages",
    price: 4.5,
    image: "assets/img/food/cappuccino.jpg",
    priceLabel: "$4.50",
    rating: "4.5",
    prepTime: "3 min",
    badge: null,
  },
];

export type OrderLine = { name: string; price: number; qty: number; note: string };

export const DINEIN_ORDER: OrderLine[] = [
  { name: "Margherita Pizza", price: 18.0, qty: 2, note: "Extra cheese" },
  { name: "Grilled Salmon", price: 26.0, qty: 1, note: "No allergies noted" },
  { name: "Sparkling Water", price: 4.0, qty: 1, note: "" },
];

// The template's order summary: 8% tax and a 5% service charge.
export const TAX_RATE = 0.08;
export const SERVICE_RATE = 0.05;
export const formatMoney = (value: number) => `$${value.toFixed(2)}`;
