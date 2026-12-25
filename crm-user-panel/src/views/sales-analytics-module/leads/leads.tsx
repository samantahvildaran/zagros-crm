import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import DateRangePicker from "../../../components/date-range-picker/DateRangePicker";
import ActionModal, { type ActionRequest } from "../../../components/modal/ActionModal";
import Select from "../../../components/select/Select";
import AsyncEntitySelect from "../../../components/select/AsyncEntitySelect";
import { apiDelete, apiGet, apiPatch, apiPost } from "../../../core/api/apiClient";
import { useKanban, type KanbanColumn } from "../../../hooks/useKanban";
import LeadBoardCard, { LeadOwnerModal } from "./LeadBoardCard";
import LeadToFollowUpModal from "./LeadToFollowUpModal";
import { all_routes } from "../../../routes/all_routes";
import { AddLeadModal, type LeadApiRecord, type LeadOptionsResponse, type LeadCreatePayload } from "./leadsModal";
import { leadAssessment } from "./leadScoring";
import { LEAD_BOARD_COLUMNS as STAGES, leadBoardStage as stageOf } from "./leadPresentation";
import type { LeadBoardStage as StageKey } from "./leadScoring";

type BoardLead = LeadApiRecord & { boardStage: StageKey };

const EMPTY_COLUMNS: KanbanColumn<BoardLead>[] = STAGES.map((item) => ({ stage: item.stage, cards: [] }));
const option = (value: string, label: string) => ({ value, label });
const fa = (value: number) => value.toLocaleString("fa-IR");
const money = (value: number | string | null | undefined) => `${Number(value || 0).toLocaleString("fa-IR")} ریال`;
const toColumns = (rows: LeadApiRecord[]): KanbanColumn<BoardLead>[] =>
  STAGES.map((item) => ({
    stage: item.stage,
    cards: rows.filter((lead) => stageOf(lead) === item.stage).map((lead) => ({ ...lead, boardStage: item.stage })),
  }));

const definitionRows = (options: LeadOptionsResponse | null, type: string) =>
  (options?.definitions || []).filter((row) => row.type === type && row.isActive !== false);

const SUMMARY_META = [
  { key: "total", chip: "icon-chip is-primary size-9", icon: "icon-target", label: "کل سرنخ‌ها", bars: [45, 60, 50, 75, 65, 85, 100], tone: "primary" },
  { key: "month", chip: "icon-chip is-info size-9", icon: "icon-sparkles", label: "جدید در این ماه", bars: [40, 35, 55, 48, 70, 82, 100], tone: "info" },
  { key: "qualified", chip: "icon-chip is-success size-9", icon: "icon-badge-check", label: "سرنخ‌های واجد شرایط", bars: [60, 68, 55, 72, 78, 90, 100], tone: "success" },
  { key: "conversion", chip: "icon-chip is-accent size-9", icon: "icon-percent", label: "نرخ تبدیل", bars: [100, 92, 80, 85, 70, 75, 65], tone: "accent" },
] as const;

