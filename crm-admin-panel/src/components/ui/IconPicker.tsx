"use client";

import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { Check, ChevronDown, LibraryBig, Search, X } from "lucide-react";
import {
  DynamicLucideIcon,
  getLucideIconNames,
  resolveLucideIconName,
} from "@/components/ui/DynamicLucideIcon";

type Props = {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  label?: string;
};

const INITIAL_LIMIT = 96;
const LOAD_MORE_STEP = 96;

const POPULAR_ICONS = [
  "user-round",
  "users",
  "building-2",
  "store",
  "briefcase",
  "crown",
  "gem",
  "coins",
  "star",
  "target",
  "phone-call",
  "users-round",
  "video",
  "presentation",
  "message-square-text",
  "mail",
  "send",
  "calendar",
  "calendar-days",
  "clock",
  "check",
  "circle-check",
  "x",
  "circle-x",
  "plus",
  "minus",
  "pencil",
  "trash-2",
  "search",
  "settings",
  "sliders-horizontal",
  "filter",
  "bell",
  "heart",
  "bookmark",
  "tag",
  "tags",
  "shopping-cart",
  "shopping-bag",
  "package",
  "truck",
  "wallet",
  "credit-card",
  "banknote",
  "receipt",
  "chart-no-axes-column",
  "chart-pie",
  "chart-line",
  "file-text",
  "folder",
  "paperclip",
  "image",
  "camera",
  "map-pin",
  "globe",
  "link",
  "external-link",
];

const SEARCH_GROUPS: Array<{
  keywords: string;
  matcher: RegExp;
}> = [
  {
    keywords:
      "کاربر کاربران شخص مشتری پروفایل آدم نفر تیم گروه پرسنل کارمند مخاطب",
    matcher: /(user|users|contact|person|badge|id-card|account)/,
  },
  {
    keywords: "شرکت سازمان ساختمان فروشگاه کسب و کار اداره دفتر کارخانه",
    matcher: /(building|store|factory|warehouse|briefcase|landmark)/,
  },
  {
    keywords: "فروش خرید سبد سفارش کالا محصول بسته حمل بار ارسال",
    matcher: /(shopping|cart|bag|package|box|truck|store|receipt)/,
  },
  {
    keywords: "مالی پول ریال اعتبار کیف پول بانک کارت پرداخت سکه درآمد هزینه",
    matcher:
      /(wallet|credit-card|banknote|coins|circle-dollar|receipt|badge-dollar|piggy-bank)/,
  },
  {
    keywords: "تماس تلفن موبایل تماس تلفنی هندزفری",
    matcher: /(phone|smartphone|headset)/,
  },
  {
    keywords: "پیام چت گفتگو کامنت ایمیل نامه ارسال اعلان نوتیفیکیشن",
    matcher: /(message|mail|send|bell|inbox|messages|at-sign)/,
  },
  {
    keywords: "تاریخ تقویم زمان ساعت جلسه برنامه ریزی",
    matcher: /(calendar|clock|timer|alarm|watch)/,
  },
  {
    keywords: "هدف تارگت کمپین بازاریابی تبلیغات جایزه ستاره ویژه",
    matcher: /(target|megaphone|badge|award|trophy|star|crown|gem|gift)/,
  },
  {
    keywords: "فایل سند پوشه پیوست تصویر عکس ویدیو دوربین رسانه",
    matcher: /(file|folder|paperclip|image|camera|video|film|gallery)/,
  },
  {
    keywords: "تنظیمات مدیریت ابزار فیلتر مرتب سازی جستجو",
    matcher: /(settings|sliders|wrench|hammer|filter|search|list-filter)/,
  },
  {
    keywords: "مکان آدرس نقشه جهان اینترنت لینک",
    matcher: /(map|pin|globe|navigation|link|route)/,
  },
  {
    keywords: "تایید موفق درست انجام شد خطا هشدار حذف اضافه ویرایش",
    matcher:
      /(check|circle-check|x|circle-x|triangle-alert|info|plus|minus|pencil|trash)/,
  },
];

