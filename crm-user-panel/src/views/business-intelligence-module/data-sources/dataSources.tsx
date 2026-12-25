import { useState } from "react";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import Select from "../../../components/select/Select";
import Toast from "../../../components/toast/Toast";
import { usePrelineDropdowns } from "../../../hooks/usePrelineDropdowns";
import { useToast } from "../../../hooks/useToast";
import {
  ApiDocsModal,
  ConnectSourceModal,
  DeleteSourceModal,
  EditSourceModal,
  SourceDetailsModal,
  type SourceDetails,
} from "./modal";
import { SOURCE_TYPES, type SourceType } from "./sourceTypes";

type Health = "Healthy" | "Degraded" | "Failed" | "Disabled";

type Source = {
  name: string;
  type: string;
  owner: string;
  since: string;
  env: { label: string; tone: string };
  // Card top bar, icon chip and icon (written out so Tailwind generates the classes).
  bar: string;
  chip: string;
  icon: string;
  records: string;
  size: string;
  frequency: string;
  uptime: string;
  uptimeTone: string;
  footer: { icon: string; text: string; danger?: boolean };
  health: Health;
  lastSync: string;
};

const SOURCES: Source[] = [
  {
    name: "Stripe API",
    type: "API",
    owner: "Finance",
    since: "Mar 2024",
    env: { label: "Production", tone: "badge-info" },
    bar: "h-1 bg-[linear-gradient(90deg,var(--color-info-500),var(--color-info-700,var(--color-info-600)))]",
    chip: "is-info",
    icon: "icon-plug",
    records: "812K",
    size: "6.2 GB",
    frequency: "Real-time",
    uptime: "99.98%",
    uptimeTone: "u-color-color-success-600",
    footer: { icon: "icon-zap", text: "128ms avg latency" },
    health: "Healthy",
    lastSync: "Synced 5 min ago",
  },
  {
    name: "Shopify Webhook",
    type: "Webhook",
    owner: "Ecommerce",
    since: "Feb 2024",
    env: { label: "Production", tone: "badge-neutral" },
    bar: "h-1 bg-[linear-gradient(90deg,var(--color-neutral-400),var(--color-neutral-600,var(--color-neutral-500)))]",
    chip: "is-neutral",
    icon: "icon-webhook",
    records: "2.6M",
    size: "12.1 GB",
    frequency: "Real-time",
    uptime: "99.95%",
    uptimeTone: "u-color-color-success-600",
    footer: { icon: "icon-zap", text: "64ms avg latency" },
    health: "Healthy",
    lastSync: "Synced just now",
  },
  {
    name: "MySQL – CRM",
    type: "Database",
    owner: "Sales Ops",
    since: "Nov 2021",
    env: { label: "Deprecated", tone: "badge-danger" },
    bar: "h-1 bg-[linear-gradient(90deg,var(--color-danger-500),var(--color-danger-700,var(--color-danger-600)))]",
    chip: "is-danger",
    icon: "icon-database",
    records: "—",
    size: "—",
    frequency: "Daily",
    uptime: "Offline",
    uptimeTone: "u-color-color-danger-600",
    footer: { icon: "icon-alert-octagon", text: "Connection timeout · 3 days ago", danger: true },
    health: "Failed",
    lastSync: "Synced 3 days ago",
  },
  {
    name: "Meta Ads API",
    type: "API",
    owner: "Marketing",
    since: "Aug 2024",
    env: { label: "Production", tone: "badge-primary" },
    bar: "h-1 bg-[linear-gradient(90deg,var(--color-primary-500),var(--color-primary-700))]",
    chip: "is-primary",
    icon: "icon-plug",
    records: "328K",
    size: "2.8 GB",
    frequency: "Every 15 min",
    uptime: "99.6%",
    uptimeTone: "u-color-color-success-600",
    footer: { icon: "icon-zap", text: "210ms avg latency" },
    health: "Healthy",
    lastSync: "Synced 14 min ago",
  },
];

const HEALTH_BADGE: Record<Health, { tone: string; icon: string }> = {
  Healthy: { tone: "badge-success", icon: "icon-check" },
  Degraded: { tone: "badge-warning", icon: "icon-alert-triangle" },
  Failed: { tone: "badge-danger", icon: "icon-x" },
  Disabled: { tone: "badge-neutral", icon: "icon-pause" },
};
const HEALTH_DOT: Record<Health, string> = {
  Healthy: "u-background-color-success-500",
  Degraded: "u-background-color-warning-500",
  Failed: "u-background-color-danger-500",
  Disabled: "u-background-color-neutral-400",
};

