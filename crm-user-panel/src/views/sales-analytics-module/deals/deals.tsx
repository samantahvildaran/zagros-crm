import { useState, type MouseEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import {
  DataTableLength,
  DataTablePagination,
  DataTableSearch,
  DataTableTh,
} from "../../../components/data-table/DataTableControls";
import DateRangePicker from "../../../components/date-range-picker/DateRangePicker";
import {
  matchesGroup,
  matchesRange,
  matchesSelect,
  useFilterDrawer,
  type FilterValues,
} from "../../../components/filter-drawer/useFilterDrawer";
import ExportModal from "../../../components/import-export/ExportModal";
import ImportModal from "../../../components/import-export/ImportModal";
import ImageWithBasePath from "../../../components/image-with-base-path";
import ActionModal, { type ActionRequest } from "../../../components/modal/ActionModal";
import ShareModal from "../../../components/modal/ShareModal";
import Select from "../../../components/select/Select";
import { LAST_ROW_CELL_STYLE, useDataTable } from "../../../hooks/useDataTable";
import { useKanban } from "../../../hooks/useKanban";
import { usePrelineDropdowns } from "../../../hooks/usePrelineDropdowns";
import { all_routes } from "../../../routes/all_routes";
import {
  companyFromName,
  DEAL_FILTERS,
  DEAL_STAGES,
  DEALS,
  dealSlug,
  formatCardDate,
  formatListDate,
  formatMoney,
  formatStageTotal,
  OPEN_STAGES,
  OWNER_AVATAR,
  STAGE_NAMES,
  STAGE_PROBABILITY,
  TOOLBAR_OWNERS,
  type Deal,
  type DealStage,
} from "./dealsData";
import { AddDealModal, DealsFilterDrawer, EditDealModal, type DealEdits, type NewDeal } from "./dealsModal";

const MENU_ITEM =
  "w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start";
const MENU_LINK =
  "flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]";
const MENU_PANEL =
  "hidden mt-1 w-44 surface-card !p-1.5 z-50 hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 transition-[opacity,margin] duration";
const STAGE_BY_NAME = Object.fromEntries(DEAL_STAGES.map((stage) => [stage.stage, stage]));

const ACTIONS = {
  lost: {
    title: "Mark deal as lost?",
    message: "The deal will be moved to the Lost stage and removed from active pipeline totals.",
    icon: "icon-x-circle",
    bg: "var(--color-warning-100)",
    color: "var(--color-warning-700)",
    confirmBg: "var(--color-warning-600)",
    confirmLabel: "Mark Lost",
  },
  reopen: {
    title: "Reopen this deal?",
    message: "The deal will be moved back to an active pipeline stage.",
    icon: "icon-move-right",
    bg: "var(--color-primary-100)",
    color: "var(--color-primary-700)",
    confirmBg: "var(--color-primary-600)",
    confirmLabel: "Reopen Deal",
    showSelect: true,
  },
  delete: {
    title: "Delete deal?",
    message: "This action cannot be undone. The deal will be permanently removed.",
    icon: "icon-trash-2",
    bg: "var(--color-danger-100)",
    color: "var(--color-danger-700)",
    confirmBg: "var(--color-danger-600)",
    confirmLabel: "Delete",
  },
};

const COLUMNS = ["Deal", "Owner", "Value", "Stage", "Probability", "Expected Close"];
const options = (values: string[]) => values.map((value) => ({ value, label: value }));
const probabilityOf = (deal: Deal) => (deal.stage === "Won" ? 100 : deal.stage === "Lost" ? 0 : deal.probability);
const stageLabel = (deal: Deal) => (deal.stage === "Lost" ? `Lost · ${deal.reason ?? "Not specified"}` : deal.stage);

const matchesDrawer = (deal: Deal, filters: FilterValues | null) => {
  if (!filters) return true;
  const { min, max } = DEAL_FILTERS.ranges.value;
  return (
    matchesGroup(filters.checks.Stage, deal.stage) &&
    matchesSelect(filters.selects.owner, "All Owners", deal.owner) &&
    matchesSelect(filters.selects.source, "All Sources", deal.source) &&
    matchesRange(filters.ranges.value, deal.value, { min, max }) &&
    matchesGroup(filters.tags, deal.types)
  );
};

const INITIAL_COLUMNS = STAGE_NAMES.map((stage) => ({
  stage,
  cards: DEALS.filter((deal) => deal.stage === stage),
}));

const Deals = () => {
  const navigate = useNavigate();
  const board = useKanban(INITIAL_COLUMNS);
  const [view, setView] = useState<"board" | "list">("board");
  const [search, setSearch] = useState("");
  const [ownerFilter, setOwnerFilter] = useState("Owner: All");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [addOpen, setAddOpen] = useState(false);
  const [editing, setEditing] = useState<Deal | null>(null);
  const [action, setAction] = useState<ActionRequest | null>(null);
  const [share, setShare] = useState({ open: false, name: "Northwind – POS Rollout" });
  const [importOpen, setImportOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [nextId, setNextId] = useState(15);
  const filters = useFilterDrawer(DEAL_FILTERS);

  // A card's stage is its column (cards move between columns by drag and drop).
  const deals = board.columns.flatMap((column) =>
    column.cards.map((deal) => ({ ...deal, stage: column.stage as DealStage })),
  );
  const query = search.trim().toLowerCase();
  const matchesToolbar = (deal: Deal) =>
    (!query || `${deal.name} ${deal.company}`.toLowerCase().includes(query)) &&
    (ownerFilter === "Owner: All" || deal.owner === ownerFilter);
  const visibleDeals = deals.filter((deal) => matchesToolbar(deal) && matchesDrawer(deal, filters.applied));
  const visibleIds = new Set(visibleDeals.map((deal) => deal.id));
  const draftCount = deals.filter((deal) => matchesToolbar(deal) && matchesDrawer(deal, filters.values)).length;

  const table = useDataTable(visibleDeals, {
    cellText: (deal, column) =>
      [
        deal.name,
        deal.owner,
        formatMoney(deal.value),
        stageLabel(deal),
        `${probabilityOf(deal)}%`,
        formatListDate(deal.close),
      ][column] ?? "",
    rowText: (deal) => [deal.name, deal.company, deal.owner, formatMoney(deal.value), stageLabel(deal)].join("\n"),
    sortValue: (deal, column) => {
      if (column === 2) return deal.value;
      if (column === 3) return STAGE_NAMES.indexOf(deal.stage);
      if (column === 4) return probabilityOf(deal);
      if (column === 5) return deal.close ?? "";
      return undefined;
    },
  });
  usePrelineDropdowns(`${view}|${deals.map((deal) => `${deal.id}:${deal.stage}`).join()}|${table.rows.length}`);

  // Removes the deal from its column, applies the patch and, when the stage changes, puts it on
  // top of the new column.
  const updateDeal = (id: string, patch: Partial<Deal>) =>
    board.setColumns((columns) => {
      const current = columns
        .flatMap((column) => column.cards.map((deal) => ({ deal, stage: column.stage })))
        .find((entry) => entry.deal.id === id);
      if (!current) return columns;
      const target = patch.stage ?? (current.stage as DealStage);
      const updated = { ...current.deal, ...patch, stage: target };
      if (target === current.stage) {
        return columns.map((column) => ({
          ...column,
          cards: column.cards.map((deal) => (deal.id === id ? updated : deal)),
        }));
      }
      return columns.map((column) => {
        const cards = column.cards.filter((deal) => deal.id !== id);
        return column.stage === target ? { ...column, cards: [updated, ...cards] } : { ...column, cards };
      });
    });

  const removeDeal = (id: string) =>
    board.setColumns((columns) =>
      columns.map((column) => ({ ...column, cards: column.cards.filter((deal) => deal.id !== id) })),
    );

  const openAction = (kind: keyof typeof ACTIONS, deal: Deal) =>
    setAction({
      ...ACTIONS[kind],
      onConfirm: (selected) => {
        if (kind === "delete") removeDeal(deal.id);
        if (kind === "lost") {
          updateDeal(deal.id, { stage: "Lost", reason: deal.reason ?? "Not specified", reopenStage: deal.stage });
        }
        if (kind === "reopen") {
          const stage = (selected as DealStage) || deal.reopenStage || "New";
          updateDeal(deal.id, { stage, probability: deal.probability || STAGE_PROBABILITY[stage] });
        }
      },
    });

  const addDeal = (values: NewDeal) => {
    const deal: Deal = {
      id: `deal-${nextId}`,
      name: values.name,
      company: companyFromName(values.name),
      value: values.value,
      stage: values.stage,
      probability: STAGE_PROBABILITY[values.stage],
      close: values.close,
      owner: values.owner,
      avatar: OWNER_AVATAR[values.owner],
      source: "Website",
      types: ["New Business"],
    };
    setNextId((id) => id + 1);
    board.setColumns((columns) =>
      columns.map((column) => (column.stage === deal.stage ? { ...column, cards: [deal, ...column.cards] } : column)),
    );
    setAddOpen(false);
  };

  const saveEdits = (edits: DealEdits) => {
    if (!editing) return;
    const avatar = edits.owner === editing.owner ? editing.avatar : OWNER_AVATAR[edits.owner];
    const patch: Partial<Deal> = { ...edits, avatar };
    if (edits.stage === "Lost" && editing.stage !== "Lost") {
      patch.reason = editing.reason ?? "Not specified";
      patch.reopenStage = editing.stage;
    }
    updateDeal(editing.id, patch);
    setEditing(null);
  };

  const openCard = (event: MouseEvent<HTMLElement>) => {
    if ((event.target as HTMLElement).closest(".hs-dropdown")) return;
    navigate(all_routes.dealView);
  };

  const renderMenu = (deal: Deal, variant: "card" | "row") => (
    <div
      className={`hs-dropdown [--placement:bottom-end] relative shrink-0${variant === "row" ? " inline-block" : ""}`}
    >
      <button
        type="button"
        className={`hs-dropdown-toggle header-icon-btn ${variant === "row" ? "!size-8" : "!size-7"}`}
        aria-haspopup="menu"
        aria-expanded="false"
        aria-label="گزینه‌های بیشتر"
      >
        <i className={`icon-more-vertical ${variant === "row" ? "text-[15px]" : "text-[14px]"}`} />
      </button>
      <div className={MENU_PANEL} role="menu" aria-orientation="vertical">
        <Link to={all_routes.dealView} className={MENU_LINK}>
          <i className="icon-eye text-[13px]" />
          مشاهده
        </Link>
        {deal.stage === "Lost" ? (
          <button type="button" className={MENU_ITEM} onClick={() => openAction("reopen", deal)}>
            <i className="icon-move-right text-[13px]" />
            Reopen Deal
          </button>
        ) : (
          <>
            <button type="button" className={MENU_ITEM} onClick={() => setEditing(deal)}>
              <i className="icon-pencil text-[13px]" />
              ویرایش
            </button>
            <button type="button" className={MENU_ITEM} onClick={() => setShare({ open: true, name: deal.name })}>
              <i className="icon-share-2 text-[13px]" />
              اشتراک‌گذاری
            </button>
          </>
        )}
        <div className="h-px my-1 u-background-border-subtle" />
        {deal.stage !== "Won" && deal.stage !== "Lost" && (
          <button type="button" className={MENU_ITEM} onClick={() => openAction("lost", deal)}>
            <i className="icon-x-circle text-[13px]" />
            Mark Lost
          </button>
        )}
        <button
          type="button"
          className={`${MENU_ITEM} u-color-color-danger-600`}
          onClick={() => openAction("delete", deal)}
        >
          <i className="icon-trash-2 text-[13px]" />
          حذف
        </button>
      </div>
    </div>
  );

  const renderCard = (deal: Deal) => {
    const stage = STAGE_BY_NAME[deal.stage];
    return (
      <div
        key={deal.id}
        className={`deal-kanban-card surface-card !p-3.5 cursor-pointer${stage.card}${board.isDragging(deal.id) ? " is-dragging" : ""}`}
        {...board.getCardProps(deal)}
        onClick={openCard}
      >
        <div className="flex items-start justify-between gap-2 mb-2">
          <p className="font-semibold text-[12.5px] leading-snug">{deal.name}</p>
          {renderMenu(deal, "card")}
        </div>
        <p className="text-[11px] mb-2.5 u-color-text-tertiary">{deal.company}</p>
        <div className="flex items-center justify-between">
          <span className={`font-display font-bold text-[13.5px]${deal.stage === "Lost" ? " line-through" : ""}`}>
            {formatMoney(deal.value)}
          </span>
          {deal.stage === "Won" ? (
            <span className="badge-soft badge-success !text-[10px] !py-0 !px-1.5">
              <i className="icon-check text-[8px]" />
              100%
            </span>
          ) : deal.stage === "Lost" ? (
            <span className="badge-soft badge-danger !text-[10px] !py-0 !px-1.5">
              <i className="icon-x text-[8px]" />
              Lost
            </span>
          ) : (
            <span className={`text-[10.5px] font-semibold ${stage.probText}`}>{deal.probability}%</span>
          )}
        </div>
        {deal.stage === "Lost" && (
          <p className="text-[10.5px] mt-1.5 u-color-text-tertiary">Reason: {deal.reason ?? "Not specified"}</p>
        )}
        {deal.stage !== "Won" && deal.stage !== "Lost" && (
          <div className="h-1 rounded-full overflow-hidden mt-1.5 u-background-surface-sunken">
            <div className={`h-full rounded-full ${stage.color}`} style={{ width: `${deal.probability}%` }} />
          </div>
        )}
        <div className="flex items-center justify-between mt-3 pt-2.5 border-t u-border-color-border-subtle">
          <span className="flex items-center gap-1.5 text-[11px]">
            <ImageWithBasePath
              src={`assets/img/avatar/${deal.avatar}.jpg`}
              className="size-5 rounded-full"
              alt={`${deal.owner} profile photo`}
            />
            {deal.owner}
          </span>
          <span
            className={`text-[10.5px] ${deal.stage === "Negotiation" ? "font-semibold u-color-color-warning-600" : "u-color-text-tertiary"}`}
          >
            {formatCardDate(deal.close)}
          </span>
        </div>
      </div>
    );
  };

  const lastRowId = table.rows[table.rows.length - 1]?.id;

  return (
    <>
      <Breadcrumb title="معاملات" />
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        {/* ============ Page Title ============ */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display font-bold text-[21px]">معاملات</h1>
            <p className="text-[12.5px] mt-1 u-color-text-tertiary">$1.84M pipeline value across 64 active deals</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setImportOpen(true)}>
              <i className="icon-file-up text-[13px]" />
              ورود اطلاعات
            </button>
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setExportOpen(true)}>
              <i className="icon-file-down text-[13px]" />
              خروجی
            </button>
            <button type="button" className="btn btn-primary !text-[12.5px]" onClick={() => setAddOpen(true)}>
              <i className="icon-plus text-[13px]" />
              Add Deal
            </button>
          </div>
        </div>

        {/* ============ Toolbar ============ */}
        <div className="surface-card p-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 min-w-[200px] max-w-xs">
              <i className="icon-search absolute top-1/2 -translate-y-1/2 start-3 text-[13px] pointer-events-none u-color-text-tertiary" />
              <input
                type="text"
                placeholder="جستجوی معاملات یا شرکت‌ها..."
                aria-label="جستجوی معاملات یا شرکت‌ها"
                className="w-full py-2 ps-8 pe-2.5 rounded-lg text-[12.5px] outline-none focus:!outline-none focus:!shadow-none u-background-surface-sunken_border-1px-solid-border-subtle_box"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>
            <Select
              aria-label="Deal owner"
              options={options(TOOLBAR_OWNERS)}
              value={ownerFilter}
              onChange={(value) => setOwnerFilter(value ?? "Owner: All")}
            />
            <DateRangePicker
              aria-label="بازهٔ زمانی"
              className="btn btn-outline !text-[12.5px] cursor-pointer focus:!outline-none focus:!shadow-none focus-visible:!outline-none focus-visible:!shadow-none u-width-auto_min-width-190px_box-shadow-none"
              defaultValue={[new Date(2026, 6, 1), new Date(2026, 6, 20)]}
            />
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setDrawerOpen(true)}>
              <i className="icon-sliders-horizontal text-[13px]" />
              Filters
              {filters.appliedCount > 0 && (
                <span className="badge-soft badge-primary !text-[10px] !py-0 !px-1.5">{filters.appliedCount}</span>
              )}
            </button>
            <div className="flex items-center gap-1 rounded-lg p-1 ms-auto u-background-surface-sunken">
              {(["board", "list"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  aria-pressed={view === mode}
                  className={`view-toggle-btn${view === mode ? " is-active" : ""} flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-[12px] font-semibold`}
                  onClick={() => setView(mode)}
                >
                  <i className={`${mode === "board" ? "icon-columns-3" : "icon-list"} text-[13px]`} />
                  {mode === "board" ? "Board" : "List"}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ============ Pipeline Board ============ */}
        <div className={view === "board" ? undefined : "hidden"}>
          <div className="overflow-x-auto scroll-thin pb-2">
            <div className="flex items-start gap-4 min-w-max">
              {DEAL_STAGES.map(({ stage, color }) => {
                const cards = (board.columns.find((column) => column.stage === stage)?.cards ?? [])
                  .filter((deal) => visibleIds.has(deal.id))
                  .map((deal) => ({ ...deal, stage }));
                const total = cards.reduce((sum, deal) => sum + deal.value, 0);
                return (
                  <div key={stage} className="w-[280px] shrink-0 kanban-col">
                    <div className="flex items-center justify-between mb-3 px-1">
                      <span className="flex items-center gap-2 text-[12.5px] font-display font-bold">
                        <span className={`size-2 rounded-full ${color}`} />
                        {stage}
                        <span className="kanban-count text-[11px] font-medium u-color-text-tertiary">
                          {cards.length}
                        </span>
                      </span>
                      <span className="kanban-total text-[11px] font-semibold u-color-text-tertiary">
                        {formatStageTotal(total)}
                      </span>
                    </div>
                    <div
                      className={`deal-kanban-list space-y-2.5 kanban-list${board.isDropTarget(stage) ? " is-drop-target" : ""}`}
                      {...board.getListProps(stage)}
                    >
                      {cards.map(renderCard)}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ============ List View ============ */}
        <div className={`${view === "list" ? "" : "hidden "}surface-card !p-3.5 overflow-hidden`}>
          <div className="pb-3 flex items-center justify-between gap-3 flex-wrap">
            <h2 className="text-[15px] font-display font-bold">Deal List</h2>
            <div className="flex items-center">
              <div>
                <DataTableSearch value={table.search} onChange={table.setSearch} />
              </div>
            </div>
          </div>
          <div className="overflow-x-auto scroll-thin">
            <table className="datatable data-table w-full min-w-[900px]">
              <thead>
                <tr>
                  {COLUMNS.map((label, index) => (
                    <DataTableTh key={label} column={index} sort={table.sort} onSort={table.toggleSort}>
                      {label}
                    </DataTableTh>
                  ))}
                  <DataTableTh className="w-10" sort={table.sort} onSort={table.toggleSort} />
                </tr>
              </thead>
              <tbody>
                {table.rows.map((deal) => {
                  const cellStyle = deal.id === lastRowId ? LAST_ROW_CELL_STYLE : undefined;
                  const stage = STAGE_BY_NAME[deal.stage];
                  return (
                    <tr key={deal.id}>
                      <td style={cellStyle}>
                        <Link
                          to={all_routes.dealView}
                          className="font-semibold hover:underline u-color-color-primary-600"
                        >
                          {deal.name}
                        </Link>
                        <p className="text-[11px] mt-0.5 u-color-text-tertiary">{deal.company}</p>
                      </td>
                      <td style={cellStyle}>
                        <span className="flex items-center gap-2">
                          <ImageWithBasePath
                            src={`assets/img/avatar/${deal.avatar}.jpg`}
                            className="size-7 rounded-full"
                            alt={`${deal.owner} profile photo`}
                          />
                          <span>{deal.owner}</span>
                        </span>
                      </td>
                      <td className="font-semibold" style={cellStyle}>
                        {formatMoney(deal.value)}
                      </td>
                      <td style={cellStyle}>
                        <span className={`badge-soft ${stage.badge}`}>
                          <i className={`${stage.badgeIcon} text-[9px]`} />
                          {stageLabel(deal)}
                        </span>
                      </td>
                      <td className="u-color-text-tertiary" style={cellStyle}>
                        {probabilityOf(deal)}%
                      </td>
                      <td
                        className={deal.stage === "Negotiation" ? "u-color-color-warning-600" : "u-color-text-tertiary"}
                        style={cellStyle}
                      >
                        {formatListDate(deal.close)}
                      </td>
                      <td style={cellStyle}>{renderMenu(deal, "row")}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {/* DataTables Controls */}
          <div className="grid grid-cols-12 gap-2 p-3.5 border-t u-border-color-border-subtle">
            <div className="sm:col-span-6 col-span-12">
              <div className="flex justify-center sm:block">
                <DataTableLength value={table.pageSize} onChange={table.setPageSize} />
              </div>
            </div>
            <div className="sm:col-span-6 col-span-12 flex items-center sm:justify-end justify-center">
              <div className="flex justify-center sm:block">
                <DataTablePagination page={table.page} totalPages={table.totalPages} onChange={table.setPage} />
              </div>
            </div>
            <div className="hidden">{table.info}</div>
          </div>
        </div>

        {/* ============ Empty State (no deal matches the search or filters) ============ */}
        <div
          className={`${visibleDeals.length === 0 ? "flex" : "hidden"} surface-card p-10 flex-col items-center text-center`}
        >
          <span className="grid place-items-center size-14 rounded-2xl mb-4 u-background-surface-sunken">
            <i className="icon-inbox text-[24px] u-color-text-tertiary" />
          </span>
          <h3 className="font-display font-bold text-[15px]">No deals found</h3>
          <p className="text-[12.5px] mt-1 max-w-sm u-color-text-tertiary">
            Try adjusting your search or filters to find the deal you're looking for.
          </p>
          <button type="button" className="btn btn-primary !text-[12.5px] mt-4" onClick={() => setAddOpen(true)}>
            <i className="icon-plus text-[13px]" />
            Add Deal
          </button>
        </div>
      </main>

      <DealsFilterDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        filters={filters}
        resultCount={draftCount}
      />
      <AddDealModal open={addOpen} onClose={() => setAddOpen(false)} onAdd={addDeal} />
      <EditDealModal deal={editing} onClose={() => setEditing(null)} onSave={saveEdits} />
      <ActionModal request={action} onClose={() => setAction(null)} selectOptions={OPEN_STAGES} />
      <ShareModal
        open={share.open}
        onClose={() => setShare((current) => ({ ...current, open: false }))}
        title="اشتراک‌گذاری معامله"
        link={`https://dreamsadmin-crm.com/deals/${dealSlug(share.name)}`}
      />
      <ImportModal open={importOpen} onClose={() => setImportOpen(false)} entity="Deals" />
      <ExportModal open={exportOpen} onClose={() => setExportOpen(false)} entity="Deals" />
    </>
  );
};

export default Deals;
