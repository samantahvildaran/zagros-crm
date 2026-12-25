"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  X,
  Users,
  Briefcase,
  DollarSign,
  Settings,
  HomeIcon,
  List,
  UserPlus,
  PackagePlus,
  TicketCheck,
  UserCog,
  UserRoundPlus,
  ClipboardList,
  PresentationIcon,
  Target,
  Receipt,
  LayoutDashboard,
  Loader2,
  Factory,
  UserRoundCog,
  Activity,
  WalletCards,
  Megaphone,
  Truck,
  PhoneCall,
  UsersRound,
  MessageSquareText,
  FileUp,
  SlidersHorizontal,
  ListChecks,
  Tags,
  History,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useUser } from "@/hooks/useUser";
import {
  type AdminPermissionKey,
  hasAdminPermission,
} from "@/lib/menu-permissions";
import { BRAND } from "@/lib/brand";
const WoocaplusLogo = BRAND.logo;

type NavIcon = React.ComponentType<{ size?: number; className?: string }>;

type NavLeaf = {
  label: string;
  href: string;
  permission: AdminPermissionKey;
  icon?: NavIcon;
  badge?: string;
  sectionLabel?: string;
};

type Category = {
  id: string;
  label: string;
  icon: NavIcon;
  items: NavLeaf[];
};

const BRAND_COLOR = "#3b82f6";