const TYPE_OPTIONS = ["All Types", "Database", "API", "Spreadsheet", "Webhook"].map((value) => ({
  value,
  label: value,
}));
const STATUS_OPTIONS = ["All Statuses", "Healthy", "Degraded", "Failed"].map((value) => ({ value, label: value }));
const MENU_ITEM =
  "w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start";

const HealthBadge = ({ health }: { health: Health }) => (
  <span className={`badge-soft ${HEALTH_BADGE[health].tone}`}>
    <i className={`${HEALTH_BADGE[health].icon} text-[9px]`} />
    {health}
  </span>
);

const DataSources = () => {
  const [sources, setSources] = useState(SOURCES);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All Types");
  const [statusFilter, setStatusFilter] = useState("All Statuses");
  const [dialog, setDialog] = useState<"docs" | "connect" | null>(null);
  const [details, setDetails] = useState<SourceDetails | null>(null);
  const [editing, setEditing] = useState<string | null>(null);
  const [deleting, setDeleting] = useState<string | null>(null);
  const toast = useToast();

  const query = search.trim().toLowerCase();
  const visible = sources.filter(
    (source) =>
      (!query || [source.name, source.type, source.owner].some((field) => field.toLowerCase().includes(query))) &&
      (typeFilter === "All Types" || source.type === typeFilter) &&
      (statusFilter === "All Statuses" || source.health === statusFilter),
  );
  usePrelineDropdowns(visible.map((source) => source.name).join());

  const update = (name: string, change: Partial<Source>) =>
    setSources((current) => current.map((source) => (source.name === name ? { ...source, ...change } : source)));

  const sync = (source: Source) => {
    update(source.name, { health: "Healthy", lastSync: "Synced just now" });
    toast.show(`Sync triggered for ${source.name}`);
  };
  const toggleDisabled = (source: Source) => {
    const disabling = source.health !== "Disabled";
    update(source.name, { health: disabling ? "Disabled" : "Healthy" });
    toast.show(`${source.name} ${disabling ? "disabled" : "enabled"}`);
  };
  const viewDetails = (source: Source) =>
    setDetails({
      name: source.name,
      type: source.type,
      owner: source.owner,
      records: source.records,
      lastSync: source.lastSync,
      health: <HealthBadge health={source.health} />,
    });
  const rename = (name: string) => {
    if (editing && name !== editing && sources.some((source) => source.name === name)) {
      toast.show(`A source named ${name} already exists`);
      return;
    }
    if (editing) update(editing, { name });
    setEditing(null);
    toast.show("Connection updated");
  };
  const remove = () => {
    if (!deleting) return;
    setSources((current) => current.filter((source) => source.name !== deleting));
    toast.show(`${deleting} deleted`);
    setDeleting(null);
  };
  const connect = ({ name, type }: { name: string; type: SourceType }) => {
    if (sources.some((source) => source.name === name)) {
      toast.show(`A source named ${name} already exists`);
      return;
    }
    const meta = SOURCE_TYPES.find((option) => option.label === type) ?? SOURCE_TYPES[0];
    setSources((current) => [
      ...current,
      {
        name,
        type,
        owner: "You",
        since: new Date().toLocaleDateString("en-US", { month: "short", year: "numeric" }),
        env: { label: "Production", tone: "badge-primary" },
        bar: "h-1 bg-[linear-gradient(90deg,var(--color-primary-500),var(--color-primary-700))]",
        chip: meta.chip,
        icon: meta.icon,
        records: "—",
        size: "—",
        frequency: "Real-time",
        uptime: "100%",
        uptimeTone: "u-color-color-success-600",
        footer: { icon: "icon-zap", text: "Connected just now" },
        health: "Healthy",
        lastSync: "Synced just now",
      },
    ]);
    setDialog(null);
    toast.show(`${name} connected`);
  };

  return (
    <>
      <Breadcrumb title="منابع داده" />
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display font-bold text-[21px]">منابع داده</h1>
            <p className="text-[12.5px] mt-1 u-color-text-tertiary">
              Manage connections powering your analytics pipelines
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setDialog("docs")}>
              <i className="icon-terminal text-[13px]" />
              API Docs
            </button>
            <button type="button" className="btn btn-primary !text-[12.5px]" onClick={() => setDialog("connect")}>
              <i className="icon-plug text-[13px]" />
              Connect Source
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          {/* ============ Source Table ============ */}
          <div className="xl:col-span-8 space-y-4">
            <div className="surface-card p-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="relative flex-1 min-w-[200px]">
                  <i className="icon-search absolute top-1/2 -translate-y-1/2 start-3 text-[14px] u-color-text-tertiary" />
                  <input
                    type="text"
                    placeholder="Search sources…"
                    aria-label="Search sources"
                    className="w-full ps-9 pe-3 py-2 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                  />
                </div>
                <Select
                  aria-label="Source type"
                  options={TYPE_OPTIONS}
                  value={typeFilter}
                  onChange={(value) => setTypeFilter(value ?? "All Types")}
                />
                <Select
                  aria-label="Health"
                  options={STATUS_OPTIONS}
                  value={statusFilter}
                  onChange={(value) => setStatusFilter(value ?? "All Statuses")}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {visible.map((source) => {
                const retry = source.health === "Failed";
                return (
                  <div
                    key={source.name}
                    className="surface-card is-interactive !p-0 overflow-hidden flex flex-col h-full"
                  >
                    <div className={source.bar} />
                    <div className="p-4 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <span className="flex items-center gap-2.5">
                          <span className="relative shrink-0">
                            <span className={`icon-chip ${source.chip} size-10`}>
                              <i className={`${source.icon} text-[16px]`} />
                            </span>
                            <span
                              className={`absolute -bottom-0.5 -end-0.5 size-2.5 rounded-full ${HEALTH_DOT[source.health]} shadow-[0_0_0_2px_var(--surface-raised)]`}
                            />
                          </span>
                          <span>
                            <span className="flex items-center gap-1.5 flex-wrap">
                              <span className="font-semibold text-[13.5px]">{source.name}</span>
                              <span className={`badge-soft ${source.env.tone} !text-[9.5px] !py-0.5 !px-1.5`}>
                                {source.env.label}
                              </span>
                            </span>
                            <span className="text-[11px] u-color-text-tertiary">
                              {source.type} · {source.owner} · {source.since}
                            </span>
                          </span>
                        </span>
                        <div className="hs-dropdown [--placement:bottom-end] relative">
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
                            className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 hidden transition-[opacity,margin] duration mt-1 w-44 surface-card !p-1.5 z-50"
                            role="menu"
                            aria-orientation="vertical"
                          >
                            <button type="button" className={MENU_ITEM} onClick={() => viewDetails(source)}>
                              <i className="icon-eye text-[13px]" />
                              مشاهده جزئیات
                            </button>
                            <button type="button" className={MENU_ITEM} onClick={() => setEditing(source.name)}>
                              <i className="icon-edit text-[13px]" />
                              Edit Connection
                            </button>
                            <button type="button" className={MENU_ITEM} onClick={() => sync(source)}>
                              <i className="icon-refresh-cw text-[13px]" />
                              {retry ? "Retry Connection" : "Sync Now"}
                            </button>
                            <div className="h-px my-1 u-background-border-subtle" />
                            <button type="button" className={MENU_ITEM} onClick={() => toggleDisabled(source)}>
                              <i
                                className={`${source.health === "Disabled" ? "icon-play" : "icon-pause"} text-[13px]`}
                              />
                              {source.health === "Disabled" ? "Enable" : "Disable"}
                            </button>
                            <button
                              type="button"
                              className={`${MENU_ITEM} u-color-color-danger-600`}
                              onClick={() => setDeleting(source.name)}
                            >
                              <i className="icon-trash-2 text-[13px]" />
                              حذف
                            </button>
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-4 gap-2 mt-3.5 pt-3 border-t u-border-color-border-subtle">
                        {[
                          { value: source.records, label: "Records" },
                          { value: source.size, label: "Data Size" },
                          { value: source.frequency, label: "Sync Freq." },
                          { value: source.uptime, label: "Uptime", tone: source.uptimeTone },
                        ].map((stat) => (
                          <div key={stat.label}>
                            <p className={`text-[13px] font-semibold leading-none${stat.tone ? ` ${stat.tone}` : ""}`}>
                              {stat.value}
                            </p>
                            <p className="text-[10.5px] mt-1 u-color-text-tertiary">{stat.label}</p>
                          </div>
                        ))}
                      </div>
                      <div className="flex items-center justify-between mt-3 pt-3 border-t u-border-color-border-subtle">
                        <span
                          className={`flex items-center gap-1.5 text-[11px] ${
                            source.footer.danger ? "u-color-color-danger-600" : "u-color-text-tertiary"
                          }`}
                        >
                          <i className={`${source.footer.icon} text-[11px]`} />
                          {source.footer.text}
                        </span>
                      </div>
                    </div>
                    <div className="px-4 py-2.5 flex items-center justify-between u-background-surface-sunken">
                      <span>
                        <HealthBadge health={source.health} />
                      </span>
                      <span className="flex items-center gap-2">
                        <span className="text-[11px] u-color-text-tertiary">{source.lastSync}</span>
                        <button
                          type="button"
                          className="header-icon-btn !size-6"
                          title={retry ? "Retry connection" : "Sync now"}
                          aria-label={retry ? "Retry connection" : "Sync now"}
                          onClick={() => sync(source)}
                        >
                          <i className="icon-refresh-cw text-[11px]" />
                        </button>
                      </span>
                    </div>
                  </div>
                );
              })}
              {visible.length === 0 && (
                <div className="sm:col-span-2 surface-card p-10 flex flex-col items-center text-center">
                  <span className="grid place-items-center size-14 rounded-2xl mb-4 u-background-surface-sunken">
                    <i className="icon-inbox text-[24px] u-color-text-tertiary" />
                  </span>
                  <h3 className="font-display font-bold text-[15px]">No sources found</h3>
                  <p className="text-[12.5px] mt-1 max-w-sm u-color-text-tertiary">
                    Try adjusting your search or filters.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* ============ Right Rail ============ */}
          <div className="xl:col-span-4 space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">Integration Health</h2>
              <div className="flex items-center gap-4">
                <div className="rounded-full shrink-0 w-[84px] h-[84px] bg-[conic-gradient(var(--color-success-500)_0%_83%,var(--color-danger-500)_83%_100%)]">
                  <div className="rounded-full grid place-items-center m-2 u-width-68px_height-68px_background-surface-raised">
                    <span className="text-[16px] font-bold">83%</span>
                  </div>
                </div>
                <div className="space-y-1.5 text-[11.5px]">
                  <p className="flex items-center gap-1.5">
                    <span className="size-2 rounded-full u-background-color-success-500" />
                    15 Healthy
                  </p>
                  <p className="flex items-center gap-1.5">
                    <span className="size-2 rounded-full u-background-color-warning-500" />1 Degraded
                  </p>
                  <p className="flex items-center gap-1.5">
                    <span className="size-2 rounded-full u-background-color-danger-500" />2 Failed
                  </p>
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">API Usage (24h)</h2>
              <p className="text-[19px] font-display font-bold">
                1.2M <span className="text-[11.5px] font-normal u-color-text-tertiary">/ 2M requests</span>
              </p>
              <div className="h-1.5 rounded-full overflow-hidden mt-2 u-background-surface-sunken">
                <div className="h-full rounded-full w-[60%] bg-[var(--color-info-500)]" />
              </div>
              <p className="text-[11px] mt-2 u-color-text-tertiary">Resets in 6h 24m</p>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">Recent Error Log</h2>
              <div className="space-y-3">
                {[
                  {
                    icon: "icon-alert-octagon",
                    tone: "u-color-color-danger-500",
                    text: "MySQL – CRM: connection timeout",
                    when: "3 days ago",
                  },
                  {
                    icon: "icon-alert-triangle",
                    tone: "u-color-color-warning-500",
                    text: "Google Sheets: rate limit warning",
                    when: "1 hour ago",
                  },
                  {
                    icon: "icon-key-round",
                    tone: "u-color-color-danger-500",
                    text: "Klaviyo API: authentication expired",
                    when: "2 days ago",
                  },
                ].map((error) => (
                  <div key={error.text} className="flex items-start gap-2.5">
                    <i className={`${error.icon} text-[13px] mt-0.5 ${error.tone}`} />
                    <div>
                      <p className="text-[12px] font-medium">{error.text}</p>
                      <p className="text-[10.5px] u-color-text-tertiary">{error.when}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      <ApiDocsModal open={dialog === "docs"} onClose={() => setDialog(null)} />
      <ConnectSourceModal open={dialog === "connect"} onClose={() => setDialog(null)} onConnect={connect} />
      <SourceDetailsModal details={details} onClose={() => setDetails(null)} />
      <EditSourceModal name={editing} onClose={() => setEditing(null)} onSave={rename} />
      <DeleteSourceModal name={deleting} onClose={() => setDeleting(null)} onConfirm={remove} />
      <Toast message={toast.message} />
    </>
  );
};

export default DataSources;
