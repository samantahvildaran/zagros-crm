import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import SelectAllCheckbox from "../../../components/data-table/SelectAllCheckbox";
import {
  matchesGroup,
  matchesRange,
  useFilterDrawer,
  type FilterValues,
} from "../../../components/filter-drawer/useFilterDrawer";
import ExportModal from "../../../components/import-export/ExportModal";
import ImportModal from "../../../components/import-export/ImportModal";
import SuccessModal, {
  type SuccessNotice,
} from "../../../components/modal/SuccessModal";
import Select from "../../../components/select/Select";
import { usePrelineDropdowns } from "../../../hooks/usePrelineDropdowns";
import { useRowSelection } from "../../../hooks/useRowSelection";
import { all_routes } from "../../../routes/all_routes";
import {
  BACKLINK_FILTERS,
  BACKLINKS,
  LINK_TYPES,
  ratingOf,
  type Backlink,
} from "./backlinksData";
import {
  BacklinksFilterDrawer,
  DeleteBacklinkModal,
  DisavowBacklinkModal,
} from "./backlinksListModal";

const MENU_ITEM =
  "w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-md text-[12.5px] font-medium hover:bg-[var(--surface-sunken)] text-start";
const MENU_LINK =
  "flex items-center gap-2.5 px-2.5 py-1.5 rounded-md text-[12.5px] font-medium hover:bg-[var(--surface-sunken)]";
const TYPE_OPTIONS = ["All Link Types", ...LINK_TYPES].map((value) => ({
  value,
  label: value,
}));

const matchesDrawer = (backlink: Backlink, filters: FilterValues | null) => {
  if (!filters) return true;
  const { min, max } = BACKLINK_FILTERS.ranges.rating;
  return (
    matchesGroup(filters.checks["Link Type"], backlink.type) &&
    matchesRange(filters.ranges.rating, ratingOf(backlink), { min, max })
  );
};

