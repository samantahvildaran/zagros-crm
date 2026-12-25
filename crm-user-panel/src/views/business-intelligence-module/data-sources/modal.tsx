import { useEffect, useId, useState, type ReactNode } from "react";
import Modal from "../../../components/modal/Modal";
import { copyText } from "../../../utils/copyText";
import { SOURCE_TYPES, type SourceType } from "./sourceTypes";

const LABEL = "text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary";
const BULLETS = "••••••••••••";

const Header = ({
  id,
  title,
  subtitle,
  onClose,
}: {
  id: string;
  title: string;
  subtitle?: string;
  onClose: () => void;
}) => (
  <div className="flex items-center justify-between mb-4">
    {subtitle ? (
      <div>
        <h2 id={id} className="font-display font-bold text-[15px]">
          {title}
        </h2>
        <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">{subtitle}</p>
      </div>
    ) : (
      <h2 id={id} className="font-display font-bold text-[15px]">
        {title}
      </h2>
    )}
    <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
      <i className="icon-x text-[16px]" />
    </button>
  </div>
);

const ENDPOINTS = [
  { method: "GET", tone: "badge-success", path: "/sources" },
  { method: "POST", tone: "badge-primary", path: "/sources" },
  { method: "PATCH", tone: "badge-warning", path: "/sources/:id" },
  { method: "DELETE", tone: "badge-danger", path: "/sources/:id" },
  { method: "GET", tone: "badge-success", path: "/sources/:id/sync-log" },
];
const BASE_URL = "https://api.dreamsadmin.com/v1";

