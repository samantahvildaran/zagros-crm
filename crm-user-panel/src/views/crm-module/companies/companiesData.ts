export type Company = {
  id: number;
  name: string;
  rating: string;
  // Icon chip tone and icon.
  chip: string;
  icon: string;
  email: string;
  phone: string;
  country: string;
  tags: { label: string; badge: string }[];
  owner: { name: string; initials: string; avatar: string };
};

const MARCO = { name: "مهدی دیانتی", initials: "MD", avatar: "u-background-color-primary-100_color-color-primary-700" };
const PRIYA = { name: "پریسا شریفی", initials: "PS", avatar: "u-background-color-info-100_color-color-info-700" };

const CUSTOMER = { label: "مشتری", badge: "badge-success" };
const PARTNER = { label: "همکار", badge: "badge-info" };
const PROSPECT = { label: "سرنخ", badge: "badge-warning" };
const industry = (label: string) => ({ label, badge: "badge-neutral" });

export const COMPANIES: Company[] = [
  {
    id: 1,
    name: "شرکت آریا تجارت",
    rating: "4.6",
    chip: "is-primary",
    icon: "icon-building-2",
    email: "contact@northwindcorp.com",
    phone: "+1 12445-47878",
    country: "ایران",
    tags: [CUSTOMER, { label: "لجستیک", badge: "badge-warning" }],
    owner: MARCO,
  },
  {
    id: 2,
    name: "فروشگاه زنجیره‌ای نگین",
    rating: "4.2",
    chip: "is-accent",
    icon: "icon-store",
    email: "hello@vantageretail.com",
    phone: "+1 17392-27846",
    country: "ایران",
    tags: [PARTNER, industry("خرده‌فروشی")],
    owner: PRIYA,
  },
  {
    id: 3,
    name: "سلامت پارس",
    rating: "4.8",
    chip: "is-info",
    icon: "icon-heart-handshake",
    email: "info@solacehealth.com",
    phone: "+44 20-7946-0958",
    country: "ایران",
    tags: [PROSPECT, industry("سلامت")],
    owner: MARCO,
  },
  {
    id: 4,
    name: "لجستیک سپهر",
    rating: "4.1",
    chip: "is-neutral",
    icon: "icon-truck",
    email: "robertson@orbitlogistics.com",
    phone: "+1 875455453",
    country: "ایران",
    tags: [CUSTOMER, industry("لجستیک")],
    owner: PRIYA,
  },
  {
    id: 5,
    name: "راهکار روشن",
    rating: "4.4",
    chip: "is-accent",
    icon: "icon-briefcase",
    email: "hello@brightpath.com",
    phone: "+61 2-8123-4567",
    country: "ایران",
    tags: [PARTNER, industry("خدمات حرفه‌ای")],
    owner: MARCO,
  },
  {
    id: 6,
    name: "باربری بندر",
    rating: "3.9",
    chip: "is-primary",
    icon: "icon-building-2",
    email: "ops@harborfreight.com",
    phone: "+1 11739-38452",
    country: "ایران",
    tags: [PROSPECT, industry("لجستیک")],
    owner: PRIYA,
  },
  {
    id: 7,
    name: "گروه بازرگانی نصف‌النهار",
    rating: "4.7",
    chip: "is-accent",
    icon: "icon-store",
    email: "contact@meridianretail.com",
    phone: "+33 1-4567-8901",
    country: "ایران",
    tags: [CUSTOMER, industry("خرده‌فروشی")],
    owner: MARCO,
  },
  {
    id: 8,
    name: "صنایع آبشار",
    rating: "4.5",
    chip: "is-success",
    icon: "icon-factory",
    email: "sales@cascademfg.com",
    phone: "+1 20455-91823",
    country: "ایران",
    tags: [CUSTOMER, industry("تولید")],
    owner: PRIYA,
  },
  {
    id: 9,
    name: "گروه فروش نقره‌ای",
    rating: "4.3",
    chip: "is-warning",
    icon: "icon-shopping-bag",
    email: "partners@silverlineretail.com",
    phone: "+44 161-496-0213",
    country: "ایران",
    tags: [PARTNER, industry("خرده‌فروشی")],
    owner: MARCO,
  },
  {
    id: 10,
    name: "فناوری نکسورا",
    rating: "4.9",
    chip: "is-info",
    icon: "icon-cpu",
    email: "hello@nexoratech.com",
    phone: "+1 40881-22930",
    country: "ایران",
    tags: [CUSTOMER, industry("فناوری")],
    owner: PRIYA,
  },
  {
    id: 11,
    name: "سازه‌های استوار",
    rating: "3.8",
    chip: "is-neutral",
    icon: "icon-hammer",
    email: "projects@ironcladbuilders.com",
    phone: "+61 3-9028-4471",
    country: "ایران",
    tags: [PROSPECT, industry("ساخت‌وساز")],
    owner: MARCO,
  },
  {
    id: 12,
    name: "گروه مالی آستر",
    rating: "4.6",
    chip: "is-primary",
    icon: "icon-landmark",
    email: "advisory@asterfinancial.com",
    phone: "+65 6812-3390",
    country: "ایران",
    tags: [PARTNER, industry("مالی")],
    owner: PRIYA,
  },
];

// tel: links take the digits only.
export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;