const BacklinksList = () => {
  const [backlinks, setBacklinks] = useState(BACKLINKS);
  const [search, setSearch] = useState("");
  const [linkType, setLinkType] = useState("All Link Types");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [disavowing, setDisavowing] = useState<string | null>(null);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [disavowed, setDisavowed] = useState<string[]>([]);
  const [notice, setNotice] = useState<SuccessNotice | null>(null);
  const [importOpen, setImportOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const filters = useFilterDrawer(BACKLINK_FILTERS);

  const query = search.trim().toLowerCase();
  const matchesToolbar = (backlink: Backlink) =>
    (!query || backlink.source.toLowerCase().includes(query)) &&
    (linkType === "All Link Types" || backlink.type === linkType);
  const visibleBacklinks = backlinks.filter(
    (backlink) => matchesToolbar(backlink) && matchesDrawer(backlink, filters.applied),
  );
  const draftCount = backlinks.filter(
    (backlink) => matchesToolbar(backlink) && matchesDrawer(backlink, filters.values),
  ).length;

  usePrelineDropdowns(visibleBacklinks.map((entry) => entry.source).join());
  const selection = useRowSelection(
    visibleBacklinks.map((entry) => entry.source),
    backlinks.map((entry) => entry.source),
  );

  const reverify = (domain: string) =>
    setNotice({
      title: "Link re-verified",
      message: `${domain} was checked and is still live and linking to your site.`,
    });

  return (
    <>
      <Breadcrumb title="بک‌لینک‌ها" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display font-bold text-[19px]">بک‌لینک‌ها</h1>
            <p className="text-[12px] mt-0.5 text-tertiary">
              2,846 backlinks from 612 referring domains
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              to={all_routes.backlinksGrid}
              className="header-icon-btn"
              aria-label="نمای شبکه‌ای"
            >
              <i className="icon-layout-grid text-[14px]" />
            </Link>
            <Link
              to={all_routes.referringDomains}
              className="btn btn-outline !text-[12.5px]"
            >
              <i className="icon-network text-[13px]" />
              دامنه‌های ارجاع‌دهنده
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
              to={all_routes.backlinkAdd}
              className="btn btn-primary !text-[12.5px]"
            >
              <i className="icon-plus text-[13px]" />
              Add Backlink
            </Link>
          </div>
        </div>

        <div className="surface-card p-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 min-w-[200px]">
              <i className="icon-search absolute top-1/2 -translate-y-1/2 start-3 text-[14px] text-tertiary" />
              <input
                type="text"
                placeholder="Search by source domain…"
                className="w-full ps-9 pe-3 py-2 rounded-lg text-[12.5px] outline-none bg-sunken-bordered"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>
            <Select
              aria-label="Link type"
              options={TYPE_OPTIONS}
              value={linkType}
              onChange={(value) => setLinkType(value ?? "All Link Types")}
            />
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => setDrawerOpen(true)}
            >
              <i className="icon-sliders-horizontal text-[13px]" />
              Filters
              {filters.appliedCount > 0 && (
                <span className="badge-soft badge-primary !text-[10px] !py-0 !px-1.5">
                  {filters.appliedCount}
                </span>
              )}
            </button>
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
                      className="size-4 rounded accent-primary"
                    />
                  </th>
                  <th scope="col">Source Domain</th>
                  <th scope="col">Target URL</th>
                  <th scope="col">Anchor Text</th>
                  <th scope="col">نوع</th>
                  <th scope="col">اعتبار دامنه</th>
                  <th scope="col">اولین مشاهده</th>
                  <th className="w-10" scope="col" />
                </tr>
              </thead>
              <tbody>
                {visibleBacklinks.map((backlink) => (
                  <tr
                    key={backlink.source}
                    style={
                      disavowed.includes(backlink.source)
                        ? { opacity: 0.5 }
                        : undefined
                    }
                  >
                    <td>
                      <input
                        type="checkbox"
                        className="row-select size-4 rounded accent-primary"
                        checked={selection.isSelected(backlink.source)}
                        onChange={() => selection.toggle(backlink.source)}
                        aria-label={`Select ${backlink.source}`}
                      />
                    </td>
                    <td>
                      <Link
                        to={all_routes.backlinkDetails}
                        className="font-semibold hover:underline"
                      >
                        {backlink.source}
                      </Link>
                    </td>
                    <td className="text-tertiary">{backlink.target}</td>
                    <td className="text-tertiary">{backlink.anchor}</td>
                    <td>
                      <span className={`badge-soft ${backlink.typeBadge}`}>
                        {backlink.type}
                      </span>
                    </td>
                    <td>
                      <span className="font-bold">{backlink.rating}</span>
                    </td>
                    <td className="text-tertiary">{backlink.firstSeen}</td>
                    <td className="hs-dropdown [--placement:bottom-end] relative">
                      <button
                        type="button"
                        className="hs-dropdown-toggle header-icon-btn !size-8"
                        aria-haspopup="menu"
                        aria-expanded="false"
                        aria-label="گزینه‌های بیشتر"
                      >
                        <i className="icon-more-vertical text-[14px]" />
                      </button>
                      <div
                        className="hidden mt-1 w-48 surface-card !p-1.5 z-50 hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 transition-[opacity,margin] duration"
                        role="menu"
                        aria-orientation="vertical"
                      >
                        <Link to={all_routes.backlinkDetails} className={MENU_LINK}>
                          <i className="icon-eye text-[13px]" />
                          مشاهده جزئیات
                        </Link>
                        <Link to={all_routes.backlinkEdit} className={MENU_LINK}>
                          <i className="icon-pencil text-[13px]" />
                          ویرایش
                        </Link>
                        <button
                          type="button"
                          className={MENU_ITEM}
                          onClick={() => reverify(backlink.source)}
                        >
                          <i className="icon-refresh-cw text-[13px]" />
                          Re-verify Link
                        </button>
                        <div className="h-px my-1 bg-border-subtle" />
                        <button
                          type="button"
                          className={`${MENU_ITEM} text-warning-600`}
                          onClick={() => setDisavowing(backlink.source)}
                        >
                          <i className="icon-shield-off text-[13px]" />
                          Disavow
                        </button>
                        <button
                          type="button"
                          className={`${MENU_ITEM} text-danger-600`}
                          onClick={() => setDeleting(backlink.source)}
                        >
                          <i className="icon-trash-2 text-[13px]" />
                          حذف
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      <BacklinksFilterDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        filters={filters}
        resultCount={draftCount}
      />
      <DisavowBacklinkModal
        domain={disavowing}
        onClose={() => setDisavowing(null)}
        onConfirm={() => {
          if (disavowing) setDisavowed((current) => [...current, disavowing]);
          setDisavowing(null);
          setNotice({
            title: "Backlink disavowed",
            message: "This link has been added to your disavow file.",
          });
        }}
      />
      <DeleteBacklinkModal
        domain={deleting}
        onClose={() => setDeleting(null)}
        onConfirm={() => {
          setBacklinks((current) =>
            current.filter((entry) => entry.source !== deleting),
          );
          setDeleting(null);
          setNotice({
            title: "Backlink removed",
            message: "This backlink is no longer being tracked.",
          });
        }}
      />
      <SuccessModal notice={notice} onClose={() => setNotice(null)} />
      <ImportModal
        open={importOpen}
        onClose={() => setImportOpen(false)}
        entity="Backlinks"
      />
      <ExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        entity="Backlinks"
        selectedCount={selection.count}
      />
    </>
  );
};

export default BacklinksList;