const allCategories: Category[] = [
  {
    id: "main",
    label: "اصلی",
    icon: LayoutDashboard,
    items: [
      {
        label: "داشبورد",
        href: "/",
        permission: "dashboard.view",
        icon: HomeIcon,
      },
      {
        label: "ارسال پیام سراسری",
        href: "/communications/broadcast",
        permission: "broadcast.send",
        icon: Megaphone,
      },
      {
        label: "پیش‌فاکتورها",
        href: "/quotes",
        permission: "sales.quotes",
        icon: Receipt,
      },
      {
        label: "درخواست‌های کالا",
        href: "/sales/product-requests",
        permission: "sales.product-requests",
        icon: ClipboardList,
      },
      {
        label: "رزروهای کالا",
        href: "/reservations",
        permission: "sales.reservations",
        icon: PackagePlus,
      },
      {
        label: "لیست بارگیری",
        href: "/operations/shipments",
        permission: "operations.shipments",
        icon: Truck,
        sectionLabel: "بارگیری",
      },
    ],
  },

  {
    id: "customers",
    label: "مشتریان",
    icon: Users,
    items: [
      {
        label: "لیست مشتریان",
        href: "/customers/list",
        permission: "customers.list",
        icon: List,
      },
      {
        label: "تخصیص مشتری",
        href: "/customers/assignment",
        permission: "customers.list",
        icon: UserCog,
      },
      {
        label: "تخصیص تجمعی",
        href: "/customers/bulk-assignment",
        permission: "customers.list",
        icon: UsersRound,
      },
      {
        label: "اعتبار مشتریان",
        href: "/customer-credits",
        permission: "customers.credits",
        icon: WalletCards,
      },
      {
        label: "ثبت مشتری جدید",
        href: "/customers/new",
        permission: "customers.create",
        icon: UserPlus,
      },
      {
        label: "ورود مشتریان از اکسل",
        href: "/customers/import",
        permission: "customers.create",
        icon: FileUp,
      },
      {
        label: "نوع مشتری",
        href: "/customers/types",
        permission: "customers.types",
        icon: UserRoundCog,
      },
      {
        label: "قدرت خرید",
        href: "/customers/purchase-powers",
        permission: "customers.purchase-powers",
        icon: WalletCards,
      },
      {
        label: "صنعت",
        href: "/customers/industries",
        permission: "customers.industries",
        icon: Factory,
      },
      {
        label: "پارامتر تعیین اعتبار مشتری",
        href: "/customers/credit-parameters",
        permission: "customers.credit-parameters",
        icon: Target,
      },
    ],
  },

  {
    id: "products",
    label: "محصولات",
    icon: Factory,
    items: [
      {
        label: "کارخانه‌ها",
        href: "/products/factories",
        permission: "products.factories",
        icon: List,
      },
      {
        label: "دسته‌بندی محصولات",
        href: "/products/categories",
        permission: "products.categories",
        icon: List,
      },
      {
        label: "انبارها",
        href: "/products/warehouses",
        permission: "products.warehouses",
        icon: Truck,
      },
      {
        label: "موجودی کالا",
        href: "/products/inventory",
        permission: "products.inventory",
        icon: PackagePlus,
      },
      {
        label: "اعلام موجودی",
        href: "/products/inventory/announce",
        permission: "products.inventory.announce",
        icon: ClipboardList,
      },
      {
        label: "برندها",
        href: "/products/brands",
        permission: "products.brands",
        icon: List,
      },
      {
        label: "مشخصات کالا",
        href: "/products/specifications",
        permission: "products.specifications",
        icon: List,
      },
      {
        label: "ایجاد محصول",
        href: "/products/new",
        permission: "products.create",
        icon: PackagePlus,
      },
      {
        label: "ورود کالا از اکسل",
        href: "/products/import",
        permission: "products.create",
        icon: FileUp,
      },
      {
        label: "لیست قیمت",
        href: "/products/prices",
        permission: "products.prices",
        icon: Receipt,
      },
      {
        label: "روش‌های تسویه",
        href: "/settings/settlement-methods",
        permission: "settings.manage",
        icon: List,
      },
    ],
  },

  // =========================================================
  // کارمندان خود پنل مدیریت
  // این بخش همان ساختار فعلی است و تغییری در صفحاتش داده نشده.
  // =========================================================
  {
    id: "employees",
    label: "کارمندان",
    icon: Briefcase,
    items: [
      {
        label: "مدیریت کارمندان",
        href: "/employees/manage",
        permission: "employees.manage",
        icon: UserCog,
      },
      {
        label: "تیم‌ها",
        href: "/employees/teams",
        permission: "employees.teams",
        icon: UsersRound,
      },
      {
        label: "افزودن مدیر",
        href: "/employees/new",
        permission: "employees.create",
        icon: UserRoundPlus,
      },
      {
        label: "سطح دسترسی و سمت",
        href: "/employees/permissions",
        permission: "employees.permissions",
        icon: ClipboardList,
      },
      {
        label: "تعیین پورسانت",
        href: "/employees/commissions",
        permission: "employees.commissions",
        icon: DollarSign,
      },
    ],
  },

  // =========================================================
  // کارمندان فروش (حساب‌های crm-user-panel)
  //
  // فعلاً برای جلوگیری از شکستن TypeScript از permissionهای موجود employees
  // استفاده شده است. در مرحله Permissionها می‌توان کلیدهای مستقل اضافه کرد.
  // =========================================================
  {
    id: "sales-employees",
    label: "کارمندان فروش",
    icon: UsersRound,
    items: [
      {
        label: "لیست کارمندان فروش",
        href: "/sales-employees/list",
        permission: "employees.manage",
        icon: List,
      },
      {
        label: "افزودن کارمند فروش",
        href: "/sales-employees/new",
        permission: "employees.create",
        icon: UserRoundPlus,
      },
    ],
  },

  {
    id: "lead-definitions",
    label: "فروش و سرنخ",
    icon: Target,
    items: [
      {
        label: "مدیریت سرنخ‌ها",
        href: "/sales/leads",
        permission: "sales.leads.manage",
        icon: Target,
      },
      {
        label: "منبع سرنخ / راه آشنایی",
        href: "/sales/leads/sources",
        permission: "sales.leads.sources",
        icon: Megaphone,
      },
      {
        label: "وضعیت سرنخ فروش",
        href: "/sales/leads/statuses",
        permission: "sales.leads.statuses",
        icon: Target,
      },
      {
        label: "مرحله فروش",
        href: "/sales/stages",
        permission: "sales.stages",
        icon: ClipboardList,
      },
      {
        label: "تارگت فروش",
        href: "/sales/targets",
        permission: "sales.targets",
        icon: DollarSign,
      },
    ],
  },
  {
    id: "activity-definitions",
    label: "فعالیت‌ها",
    icon: Activity,
    items: [
      {
        label: "تقویم و تسک‌ها",
        href: "/calendar",
        permission: "activities.calendar",
        icon: Activity,
      },
      {
        label: "وضعیت فعالیت",
        href: "/activities/statuses",
        permission: "activities.statuses",
        icon: TicketCheck,
      },
      {
        label: "روش‌های پیگیری",
        href: "/activities/follow-up-methods",
        permission: "activities.types",
        icon: PhoneCall,
      },
      {
        label: "اولویت پیگیری فروش",
        href: "/activities/follow-up-priorities",
        permission: "activities.types",
        icon: SlidersHorizontal,
      },
      {
        label: "نیاز مشتری",
        href: "/activities/customer-needs",
        permission: "activities.types",
        icon: ListChecks,
      },
      {
        label: "تصمیم‌گیری قیمت",
        href: "/activities/price-decisions",
        permission: "activities.types",
        icon: Tags,
      },
      {
        label: "نتیجه تماس",
        href: "/activities/follow-up-results",
        permission: "activities.types",
        icon: PhoneCall,
      },
      {
        label: "میزان سابقه مشتری",
        href: "/activities/customer-history",
        permission: "activities.types",
        icon: History,
      },
    ],
  },

  {
    id: "campaign-definitions",
    label: "کمپین‌ها",
    icon: PresentationIcon,
    items: [
      {
        label: "مدیریت کمپین‌ها",
        href: "/campaigns",
        permission: "campaigns.manage",
        icon: PresentationIcon,
      },
      {
        label: "نوع کمپین",
        href: "/campaigns/types",
        permission: "campaigns.types",
        icon: PresentationIcon,
      },
      {
        label: "وضعیت کمپین",
        href: "/campaigns/statuses",
        permission: "campaigns.statuses",
        icon: TicketCheck,
      },
      {
        label: "جامعه هدف",
        href: "/campaigns/target-audiences",
        permission: "campaigns.target-audiences",
        icon: Target,
      },
    ],
  },

  {
    id: "operations-definitions",
    label: "عملیات",
    icon: Truck,
    items: [
      {
        label: "شرکت‌های باربری",
        href: "/operations/shipping-companies",
        permission: "operations.shipping-companies",
        icon: Truck,
      },
    ],
  },

  {
    id: "finance",
    label: "مالی",
    icon: DollarSign,
    items: [
      {
        label: "گزارشات مالی",
        href: "/finance/reports",
        permission: "finance.reports",
        icon: Receipt,
      },
    ],
  },

  {
    id: "settings",
    label: "تنظیمات",
    icon: Settings,
    items: [
      {
        label: "تنظیمات",
        href: "/settings",
        permission: "settings.manage",
        icon: Settings,
      },
      {
        label: "تنظیمات VOIP",
        href: "/settings/voip",
        permission: "settings.manage",
        icon: PhoneCall,
      },
      {
        label: "سامانه پیام کوتاه",
        href: "/settings/sms",
        permission: "settings.manage",
        icon: MessageSquareText,
      },
    ],
  },
];

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export default function Sidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname();
  const { permissionMenus, loading } = useUser();
  const [activeCategory, setActiveCategory] = useState<string>("main");
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);

  const categories = useMemo(
    () =>
      allCategories
        .map((category) => ({
          ...category,
          items: category.items.filter((item) =>
            hasAdminPermission(permissionMenus, item.permission),
          ),
        }))
        .filter((category) => category.items.length > 0),
    [permissionMenus],
  );

  useEffect(() => {
    const matchedCategory = categories.find((category) =>
      category.items.some(
        (item) =>
          pathname === item.href ||
          (item.href !== "/" && pathname.startsWith(item.href + "/")),
      ),
    );

    if (matchedCategory) {
      setActiveCategory((current) =>
        current === matchedCategory.id ? current : matchedCategory.id,
      );
      return;
    }

    setActiveCategory((current) => {
      if (categories.some((category) => category.id === current)) {
        return current;
      }

      return categories[0]?.id || "main";
    });
  }, [categories, pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const currentCategory =
    categories.find((category) => category.id === activeCategory) ||
    categories[0];

  const activeItemHref = currentCategory?.items
    .map((item) => item.href)
    .filter(
      (href) =>
        pathname === href || (href !== "/" && pathname.startsWith(href + "/")),
    )
    .sort((a, b) => b.length - a.length)[0];

  const NavLeafItem = ({
    href,
    label,
    icon: Icon,
    sectionLabel,
  }: NavLeaf & { icon?: NavIcon }) => {
    const active = href === activeItemHref;

    return (
      <>
        {sectionLabel ? (
          <div className="my-3 flex items-center gap-2 px-3">
            <span className="h-px flex-1 bg-gray-200 dark:bg-[#2a2a2a]" />
            <span className="shrink-0 text-[11px] font-bold text-gray-500 dark:text-gray-400">
              {sectionLabel}
            </span>
            <span className="h-px flex-1 bg-gray-200 dark:bg-[#2a2a2a]" />
          </div>
        ) : null}

        <Link
          href={href}
          onClick={onClose}
          className={cn(
            "group flex items-center justify-between rounded-xl px-3 py-2.5 font-medium transition-all duration-200",
            active
              ? "bg-[#3b82f6]/10 text-[#3b82f6]"
              : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-[#1e1e1e]/50",
          )}
        >
          <div className="flex items-center gap-3">
            {Icon && (
              <span
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-lg transition-colors",
                  active
                    ? "bg-[#3b82f6] text-white"
                    : "bg-white text-gray-500 dark:bg-[#0a0a0a] dark:text-gray-400",
                )}
              >
                <Icon size={18} />
              </span>
            )}

            <span className="text-[13px]">{label}</span>
          </div>
        </Link>
      </>
    );
  };

  if (loading) {
    return (
      <div
        className={cn(
          "fixed right-0 top-0 z-50 flex h-full transition-transform duration-300 ease-in-out lg:static lg:translate-x-0",
          open ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="flex h-full w-[72px] flex-col items-center border-l border-gray-200 bg-white py-4 dark:border-[#1e1e1e]/50 dark:bg-[#0f0f0f]">
          <Link href="/" className="mb-8">
            <Image
              src={WoocaplusLogo}
              alt="راداسافت"
              width={44}
              height={44}
              className="rounded-xl"
            />
          </Link>
        </div>

        <aside className="flex h-full w-64 items-center justify-center border-l border-gray-200 bg-gray-50/80 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a]/80">
          <Loader2 className="h-6 w-6 animate-spin text-[#3b82f6]" />
        </aside>
      </div>
    );
  }

  if (categories.length === 0) {
    return (
      <>
        {open && (
          <div
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity duration-300 lg:hidden"
            onClick={onClose}
          />
        )}

        <div
          className={cn(
            "fixed right-0 top-0 z-50 flex h-full transition-transform duration-300 ease-in-out lg:static lg:translate-x-0",
            open ? "translate-x-0" : "translate-x-full",
          )}
        >
          <div className="flex h-full w-[72px] flex-col items-center border-l border-gray-200 bg-white py-4 dark:border-[#1e1e1e]/50 dark:bg-[#0f0f0f]">
            <Link href="/" onClick={onClose} className="mb-8">
              <Image
                src={WoocaplusLogo}
                alt="راداسافت"
                width={44}
                height={44}
                className="rounded-xl"
              />
            </Link>
          </div>

          <aside className="flex h-full w-64 flex-col border-l border-gray-200 bg-gray-50/80 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a]/80">
            <div className="flex items-center justify-between border-b border-gray-200 px-4 py-5 dark:border-[#1e1e1e]/50">
              <h1 className="text-lg font-bold text-gray-900 dark:text-white">
                دسترسی محدود
              </h1>

              <button
                onClick={onClose}
                className="rounded-lg p-1.5 text-gray-500 transition-colors hover:bg-gray-100 lg:hidden dark:hover:bg-[#1e1e1e]"
              >
                <X size={18} />
              </button>
            </div>

            <div className="flex-1 px-4 py-6 text-center text-sm text-gray-500 dark:text-gray-400">
              شما به هیچ منویی دسترسی ندارید.
            </div>
          </aside>
        </div>
      </>
    );
  }

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity duration-300 lg:hidden"
          onClick={onClose}
        />
      )}

      <div
        className={cn(
          "fixed right-0 top-0 z-50 flex h-full transition-transform duration-300 ease-in-out lg:static lg:translate-x-0",
          open ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="flex h-full w-[72px] flex-col items-center border-l border-gray-200 bg-white py-4 dark:border-[#1e1e1e]/50 dark:bg-[#0f0f0f]">
          <Link href="/" onClick={onClose} className="mb-8">
            <Image
              src={WoocaplusLogo}
              alt="راداسافت"
              width={44}
              height={44}
              className="rounded-xl transition-transform hover:scale-105"
            />
          </Link>

          <div className="flex flex-1 flex-col items-center gap-2">
            {categories.map((category) => {
              const Icon = category.icon;
              const isActive = currentCategory?.id === category.id;
              const isHovered = hoveredCategory === category.id;

              return (
                <div
                  key={category.id}
                  className="relative"
                  onMouseEnter={() => setHoveredCategory(category.id)}
                  onMouseLeave={() => setHoveredCategory(null)}
                >
                  <button
                    onClick={() => setActiveCategory(category.id)}
                    className={cn(
                      "flex h-11 w-11 items-center justify-center rounded-xl transition-all duration-200",
                      isActive
                        ? "text-white shadow-lg"
                        : "text-gray-400 hover:bg-gray-100 dark:text-gray-500 dark:hover:bg-[#1e1e1e]",
                    )}
                    style={
                      isActive
                        ? {
                          backgroundColor: BRAND_COLOR,
                          boxShadow: `0 8px 20px -8px ${BRAND_COLOR}99`,
                        }
                        : undefined
                    }
                  >
                    <Icon size={22} />
                  </button>

                  <div
                    className={cn(
                      "pointer-events-none absolute right-full top-1/2 mr-3 -translate-y-1/2 transition-all duration-200",
                      isHovered
                        ? "translate-x-0 opacity-100"
                        : "translate-x-2 opacity-0",
                    )}
                  >
                    <div className="relative">
                      <div className="absolute -right-1.5 top-1/2 h-3 w-3 -translate-y-1/2 rotate-45 bg-gray-900 dark:bg-gray-700" />

                      <div className="relative flex items-center gap-2 whitespace-nowrap rounded-lg bg-gray-900 px-3 py-2 shadow-xl dark:bg-gray-700">
                        <Icon size={16} className="text-[#3b82f6]" />
                        <span className="text-sm font-medium text-white">
                          {category.label}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <aside className="flex h-full w-64 flex-col border-l border-gray-200 bg-gray-50/80 dark:border-[#1e1e1e]/50 dark:bg-[#0a0a0a]/80">
          <div className="flex items-center justify-between border-b border-gray-200 px-4 py-5 dark:border-[#1e1e1e]/50">
            <div className="flex items-center gap-3">
              {currentCategory && (
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-lg"
                  style={{
                    backgroundColor: `${BRAND_COLOR}15`,
                    color: BRAND_COLOR,
                  }}
                >
                  <currentCategory.icon size={20} />
                </span>
              )}

              <h1 className="text-lg font-bold text-gray-900 dark:text-white">
                {currentCategory?.label || "منو"}
              </h1>
            </div>

            <button
              onClick={onClose}
              className="rounded-lg p-1.5 text-gray-500 transition-colors hover:bg-gray-100 lg:hidden dark:hover:bg-[#1e1e1e]"
            >
              <X size={18} />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-3 py-4">
            <div className="space-y-1">
              {currentCategory?.items.map((item) => (
                <NavLeafItem
                  key={item.href}
                  href={item.href}
                  label={item.label}
                  permission={item.permission}
                  icon={item.icon}
                  sectionLabel={item.sectionLabel}
                />
              ))}
            </div>
          </nav>
        </aside>
      </div>
    </>
  );
}
