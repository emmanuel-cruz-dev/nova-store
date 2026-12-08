import { useMemo, useCallback } from "react";
import { useSearchParams } from "react-router-dom";

import { normalizeText } from "../../utils";
import { Product, UseProductsPublicFilterReturn } from "../../types";

const FILTER_PARAM_KEYS = ["search", "minPrice", "maxPrice", "page"] as const;

const parsePriceParam = (value: string | null): string => {
  if (value === null || value.trim() === "") return "";
  const parsed = Number(value);
  if (Number.isNaN(parsed) || !Number.isFinite(parsed) || parsed < 0) {
    return "";
  }
  return value;
};

const parsePageParam = (value: string | null): number => {
  if (value === null || value.trim() === "") return 1;
  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed < 1) return 1;
  return parsed;
};

export function useProductsPublicFilter(
  products: Product[],
  itemsPerPage = 6
): UseProductsPublicFilterReturn {
  const [searchParams, setSearchParams] = useSearchParams();

  const searchTerm = searchParams.get("search") ?? "";
  const cleanSearchTerm = searchTerm.trim().replace(/\s+/g, " ");
  const minPrice = parsePriceParam(searchParams.get("minPrice"));
  const maxPrice = parsePriceParam(searchParams.get("maxPrice"));
  const rawPage = parsePageParam(searchParams.get("page"));

  const updateFilterParam = useCallback(
    (key: "search" | "minPrice" | "maxPrice", value: string) => {
      const nextParams = new URLSearchParams(searchParams);

      const sanitized =
        key === "search" ? value.replace(/\s+/g, " ").trimStart() : value;

      const isValidPrice =
        key === "search" ||
        sanitized === "" ||
        parsePriceParam(sanitized) !== "";

      if (sanitized === "" || !isValidPrice) {
        nextParams.delete(key);
      } else {
        nextParams.set(key, sanitized);
      }

      nextParams.delete("page");
      setSearchParams(nextParams, { replace: true });
    },
    [searchParams, setSearchParams]
  );

  const setSearchTerm = useCallback(
    (value: string) => updateFilterParam("search", value),
    [updateFilterParam]
  );

  const setMinPrice = useCallback(
    (value: string) => updateFilterParam("minPrice", value),
    [updateFilterParam]
  );

  const setMaxPrice = useCallback(
    (value: string) => updateFilterParam("maxPrice", value),
    [updateFilterParam]
  );

  const setCurrentPage = useCallback(
    (page: number) => {
      const nextParams = new URLSearchParams(searchParams);
      if (page <= 1) {
        nextParams.delete("page");
      } else {
        nextParams.set("page", String(page));
      }
      setSearchParams(nextParams);
    },
    [searchParams, setSearchParams]
  );

  const filteredProducts = useMemo(() => {
    const normalizedSearch = normalizeText(cleanSearchTerm);

    return products.filter((product: Product) => {
      const normalizedName = normalizeText(product.name);
      const normalizedDescription = normalizeText(product.description);
      const normalizedBrand = normalizeText(product.brand);

      const matchesText =
        cleanSearchTerm === "" ||
        normalizedName.includes(normalizedSearch) ||
        normalizedDescription.includes(normalizedSearch) ||
        normalizedBrand.includes(normalizedSearch);

      const matchesMin = minPrice === "" || product.price >= Number(minPrice);
      const matchesMax = maxPrice === "" || product.price <= Number(maxPrice);

      return matchesText && matchesMin && matchesMax;
    });
  }, [products, cleanSearchTerm, minPrice, maxPrice]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const currentPage = totalPages > 0 ? Math.min(rawPage, totalPages) : rawPage;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedProducts = filteredProducts.slice(startIndex, endIndex);

  const hasActiveFilters =
    cleanSearchTerm !== "" || minPrice !== "" || maxPrice !== "";

  const clearFilters = useCallback(() => {
    const nextParams = new URLSearchParams(searchParams);
    for (const key of FILTER_PARAM_KEYS) {
      nextParams.delete(key);
    }
    setSearchParams(nextParams);
  }, [searchParams, setSearchParams]);

  const handlePageChange = useCallback(
    (page: number) => {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [setCurrentPage]
  );

  return {
    filteredProducts,
    paginatedProducts,
    currentPage,
    totalPages,
    searchTerm,
    minPrice,
    maxPrice,
    hasActiveFilters,
    setSearchTerm,
    setMinPrice,
    setMaxPrice,
    setCurrentPage,
    clearFilters,
    handlePageChange,
  };
}
