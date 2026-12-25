import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";
import { KEYWORD_DOMAINS } from "./keywordsData";

const toOptions = (values: string[]) => values.map((value) => ({ value, label: value }));
const DOMAIN_OPTIONS = toOptions(KEYWORD_DOMAINS);
const ENGINE_OPTIONS = toOptions(["Google", "Bing", "Yahoo"]);
const LOCATION_OPTIONS = toOptions(["United States", "United Kingdom", "India"]);
const DEVICE_OPTIONS = toOptions(["Desktop", "Mobile"]);

const LABEL =
  "text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary";

const KeywordAdd = () => {
  const [tags, setTags] = useState(["Template", "UI Kit"]);
  const [tagDraft, setTagDraft] = useState("");

  const addTag = () => {
    const value = tagDraft.trim();
    if (!value || tags.includes(value)) return;
    setTags((current) => [...current, value]);
    setTagDraft("");
  };

  return (
    <>
      <Breadcrumb title="افزودن کلمهٔ کلیدی" />
      <main className="p-4 lg:p-6 w-full mx-auto max-w-full">
        <div className="flex items-center gap-3 mb-4">
          <Link
            to={all_routes.keywordsList}
            className="header-icon-btn"
            aria-label="بازگشت"
          >
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">افزودن کلمهٔ کلیدی</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              Start tracking a new keyword&apos;s search ranking
            </p>
          </div>
        </div>

        <form className="space-y-4">
          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">Keyword Info</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className={LABEL} htmlFor="keywordPhrase">
                  Keyword Phrase
                </label>
                <input
                  type="text"
                  id="keywordPhrase"
                  placeholder="مثلاً قالب داشبورد مدیریتی"
                  className="w-full field-control"
                />
              </div>
              <div>
                <label className={LABEL} htmlFor="keywordDomain">
                  دامنه
                </label>
                <Select
                  inputId="keywordDomain"
                  options={DOMAIN_OPTIONS}
                  defaultValue={KEYWORD_DOMAINS[0]}
                />
              </div>
              <div>
                <label className={LABEL} htmlFor="keywordEngine">
                  Search Engine
                </label>
                <Select
                  inputId="keywordEngine"
                  options={ENGINE_OPTIONS}
                  defaultValue="Google"
                />
              </div>
              <div>
                <label className={LABEL} htmlFor="keywordLocation">
                  Location
                </label>
                <Select
                  inputId="keywordLocation"
                  options={LOCATION_OPTIONS}
                  defaultValue="United States"
                />
              </div>
              <div>
                <label className={LABEL} htmlFor="keywordDevice">
                  دستگاه
                </label>
                <Select
                  inputId="keywordDevice"
                  options={DEVICE_OPTIONS}
                  defaultValue="Desktop"
                />
              </div>
            </div>
          </div>

          <div className="surface-card p-5">
            <h2 className="font-display font-bold text-[14px] mb-4">
              Tags &amp; Notes
            </h2>
            <div className="flex flex-wrap items-center gap-1.5 p-2 rounded-lg mb-3 border u-border-color-border-subtle">
              {tags.map((tag) => (
                <span key={tag} className="badge-soft badge-primary">
                  {tag}
                  <button
                    type="button"
                    onClick={() =>
                      setTags((current) => current.filter((entry) => entry !== tag))
                    }
                    aria-label={`Remove ${tag}`}
                  >
                    <i className="icon-x text-[9px] ms-1" />
                  </button>
                </span>
              ))}
              <input
                type="text"
                placeholder="افزودن برچسب…"
                className="text-[12px] outline-none bg-transparent w-24"
                value={tagDraft}
                onChange={(event) => setTagDraft(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key !== "Enter") return;
                  event.preventDefault();
                  addTag();
                }}
              />
            </div>
            <textarea
              rows={3}
              placeholder="یادداشت‌های اختیاری دربارهٔ این کلمهٔ کلیدی…"
              className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle"
            />
          </div>
        </form>
      </main>

      <div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle">
        <div className="px-4 lg:px-6 py-4 flex items-center justify-between gap-2">
          <Link
            to={all_routes.keywordsList}
            className="btn btn-outline !text-[12.5px] order-last ms-auto"
          >
            انصراف
          </Link>
          <button type="button" className="btn btn-primary !text-[12.5px]">
            <i className="icon-plus text-[13px]" />
            Start Tracking
          </button>
        </div>
      </div>
    </>
  );
};

export default KeywordAdd;
