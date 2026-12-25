import { useMemo, useState } from "react";
import Select from "../../../components/select/Select";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { usePrelineDropdowns } from "../../../hooks/usePrelineDropdowns";
import { all_routes } from "../../../routes/all_routes";
import { WIRE_CARDS, type WireCard } from "./internationalWiresData";
import { NewWireModal, WireDetailsModal, WireSuccessModal } from "./internationalWiresModal";

const InternationalWires = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [currencyFilter, setCurrencyFilter] = useState("all");
  const [newWireOpen, setNewWireOpen] = useState(false);
  const [wireSuccessOpen, setWireSuccessOpen] = useState(false);
  const [selectedWire, setSelectedWire] = useState<WireCard | null>(null);

  const filteredWires = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return WIRE_CARDS.filter((wire) => {
      if (statusFilter !== "all" && wire.status !== statusFilter) return false;
      if (currencyFilter !== "all" && wire.currency !== currencyFilter) return false;
      if (term && !wire.search.includes(term)) return false;
      return true;
    });
  }, [searchTerm, statusFilter, currencyFilter]);

  usePrelineDropdowns(filteredWires.map((wire) => wire.id).join());

  return (
    <>
      <Breadcrumb title="International Wires" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display font-bold text-[19px]">International Wires</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              6 active corridors · cross-border payments &amp; FX
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link to={all_routes.transferHistory} className="btn btn-outline !text-[12.5px]">
              <i className="icon-history text-[13px]" />
              تاریخچه
            </Link>
            <button
              type="button"
              className="btn btn-primary !text-[12.5px]"
              onClick={() => setNewWireOpen(true)}
            >
              <i className="icon-plus text-[13px]" />
              New Wire Transfer
            </button>
          </div>
        </div>
        {/* ============ Stats ============ */}
        <div className="surface-card !p-0 overflow-hidden">
          <div className="grid grid-cols-2 lg:grid-cols-5">
            <div className="p-4 border-e u-border-color-border-subtle">
              <p className="text-[11px] u-color-text-tertiary">Sent This Month</p>
              <p className="text-[19px] font-display font-bold leading-none mt-1.5">$192,440</p>
            </div>
            <div className="p-4 lg:border-e u-border-color-border-subtle">
              <p className="text-[11px] u-color-text-tertiary">Active Corridors</p>
              <p className="text-[19px] font-display font-bold leading-none mt-1.5">6</p>
            </div>
            <div className="p-4 border-e u-border-color-border-subtle">
              <p className="text-[11px] u-color-text-tertiary">Avg. FX Margin</p>
              <p className="text-[19px] font-display font-bold leading-none mt-1.5 u-color-color-info-600">0.35%</p>
            </div>
            <div className="p-4 lg:border-e u-border-color-border-subtle">
              <p className="text-[11px] u-color-text-tertiary">Pending Wires</p>
              <p className="text-[19px] font-display font-bold leading-none mt-1.5 u-color-color-warning-600">2</p>
            </div>
            <div className="p-4">
              <p className="text-[11px] u-color-text-tertiary">Avg. Settlement</p>
              <p className="text-[19px] font-display font-bold leading-none mt-1.5">
                1.4 <span className="text-[11px] font-normal u-color-text-tertiary">روز</span>
              </p>
            </div>
          </div>
        </div>
        {/* ============ AI Insight ============ */}
        <div className="ai-callout p-4 rounded-2xl relative overflow-hidden">
          <div className="absolute -top-8 -end-8 size-24 rounded-full opacity-[0.12] blur-2xl pointer-events-none u-background-linear-gradient-135deg-color-primary-600-color-ac" />
          <div className="flex items-start gap-3 relative">
            <span className="grid place-items-center size-8 rounded-lg shrink-0 text-white shadow-sm u-background-linear-gradient-135deg-color-primary-600-color-ac">
              <i className="icon-sparkles text-[13px]" />
            </span>
            <p className="text-[12.5px]">
              <span className="font-semibold">FX timing tip:</span> USD/GBP has strengthened 1.1% this week.
              Consider settling the Global Freight Partners wire now rather than waiting — the compliance hold is
              the only thing blocking it.
            </p>
          </div>
        </div>
        {/* ============ Toolbar ============ */}
        <div className="surface-card p-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 min-w-[200px]">
              <i className="icon-search absolute top-1/2 -translate-y-1/2 start-3 text-[14px] u-color-text-tertiary" />
              <input
                type="text"
                id="wireSearchInput"
                placeholder="Search recipient, SWIFT or country…"
                className="w-full ps-9 pe-3 py-2 rounded-lg text-[12.5px] outline-none bg-sunken-bordered"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
              />
            </div>
            <Select
              inputId="wireStatusFilter"
              options={[
                { value: "all", label: "All Status" },
                { value: "completed", label: "Completed" },
                { value: "processing", label: "Processing" },
                { value: "hold", label: "Awaiting Compliance" },
              ]}
              value={statusFilter}
              onChange={(value) => setStatusFilter(value ?? "")}
            />
            <Select
              inputId="wireCurrencyFilter"
              options={[
                { value: "all", label: "All Currencies" },
                { value: "eur", label: "EUR" },
                { value: "gbp", label: "GBP" },
                { value: "jpy", label: "JPY" },
                { value: "sek", label: "SEK" },
                { value: "aed", label: "AED" },
                { value: "hkd", label: "HKD" },
              ]}
              value={currencyFilter}
              onChange={(value) => setCurrencyFilter(value ?? "")}
            />
          </div>
        </div>
        {/* ============ Wire grid ============ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5" id="wireGrid">
          {filteredWires.map((wire) => (
            <div
              key={wire.id}
              className="wire-tile relative space-y-2.5"
              data-status={wire.status}
              data-currency={wire.currency}
              data-search={wire.search}
            >
              <div className={wire.cardVariantClass}>
                <div className="relative flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <span className={wire.countryBadgeClass}>{wire.countryCode}</span>
                    <span className={wire.pairTextClass}>{wire.pairText}</span>
                  </span>
                  <i className={wire.headerIconClass} />
                </div>
                <p className="relative text-[13.5px] font-semibold mt-4">{wire.name}</p>
                <p className={wire.subtitleClass}>{wire.subtitle}</p>
                <div className={wire.amountsWrapClass}>
                  <div>
                    <p className={wire.amountLabelClass}>You send</p>
                    <p className="text-[15px] font-display font-bold mt-0.5">{wire.sendAmount}</p>
                  </div>
                  <div className="text-end">
                    <p className={wire.amountLabelClass}>They receive</p>
                    <p className="text-[15px] font-display font-bold mt-0.5">{wire.receiveAmount}</p>
                  </div>
                </div>
              </div>
              <div className="hs-dropdown [--placement:bottom-end] absolute top-4 end-4">
                <button
                  type="button"
                  className={wire.dropdownToggleClass}
                  aria-haspopup="menu"
                  aria-expanded="false"
                  aria-label="گزینه‌های بیشتر"
                >
                  <i className="icon-more-vertical text-[14px]" />
                </button>
                <div
                  className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 transition-[opacity,margin] duration hidden mt-1 w-44 surface-card !p-1.5 z-50"
                  role="menu"
                  aria-orientation="vertical"
                >
                  <button
                    type="button"
                    className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start"
                    onClick={() => setSelectedWire(wire)}
                  >
                    <i className="icon-eye text-[13px]" />
                    مشاهده جزئیات
                  </button>
                  <button
                    type="button"
                    className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start"
                    onClick={() => setSelectedWire(wire)}
                  >
                    <i className={`${wire.secondaryAction.icon} text-[13px]`} />
                    {wire.secondaryAction.label}
                  </button>
                  {wire.showRepeatWire && (
                    <button
                      type="button"
                      className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] text-start"
                      onClick={() => setNewWireOpen(true)}
                    >
                      <i className="icon-repeat text-[13px]" />
                      Repeat Wire
                    </button>
                  )}
                </div>
              </div>
              <div className="surface-card !p-3">
                {wire.footer.variant === "status" ? (
                  <>
                    <div className="flex items-center justify-between text-[11px] u-color-text-tertiary mb-1">
                      <span>FX rate</span>
                      <span className="font-semibold text-[var(--text-primary)]">{wire.footer.rate}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className={wire.footer.badgeClass}>
                        <i className={wire.footer.badgeIcon} />
                        {wire.footer.badgeText}
                      </span>
                      <span className="text-[10.5px] u-color-text-tertiary">{wire.footer.sentText}</span>
                    </div>
                  </>
                ) : (
                  <>
                    <p className="text-[11px] text-tertiary flex items-center gap-1.5">
                      <i className="icon-shield-alert text-[11px] u-color-color-warning-600" />
                      {wire.footer.holdText}
                    </p>
                    <p className="text-[10.5px] mt-1.5 text-tertiary">{wire.footer.subtext}</p>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
        {filteredWires.length === 0 && (
          <p id="wireGridEmpty" className="text-center text-[12.5px] u-color-text-tertiary py-10">
            No wires match your search or filters.
          </p>
        )}
      </main>

      <NewWireModal
        open={newWireOpen}
        onClose={() => setNewWireOpen(false)}
        onSend={() => {
          setNewWireOpen(false);
          setWireSuccessOpen(true);
        }}
      />
      <WireDetailsModal wire={selectedWire} onClose={() => setSelectedWire(null)} />
      <WireSuccessModal open={wireSuccessOpen} onClose={() => setWireSuccessOpen(false)} />
    </>
  );
};

export default InternationalWires;
