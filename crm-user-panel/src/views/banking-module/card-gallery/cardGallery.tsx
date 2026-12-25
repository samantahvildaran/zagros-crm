import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import Select from "../../../components/select/Select";
import { usePrelineDropdowns } from "../../../hooks/usePrelineDropdowns";
import { all_routes } from "../../../routes/all_routes";
import {
  CARD_GALLERY_STATS,
  CARD_NETWORK_OPTIONS,
  CARD_STATUS_OPTIONS,
  CARD_TILES,
  type CardActionRequest,
  type CardTile,
} from "./cardGalleryData";
import { CardActionModal, RequestCardModal, VirtualCardsModal } from "./cardGalleryModal";

const MENU_ITEM =
  "flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]";
const MENU_BUTTON = `w-full ${MENU_ITEM} text-start`;

const CardGallery = () => {
  const [cards, setCards] = useState<CardTile[]>(CARD_TILES);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [networkFilter, setNetworkFilter] = useState("all");
  const [requestCardOpen, setRequestCardOpen] = useState(false);
  const [virtualCardsOpen, setVirtualCardsOpen] = useState(false);
  const [cardActionRequest, setCardActionRequest] = useState<CardActionRequest | null>(null);

  const term = search.trim().toLowerCase();
  const visible = cards.filter((card) => {
    const matchesSearch = !term || `${card.cardHolder} ${card.last4}`.toLowerCase().includes(term);
    const matchesStatus = statusFilter === "all" || card.status === statusFilter;
    const matchesNetwork = networkFilter === "all" || card.network.toLowerCase() === networkFilter;
    return matchesSearch && matchesStatus && matchesNetwork;
  });

  usePrelineDropdowns(visible.map((card) => card.id).join());

  const askCardAction = (card: CardTile, action: CardActionRequest["action"]) =>
    setCardActionRequest({ action, cardId: card.id, cardHolder: card.cardHolder, cardLast4: card.last4 });

  const confirmCardAction = (request: CardActionRequest) => {
    if (request.action === "cancel") {
      setCards((current) => current.filter((card) => card.id !== request.cardId));
      return;
    }
    if (request.action === "freeze" || request.action === "unfreeze") {
      setCards((current) =>
        current.map((card) =>
          card.id === request.cardId ? { ...card, status: request.action === "freeze" ? "frozen" : "active" } : card,
        ),
      );
    }
  };

  return (
    <>
      <Breadcrumb title="Card Gallery" />
      <main className="p-4 lg:p-6 pb-0 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display font-bold text-[19px]">Card Gallery</h1>
            <p className="text-[12px] mt-0.5 text-tertiary">
              {CARD_GALLERY_STATS.total} cards issued across the organization
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => setVirtualCardsOpen(true)}
            >
              <i className="icon-globe-lock text-[13px]" />
              Virtual Cards
            </button>
            <button
              type="button"
              className="btn btn-primary !text-[12.5px]"
              onClick={() => setRequestCardOpen(true)}
            >
              <i className="icon-plus text-[13px]" />
              Request Card
            </button>
          </div>
        </div>
        {/* ============ Stats ============ */}
        <div className="surface-card !p-0 overflow-hidden">
          <div className="grid grid-cols-2 lg:grid-cols-5">
            <div className="p-4 border-e u-border-color-border-subtle">
              <p className="text-[11px] text-tertiary">Total Cards</p>
              <p className="text-[19px] font-display font-bold leading-none mt-1.5">{CARD_GALLERY_STATS.total}</p>
            </div>
            <div className="p-4 lg:border-e u-border-color-border-subtle">
              <p className="text-[11px] text-tertiary">فعال</p>
              <p className="text-[19px] font-display font-bold leading-none mt-1.5 u-color-color-success-600">
                {CARD_GALLERY_STATS.active}
              </p>
            </div>
            <div className="p-4 border-e u-border-color-border-subtle">
              <p className="text-[11px] text-tertiary">مسدود</p>
              <p className="text-[19px] font-display font-bold leading-none mt-1.5 u-color-color-info-600">
                {CARD_GALLERY_STATS.frozen}
              </p>
            </div>
            <div className="p-4 lg:border-e u-border-color-border-subtle">
              <p className="text-[11px] text-tertiary">Monthly Limit</p>
              <p className="text-[19px] font-display font-bold leading-none mt-1.5">
                {CARD_GALLERY_STATS.monthlyLimit}
              </p>
            </div>
            <div className="p-4">
              <p className="text-[11px] text-tertiary">Spent This Month</p>
              <p className="text-[19px] font-display font-bold leading-none mt-1.5 u-color-color-warning-600">
                {CARD_GALLERY_STATS.spentThisMonth}{" "}
                <span className="text-[11px] font-normal text-tertiary">· {CARD_GALLERY_STATS.spentPercent}</span>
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
              <span className="font-semibold">Utilization alert:</span> Sofia Reyes's and Priya Nair's cards are
              above 90% of their monthly limit. Consider raising their limits or reviewing upcoming large charges
              before they get declined.
            </p>
          </div>
        </div>
        {/* ============ Toolbar ============ */}
        <div className="surface-card p-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 min-w-[200px]">
              <i className="icon-search absolute top-1/2 -translate-y-1/2 start-3 text-[14px] text-tertiary" />
              <input
                type="text"
                placeholder="Search cardholder or last 4 digits…"
                className="w-full ps-9 pe-3 py-2 rounded-lg text-[12.5px] outline-none bg-sunken-bordered"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>
            <Select
              aria-label="Card status"
              options={CARD_STATUS_OPTIONS}
              value={statusFilter}
              onChange={(value) => setStatusFilter(value ?? "all")}
            />
            <Select
              aria-label="Card network"
              options={CARD_NETWORK_OPTIONS}
              value={networkFilter}
              onChange={(value) => setNetworkFilter(value ?? "all")}
            />
          </div>
        </div>
        {/* ============ Card grid ============ */}
        {visible.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {visible.map((card) => (
              <div key={card.id} className="card-tile relative space-y-2.5">
                <div className={`premium-card premium-card--${card.status === "frozen" ? "frozen" : card.theme}`}>
                  {card.status === "frozen" ? (
                    <>
                      <div className="relative flex items-center justify-between">
                        <span className="flex items-center gap-1.5">
                          <i className="icon-snowflake text-[14px] u-color-color-info-600" />
                          <span className="text-[10.5px] font-semibold uppercase tracking-[0.1em] u-color-color-info-600">
                            مسدود
                          </span>
                        </span>
                      </div>
                      <div className="relative mt-5 u-width-30px_height-22px_border-radius-6px_background-border-d" />
                    </>
                  ) : (
                    <>
                      <div className="relative flex items-center justify-between">
                        <span className="premium-card-network">
                          <span className="size-1.5 rounded-full u-background-linear-gradient-135deg-d4af37-f4e5a1" />
                          <span className="text-[10.5px] font-semibold uppercase tracking-[0.1em] u-opacity-0-75">
                            {card.network}
                          </span>
                        </span>
                      </div>
                      <div className="relative premium-card-chip mt-5" />
                    </>
                  )}
                  <p className="relative premium-card-number text-[15px] mt-4">···· ···· ···· {card.last4}</p>
                  <div
                    className={`relative flex items-center justify-between mt-4 pt-3 ${
                      card.status === "frozen"
                        ? "u-border-top-1px-solid-border-subtle"
                        : "u-border-top-1px-solid-rgba-255-255-255-0-1"
                    }`}
                  >
                    <div>
                      <p
                        className={`text-[8.5px] uppercase tracking-[0.12em] ${
                          card.status === "frozen" ? "text-tertiary" : "u-opacity-0-5"
                        }`}
                      >
                        Cardholder
                      </p>
                      <p className="text-[12.5px] font-semibold mt-0.5">{card.cardHolder}</p>
                    </div>
                    <div className="text-end">
                      <p
                        className={`text-[8.5px] uppercase tracking-[0.12em] ${
                          card.status === "frozen" ? "text-tertiary" : "u-opacity-0-5"
                        }`}
                      >
                        Expires
                      </p>
                      <p className="text-[12.5px] font-semibold mt-0.5">{card.expires}</p>
                    </div>
                  </div>
                </div>
                <div className="hs-dropdown [--placement:bottom-end] absolute top-4 end-4">
                  <button
                    type="button"
                    className={`hs-dropdown-toggle grid place-items-center size-7 rounded-lg ${
                      card.status === "frozen" ? "u-background-rgb-255-255-255-0-5" : "u-background-rgb-255-255-255-0-12"
                    }`}
                    aria-haspopup="menu"
                    aria-expanded="false"
                    aria-label="گزینه‌های بیشتر"
                  >
                    <i className="icon-more-vertical text-[14px]" />
                  </button>
                  <div
                    className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 hidden transition-[opacity,margin] duration mt-1 w-40 surface-card !p-1.5 z-50"
                    role="menu"
                    aria-orientation="vertical"
                  >
                    <Link to={all_routes.cardUsage} className={MENU_ITEM}>
                      <i className="icon-eye text-[13px]" />
                      مشاهده جزئیات
                    </Link>
                    {card.status === "frozen" ? (
                      <button type="button" className={MENU_BUTTON} onClick={() => askCardAction(card, "unfreeze")}>
                        <i className="icon-sun text-[13px]" />
                        Unfreeze Card
                      </button>
                    ) : (
                      <>
                        <button type="button" className={MENU_BUTTON} onClick={() => askCardAction(card, "freeze")}>
                          <i className="icon-snowflake text-[13px]" />
                          Freeze Card
                        </button>
                        <button type="button" className={MENU_BUTTON} onClick={() => askCardAction(card, "limit")}>
                          <i className="icon-sliders-horizontal text-[13px]" />
                          Set Spending Limit
                        </button>
                      </>
                    )}
                    <button
                      type="button"
                      className={`${MENU_BUTTON} text-danger-600`}
                      onClick={() => askCardAction(card, "cancel")}
                    >
                      <i className="icon-x-circle text-[13px]" />
                      Cancel Card
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-[12.5px] text-tertiary py-10">No cards match your search or filters.</p>
        )}
      </main>

      <RequestCardModal open={requestCardOpen} onClose={() => setRequestCardOpen(false)} />
      <VirtualCardsModal open={virtualCardsOpen} onClose={() => setVirtualCardsOpen(false)} />
      <CardActionModal
        request={cardActionRequest}
        onClose={() => setCardActionRequest(null)}
        onConfirm={confirmCardAction}
      />
    </>
  );
};

export default CardGallery;
