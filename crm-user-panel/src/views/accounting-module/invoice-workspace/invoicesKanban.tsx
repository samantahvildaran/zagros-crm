import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { useKanban } from "../../../hooks/useKanban";
import { all_routes } from "../../../routes/all_routes";
import { INVOICE_KANBAN_COLUMNS, STAGE_META, type KanbanInvoiceCard } from "./invoicesKanbanData";

const InvoicesKanban = () => {
  const board = useKanban(INVOICE_KANBAN_COLUMNS);

  const renderCard = (card: KanbanInvoiceCard) => (
    <div
      key={card.id}
      className={`rounded-lg p-3 hover:shadow-md transition-shadow cursor-grab surface-card ${card.borderClass}${
        board.isDragging(card.id) ? " is-dragging" : ""
      }`}
      {...board.getCardProps(card)}
    >
      <Link to={all_routes.invoiceDetails} className="block">
        <div className="flex items-start justify-between gap-2">
          <span className="flex items-center gap-2 min-w-0">
            <span
              className={`grid place-items-center size-7 rounded-full shrink-0 font-display font-bold text-[10px] ${card.avatarClass}`}
            >
              {card.initials}
            </span>
            <span className="min-w-0">
              <span className="block text-[12.5px] font-semibold truncate">{card.client}</span>
              <span className="block text-[10.5px] u-color-text-tertiary">{card.number}</span>
            </span>
          </span>
          {card.topRight.type === "icon" ? (
            <i className={card.topRight.icon} />
          ) : (
            <span className={card.topRight.badgeClass}>
              {card.topRight.label === "Viewed" && <i className="icon-eye text-[9px]" />}
              {card.topRight.label}
            </span>
          )}
        </div>
        <p className="text-[15px] font-display font-bold mt-2">{card.amount}</p>
        <p className={`text-[10.5px] mt-1.5 flex items-center gap-1${card.footerClass ? ` ${card.footerClass}` : " u-color-text-tertiary"}`}>
          <i className={card.footerIcon} />
          {card.footerText}
        </p>
      </Link>
    </div>
  );

  return (
    <>
      <Breadcrumb title="Invoice Status Board" />
      <main className="p-4 lg:p-6 space-y-4 w-full max-w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link to={all_routes.invoicesList} className="header-icon-btn" aria-label="نمای فهرستی">
              <i className="icon-list text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">Invoice Status Board</h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">Drag invoices between stages</p>
            </div>
          </div>
          <Link to={all_routes.invoiceTemplates} className="btn btn-primary !text-[12.5px]">
            <i className="icon-plus text-[13px]" />
            فاکتور جدید
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {STAGE_META.map((meta) => {
            const column = board.columns.find((col) => col.stage === meta.stage);
            return (
              <div key={meta.stage} className="surface-card !p-0 overflow-hidden kanban-col">
                <div className="p-3.5 border-b flex items-center justify-between u-border-color-border-subtle">
                  <span className="text-[12.5px] font-bold flex items-center gap-1.5">
                    <i className={`${meta.icon} text-[12px] ${meta.iconClass}`} />
                    {meta.stage}
                  </span>
                  <span className={`${meta.badgeClass} kanban-count`}>{meta.totalCount}</span>
                </div>
                <div
                  className={`p-3 space-y-2.5 min-h-[120px] kanban-list${board.isDropTarget(meta.stage) ? " is-drop-target" : ""}`}
                  {...board.getListProps(meta.stage)}
                >
                  {column?.cards.map((card) => renderCard(card))}
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </>
  );
};

export default InvoicesKanban;
