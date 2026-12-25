import FilterDrawer from "../../../components/filter-drawer/FilterDrawer";
import type { FilterDrawerState } from "../../../components/filter-drawer/useFilterDrawer";
import Modal from "../../../components/modal/Modal";
import Select from "../../../components/select/Select";
import { BACKLINK_FILTERS } from "./backlinksData";

const CHECK_LABEL =
  "flex items-center gap-2 text-[12.5px] font-medium p-2 rounded-lg cursor-pointer bg-sunken";
const CHECK_INPUT = "filter-check size-4 rounded accent-primary";
const SECTION_TITLE =
  "flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wide mb-2.5 text-tertiary";

export const BacklinksFilterDrawer = ({
  open,
  onClose,
  filters,
  resultCount,
}: {
  open: boolean;
  onClose: () => void;
  filters: FilterDrawerState;
  resultCount: number;
}) => (
  <FilterDrawer
    open={open}
    onClose={onClose}
    filters={filters}
    resultCount={resultCount}
    showChips={false}
  >
    {(
      [
        ["Link Type", "Link Type", "icon-link"],
        ["Link Status", "Link Status", "icon-toggle-right"],
      ] as const
    ).map(([group, title, icon]) => (
      <div key={group} className="surface-card p-3.5">
        <p className={SECTION_TITLE}>
          <i className={`${icon} text-[12px]`} />
          {title}
        </p>
        <div className="grid grid-cols-2 gap-2">
          {BACKLINK_FILTERS.checks[group].options.map((option) => (
            <label key={option} className={CHECK_LABEL}>
              <input
                type="checkbox"
                className={CHECK_INPUT}
                checked={filters.isChecked(group, option)}
                onChange={() => filters.toggleCheck(group, option)}
              />
              {option}
            </label>
          ))}
        </div>
      </div>
    ))}

    <div className="surface-card p-3.5">
      <p className={SECTION_TITLE}>
        <i className="icon-gauge text-[12px]" />
        اعتبار دامنه
      </p>
      <div className="flex items-center gap-2">
        <input
          type="number"
          min={0}
          max={100}
          className="w-full field-control"
          aria-label="حداقل امتیاز دامنه"
          value={filters.values.ranges.rating[0]}
          onChange={(event) =>
            filters.setRange("rating", [
              Number(event.target.value),
              filters.values.ranges.rating[1],
            ])
          }
        />
        <span className="text-[12px] text-tertiary">to</span>
        <input
          type="number"
          min={0}
          max={100}
          className="w-full field-control"
          aria-label="حداکثر امتیاز دامنه"
          value={filters.values.ranges.rating[1]}
          onChange={(event) =>
            filters.setRange("rating", [
              filters.values.ranges.rating[0],
              Number(event.target.value),
            ])
          }
        />
      </div>
    </div>

    <div className="surface-card p-3.5">
      <p className={SECTION_TITLE}>
        <i className="icon-calendar text-[12px]" />
        First Seen
      </p>
      <Select
        aria-label="اولین مشاهده"
        options={BACKLINK_FILTERS.selects.firstSeen.options.map((value) => ({
          value,
          label: value,
        }))}
        value={filters.values.selects.firstSeen}
        onChange={(value) => filters.setSelect("firstSeen", value ?? "Any Time")}
      />
    </div>
  </FilterDrawer>
);

interface ConfirmProps {
  // The source domain the dialog is about; null keeps it closed.
  domain: string | null;
  onClose: () => void;
  onConfirm: () => void;
}

export const DisavowBacklinkModal = ({ domain, onClose, onConfirm }: ConfirmProps) => (
  <Modal
    open={!!domain}
    onClose={onClose}
    dialogClassName="!max-w-[380px] p-6 flex flex-col items-center text-center"
  >
    <span className="grid place-items-center size-12 rounded-full mb-3 badge-solid-warning">
      <i className="icon-shield-off text-[20px]" />
    </span>
    <p className="font-display font-bold text-[15px]">Disavow this backlink?</p>
    <p className="text-[12.5px] mt-1.5 text-tertiary">
      {domain
        ? `${domain} will be flagged to search engines as a link you don't vouch for.`
        : "This link will be flagged to search engines as one you don't vouch for."}
    </p>
    <div className="flex items-center gap-2 w-full mt-5">
      <button
        type="button"
        className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto"
        onClick={onClose}
      >
        انصراف
      </button>
      <button
        type="button"
        className="btn !text-[12.5px] flex-1 justify-center text-white u-background-color-warning-600"
        onClick={onConfirm}
      >
        Disavow
      </button>
    </div>
  </Modal>
);

export const DeleteBacklinkModal = ({ domain, onClose, onConfirm }: ConfirmProps) => (
  <Modal
    open={!!domain}
    onClose={onClose}
    dialogClassName="!max-w-[380px] p-6 flex flex-col items-center text-center"
  >
    <span className="grid place-items-center size-12 rounded-full mb-3 badge-solid-danger">
      <i className="icon-triangle-alert text-[20px]" />
    </span>
    <p className="font-display font-bold text-[15px]">Remove this backlink?</p>
    <p className="text-[12.5px] mt-1.5 text-tertiary">
      {domain
        ? `Remove ${domain} from your tracked backlinks? This cannot be undone.`
        : "This will stop tracking this link. This action cannot be undone."}
    </p>
    <div className="flex items-center gap-2 w-full mt-5">
      <button
        type="button"
        className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto"
        onClick={onClose}
      >
        انصراف
      </button>
      <button
        type="button"
        className="btn !text-[12.5px] flex-1 justify-center text-white u-background-color-danger-600"
        onClick={onConfirm}
      >
        حذف
      </button>
    </div>
  </Modal>
);