const QUICK_SEARCHES = [
  "کاربر",
  "فروش",
  "مالی",
  "تماس",
  "پیام",
  "تقویم",
  "رسانه",
  "تنظیمات",
];

const normalizeSearch = (value: string) =>
  value
    .trim()
    .toLocaleLowerCase("fa-IR")
    .replace(/[يى]/g, "ی")
    .replace(/ك/g, "ک");

const iconSearchText = (name: string) => {
  const related = SEARCH_GROUPS.filter((group) => group.matcher.test(name))
    .map((group) => group.keywords)
    .join(" ");

  return normalizeSearch(`${name} ${name.replace(/-/g, " ")} ${related}`);
};

const ALL_ICONS = (() => {
  const names = getLucideIconNames();
  const popularOrder = new Map(
    POPULAR_ICONS.map((name, index) => [name, index]),
  );

  return [...names].sort((a, b) => {
    const rankA = popularOrder.get(a);
    const rankB = popularOrder.get(b);

    if (rankA !== undefined && rankB !== undefined) return rankA - rankB;
    if (rankA !== undefined) return -1;
    if (rankB !== undefined) return 1;

    return a.localeCompare(b, "en");
  });
})();

export default function IconPicker({
  value,
  onChange,
  disabled = false,
  label = "آیکن",
}: Props) {
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [draft, setDraft] = useState(
    resolveLucideIconName(value, "user-round"),
  );
  const [visibleLimit, setVisibleLimit] = useState(INITIAL_LIMIT);

  const selected = resolveLucideIconName(value, "user-round");

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const filtered = useMemo(() => {
    const normalized = normalizeSearch(query);

    if (!normalized) return ALL_ICONS;

    const tokens = normalized.split(/\s+/).filter(Boolean);

    return ALL_ICONS.filter((name) => {
      const haystack = iconSearchText(name);
      return tokens.every((token) => haystack.includes(token));
    });
  }, [query]);

  const visible = filtered.slice(0, visibleLimit);

  const openLibrary = () => {
    if (disabled) return;

    setDraft(selected);
    setQuery("");
    setVisibleLimit(INITIAL_LIMIT);
    setOpen(true);
  };

  const confirm = () => {
    onChange(resolveLucideIconName(draft, "user-round"));
    setOpen(false);
  };

  const modal =
    mounted && open
      ? createPortal(
          <div
            className="fixed inset-0 z-[12000] flex items-center justify-center bg-black/55 p-3 backdrop-blur-sm sm:p-5"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setOpen(false);
            }}
          >
            <section
              dir="rtl"
              role="dialog"
              aria-modal="true"
              aria-label="کتابخانه آیکن‌ها"
              className="flex h-[min(88vh,760px)] w-full max-w-[1080px] flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl dark:border-[#2b2b2b] dark:bg-[#161616]"
            >
              <header className="flex items-center justify-between gap-4 border-b border-gray-200 px-4 py-4 dark:border-[#2b2b2b] sm:px-5">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-blue-50 text-[#3b82f6] dark:bg-blue-950/30 dark:text-blue-300">
                    <LibraryBig size={20} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="truncate text-base font-bold text-gray-900 dark:text-white">
                      کتابخانه آیکن‌ها
                    </h3>
                    <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">
                      جستجو و انتخاب از مجموعه کامل Lucide
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-gray-200 text-gray-500 transition hover:bg-gray-50 hover:text-gray-900 dark:border-[#343434] dark:text-gray-400 dark:hover:bg-[#222] dark:hover:text-white"
                  aria-label="بستن کتابخانه"
                >
                  <X size={17} />
                </button>
              </header>

              <div className="border-b border-gray-200 bg-gray-50/60 px-4 py-3 dark:border-[#2b2b2b] dark:bg-[#111] sm:px-5">
                <div className="relative">
                  <Search
                    size={17}
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    autoFocus
                    type="search"
                    value={query}
                    onChange={(event) => {
                      setQuery(event.target.value);
                      setVisibleLimit(INITIAL_LIMIT);
                    }}
                    placeholder="جستجو؛ مثلاً user، phone، فروش، مالی، پیام..."
                    className="h-11 w-full rounded-xl border border-gray-200 bg-white pr-10 pl-3 text-sm text-gray-900 outline-none transition focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 dark:border-[#343434] dark:bg-[#0b0b0b] dark:text-white dark:placeholder:text-gray-600"
                  />
                </div>

                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                  {QUICK_SEARCHES.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => {
                        setQuery(item);
                        setVisibleLimit(INITIAL_LIMIT);
                      }}
                      className="rounded-full border border-gray-200 bg-white px-2.5 py-1 text-[11px] font-medium text-gray-600 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 dark:border-[#343434] dark:bg-[#181818] dark:text-gray-300 dark:hover:border-blue-800 dark:hover:bg-blue-950/30 dark:hover:text-blue-300"
                    >
                      {item}
                    </button>
                  ))}

                  {query ? (
                    <button
                      type="button"
                      onClick={() => {
                        setQuery("");
                        setVisibleLimit(INITIAL_LIMIT);
                      }}
                      className="rounded-full px-2.5 py-1 text-[11px] font-medium text-[#3b82f6] hover:bg-blue-50 dark:hover:bg-blue-950/30"
                    >
                      پاک کردن جستجو
                    </button>
                  ) : null}
                </div>
              </div>

              <div className="grid min-h-0 flex-1 lg:grid-cols-[minmax(0,1fr)_250px]">
                <div className="min-h-0 overflow-y-auto p-3 sm:p-4">
                  <div className="mb-3 flex items-center justify-between gap-3 px-1">
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {filtered.length.toLocaleString("fa-IR")} آیکن
                    </p>
                    <p className="truncate text-[11px] text-gray-400 dark:text-gray-500">
                      انتخاب فعلی: {draft}
                    </p>
                  </div>

                  {visible.length ? (
                    <>
                      <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 md:grid-cols-8 xl:grid-cols-10">
                        {visible.map((name) => {
                          const active = draft === name;

                          return (
                            <button
                              key={name}
                              type="button"
                              title={name}
                              onClick={() => setDraft(name)}
                              onDoubleClick={() => {
                                onChange(name);
                                setOpen(false);
                              }}
                              className={`group relative flex min-h-[76px] min-w-0 flex-col items-center justify-center gap-2 rounded-xl border p-2 text-center transition ${
                                active
                                  ? "border-[#3b82f6] bg-blue-50 text-[#2563eb] ring-2 ring-[#3b82f6]/15 dark:border-blue-500 dark:bg-blue-950/35 dark:text-blue-300"
                                  : "border-gray-200 bg-white text-gray-600 hover:border-blue-300 hover:bg-blue-50/60 hover:text-blue-700 dark:border-[#303030] dark:bg-[#121212] dark:text-gray-300 dark:hover:border-blue-900 dark:hover:bg-blue-950/20 dark:hover:text-blue-300"
                              }`}
                            >
                              {active ? (
                                <span className="absolute left-1.5 top-1.5 grid h-4 w-4 place-items-center rounded-full bg-[#3b82f6] text-white">
                                  <Check size={10} strokeWidth={3} />
                                </span>
                              ) : null}

                              <DynamicLucideIcon
                                name={name}
                                size={22}
                                strokeWidth={1.8}
                              />

                              <span className="w-full truncate text-[9px] leading-3 text-gray-400 group-hover:text-current dark:text-gray-500">
                                {name}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      {visible.length < filtered.length ? (
                        <div className="flex justify-center pt-4">
                          <button
                            type="button"
                            onClick={() =>
                              setVisibleLimit(
                                (current) => current + LOAD_MORE_STEP,
                              )
                            }
                            className="rounded-xl border border-gray-200 bg-white px-4 py-2 text-xs font-semibold text-gray-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 dark:border-[#343434] dark:bg-[#181818] dark:text-gray-200 dark:hover:border-blue-900 dark:hover:bg-blue-950/25 dark:hover:text-blue-300"
                          >
                            نمایش آیکن‌های بیشتر
                          </button>
                        </div>
                      ) : null}
                    </>
                  ) : (
                    <div className="grid min-h-52 place-items-center rounded-2xl border border-dashed border-gray-200 text-center dark:border-[#343434]">
                      <div>
                        <Search
                          size={26}
                          className="mx-auto mb-2 text-gray-300 dark:text-gray-600"
                        />
                        <p className="text-sm font-semibold text-gray-600 dark:text-gray-300">
                          آیکنی پیدا نشد
                        </p>
                        <p className="mt-1 text-xs text-gray-400">
                          عبارت دیگری را جستجو کنید.
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                <aside className="hidden border-r border-gray-200 bg-gray-50/60 p-5 dark:border-[#2b2b2b] dark:bg-[#111] lg:block">
                  <p className="text-xs font-medium text-gray-500 dark:text-gray-400">
                    پیش‌نمایش
                  </p>

                  <div className="mt-4 grid aspect-square place-items-center rounded-2xl border border-gray-200 bg-white text-[#3b82f6] shadow-sm dark:border-[#343434] dark:bg-[#181818] dark:text-blue-300">
                    <DynamicLucideIcon
                      name={draft}
                      size={62}
                      strokeWidth={1.6}
                    />
                  </div>

                  <div className="mt-4 rounded-xl border border-gray-200 bg-white p-3 dark:border-[#343434] dark:bg-[#181818]">
                    <p className="text-[11px] text-gray-400">شناسه آیکن</p>
                    <p
                      dir="ltr"
                      className="mt-1 break-all text-left font-mono text-xs font-semibold text-gray-800 dark:text-gray-100"
                    >
                      {draft}
                    </p>
                  </div>

                  <p className="mt-3 text-[11px] leading-5 text-gray-400 dark:text-gray-500">
                    فقط شناسه آیکن ذخیره می‌شود؛ رنگ و اندازه در هر بخش از طراحی
                    پنل تعیین می‌شود.
                  </p>
                </aside>
              </div>

              <footer className="flex items-center justify-between gap-3 border-t border-gray-200 bg-white px-4 py-3 dark:border-[#2b2b2b] dark:bg-[#161616] sm:px-5">
                <div className="flex min-w-0 items-center gap-2 text-xs text-gray-500 lg:hidden dark:text-gray-400">
                  <DynamicLucideIcon name={draft} size={18} />
                  <span dir="ltr" className="truncate font-mono">
                    {draft}
                  </span>
                </div>

                <div className="mr-auto flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 dark:border-[#343434] dark:bg-[#202020] dark:text-gray-200 dark:hover:bg-[#282828]"
                  >
                    انصراف
                  </button>
                  <button
                    type="button"
                    onClick={confirm}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#3b82f6] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#2563eb]"
                  >
                    <Check size={16} />
                    انتخاب آیکن
                  </button>
                </div>
              </footer>
            </section>
          </div>,
          document.body,
        )
      : null;

  return (
    <>
      <div>
        <p className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
          {label}
        </p>

        <button
          type="button"
          disabled={disabled}
          onClick={openLibrary}
          className="flex w-full items-center justify-between gap-3 rounded-2xl border border-gray-200 bg-gray-50/70 p-3 text-right transition hover:border-blue-300 hover:bg-blue-50/50 disabled:cursor-not-allowed disabled:opacity-60 dark:border-[#2a2a2a] dark:bg-[#101010] dark:hover:border-blue-900 dark:hover:bg-blue-950/20"
        >
          <div className="flex min-w-0 items-center gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-gray-200 bg-white text-[#3b82f6] shadow-sm dark:border-[#343434] dark:bg-[#181818] dark:text-blue-300">
              <DynamicLucideIcon name={selected} size={21} />
            </span>

            <div className="min-w-0">
              <p className="text-sm font-semibold text-gray-800 dark:text-gray-100">
                انتخاب از کتابخانه آیکن‌ها
              </p>
              <p
                dir="ltr"
                className="mt-0.5 truncate text-left font-mono text-[11px] text-gray-400"
              >
                {selected}
              </p>
            </div>
          </div>

          <ChevronDown size={17} className="shrink-0 text-gray-400" />
        </button>
      </div>

      {modal}
    </>
  );
}
