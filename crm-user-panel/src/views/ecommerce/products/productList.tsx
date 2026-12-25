import { useState } from "react";
import SelectAllCheckbox from "../../../components/data-table/SelectAllCheckbox";
import {
  useFilterDrawer,
  matchesGroup,
} from "../../../components/filter-drawer/useFilterDrawer";
import ConfirmDeleteModal from "../../../components/modal/ConfirmDeleteModal";
import type { DeleteRequest } from "../../../components/modal/ConfirmDeleteModal";
import { usePrelineDropdowns } from "../../../hooks/usePrelineDropdowns";
import { useRowSelection } from "../../../hooks/useRowSelection";
import { CATALOG_PRODUCTS, formatPrice } from "./productListData";
import ProductListFilterDrawer from "./productListFilterDrawer";
import { PRICE_BOUNDS, PRODUCT_LIST_FILTERS } from "./productListFilters";
import { Link } from "react-router-dom";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";

const ProductList = () => {
  const [products, setProducts] = useState(CATALOG_PRODUCTS);
  const [filterOpen, setFilterOpen] = useState(false);
  const [pending, setPending] = useState<DeleteRequest | null>(null);
  const [priceMin, setPriceMin] = useState(PRICE_BOUNDS.min);
  const [priceMax, setPriceMax] = useState(PRICE_BOUNDS.max);
  const [appliedPrice, setAppliedPrice] = useState<[number, number] | null>(
    null,
  );
  const filters = useFilterDrawer(PRODUCT_LIST_FILTERS);

  const matches = (
    product: (typeof CATALOG_PRODUCTS)[number],
    values: typeof filters.values,
    [low, high]: [number, number],
  ) =>
    matchesGroup(values.checks.Status, product.status) &&
    (values.selects.category ===
      PRODUCT_LIST_FILTERS.selects.category.options[0] ||
      product.category === values.selects.category) &&
    product.price >= low &&
    product.price <= high;
  // Nothing is filtered until the drawer is applied, as in the template.
  const visibleProducts = filters.applied
    ? products.filter((product) =>
        matches(
          product,
          filters.applied!,
          appliedPrice ?? [PRICE_BOUNDS.min, PRICE_BOUNDS.max],
        ),
      )
    : products;
  const draftCount = products.filter((product) =>
    matches(product, filters.values, [priceMin, priceMax]),
  ).length;
  const selection = useRowSelection(
    visibleProducts.map((product) => product.name),
    products.map((product) => product.name),
  );
  usePrelineDropdowns(visibleProducts.map((product) => product.name).join());

  return (
    <>
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              to={all_routes.productExplorer}
              className="header-icon-btn"
              aria-label="بازگشت"
            >
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <h1 className="font-display font-bold text-[19px]">All Products</h1>
          </div>
          <div className="inline-flex items-center gap-1 p-1 rounded-lg u-background-surface-sunken_border-1px-solid-border-subtle">
            <Link
              to={all_routes.productList}
              className="grid place-items-center size-8 rounded-md bg-primary text-white shrink-0"
              aria-label="نمای فهرستی"
            >
              <i className="icon-list text-[14px]" />
            </Link>{" "}
            <Link
              to={all_routes.productGrid}
              className="grid place-items-center size-8 rounded-md text-[var(--text-secondary)] hover:bg-white shrink-0"
              aria-label="نمای شبکه‌ای"
            >
              <i className="icon-layout-grid text-[14px]" />
            </Link>
          </div>
        </div>
        <div className="surface-card p-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 min-w-[200px]">
              <i className="icon-search absolute top-1/2 -translate-y-1/2 start-3 text-[14px] u-color-text-tertiary" />{" "}
              <input
                type="text"
                placeholder="Search by name or category…"
                className="w-full ps-9 pe-3 py-2 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
              />
            </div>
            <Select
              options={[
                { value: "All Statuses", label: "All Statuses" },
                { value: "Active", label: "Active" },
                { value: "Low Stock", label: "Low Stock" },
                { value: "Out of Stock", label: "Out of Stock" },
                { value: "Draft", label: "Draft" },
              ]}
              defaultValue={"All Statuses"}
            />{" "}
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => setFilterOpen(true)}
            >
              <i className="icon-sliders-horizontal text-[13px]" />
              {"Filters "}
              <span className="badge-soft badge-primary !text-[10px] !py-0 !px-1.5">
                {filters.appliedCount || filters.chips.length}
              </span>
            </button>
          </div>
        </div>
        <div className="surface-card !p-0 overflow-hidden">
          <div className="overflow-x-auto scroll-thin">
            <table className="data-table w-full min-w-[900px]">
              <thead>
                <tr>
                  <th className="w-10" scope="col">
                    <SelectAllCheckbox
                      className="size-4 rounded u-accent-color-color-primary-600"
                      checked={selection.allSelected}
                      indeterminate={selection.someSelected}
                      onChange={selection.toggleAll}
                      aria-label="Select all products"
                    />
                  </th>
                  <th scope="col">محصول</th>
                  <th scope="col">دسته‌بندی</th>
                  <th scope="col">قیمت</th>
                  <th scope="col">موجودی</th>
                  <th scope="col">وضعیت</th>
                  <th className="w-10" scope="col" />
                </tr>
              </thead>
              <tbody>
                {visibleProducts.map((product) => (
                  <tr key={product.name}>
                    <td>
                      <input
                        type="checkbox"
                        className="row-select size-4 rounded u-accent-color-color-primary-600"
                        checked={selection.isSelected(product.name)}
                        onChange={() => selection.toggle(product.name)}
                        aria-label={`Select ${product.name}`}
                      />
                    </td>
                    <td>
                      <Link
                        to={all_routes.productDetails}
                        className="font-semibold hover:underline"
                      >
                        {product.name}
                      </Link>
                    </td>
                    <td className="u-color-text-tertiary">
                      {product.category}
                    </td>
                    <td>{formatPrice(product.price)}</td>
                    <td className="u-color-text-tertiary">
                      {product.stock.toLocaleString("en-US")} units
                    </td>
                    <td>
                      <span className={`badge-soft ${product.badge}`}>
                        {product.status}
                      </span>
                    </td>
                    <td className="hs-dropdown [--placement:bottom-end] relative">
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
                        className="hidden hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 transition-[opacity,margin] duration mt-1 w-40 surface-card !p-1.5 z-50"
                        role="menu"
                        aria-orientation="vertical"
                      >
                        <Link
                          to={all_routes.productDetails}
                          className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
                        >
                          <i className="icon-eye text-[13px]" />
                          مشاهده
                        </Link>
                        <Link
                          to="#"
                          className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]"
                        >
                          <i className="icon-edit text-[13px]" />
                          ویرایش
                        </Link>
                        <div className="my-1 u-border-top-1px-solid-border-subtle" />
                        <a
                          href="#"
                          className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)] u-color-color-danger-600"
                          onClick={(event) => {
                            event.preventDefault();
                            setPending({
                              title: "Delete Product?",
                              message:
                                "This will permanently remove the product from your catalog. This action cannot be undone.",
                              onConfirm: () =>
                                setProducts((current) =>
                                  current.filter(
                                    (existing) =>
                                      existing.name !== product.name,
                                  ),
                                ),
                            });
                          }}
                        >
                          <i className="icon-trash-2 text-[13px]" />
                          حذف
                        </a>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      <ProductListFilterDrawer
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        filters={filters}
        resultCount={draftCount}
        priceMin={priceMin}
        priceMax={priceMax}
        onPriceMinChange={setPriceMin}
        onPriceMaxChange={setPriceMax}
        onApply={() => setAppliedPrice([priceMin, priceMax])}
        onReset={() => {
          setPriceMin(PRICE_BOUNDS.min);
          setPriceMax(PRICE_BOUNDS.max);
          setAppliedPrice(null);
        }}
      />
      <ConfirmDeleteModal request={pending} onClose={() => setPending(null)} />
    </>
  );
};

export default ProductList;
