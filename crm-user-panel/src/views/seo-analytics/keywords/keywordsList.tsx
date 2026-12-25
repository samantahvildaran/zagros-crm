import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import SelectAllCheckbox from "../../../components/data-table/SelectAllCheckbox";
import ExportModal from "../../../components/import-export/ExportModal";
import ImportModal from "../../../components/import-export/ImportModal";
import ConfirmDeleteModal, {
  type DeleteRequest,
} from "../../../components/modal/ConfirmDeleteModal";
import Select from "../../../components/select/Select";
import { useRowSelection } from "../../../hooks/useRowSelection";
import { all_routes } from "../../../routes/all_routes";
import {
  bandOf,
  EMPTY_KEYWORD_FILTERS,
  KEYWORD_DOMAINS,
  KEYWORDS,
  SEARCH_ENGINES,
  type Keyword,
  type KeywordFilters,
} from "./keywordsData";
import { KeywordsFilterDrawer } from "./keywordsModal";

const toOptions = (values: string[]) => values.map((value) => ({ value, label: value }));
const DOMAIN_OPTIONS = toOptions(["All Domains", ...KEYWORD_DOMAINS]);
const ENGINE_OPTIONS = toOptions(["All Search Engines", ...SEARCH_ENGINES]);

const matchesFilters = (keyword: Keyword, filters: KeywordFilters) => {
  const min = Number(filters.rankMin);
  const max = Number(filters.rankMax);
  return (
    (!filters.rankMin || keyword.rank >= min) &&
    (!filters.rankMax || keyword.rank <= max) &&
    (filters.difficulty === "Any" || bandOf(keyword.difficulty) === filters.difficulty)
  );
};

