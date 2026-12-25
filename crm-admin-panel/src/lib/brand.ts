/**
 * هویت برند هر دیپلوی (Multi-Brand)
 * مقادیر از env هر نمونه خوانده می‌شوند؛ بدون env یعنی برند پیش‌فرض «راداسافت».
 * متغیرهای NEXT_PUBLIC هنگام build تزریق می‌شوند؛ پس هر دیپلوی با env خودش build می‌شود.
 */
export type BrandConfig = {
  name: string;
  latinPrefix: string;
  latinSuffix: string;
  logo: string;
  tagline: string;
  supportPhone: string;
};

export const BRAND: BrandConfig = {
  name: process.env.NEXT_PUBLIC_BRAND_NAME?.trim() || "راداسافت",
  latinPrefix: process.env.NEXT_PUBLIC_BRAND_LATIN_PREFIX?.trim() || "RADA",
  latinSuffix: process.env.NEXT_PUBLIC_BRAND_LATIN_SUFFIX?.trim() || "SOFT",
  logo: process.env.NEXT_PUBLIC_BRAND_LOGO?.trim() || "/icon/radasoft-icon.png",
  tagline:
    process.env.NEXT_PUBLIC_BRAND_TAGLINE?.trim() ||
    "WEB DESIGN & SOFTWARE SOLUTIONS",
  supportPhone:
    process.env.NEXT_PUBLIC_BRAND_SUPPORT_PHONE?.trim() || "021-91090000",
};
