import { FieldErrors, UseFormRegister, UseFormSetValue } from "react-hook-form";

import { CategoryFormData } from "../schemas/categorySchema";
import { ApiError } from "./user.types";
import { NotificationType } from "./product.types";

export interface CategoryAdmin {
  id: number;
  name: string;
  slug: string;
  description: string;
  image: string;
  is_active: boolean;
  product_count: number;
  created_at: string;
  updated_at: string | null;
}

export interface CreateCategoryDTO {
  name: string;
  slug?: string;
  description?: string;
  image?: string;
  is_active: boolean;
}

export interface CategoryPaginatedResponse {
  data: CategoryAdmin[];
  total: number;
}

export type CategoryStatusFilter = "all" | "active" | "inactive";
export type CategoryProductsFilter = "all" | "with-products" | "without-products";

export interface CategoryFiltersProps {
  searchTerm: string;
  statusFilter: CategoryStatusFilter;
  productsFilter: CategoryProductsFilter;
  hasActiveFilters: boolean;
  setSearchTerm: (value: string) => void;
  setStatusFilter: (value: CategoryStatusFilter) => void;
  setProductsFilter: (value: CategoryProductsFilter) => void;
  clearFilters: () => void;
}

export interface UseCategoriesFilterReturn extends CategoryFiltersProps {
  filteredCategories: CategoryAdmin[];
  paginatedCategories: CategoryAdmin[];
  currentPage: number;
  totalPages: number;
  handlePageChange: (page: number) => void;
}

export interface CategorySidebarFormProps {
  show: boolean;
  onHide: () => void;
  categoryId: number | null;
  onUpdate: (message: string, type: NotificationType) => void;
  onSuccess: () => void;
}

export interface CategoryFormProps {
  register: UseFormRegister<CategoryFormData>;
  errors: FieldErrors<CategoryFormData>;
  watch: <K extends keyof CategoryFormData>(field: K) => CategoryFormData[K];
  setValue: UseFormSetValue<CategoryFormData>;
  isEditMode: boolean;
  error?: ApiError | Error | null;
}

export interface CategoryDeleteModalProps {
  show: boolean;
  onClose: () => void;
  onConfirm: (hard: boolean) => void;
  category: CategoryAdmin | null;
  loading?: boolean;
}