// "API Documentation". The base URL's copy button now copies.
export const ApiDocsModal = ({ open, onClose }: { open: boolean; onClose: () => void }) => {
  const id = useId();
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1500);
    return () => clearTimeout(timer);
  }, [copied]);

  return (
    <Modal open={open} onClose={onClose} labelledBy={id} dialogClassName="!max-w-[520px] p-5">
      <Header
        id={id}
        title="API Documentation"
        subtitle="Reference for connecting sources programmatically"
        onClose={onClose}
      />
      <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 u-color-text-tertiary">Base URL</p>
      <div className="flex items-center gap-2 p-2 rounded-lg mb-4 u-background-surface-sunken_border-1px-solid-border-subtle">
        <code className="flex-1 text-[12px] u-color-text-secondary">{BASE_URL}</code>
        <button
          type="button"
          className="header-icon-btn !size-8"
          aria-label={copied ? "Copied" : "Copy"}
          onClick={async () => setCopied(await copyText(BASE_URL))}
        >
          <i className={`${copied ? "icon-check" : "icon-copy"} text-[13px]`} />
        </button>
      </div>
      <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 u-color-text-tertiary">Endpoints</p>
      <div className="space-y-2 mb-4 max-h-[240px] overflow-y-auto scroll-thin pe-1">
        {ENDPOINTS.map((endpoint) => (
          <div
            key={`${endpoint.method} ${endpoint.path}`}
            className="flex items-center gap-2.5 p-2.5 rounded-lg u-background-surface-sunken"
          >
            <span className={`badge-soft ${endpoint.tone} !text-[10px] !py-0.5 !px-1.5 shrink-0`}>
              {endpoint.method}
            </span>
            <code className="text-[12px] truncate">{endpoint.path}</code>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2">
        <button type="button" className="btn btn-outline !text-[12.5px] flex-1" onClick={onClose}>
          بستن
        </button>
        <a href="#" className="btn btn-primary !text-[12.5px] flex-1" onClick={(event) => event.preventDefault()}>
          <i className="icon-book-open text-[13px]" />
          Full Reference
        </a>
      </div>
    </Modal>
  );
};

// "Connect a Data Source": the type picker (its active tile now shows), then Test & Connect adds the source;
// the name is required.
export const ConnectSourceModal = ({
  open,
  onClose,
  onConnect,
}: {
  open: boolean;
  onClose: () => void;
  onConnect: (source: { name: string; type: SourceType }) => void;
}) => {
  const id = useId();
  const [type, setType] = useState<SourceType>("Database");
  const [name, setName] = useState("");
  const [showErrors, setShowErrors] = useState(false);

  // Each opening starts a fresh form.
  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) {
      setType("Database");
      setName("");
      setShowErrors(false);
    }
  }

  const connect = () => {
    if (!name.trim()) {
      setShowErrors(true);
      return;
    }
    onConnect({ name: name.trim(), type });
  };

  return (
    <Modal open={open} onClose={onClose} labelledBy={id} dialogClassName="!max-w-[520px] p-5">
      <Header id={id} title="Connect a Data Source" onClose={onClose} />
      <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 u-color-text-tertiary">
        Choose a source type
      </p>
      <div className="grid grid-cols-3 gap-2.5 mb-2" role="radiogroup" aria-label="Source type">
        {SOURCE_TYPES.map((option) => {
          const active = option.label === type;
          return (
            <button
              key={option.label}
              type="button"
              role="radio"
              aria-checked={active}
              className={`source-type-btn${active ? " is-active" : ""} flex flex-col items-center gap-1.5 p-3 rounded-lg`}
              style={
                active
                  ? { background: "var(--color-primary-50)", boxShadow: "inset 0 0 0 1.5px var(--color-primary-500)" }
                  : undefined
              }
              onClick={() => setType(option.label)}
            >
              <span className={`icon-chip ${option.chip} size-9`}>
                <i className={`${option.icon} text-[16px]`} />
              </span>
              <span className="text-[11px] font-semibold">{option.label}</span>
            </button>
          );
        })}
      </div>
      <div className="space-y-3 mt-4">
        <div>
          <label className={LABEL} htmlFor={`${id}-name`}>
            Connection Name
          </label>
          <input
            id={`${id}-name`}
            type="text"
            placeholder="e.g. Postgres – Orders DB"
            className={`w-full field-control${showErrors && !name.trim() ? " !border-danger-500" : ""}`}
            aria-invalid={(showErrors && !name.trim()) || undefined}
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={LABEL} htmlFor={`${id}-host`}>
              Host
            </label>
            <input id={`${id}-host`} type="text" placeholder="db.example.com" className="w-full field-control" />
          </div>
          <div>
            <label className={LABEL} htmlFor={`${id}-port`}>
              Port
            </label>
            <input id={`${id}-port`} type="text" placeholder="5432" className="w-full field-control" />
          </div>
        </div>
        <div>
          <label className={LABEL} htmlFor={`${id}-key`}>
            API Key / Credentials
          </label>
          <input
            id={`${id}-key`}
            type="password"
            placeholder={BULLETS}
            className="w-full field-control"
            autoComplete="new-password"
          />
        </div>
      </div>
      <div className="flex items-center gap-2 mt-5">
        <button type="button" className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto" onClick={onClose}>
          انصراف
        </button>
        <button type="button" className="btn btn-primary !text-[12.5px] flex-1" onClick={connect}>
          <i className="icon-plug text-[13px]" />
          Test &amp; Connect
        </button>
      </div>
    </Modal>
  );
};

export const DeleteSourceModal = ({
  name,
  onClose,
  onConfirm,
}: {
  name: string | null;
  onClose: () => void;
  onConfirm: () => void;
}) => {
  const id = useId();
  const [shown, setShown] = useState(name);
  if (name && name !== shown) setShown(name);
  return (
    <Modal
      open={!!name}
      onClose={onClose}
      labelledBy={id}
      dialogClassName="!max-w-[360px] p-6 flex flex-col items-center text-center"
    >
      <span className="grid place-items-center size-11 rounded-full mb-4 u-background-color-danger-100_color-color-danger-700">
        <i className="icon-trash-2 text-[18px]" />
      </span>
      <p id={id} className="font-display font-bold text-[15px] mb-1">
        Delete data source?
      </p>
      <p className="text-[12.5px] mb-4 u-color-text-tertiary">
        This will permanently remove <span className="font-semibold">{shown}</span> and stop all syncing. This action
        cannot be undone.
      </p>
      <div className="flex items-center gap-2 w-full">
        <button type="button" className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto" onClick={onClose}>
          انصراف
        </button>
        <button
          type="button"
          className="btn !text-[12.5px] flex-1 u-background-color-danger-600_color-fff"
          onClick={onConfirm}
        >
          حذف
        </button>
      </div>
    </Modal>
  );
};

