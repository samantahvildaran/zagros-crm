export type WeeklyProvinceStatus = "sale" | "follow_up" | "no_purchase";
export const WEEKLY_PROVINCE_STATUS = {
  follow_up: { label: "پیگیری فروش این هفته", color: "#eab308", background: "#fef9c3" },
  sale: { label: "فروش موفق این هفته", color: "#16a34a", background: "#dcfce7" },
  no_purchase: { label: "عدم خرید این هفته", color: "#dc2626", background: "#fee2e2" },
};
