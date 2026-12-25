"use client";

import { useEffect, useMemo, useState } from "react";
import CustomDropdown from "@/components/ui/CustomDropdown";
import { toast } from "@/components/ui/Toast";

export type ProductSearchOption = {
  id: number;
  name: string;
  factoryId?: number;
  categoryId?: number | null;
  unit?: string;
};

type Props = {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  onProductSelect?: (product: ProductSearchOption | null) => void;
  selectedProduct?: ProductSearchOption | null;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  factoryId?: string;
  categoryId?: string;
};

const records = <T,>(value: unknown): T[] =>
  Array.isArray(value) ? (value as T[]) : ((value as any)?.data || []);

export default function ProductSearchDropdown({
  label = "محصول",
  value,
  onChange,
  onProductSelect,
  selectedProduct,
  placeholder = "انتخاب محصول",
  required = false,
  disabled = false,
  factoryId,
  categoryId,
}: Props) {
  const [query, setQuery] = useState("");
  const [products, setProducts] = useState<ProductSearchOption[]>([]);
  const [selectedCache, setSelectedCache] =
    useState<ProductSearchOption | null>(selectedProduct || null);

  useEffect(() => {
    if (selectedProduct) setSelectedCache(selectedProduct);
  }, [selectedProduct]);

  useEffect(() => {
    let cancelled = false;

    const timer = window.setTimeout(async () => {
      try {
        const params = new URLSearchParams({
          resource: "products",
          page: "1",
          limit: "20",
        });

        if (query.trim()) params.set("q", query.trim());
        if (factoryId) params.set("factoryId", factoryId);
        if (categoryId) params.set("categoryId", categoryId);

        const response = await fetch(
          `/api/admin-catalog?${params.toString()}`,
          { cache: "no-store" },
        );
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data?.message || "دریافت محصولات ناموفق بود");
        }

        if (!cancelled) {
          setProducts(records<ProductSearchOption>(data));
        }
      } catch (error: any) {
        if (!cancelled) {
          setProducts([]);
          toast.error(
            "خطا در دریافت محصولات",
            error?.message || "جستجوی محصول انجام نشد",
          );
        }
      }
    }, query ? 350 : 0);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [query, factoryId, categoryId]);

  const options = useMemo(() => {
    const result = [...products];
    const selected = selectedProduct || selectedCache;

    if (
      selected &&
      String(selected.id) === String(value) &&
      !result.some((item) => item.id === selected.id)
    ) {
      result.unshift(selected);
    }

    return result.map((product) => ({
      value: String(product.id),
      label: product.name,
    }));
  }, [products, selectedProduct, selectedCache, value]);

  return (
    <CustomDropdown
      label={label}
      value={value}
      onChange={(next) => {
        const product =
          products.find((item) => String(item.id) === next) ||
          (selectedProduct && String(selectedProduct.id) === next
            ? selectedProduct
            : null);

        setSelectedCache(product);
        onProductSelect?.(product);
        onChange(next);
        setQuery("");
      }}
      options={options}
      placeholder={placeholder}
      required={required}
      searchable
      searchValue={query}
      onSearchChange={setQuery}
      disabled={disabled}
    />
  );
}
