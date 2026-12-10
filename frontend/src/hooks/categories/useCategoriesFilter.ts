import { useState, useEffect, useMemo } from "react";

import {
  CategoryAdmin,
  CategoryProductsFilter,
  CategoryStatusFilter,
  UseCategoriesFilterReturn,
} from "../../types";
import { normalizeText } from "../../utils";

export function useCategoriesFilter(
  categories: CategoryAdmin[],
  itemsPerPage = 10
): UseCategoriesFilterReturn {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<CategoryStatusFilter>("all");
  const [productsFilter, setProductsFilter] =
    useState<CategoryProductsFilter>("all");
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, statusFilter, productsFilter]);

  const filteredCategories = useMemo(() => {
    const normalizedSearch = normalizeText(searchTerm);

    return categories.filter((category: CategoryAdmin) => {
      const matchesSearch =
        normalizedSearch === "" ||
        normalizeText(category.name).includes(normalizedSearch) ||
        normalizeText(category.slug).includes(normalizedSearch) ||
        normalizeText(category.description).includes(normalizedSearch);

      const matchesStatus =
        statusFilter === "all" ||
        (statusFilter === "active" && category.is_active) ||
        (statusFilter === "inactive" && !category.is_active);

      const matchesProducts =
        productsFilter === "all" ||
        (productsFilter === "with-products" && category.product_count > 0) ||
        (productsFilter === "without-products" && category.product_count === 0);

      return matchesSearch && matchesStatus && matchesProducts;
    });
  }, [categories, searchTerm, statusFilter, productsFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredCategories.length / itemsPerPage)
  );
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const startIndex = (safeCurrentPage - 1) * itemsPerPage;
  const paginatedCategories = filteredCategories.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const hasActiveFilters =
    searchTerm !== "" || statusFilter !== "all" || productsFilter !== "all";

  const clearFilters = () => {
    setSearchTerm("");
    setStatusFilter("all");
    setProductsFilter("all");
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return {
    filteredCategories,
    paginatedCategories,
    currentPage: safeCurrentPage,
    totalPages: Math.ceil(filteredCategories.length / itemsPerPage),
    searchTerm,
    statusFilter,
    productsFilter,
    hasActiveFilters,

    setSearchTerm,
    setStatusFilter,
    setProductsFilter,
    clearFilters,
    handlePageChange,
  };
}
