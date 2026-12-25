import Drawer from "../../../components/drawer/Drawer";
import Select from "../../../components/select/Select";
import { DIFFICULTY_BANDS, type KeywordFilters } from "./keywordsData";

const LABEL =
  "text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary";

interface KeywordsFilterDrawerProps {
  open: boolean;
  onClose: () => void;
  // The drawer edits a draft; Apply commits it, Reset clears it.
  draft: KeywordFilters;
  onDraftChange: (draft: KeywordFilters) => void;
  onApply: () => void;
  onReset: () => void;
}

export const KeywordsFilterDrawer = ({
  open,
  onClose,
  draft,
  onDraftChange,
  onApply,
  onReset,
}: KeywordsFilterDrawerProps) => (
  <Drawer open={open} onClose={onClose} labelledBy="filterKeywordsTitle">
    <div className="p-4 flex items-center justify-between border-b u-border-color-border-subtle">
      <h2 id="filterKeywordsTitle" className="font-display font-bold text-[15px]">
        Filter Keywords
      </h2>
      <button
        type="button"
        className="header-icon-btn"
        onClick={onClose}
        aria-label="بستن"
      >
        <i className="icon-x text-[15px]" />
      </button>
    </div>
    <div className="p-4 space-y-4">
      <div>
        <label className={LABEL} htmlFor="keywordRankMin">
          Rank Range
        </label>
        <div className="flex items-center gap-2 mt-1.5">
          <input
            type="number"
            id="keywordRankMin"
            placeholder="Min"
            className="w-full field-control"
            value={draft.rankMin}
            onChange={(event) =>
              onDraftChange({ ...draft, rankMin: event.target.value })
            }
          />
          <input
            type="number"
            placeholder="Max"
            className="w-full field-control"
            aria-label="Maximum rank"
            value={draft.rankMax}
            onChange={(event) =>
              onDraftChange({ ...draft, rankMax: event.target.value })
            }
          />
        </div>
      </div>
      <div>
        <label className={LABEL} htmlFor="keywordDifficulty">
          سختی
        </label>
        <Select
          inputId="keywordDifficulty"
          options={DIFFICULTY_BANDS.map((value) => ({ value, label: value }))}
          value={draft.difficulty}
          onChange={(value) => onDraftChange({ ...draft, difficulty: value ?? "Any" })}
        />
      </div>
    </div>
    <div className="p-4 border-t flex items-center gap-2 u-border-color-border-subtle">
      <button
        type="button"
        className="btn btn-outline !text-[12.5px] flex-1"
        onClick={onReset}
      >
        بازنشانی
      </button>
      <button
        type="button"
        className="btn btn-primary !text-[12.5px] flex-1"
        onClick={onApply}
      >
        اعمال
      </button>
    </div>
  </Drawer>
);
