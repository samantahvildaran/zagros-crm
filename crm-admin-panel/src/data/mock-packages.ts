// data/mock-packages.ts

export type PackageData = {
  id: number;
  name: string;
  slug: string;
  price: number;
  duration: number; // تعداد روز
  description: string;
  features: string[];
  color: string; // رنگ اصلی پکیج
  icon: "sparkles" | "award" | "zap"; // نوع آیکون
  status: "فعال" | "غیرفعال";
  customersCount: number;
  totalRevenue: number;
  isPopular?: boolean;
  createdAt: string;
  updatedAt: string;
};

export const mockPackages: PackageData[] = [
  {
    id: 1,
    name: "دموی 10 روزه",
    slug: "demo-10-days",
    price: 0,
    duration: 10,
    description: "پکیج رایگان برای آزمایش سیستم مدیریت ارتباط با مشتری به مدت ۱۰ روز",
    features: [
      "امکانات طرح رایگان CRM",
      "گزارش کلی",
      "ارسال تیکت",
      "پشتیبانی ایمیلی",
      "محدودیت ۱۰۰ مشتری",
    ],
    color: "#10b981",
    icon: "sparkles",
    status: "فعال",
    customersCount: 3,
    totalRevenue: 0,
    isPopular: false,
    createdAt: "2024-01-01T10:00:00Z",
    updatedAt: "2024-03-01T10:00:00Z",
  },
  {
    id: 2,
    name: "پنل استاندارد",
    slug: "standard-panel",
    price: 2000000,
    duration: 365,
    description: "پکیج استاندارد برای کسب‌وکارهای کوچک و متوسط با امکانات کامل",
    features: [
      "خلاصه امکانات طرح استاندارد CRM",
      "گزارش جزئی و کامل",
      "امکان شخصی‌سازی پنل",
      "پشتیبانی تلفنی",
      "بدون محدودیت مشتری",
      "ارسال پیامک",
      "مدیریت امتیازات",
    ],
    color: "#3b82f6",
    icon: "award",
    status: "فعال",
    customersCount: 6,
    totalRevenue: 12000000,
    isPopular: true,
    createdAt: "2024-01-01T10:00:00Z",
    updatedAt: "2024-03-15T10:00:00Z",
  },
  {
    id: 3,
    name: "پلن حرفه‌ای",
    slug: "professional-plan",
    price: 4000000,
    duration: 365,
    description: "پکیج پیشرفته با قابلیت‌های هوش مصنوعی و طراحی اختصاصی",
    features: [
      "خلاصه امکانات طرح حرفه‌ای CRM",
      "مدیریت هوشمند با هوش مصنوعی",
      "طراحی کاملاً شخصی با برند خودتان",
      "پشتیبانی اختصاصی ۲۴/۷",
      "بدون محدودیت",
      "API اختصاصی",
      "اتوماسیون کامل",
      "تحلیل پیشرفته",
    ],
    color: "#8b5cf6",
    icon: "zap",
    status: "فعال",
    customersCount: 6,
    totalRevenue: 24000000,
    isPopular: false,
    createdAt: "2024-01-01T10:00:00Z",
    updatedAt: "2024-03-20T10:00:00Z",
  },
];

// آمار کلی پکیج‌ها
export const getPackageStats = () => {
  const totalPackages = mockPackages.length;
  const activePackages = mockPackages.filter((p) => p.status === "فعال").length;
  const totalCustomers = mockPackages.reduce(
    (sum, p) => sum + p.customersCount,
    0
  );
  const totalRevenue = mockPackages.reduce((sum, p) => sum + p.totalRevenue, 0);

  return {
    totalPackages,
    activePackages,
    totalCustomers,
    totalRevenue,
  };
};