const KeywordsList = () => {
  const [keywords, setKeywords] = useState(KEYWORDS);
  const [search, setSearch] = useState("");
  const [domain, setDomain] = useState("All Domains");
  const [engine, setEngine] = useState("All Search Engines");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [draft, setDraft] = useState<KeywordFilters>(EMPTY_KEYWORD_FILTERS);
  const [applied, setApplied] = useState<KeywordFilters>(EMPTY_KEYWORD_FILTERS);
  const [deleteRequest, setDeleteRequest] = useState<DeleteRequest | null>(null);
  const [importOpen, setImportOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);

  const query = search.trim().toLowerCase();
  const visibleKeywords = keywords.filter(
    (keyword) =>
      (!query || keyword.name.toLowerCase().includes(query)) &&
      (domain === "All Domains" || keyword.domain === domain) &&
      matchesFilters(keyword, applied),
  );

  const selection = useRowSelection(
    visibleKeywords.map((keyword) => keyword.name),
    keywords.map((keyword) => keyword.name),
  );

  const askDelete = () =>
    setDeleteRequest({
      title: "Delete Keywords?",
      message:
        "This will permanently remove the selected keywords and their ranking history. This cannot be undone.",
      onConfirm: () => {
        const targets = new Set(selection.selectedIds);
        setKeywords((current) =>
          current.filter((keyword) => !targets.has(keyword.name)),
        );
        selection.clear();
      },
    });

  return (
    <>
      <Breadcrumb title="رتبه کلمات کلیدی" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display font-bold text-[19px]">
              Keyword Rank Tracking
            </h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              412 keywords tracked across 3 domains
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              to={all_routes.keywordsGrid}
              className="header-icon-btn"
              aria-label="نمای شبکه‌ای"
            >
              <i className="icon-layout-grid text-[14px]" />
            </Link>
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => setImportOpen(true)}
            >
              <i className="icon-upload text-[13px]" />
              ورود اطلاعات
            </button>
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => setExportOpen(true)}
            >
              <i className="icon-download text-[13px]" />
              خروجی
            </button>
            <Link
              to={all_routes.keywordAdd}
              className="btn btn-primary !text-[12.5px]"
            >
              <i className="icon-plus text-[13px]" />
              Add Keyword
            </Link>
          </div>
        </div>

        <div className="surface-card p-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 min-w-[200px]">
              <i className="icon-search absolute top-1/2 -translate-y-1/2 start-3 text-[14px] u-color-text-tertiary" />
              <input
                type="text"
                placeholder="جستجوی کلمات کلیدی…"
                className="w-full ps-9 pe-3 py-2 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>
            <Select
              aria-label="دامنه"
              options={DOMAIN_OPTIONS}
              value={domain}
              onChange={(value) => setDomain(value ?? "All Domains")}
            />
            <Select
              aria-label="موتور جستجو"
              options={ENGINE_OPTIONS}
              value={engine}
              onChange={(value) => setEngine(value ?? "All Search Engines")}
            />
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => {
                setDraft(applied);
                setDrawerOpen(true);
              }}
            >
              <i className="icon-sliders-horizontal text-[13px]" />
              فیلترها
            </button>
          </div>
        </div>

        <div
          className={`${selection.count > 0 ? "" : "hidden "}surface-card !p-3 u-border-color-color-primary-300`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <p className="text-[12.5px] font-semibold">
              <span>{selection.count}</span> keywords selected
            </p>
            <div className="flex items-center gap-2">
              <button type="button" className="btn btn-outline !text-[12px] !py-1.5">
                <i className="icon-tag text-[12px]" />
                Tag
              </button>
              <button
                type="button"
                className="btn btn-outline !text-[12px] !py-1.5 u-color-color-danger-600_border-color-color-danger-200"
                onClick={askDelete}
              >
                <i className="icon-trash-2 text-[12px]" />
                حذف
              </button>
            </div>
          </div>
        </div>

        <div className="surface-card !p-0 overflow-hidden">
          <div className="overflow-x-auto scroll-thin">
            <table className="data-table w-full min-w-[980px]">
              <thead>
                <tr>
                  <th className="w-10" scope="col">
                    <SelectAllCheckbox
                      indeterminate={selection.someSelected}
                      checked={selection.allSelected}
                      onChange={selection.toggleAll}
                      className="size-4 rounded u-accent-color-color-primary-600"
                    />
                  </th>
                  <th scope="col">کلمه کلیدی</th>
                  <th scope="col">دامنه</th>
                  <th scope="col">رتبه</th>
                  <th scope="col">تغییر</th>
                  <th scope="col">Search Volume</th>
                  <th scope="col">سختی</th>
                </tr>
              </thead>
              <tbody>
                {visibleKeywords.map((keyword) => (
                  <tr key={keyword.name}>
                    <td>
                      <input
                        type="checkbox"
                        className="row-select size-4 rounded u-accent-color-color-primary-600"
                        checked={selection.isSelected(keyword.name)}
                        onChange={() => selection.toggle(keyword.name)}
                        aria-label={`Select ${keyword.name}`}
                      />
                    </td>
                    <td>
                      <Link
                        to={all_routes.keywordDetails}
                        className="font-semibold hover:underline"
                      >
                        {keyword.name}
                      </Link>
                    </td>
                    <td className="u-color-text-tertiary">{keyword.domain}</td>
                    <td>
                      <span className="font-bold">{keyword.rank}</span>
                    </td>
                    <td>
                      <span
                        className={`inline-flex items-center gap-1 text-[12px] font-semibold ${keyword.changeClass}`}
                      >
                        <i className={`${keyword.changeIcon} text-[12px]`} />
                        {keyword.change}
                      </span>
                    </td>
                    <td className="u-color-text-tertiary">{keyword.volume}</td>
                    <td>
                      <div className="flex items-center gap-1.5">
                        <div className="w-14 h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                          <div className={`h-full rounded-full ${keyword.barClass}`} />
                        </div>
                        <span className="text-[11px] u-color-text-tertiary">
                          {keyword.difficulty}
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      <KeywordsFilterDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        draft={draft}
        onDraftChange={setDraft}
        onApply={() => {
          setApplied(draft);
          setDrawerOpen(false);
        }}
        onReset={() => {
          setDraft(EMPTY_KEYWORD_FILTERS);
          setApplied(EMPTY_KEYWORD_FILTERS);
        }}
      />
      <ConfirmDeleteModal
        request={deleteRequest}
        onClose={() => setDeleteRequest(null)}
      />
      <ImportModal
        open={importOpen}
        onClose={() => setImportOpen(false)}
        entity="Keywords"
      />
      <ExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        entity="Keywords"
        selectedCount={selection.count}
      />
    </>
  );
};

export default KeywordsList;
