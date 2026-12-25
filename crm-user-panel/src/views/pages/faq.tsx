import { useState } from "react";
import { FAQ_CATEGORIES, faqHaystack } from "./faqData";

const Faq = () => {
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(
      FAQ_CATEGORIES.flatMap((category) =>
        category.entries.map((entry) => [entry.question, !!entry.defaultOpen]),
      ),
    ),
  );

  const term = search.trim().toLowerCase();
  const matches = (haystack: string) => !term || haystack.includes(term);
  const visibleCategories = FAQ_CATEGORIES.map((category) => ({
    ...category,
    entries: category.entries.filter((entry) => matches(faqHaystack(entry))),
  })).filter((category) => category.entries.length > 0);
  const visibleCount = visibleCategories.reduce(
    (total, category) => total + category.entries.length,
    0,
  );

  // Searching opens every entry it matches, and leaves them open once the search is cleared.
  const applySearch = (value: string) => {
    setSearch(value);
    const next = value.trim().toLowerCase();
    if (!next) return;
    setOpen((current) => ({
      ...current,
      ...Object.fromEntries(
        FAQ_CATEGORIES.flatMap((category) => category.entries)
          .filter((entry) => faqHaystack(entry).includes(next))
          .map((entry) => [entry.question, true]),
      ),
    }));
  };

  return (
    <>
      <main className="p-4 lg:p-6 space-y-5 max-w-full mx-auto w-full">
        {/* Hero / Search */}
        <div className="surface-card !p-0 overflow-hidden relative">
          <div className="px-5 py-8 sm:px-10 sm:py-10 text-center relative faq-hero-gradient">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10.5px] font-semibold faq-badge-tint">
              <i className="icon-life-buoy text-[11px]" />
              {" Help Center "}
            </span>
            <h1 className="font-display font-bold text-[22px] sm:text-[26px] mt-3">
              امروز چطور می‌توانیم کمکتان کنیم؟
            </h1>
            <p className="text-[12.5px] mt-1.5 max-w-md mx-auto u-color-text-tertiary">
              Search our knowledge base or browse frequently asked questions
              below.
            </p>
            <div className="relative max-w-lg mx-auto mt-5">
              <i className="icon-search absolute top-1/2 -translate-y-1/2 start-4 text-[14px] u-color-text-tertiary" />{" "}
              <input
                value={search}
                onChange={(event) => applySearch(event.target.value)}
                type="text"
                placeholder="جستجو در مقالات، مثلاً «خروجی فاکتور»…"
                className="w-full ps-10 pe-4 py-3 rounded-xl text-[13px] outline-none shadow-sm bg-[var(--surface)] border border-[var(--border-subtle)]"
              />
            </div>
            <div className="flex flex-wrap items-center justify-center gap-1.5 mt-3 text-[11px] u-color-text-tertiary">
              <span>پرطرفدار:</span>{" "}
              <button
                type="button"
                className="faq-tag px-2 py-0.5 rounded-full hover:underline u-background-surface-sunken"
                onClick={() => applySearch("invite")}
              >
                invite user
              </button>{" "}
              <button
                type="button"
                className="faq-tag px-2 py-0.5 rounded-full hover:underline u-background-surface-sunken"
                onClick={() => applySearch("invoice")}
              >
                invoices
              </button>{" "}
              <button
                type="button"
                className="faq-tag px-2 py-0.5 rounded-full hover:underline u-background-surface-sunken"
                onClick={() => applySearch("password")}
              >
                reset password
              </button>{" "}
              <button
                type="button"
                className="faq-tag px-2 py-0.5 rounded-full hover:underline u-background-surface-sunken"
                onClick={() => applySearch("api")}
              >
                API access
              </button>
            </div>
          </div>
        </div>
        {/* Category shortcuts */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <a
            href="#cat-account"
            className="surface-card p-4 text-center hover:shadow-md transition-shadow"
          >
            <span className="inline-flex items-center justify-center size-9 rounded-lg mx-auto u-background-color-mix-in-srgb-color-primary-500-12-transparen">
              <i className="icon-user text-[16px] u-color-color-primary-500" />
            </span>
            <p className="text-[12.5px] font-semibold mt-2.5">
              حساب و دسترسی
            </p>
            <p className="text-[10.5px] mt-0.5 u-color-text-tertiary">
              4 articles
            </p>
          </a>{" "}
          <a
            href="#cat-billing"
            className="surface-card p-4 text-center hover:shadow-md transition-shadow"
          >
            <span className="inline-flex items-center justify-center size-9 rounded-lg mx-auto u-background-color-mix-in-srgb-color-primary-500-12-transparen">
              <i className="icon-credit-card text-[16px] u-color-color-primary-500" />
            </span>
            <p className="text-[12.5px] font-semibold mt-2.5">صورتحساب</p>
            <p className="text-[10.5px] mt-0.5 u-color-text-tertiary">
              5 articles
            </p>
          </a>{" "}
          <a
            href="#cat-security"
            className="surface-card p-4 text-center hover:shadow-md transition-shadow"
          >
            <span className="inline-flex items-center justify-center size-9 rounded-lg mx-auto u-background-color-mix-in-srgb-color-primary-500-12-transparen">
              <i className="icon-shield-check text-[16px] u-color-color-primary-500" />
            </span>
            <p className="text-[12.5px] font-semibold mt-2.5">امنیت</p>
            <p className="text-[10.5px] mt-0.5 u-color-text-tertiary">
              3 articles
            </p>
          </a>{" "}
          <a
            href="#cat-team"
            className="surface-card p-4 text-center hover:shadow-md transition-shadow"
          >
            <span className="inline-flex items-center justify-center size-9 rounded-lg mx-auto u-background-color-mix-in-srgb-color-primary-500-12-transparen">
              <i className="icon-users text-[16px] u-color-color-primary-500" />
            </span>
            <p className="text-[12.5px] font-semibold mt-2.5">دسترسی تیم</p>
            <p className="text-[10.5px] mt-0.5 u-color-text-tertiary">
              4 articles
            </p>
          </a>
        </div>
        {visibleCategories.map((category) => (
          <div key={category.id} id={category.id}>
            <div className="flex items-center gap-2 mb-2 px-1">
              <i
                className={`${category.icon} text-[13px] u-color-color-primary-500`}
              />
              <h2 className="text-[13.5px] font-semibold">{category.title}</h2>
            </div>
            <div className="surface-card !p-0 overflow-hidden">
              <div className="divide-y divide-[var(--border-subtle)]">
                {category.entries.map((entry) => (
                  <details
                    key={entry.question}
                    className="faq-item group"
                    open={open[entry.question] ?? false}
                    onToggle={(event) => {
                      const isOpen = event.currentTarget.open;
                      setOpen((current) => ({
                        ...current,
                        [entry.question]: isOpen,
                      }));
                    }}
                  >
                    <summary className="faq-q flex items-center justify-between gap-3 p-4 cursor-pointer list-none">
                      <span className="text-[12.5px] font-semibold">
                        {entry.question}
                      </span>
                      <i className="icon-chevron-down text-[12px] shrink-0 transition-transform group-open:rotate-180 u-color-text-tertiary" />
                    </summary>
                    <div className="px-4 pb-4 text-[11.5px] leading-relaxed u-color-text-tertiary">
                      {entry.answer.map((part, index) =>
                        part.bold ? (
                          <strong key={index}>{part.text}</strong>
                        ) : (
                          part.text
                        ),
                      )}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </div>
        ))}
        <p
          className={`${visibleCount === 0 ? "" : "hidden "}text-center text-[12.5px] py-8 u-color-text-tertiary`}
        >
          <i className="icon-search text-[18px] block mb-2 mx-auto" />
          {
            " No articles match your search. Try a different term or contact support below. "
          }
        </p>
        {/* Contact CTA */}
        <div className="surface-card p-6 sm:p-8 text-center">
          <span className="inline-flex items-center justify-center size-10 rounded-full mx-auto u-background-color-mix-in-srgb-color-primary-500-14-transparen">
            <i className="icon-life-buoy text-[18px] u-color-color-primary-500" />
          </span>
          <p className="text-[14px] font-semibold mt-3">
            هنوز چیزی که می‌خواهید پیدا نکرده‌اید؟
          </p>
          <p className="text-[12px] mt-1 u-color-text-tertiary">
            Our support team typically replies within a few hours.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5 mt-4">
            <button type="button" className="btn btn-primary !text-[12.5px]">
              <i className="icon-message-circle text-[13px]" />
              شروع گفتگوی آنلاین
            </button>{" "}
            <button
              type="button"
              className="btn !text-[12.5px] u-border-1px-solid-border-subtle"
            >
              <i className="icon-mail text-[13px]" />
              پشتیبانی ایمیلی
            </button>
          </div>
        </div>
      </main>
    </>
  );
};

export default Faq;
