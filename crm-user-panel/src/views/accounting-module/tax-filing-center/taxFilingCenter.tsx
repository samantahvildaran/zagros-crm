import { useState, type ElementType } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import { TAX_FILING_CARDS } from "./taxFilingCenterData";
import { TaxCalendarModal, TaxDocumentsModal } from "./taxFilingCenterModal";

const TaxFilingCenter = () => {
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [documentsOpen, setDocumentsOpen] = useState(false);

  return (
    <>
      <Breadcrumb title="Tax Filing Center" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display font-bold text-[19px]">Tax Filing Center</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              FY 2026 · Multi-jurisdiction filings
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => setCalendarOpen(true)}
            >
              <i className="icon-calendar-days text-[13px]" />
              Tax Calendar
            </button>
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => setDocumentsOpen(true)}
            >
              <i className="icon-folder text-[13px]" />
              اسناد
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {TAX_FILING_CARDS.map((card) => {
            const CardTag: ElementType = card.to ? Link : "div";
            return (
              <CardTag
                key={card.id}
                {...(card.to ? { to: card.to } : {})}
                className={`surface-card !p-0 overflow-hidden block ${card.to ? "hover:shadow-md transition-shadow" : ""} ${card.borderClass}`}
              >
                <div className="p-4">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2.5">
                      <span className={card.iconChipClass}>
                        <i className={card.iconClass} />
                      </span>
                      <span>
                        <span className="block text-[13px] font-semibold">{card.title}</span>
                        <span className="block text-[11px] u-color-text-tertiary">{card.subtitle}</span>
                      </span>
                    </span>
                    <span className={card.badgeClass}>{card.badgeText}</span>
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-[15px] font-display font-bold">{card.amount}</span>
                    <span className="text-[11px] u-color-text-tertiary">{card.amountLabel}</span>
                  </div>
                </div>
                <div className="px-4 pb-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10.5px] u-color-text-tertiary">{card.progressLabel}</span>
                    <span className="text-[10.5px] font-semibold">{card.progressPercent}</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
                    <div className={card.progressBarClass} />
                  </div>
                </div>
              </CardTag>
            );
          })}
        </div>
      </main>

      <TaxCalendarModal open={calendarOpen} onClose={() => setCalendarOpen(false)} />
      <TaxDocumentsModal open={documentsOpen} onClose={() => setDocumentsOpen(false)} />
    </>
  );
};

export default TaxFilingCenter;
