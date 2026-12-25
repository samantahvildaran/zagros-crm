import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ImportModal from "../../../components/import-export/ImportModal";
import Select from "../../../components/select/Select";
import { usePrelineDropdowns } from "../../../hooks/usePrelineDropdowns";
import { all_routes } from "../../../routes/all_routes";
import {
  ACCOUNTS_SUMMARY_LABEL,
  ACCOUNT_GROUPS,
  CATEGORY_SHARE,
  CATEGORY_SUMMARY,
  MAPPING_STATUS,
  RECENT_ACCOUNT_ACTIVITY,
  TYPE_FILTER_OPTIONS,
  type AccountCategoryKey,
  type AccountGroup,
  type AccountRow,
} from "./chartOfAccountsData";
import { AccountFormModal, ArchiveAccountModal, type AccountFormRequest, type ArchiveRequest } from "./chartOfAccountsModal";

const MENU_ITEM =
  "flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]";
const MENU_BUTTON = `w-full ${MENU_ITEM} text-start`;

type TypeFilterValue = "all" | AccountCategoryKey;

const ChartOfAccounts = () => {
  const [groups] = useState<AccountGroup[]>(ACCOUNT_GROUPS);
  const [expanded, setExpanded] = useState<Record<AccountCategoryKey, boolean>>(() =>
    Object.fromEntries(ACCOUNT_GROUPS.map((group) => [group.key, group.defaultExpanded])) as Record<
      AccountCategoryKey,
      boolean
    >,
  );
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<TypeFilterValue>("all");
  const [importOpen, setImportOpen] = useState(false);
  const [accountFormRequest, setAccountFormRequest] = useState<AccountFormRequest | null>(null);
  const [archiveRequest, setArchiveRequest] = useState<ArchiveRequest | null>(null);

  const query = search.trim().toLowerCase();

  const visibleGroups = groups
    .map((group) => {
      const typeMatch = typeFilter === "all" || typeFilter === group.key;
      const rows = typeMatch ? group.rows.filter((row) => !query || row.searchKey.includes(query)) : [];
      return { group, rows };
    })
    .filter((entry) => entry.rows.length > 0);

  const showEmptyState = visibleGroups.length === 0;
  // A matching group is force-expanded while a search or type filter is active.
  const filtering = !!query || typeFilter !== "all";
  const isGroupExpanded = (key: AccountCategoryKey) => filtering || expanded[key];

  usePrelineDropdowns(groups.flatMap((group) => group.rows.map((row) => row.number)).join());

  const toggleGroup = (key: AccountCategoryKey) => setExpanded((current) => ({ ...current, [key]: !current[key] }));

  const setAllGroups = (expand: boolean) =>
    setExpanded(Object.fromEntries(groups.map((group) => [group.key, expand])) as Record<AccountCategoryKey, boolean>);

  const rowMenu = (group: AccountGroup, row: AccountRow) => (
    <span className="hs-dropdown [--placement:bottom-end] relative">
      <button
        type="button"
        className="hs-dropdown-toggle header-icon-btn !size-7"
        aria-haspopup="menu"
        aria-expanded="false"
        aria-label="گزینه‌های بیشتر"
      >
        <i className="icon-more-vertical text-[13px]" />
      </button>
      <span
        className="block hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 hidden transition-[opacity,margin] duration mt-1 w-40 surface-card !p-1.5 z-50"
        role="menu"
        aria-orientation="vertical"
      >
        <Link to={all_routes.ledgerExplorer} className={MENU_ITEM}>
          <i className="icon-book-open text-[13px]" />
          View Ledger
        </Link>
        <button
          type="button"
          className={MENU_BUTTON}
          onClick={() =>
            setAccountFormRequest({
              mode: "edit",
              number: row.number,
              name: row.name,
              type: group.category,
              balance: row.balanceInput,
            })
          }
        >
          <i className="icon-edit text-[13px]" />
          ویرایش
        </button>
        <button
          type="button"
          className={`${MENU_BUTTON} ${row.status === "Archived" ? "text-success-600" : "text-danger-600"}`}
          onClick={() =>
            setArchiveRequest({ number: row.number, name: row.name, isRestore: row.status === "Archived" })
          }
        >
          <i className={`${row.status === "Archived" ? "icon-rotate-ccw" : "icon-archive"} text-[13px]`} />
          {row.status === "Archived" ? "Restore" : "Archive"}
        </button>
      </span>
    </span>
  );

  return (
    <>
      <Breadcrumb title="Chart of Accounts" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link to={all_routes.ledgerExplorer} className="header-icon-btn" aria-label="بازگشت">
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">Chart of Accounts</h1>
              <p className="text-[12px] mt-0.5 text-tertiary">{ACCOUNTS_SUMMARY_LABEL}</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setImportOpen(true)}>
              <i className="icon-file-up text-[13px]" />
              ورود اطلاعات
            </button>
            <Link to={all_routes.accountMapping} className="btn btn-outline !text-[12.5px]">
              <i className="icon-link-2 text-[13px]" />
              Account Mapping
            </Link>
            <button
              type="button"
              className="btn btn-primary !text-[12.5px]"
              onClick={() => setAccountFormRequest({ mode: "add", number: "", name: "", type: "Assets", balance: "" })}
            >
              <i className="icon-plus text-[13px]" />
              Add Account
            </button>
          </div>
        </div>

        {/* ============ Category summary strip ============ */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3.5">
          {CATEGORY_SUMMARY.map((card) => (
            <div key={card.category} className="surface-card p-4">
              <p className="text-[11px] flex items-center gap-1.5 text-tertiary">
                <i className={card.icon} />
                {card.category}
              </p>
              <p className="text-[16px] font-display font-bold mt-1">{card.amount}</p>
              <p className="text-[10.5px] mt-0.5 text-tertiary">{card.countLabel}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="xl:col-span-8 space-y-4">
            {/* Toolbar */}
            <div className="surface-card p-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="relative flex-1 min-w-[200px]">
                  <i className="icon-search absolute top-1/2 -translate-y-1/2 start-3 text-[14px] text-tertiary" />
                  <input
                    type="text"
                    placeholder="Search account name or number…"
                    className="w-full ps-9 pe-3 py-2 rounded-lg text-[12.5px] outline-none bg-sunken-bordered"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                  />
                </div>
                <Select
                  aria-label="Account type"
                  options={TYPE_FILTER_OPTIONS}
                  value={typeFilter}
                  onChange={(value) => setTypeFilter((value as TypeFilterValue) ?? "all")}
                  isSearchable={false}
                />
                <button type="button" className="btn btn-outline !text-[12px]" onClick={() => setAllGroups(true)}>
                  <i className="icon-chevrons-down text-[12px]" />
                  Expand All
                </button>
                <button type="button" className="btn btn-outline !text-[12px]" onClick={() => setAllGroups(false)}>
                  <i className="icon-chevrons-up text-[12px]" />
                  Collapse All
                </button>
              </div>
            </div>

            {/* Account tree */}
            <div className="surface-card p-3">
              {visibleGroups.map(({ group, rows }) => (
                <div key={group.key} className="coa-group rounded-lg mt-1 first:mt-0">
                  <button
                    type="button"
                    className="coa-group-toggle w-full flex items-center justify-between p-2.5 rounded-md hover:bg-[var(--surface-sunken)]"
                    onClick={() => toggleGroup(group.key)}
                  >
                    <span className="flex items-center gap-2 text-[13px] font-bold">
                      <i
                        className={`coa-chevron icon-chevron-${isGroupExpanded(group.key) ? "down" : "right"} text-[12px] text-tertiary`}
                      />
                      <i className={group.icon} />
                      {group.code} · {group.category}
                    </span>
                    <span className="text-[12px] font-semibold">{group.totalDisplay}</span>
                  </button>
                  <div className={`coa-group-body ps-8${isGroupExpanded(group.key) ? "" : " hidden"}`}>
                    {rows.map((row) => (
                      <div key={row.number} className="coa-row flex items-center justify-between p-2 rounded-md hover:bg-[var(--surface-sunken)]">
                        <span className="text-[12.5px] text-secondary">
                          {row.number} · {row.name}
                        </span>
                        <span className="flex items-center gap-3">
                          <span className="text-[12px] text-tertiary">{row.balanceDisplay}</span>
                          <span className={`badge-soft ${row.status === "Active" ? "badge-success" : "badge-neutral"}`}>
                            {row.status}
                          </span>
                          {rowMenu(group, row)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
              {showEmptyState && (
                <p className="text-center py-8 text-[12.5px] text-tertiary">No accounts match your search.</p>
              )}
            </div>
          </div>

          {/* Right rail */}
          <div className="xl:col-span-4 space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-4">Balance by Category</h2>
              <div className="flex items-center gap-4">
                <div className="relative shrink-0 rounded-full grid place-items-center coa-category-donut">
                  <div className="grid place-items-center rounded-full w-[58px] h-[58px] bg-[var(--surface-card)]">
                    <span className="text-[9.5px] font-semibold text-center text-tertiary">
                      86
                      <br />
                      accounts
                    </span>
                  </div>
                </div>
                <div className="flex-1 space-y-1.5">
                  {CATEGORY_SHARE.map((share) => (
                    <div key={share.category} className="flex items-center justify-between text-[11px]">
                      <span className="flex items-center gap-1.5">
                        <span className={`size-2 rounded-full ${share.dotClass}`} />
                        {share.category}
                      </span>
                      <span className="font-semibold">{share.percent}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-display font-bold text-[13px]">Recently Added</h2>
                <span className="badge-soft badge-neutral">Last 30 days</span>
              </div>
              <div className="space-y-3">
                {RECENT_ACCOUNT_ACTIVITY.map((activity) => (
                  <div key={activity.id} className="flex items-center gap-2.5">
                    <span className={activity.iconWrapClass}>
                      <i className={activity.iconClass} />
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-[12px] font-semibold truncate">{activity.label}</p>
                      <p className="text-[10.5px] text-tertiary">{activity.dateLabel}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">Mapping Status</h2>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[12px] font-medium">{MAPPING_STATUS.mappedLabel}</span>
                <span className="text-[12px] font-semibold text-primary-600">{MAPPING_STATUS.percentLabel}</span>
              </div>
              <div className="h-1.5 rounded-full overflow-hidden bg-sunken">
                <div className={MAPPING_STATUS.barClassName} />
              </div>
              <Link to={all_routes.accountMapping} className="btn btn-outline w-full justify-center !text-[12px] mt-4">
                Review Unmapped Accounts
              </Link>
            </div>
          </div>
        </div>
      </main>

      <AccountFormModal request={accountFormRequest} onClose={() => setAccountFormRequest(null)} />
      <ArchiveAccountModal request={archiveRequest} onClose={() => setArchiveRequest(null)} />
      <ImportModal open={importOpen} onClose={() => setImportOpen(false)} entity="Chart of Accounts" />
    </>
  );
};

export default ChartOfAccounts;
