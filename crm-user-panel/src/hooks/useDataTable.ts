import { useState, type CSSProperties } from "react";

// Page length options (-1 = all rows).
export const DATA_TABLE_PAGE_SIZES = [15, 30, 50] as const;

export const DATA_TABLE_HEADER_STYLE: CSSProperties = {
  background: "var(--surface-sunken, #f6f7f9)",
  borderBottom: "1px solid var(--border-subtle, #e4e7eb)",
};

// fixLastRowBorder(): the last visible row's cells lose their bottom border.
export const LAST_ROW_CELL_STYLE: CSSProperties = { borderBottom: "none" };

export type DataTableSort = { column: number; direction: 1 | -1 };

export interface DataTableOptions<Row> {
  // Text of a cell, for sorting.
  cellText: (row: Row, column: number) => string;
  // Text the search box looks in.
  rowText: (row: Row) => string;
  // A typed sort key for a column (dates, "#ORD-20481", "$94.2K"); undefined falls back to cellText.
  sortValue?: (row: Row, column: number) => number | string | undefined;
  pageSize?: number;
}

const compareCells = (a: string, b: string) => {
  const aNumber = parseFloat(a.replace(/[^0-9.-]/g, ""));
  const bNumber = parseFloat(b.replace(/[^0-9.-]/g, ""));
  if (!isNaN(aNumber) && !isNaN(bNumber) && a !== "" && b !== "") return aNumber - bNumber;
  return a.localeCompare(b);
};

/** Header clicks toggle the sort direction; changing the search or page length goes back to page 1. */
export function useDataTable<Row>(
  rows: readonly Row[],
  { cellText, rowText, sortValue, pageSize: initialPageSize = 15 }: DataTableOptions<Row>,
) {
  const [search, setSearchValue] = useState("");
  const [sort, setSort] = useState<DataTableSort | null>(null);
  const [pageSize, setPageSizeValue] = useState(initialPageSize);
  const [requestedPage, setRequestedPage] = useState(1);

  const query = search.trim().toLowerCase();
  const filtered = query ? rows.filter((row) => rowText(row).toLowerCase().includes(query)) : [...rows];
  if (sort) {
    filtered.sort((a, b) => {
      const aKey = sortValue?.(a, sort.column);
      const bKey = sortValue?.(b, sort.column);
      if (aKey !== undefined && bKey !== undefined) {
        const order =
          typeof aKey === "number" && typeof bKey === "number" ? aKey - bKey : String(aKey).localeCompare(String(bKey));
        return order * sort.direction;
      }
      return compareCells(cellText(a, sort.column).trim(), cellText(b, sort.column).trim()) * sort.direction;
    });
  }

  const total = filtered.length;
  const size = pageSize;
  const totalPages = Math.max(1, Math.ceil(total / size));
  const page = Math.min(requestedPage, totalPages);
  const start = (page - 1) * size;
  const visibleRows = filtered.slice(start, start + size);
  const info =
    visibleRows.length === 0
      ? "0 - 0 Entries"
      : `${start + 1} - ${start + visibleRows.length} Entries (${total} total)`;

  return {
    rows: visibleRows,
    total,
    info,
    search,
    setSearch: (value: string) => {
      setSearchValue(value);
      setRequestedPage(1);
    },
    sort,
    toggleSort: (column: number) =>
      setSort((current) =>
        current?.column === column ? { column, direction: current.direction === 1 ? -1 : 1 } : { column, direction: 1 },
      ),
    pageSize,
    setPageSize: (value: number) => {
      setPageSizeValue(value);
      setRequestedPage(1);
    },
    page,
    totalPages,
    setPage: (value: number) => setRequestedPage(Math.min(Math.max(1, value), totalPages)),
  };
}
