// data/customers.ts
export const provincesCustomers: Record<string, number> = {
  ardabil: 5,
  isfahan: 20,
  alborz: 11,
  ilam: 18,
  eastAzerbaijan: 10,
  westAzerbaijan: 20,
  bushehr: 15,
  tehran: 3,
  chaharmahalandBakhtiari: 25,
  southKhorasan: 29,
  razaviKhorasan: 11,
  northKhorasan: 19,
  khuzestan: 12,
  zanjan: 18,
  semnan: 9,
  sistanAndBaluchestan: 3,
  fars: 7,
  qazvin: 35,
  qom: 30,
  kurdistan: 24,
  kerman: 23,
  kohgiluyehAndBoyerAhmad: 2,
  kermanshah: 7,
  golestan: 18,
  gilan: 14,
  lorestan: 7,
  mazandaran: 28,
  markazi: 25,
  hormozgan: 14,
  hamadan: 19,
  yazd: 32,
};


export const platformShare = [
  { name: "آمازون", value: 45, color: "#6366F1" },
  { name: "علی‌اکسپرس", value: 25, color: "#60A5FA" },
  { name: "TF", value: 15, color: "#F59E0B" },
  { name: "علی‌بابا", value: 15, color: "#10B981" },
];

export const customerKPI = [
  {
    title: "کل مشتریان",
    value: "۱۲,۷۸۶",
    delta: "+۲٪",
    note: "ماه جاری: ۱۲,۷۸۶",
    ok: true,
  },
  {
    title: "کل فروش",
    value: "۸,۵۴۳",
    delta: "+۱۵.۳٪",
    note: "ماه جاری: ۸,۵۴۳ سفارش",
    ok: true,
  },
  {
    title: "اعضا جدید",
    value: "۱,۲۴۵",
    delta: "+۸.۷٪",
    note: "ماه جاری: ۱,۲۴۵",
    ok: true,
  },
  {
    title: "کمپین‌ها",
    value: "۲۴",
    delta: "−۵.۲٪",
    note: "ماه جاری: ۲۴ کمپین",
    ok: false,
  },
];