export type SourceDetails = {
  name: string;
  type: string;
  owner: string;
  records: string;
  lastSync: string;
  health: ReactNode;
};

export const SourceDetailsModal = ({ details, onClose }: { details: SourceDetails | null; onClose: () => void }) => {
  const id = useId();
  const [shown, setShown] = useState(details);
  if (details && details !== shown) setShown(details);
  const rows: [string, ReactNode][] = shown
    ? [
        ["Name", shown.name],
        ["Type", shown.type],
        ["Owner", shown.owner],
        ["Records", shown.records],
        ["Last Sync", shown.lastSync],
      ]
    : [];
  return (
    <Modal open={!!details} onClose={onClose} labelledBy={id} dialogClassName="!max-w-[400px] p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 id={id} className="font-display font-bold text-[15px]">
          Source Details
        </h2>
        <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
          <i className="icon-x text-[15px]" />
        </button>
      </div>
      <div className="space-y-2.5 text-[12.5px]">
        {rows.map(([label, value]) => (
          <div key={label} className="flex items-center justify-between">
            <span className="u-color-text-tertiary">{label}</span>
            <span className="font-semibold">{value}</span>
          </div>
        ))}
        <div className="flex items-center justify-between">
          <span className="u-color-text-tertiary">Health</span>
          <span>{shown?.health}</span>
        </div>
      </div>
      <button type="button" className="btn btn-primary w-full justify-center !text-[12.5px] mt-5" onClick={onClose}>
        بستن
      </button>
    </Modal>
  );
};

// "Edit Connection": Save renames the source.
export const EditSourceModal = ({
  name,
  onClose,
  onSave,
}: {
  name: string | null;
  onClose: () => void;
  onSave: (name: string) => void;
}) => {
  const id = useId();
  const [value, setValue] = useState(name ?? "");
  const [shown, setShown] = useState(name);
  if (name && name !== shown) {
    setShown(name);
    setValue(name);
  }
  const missing = !value.trim();

  return (
    <Modal open={!!name} onClose={onClose} labelledBy={id} dialogClassName="!max-w-[420px] p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 id={id} className="font-display font-bold text-[15px]">
          Edit Connection
        </h2>
        <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
          <i className="icon-x text-[15px]" />
        </button>
      </div>
      <div className="space-y-3">
        <div>
          <label className={LABEL} htmlFor={`${id}-name`}>
            Connection Name
          </label>
          <input
            id={`${id}-name`}
            type="text"
            className={`w-full field-control${missing ? " !border-danger-500" : ""}`}
            aria-invalid={missing || undefined}
            value={value}
            onChange={(event) => setValue(event.target.value)}
          />
        </div>
        <div>
          <label className={LABEL} htmlFor={`${id}-key`}>
            API Key / Credentials
          </label>
          <input
            id={`${id}-key`}
            type="password"
            placeholder={BULLETS}
            className="w-full field-control"
            autoComplete="new-password"
          />
        </div>
      </div>
      <div className="flex items-center gap-2 mt-5">
        <button type="button" className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto" onClick={onClose}>
          انصراف
        </button>
        <button
          type="button"
          className="btn btn-primary !text-[12.5px] flex-1"
          disabled={missing}
          onClick={() => onSave(value.trim())}
        >
          ذخیره تغییرات
        </button>
      </div>
    </Modal>
  );
};