const Leads = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [rows, setRows] = useState<LeadApiRecord[]>([]);
  const [optionsData, setOptionsData] = useState<LeadOptionsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [sourceFilter, setSourceFilter] = useState("all");
  const [temperatureFilter, setTemperatureFilter] = useState("all");
  const [ownerFilter, setOwnerFilter] = useState("all");
  const [dateRange, setDateRange] = useState<[Date, Date] | null>(null);
  const aiLeadSuggestion = searchParams.get('create') === '1'
    ? (location.state as { aiSuggestedAction?: { type?: string; payload?: Partial<LeadCreatePayload> } } | null)?.aiSuggestedAction
    : undefined;
  const [addOpen, setAddOpen] = useState(searchParams.get("create") === "1");
  const [addVariant, setAddVariant] = useState<"quick" | "full">("full");
  const [editingLead, setEditingLead] = useState<LeadApiRecord | null>(null);
  const [assigningLead, setAssigningLead] = useState<LeadApiRecord | null>(null);
  const [action, setAction] = useState<ActionRequest | null>(null);
  const [savingStage, setSavingStage] = useState(false);
  const [leadToConvert, setLeadToConvert] = useState<LeadApiRecord | null>(null);
  const [convertingId, setConvertingId] = useState<string | null>(null);
  const [conversionError, setConversionError] = useState("");
  const stageSaveLock = useRef(false);
  const boardRef = useRef<HTMLDivElement>(null);
  const cardPositions = useRef(new Map<string, DOMRect>());

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const [leadRows, opts] = await Promise.all([
        apiGet<LeadApiRecord[]>("/leads"),
        apiGet<LeadOptionsResponse>("/leads/options"),
      ]);
      setRows(Array.isArray(leadRows) ? leadRows : []);
      setOptionsData(opts);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "دریافت سرنخ‌ها ناموفق بود");
    } finally {
      setLoading(false);
    }
  }, []);

  const board = useKanban<BoardLead>(EMPTY_COLUMNS, {
    moveOnDragOver: false,
    onDropCard: async (card, stage) => {
      await changeStage(card, stage);
    },
  });

  useLayoutEffect(() => {
    const nextPositions = new Map<string, DOMRect>();
    const animations: Animation[] = [];
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    boardRef.current?.querySelectorAll<HTMLElement>("[data-kanban-card]").forEach(element => {
      const id = element.dataset.kanbanCard!;
      const next = element.getBoundingClientRect();
      const previous = cardPositions.current.get(id);
      nextPositions.set(id, next);
      if (!previous || reducedMotion) return;
      const x = previous.left - next.left;
      const y = previous.top - next.top;
      if (Math.abs(x) < 1 && Math.abs(y) < 1) return;
      animations.push(element.animate([
        { transform: `translate(${x}px, ${y}px)`, zIndex: 10 },
        { transform: "translate(0, 0)", zIndex: 10 },
      ], { duration: 420, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }));
    });
    cardPositions.current = nextPositions;
    return () => animations.forEach(animation => animation.cancel());
  }, [board.columns]);

  const changeStage = async (card: LeadApiRecord, stage: string) => {
      if (stageSaveLock.current || stageOf(card) === stage || !STAGES.some(item => item.stage === stage)) {
        board.setColumns(toColumns(filtered));
        return;
      }
      stageSaveLock.current = true;
      setSavingStage(true);
      setError("");
      try {
        const updated = await apiPatch<LeadApiRecord>(`/leads/${card.id}`, { qualification: { boardStage: stage } });
        setRows(current => current.map(row => row.id === card.id ? { ...row, ...updated } : row));
      } catch (reason) {
        board.setColumns(toColumns(filtered));
        setError(reason instanceof Error ? reason.message : "ذخیره وضعیت سرنخ ناموفق بود");
      } finally {
        stageSaveLock.current = false;
        setSavingStage(false);
      }
  };

  useEffect(() => { void load(); }, [load]);
  useEffect(() => { if (searchParams.get("create") === "1") { setAddVariant(aiLeadSuggestion?.type === 'CREATE_LEAD' ? 'full' : 'quick'); setAddOpen(true); } }, [searchParams, aiLeadSuggestion?.type]);

  const closeAdd = () => {
    setAddOpen(false);
    if (searchParams.has("create")) {
      const next = new URLSearchParams(searchParams);
      next.delete("create");
      setSearchParams(next, { replace: true });
    }
  };

  const filtered = useMemo(() => {
    return rows.filter((lead) => {
      if (temperatureFilter !== "all" && leadAssessment(lead.qualification?.scores).type !== temperatureFilter) return false;
      if (sourceFilter !== "all" && lead.sourceDefinitionId !== sourceFilter) return false;
      if (ownerFilter !== "all" && (lead.assignedUserId || "unassigned") !== ownerFilter) return false;
      if (dateRange) {
        const created = new Date(lead.createdAt).getTime();
        const start = new Date(dateRange[0]).setHours(0, 0, 0, 0);
        const end = new Date(dateRange[1]).setHours(23, 59, 59, 999);
        if (!Number.isFinite(created) || created < start || created > end) return false;
      }
      return true;
    });
  }, [rows, sourceFilter, ownerFilter, dateRange, temperatureFilter]);

  useEffect(() => { board.setColumns(toColumns(filtered)); }, [filtered]);

  const sourceOptions = [option("all", "همه منابع"), ...definitionRows(optionsData, "referral_source").map((row) => option(row.id, row.name || "بدون عنوان"))];

  const now = new Date();
  const newThisMonth = rows.filter((lead) => {
    const date = new Date(lead.createdAt);
    return date.getFullYear() === now.getFullYear() && date.getMonth() === now.getMonth();
  }).length;
  const qualified = rows.filter((lead) => stageOf(lead) === "closed").length;
  const conversion = rows.length ? (qualified / rows.length) * 100 : 0;
  const values: Record<string, string> = {
    total: fa(rows.length),
    month: fa(newThisMonth),
    qualified: fa(qualified),
    conversion: `${conversion.toLocaleString("fa-IR", { maximumFractionDigits: 1 })}٪`,
  };

  const deleteLead = (lead: LeadApiRecord) => {
    setAction({
      title: "حذف این سرنخ؟",
      message: "این سرنخ غیرفعال می‌شود و دیگر در لیست فعال نمایش داده نخواهد شد.",
      icon: "icon-trash-2",
      bg: "var(--color-danger-100)",
      color: "var(--color-danger-700)",
      confirmBg: "var(--color-danger-600)",
      confirmLabel: "حذف",
      onConfirm: async () => {
        await apiDelete(`/leads/${lead.id}`);
        await load();
      },
    });
  };

  // Convert only after persisting the follow-up. Retrying after a partial network
  // failure reuses an existing follow-up instead of creating a duplicate.
  const convertLead = async (productId: number) => {
    if (!leadToConvert || convertingId) return;
    const lead = leadToConvert;
    setConvertingId(lead.id);
    setConversionError("");
    try {
      type SavedFollowUp = { id: string; leadId: string | null };
      let existing = await apiGet<SavedFollowUp[]>(`/sales-followups?leadId=${encodeURIComponent(lead.id)}`);
      if (!Array.isArray(existing)) existing = [];
      if (!existing.some((row) => row.leadId === lead.id)) {
        const result = await apiPost<{ success: boolean; customerId: string }>(`/leads/${lead.id}/convert`);
        if (!result.success || !result.customerId) throw new Error("پرونده مشتری برای پیگیری فروش آماده نشد.");
        const payload = {
          customerId: result.customerId,
          leadId: lead.id,
          productId,
          successProbability: 50,
          note: lead.notes || lead.title || "پیگیری تبدیل‌شده از سرنخ فروش",
          ...(lead.nextFollowUpAt ? { nextFollowUpAt: lead.nextFollowUpAt } : {}),
        };
        try {
          await apiPost("/sales-followups", payload);
        } catch (createError) {
          // The server may have committed while the response was lost.
          const saved = await apiGet<SavedFollowUp[]>(`/sales-followups?leadId=${encodeURIComponent(lead.id)}`);
          if (!Array.isArray(saved) || !saved.some((row) => row.leadId === lead.id)) throw createError;
        }
      }
      // Never deactivate a lead before its follow-up exists on the server.
      await apiPatch(`/leads/${lead.id}`, { isActive: false });
      setRows((current) => current.filter((row) => row.id !== lead.id));
      setLeadToConvert(null);
      navigate(`${all_routes.salesFollowUpAdd}#sales-followups-list`);
    } catch (reason) {
      setConversionError(reason instanceof Error ? reason.message : "انتقال سرنخ به پیگیری فروش ناموفق بود.");
    } finally {
      setConvertingId(null);
    }
  };

  const renderCard = (lead: BoardLead) => (
    <div key={lead.id} className={"relative cursor-grab" + (board.isDragging(lead.id) ? " is-dragging" : "")} {...board.getCardProps(lead)} draggable={!savingStage}>
      <LeadBoardCard
        lead={lead}
        savingStage={savingStage}
        onStageChange={stage => void changeStage(lead, stage)}
        onEdit={() => setEditingLead(lead)}
        onAssign={() => setAssigningLead(lead)}
        onDelete={() => deleteLead(lead)}
        onConvert={() => { setConversionError(""); setLeadToConvert(lead); }}
        converting={convertingId === lead.id}
      />
    </div>
  );

  return (
    <>
      <Breadcrumb title="سرنخ‌ها" />
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full" dir="rtl">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display font-bold text-[21px]">سرنخ‌ها</h1>
            <p className="text-[12.5px] mt-1 u-color-text-tertiary">{fa(rows.length)} سرنخ در قیف فروش · {fa(newThisMonth)} سرنخ جدید در این ماه</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" className="btn btn-primary !text-[12.5px]" onClick={() => { setAddVariant("full"); setAddOpen(true); }}><i className="icon-user-plus text-[13px]" />سرنخ جدید</button>
          </div>
        </div>

        {error && <div className="surface-card p-4 text-[12.5px] u-color-color-danger-600">{error}</div>}

        <div className="surface-card !p-0 overflow-hidden">
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {SUMMARY_META.map((card, index) => (
              <div key={card.key} className={`p-4 relative ${index < 3 ? "lg:border-e u-border-color-border-subtle" : ""}`}>
                <div className="flex items-center justify-between mb-3">
                  <span className={card.chip}><i className={`${card.icon} text-[16px]`} /></span>
                </div>
                <p className="text-[21px] font-display font-bold leading-none">{loading ? "—" : values[card.key]}</p>
                <p className="text-[11.5px] mt-1.5 u-color-text-tertiary">{card.label}</p>
                <div className="flex items-end gap-0.5 h-6 mt-3">{card.bars.map((height, barIndex) => <div key={barIndex} className="flex-1 rounded-sm" style={{ height: `${height}%`, backgroundColor: `var(--color-${card.tone}-300)` }} />)}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="surface-card p-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <Select aria-label="منبع سرنخ" options={sourceOptions} value={sourceFilter} onChange={(value) => setSourceFilter(value || "all")} />
            <Select aria-label="نوع سرنخ" options={[option("all", "همه انواع سرنخ"), option("cold", "سرنخ سرد · ۰ تا ۴۹"), option("warm", "سرنخ گرم · ۵۰ تا ۷۹"), option("hot", "سرنخ داغ · ۸۰ تا ۱۰۰")]} value={temperatureFilter} onChange={value => setTemperatureFilter(value || "all")} />
            <AsyncEntitySelect aria-label="مسئول سرنخ" entity="user" extraOptions={[{ value: "unassigned", label: "بدون مسئول" }]} value={ownerFilter === "all" ? null : ownerFilter} onChange={(value) => setOwnerFilter(value || "all")} placeholder="همه مسئولان" isClearable />
            <DateRangePicker aria-label="بازه زمانی" value={dateRange} onChange={setDateRange} />
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => { setSourceFilter("all"); setOwnerFilter("all"); setDateRange(null); setTemperatureFilter("all"); }}><i className="icon-sliders-horizontal text-[13px]" />پاک‌کردن فیلترها</button>
          </div>
        </div>

        <div ref={boardRef} className="lead-board-grid scroll-thin">
          {STAGES.map(({ stage, label, color }) => {
            const cards = board.columns.find((column) => column.stage === stage)?.cards || [];
            const total = cards.reduce((sum, lead) => sum + Number(lead.estimatedValue || 0), 0);
            return (
              <div key={stage} className="surface-card !p-0 !overflow-visible kanban-col">
                <div className="p-3.5 border-b flex items-center justify-between u-border-color-border-subtle">
                  <span className="text-[13px] font-bold flex items-center gap-1.5"><span className={`size-2 rounded-full ${color}`} />{label}</span>
                </div>
                <p className="px-3.5 pt-2.5 text-[11.5px] u-color-text-tertiary kanban-total">{fa(cards.length)} سرنخ · {money(total)}</p>
                <div className={`p-3 space-y-3 min-h-[120px] kanban-list${board.isDropTarget(stage) ? " is-drop-target" : ""}`} {...board.getListProps(stage)}>
                  {cards.map((lead) => renderCard(lead))}
                  {!loading && cards.length === 0 && <div className="py-8 text-center text-[11.5px] u-color-text-tertiary">سرنخی در این مرحله نیست</div>}
                </div>
              </div>
            );
          })}
        </div>
      </main>

      <AddLeadModal open={addOpen} variant={addVariant} reviewFields={(location.state as { aiReviewFields?: string[] } | null)?.aiReviewFields} initialSuggestion={aiLeadSuggestion?.type === 'CREATE_LEAD' ? aiLeadSuggestion.payload : undefined} aiSuggestionId={aiLeadSuggestion?.type === 'CREATE_LEAD' ? (location.state as { aiSuggestionId?: string } | null)?.aiSuggestionId : undefined} onClose={closeAdd} onCreated={() => void load()} />
      <AddLeadModal open={Boolean(editingLead)} lead={editingLead} onClose={()=>setEditingLead(null)} onCreated={()=>void load()}/>
      {assigningLead && <LeadOwnerModal key={assigningLead.id} lead={assigningLead} onClose={()=>setAssigningLead(null)} onSaved={()=>void load()}/>}
      <ActionModal request={action} onClose={() => setAction(null)} />
      <LeadToFollowUpModal
        lead={leadToConvert}
        busy={convertingId !== null}
        error={conversionError}
        onClose={() => { if (!convertingId) { setLeadToConvert(null); setConversionError(""); } }}
        onConfirm={(productId) => { void convertLead(productId); }}
      />
    </>
  );
};

export default Leads;
