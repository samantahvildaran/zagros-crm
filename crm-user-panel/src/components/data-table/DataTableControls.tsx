import type { ReactNode } from "react";
import { DATA_TABLE_HEADER_STYLE, DATA_TABLE_PAGE_SIZES, type DataTableSort } from "../../hooks/useDataTable";
import Select from "../select/Select";

// Search, page length and pagination controls for a useDataTable table.

export const DataTableSearch = ({
  value,
  onChange,
  placeholder = "جستجو...",
  className = "w-full sm:w-[280px]",
  disabled = false,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
}) => (
  <div className={`panel-search relative min-w-0 ${className}`}>
    <i
      className="icon-search absolute start-3 top-1/2 -translate-y-1/2 text-[13px] u-color-text-tertiary pointer-events-none"
      aria-hidden="true"
    />
    <input
      type="search"
      placeholder={placeholder}
      className="panel-search-input form-control !h-[38px] !ps-9 !pe-9 !text-[12.5px] w-full"
      autoComplete="off"
      aria-label="جستجو در جدول"
      value={value}
      disabled={disabled}
      onChange={(event) => onChange(event.target.value)}
    />
    {value ? (
      <button
        type="button"
        className="absolute end-1.5 top-1/2 -translate-y-1/2 size-7 rounded-md grid place-items-center u-color-text-tertiary hover:u-background-surface-sunken"
        onClick={() => onChange("")}
        aria-label="پاک کردن جستجو"
        disabled={disabled}
      >
        <i className="icon-x text-[12px]" />
      </button>
    ) : null}
  </div>
);

export const DataTableLength = ({ value, onChange }: { value: number; onChange: (value: number) => void }) => (
  <div className="inline-flex items-center gap-2 whitespace-nowrap text-[12.5px]">
    <span>تعداد در هر صفحه</span>
    <Select
      aria-label="تعداد ردیف در هر صفحه"
      options={DATA_TABLE_PAGE_SIZES.map((size) => ({ value: String(size), label: size.toLocaleString("fa-IR") }))}
      value={String(value)}
      onChange={(next) => onChange(Number(next || 15))}
      isSearchable={false}
      className="!min-w-[82px] w-[82px]"
    />
    <span>ردیف</span>
  </div>
);

const PagingButton = ({
  disabled = false,
  active = false,
  onClick,
  label,
  children,
}: {
  disabled?: boolean;
  active?: boolean;
  onClick: () => void;
  label?: string;
  children: ReactNode;
}) => (
  <button
    type="button"
    className="dt-paging-button"
    disabled={disabled}
    aria-label={label}
    aria-current={active ? "page" : undefined}
    onClick={onClick}
    style={{
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      border: "none",
      background: active ? "var(--color-primary-600, #2f6fed)" : "transparent",
      color: active ? "#fff" : undefined,
      borderRadius: 5,
      width: 26,
      height: 26,
      padding: 0,
      lineHeight: 1,
      verticalAlign: "middle",
      cursor: disabled ? "default" : "pointer",
      opacity: disabled ? 0.35 : 1,
    }}
  >
    {children}
  </button>
);

const visiblePageNumbers = (page: number, totalPages: number) => {
  const visible = Math.min(5, Math.max(1, totalPages));
  let start = Math.max(1, page - Math.floor(visible / 2));
  const end = Math.min(totalPages, start + visible - 1);
  start = Math.max(1, end - visible + 1);
  return Array.from({ length: Math.max(0, end - start + 1) }, (_, index) => start + index);
};

export const DataTablePagination = ({
  page,
  totalPages,
  onChange,
}: {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}) => (
  <div style={{ display: "inline-flex", alignItems: "center", gap: 2 }}>
    <PagingButton disabled={page <= 1} onClick={() => onChange(page - 1)} label="صفحه قبل">
      <i className="icon icon-chevron-right" style={{ transform: "none" }} />
    </PagingButton>
    {visiblePageNumbers(page, totalPages).map((pageNumber) => (
      <PagingButton key={pageNumber} active={pageNumber === page} onClick={() => onChange(pageNumber)}>
        {pageNumber.toLocaleString("fa-IR")}
      </PagingButton>
    ))}
    <PagingButton disabled={page >= totalPages} onClick={() => onChange(page + 1)} label="صفحه بعد">
      <i className="icon icon-chevron-left" style={{ transform: "none" }} />
    </PagingButton>
  </div>
);

// A header cell of a useDataTable table: click / Enter / Space toggles the sort on `column`.
export const DataTableTh = ({
  column,
  sort,
  onSort,
  className,
  children,
}: {
  column?: number;
  sort: DataTableSort | null;
  onSort: (column: number) => void;
  className?: string;
  children?: ReactNode;
}) => {
  if (column === undefined) {
    return (
      <th className={className} scope="col" style={DATA_TABLE_HEADER_STYLE}>
        {children}
      </th>
    );
  }
  return (
    <th
      className={className}
      scope="col"
      style={{ ...DATA_TABLE_HEADER_STYLE, cursor: "pointer" }}
      tabIndex={0}
      aria-sort={sort?.column === column ? (sort.direction === 1 ? "ascending" : "descending") : undefined}
      onClick={() => onSort(column)}
      onKeyDown={(event) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        onSort(column);
      }}
    >
      {children}
    </th>
  );
};
