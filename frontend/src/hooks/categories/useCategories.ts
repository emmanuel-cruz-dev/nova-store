import { useState } from "react";
import useSWR, { mutate } from "swr";
import useSWRMutation from "swr/mutation";

import { categoryService } from "../../api";
import {
  CategoryAdmin,
  CategoryPaginatedResponse,
  CreateCategoryDTO,
  ErrorType,
} from "../../types";

const invalidateCategoryCaches = (categoryId?: number) => {
  mutate("categories");
  mutate((key) => Array.isArray(key) && key[0] === "adminCategories");
  if (categoryId) {
    mutate(["category", categoryId, false]);
    mutate(["category", categoryId, true]);
  }
};

export const useCategories = () => {
  const { data, error, isLoading } = useSWR(
    "categories",
    categoryService.getCategories,
    { revalidateOnFocus: false }
  );

  return {
    categories: data || [],
    loading: isLoading,
    error,
  };
};

export const useAdminCategories = (
  initialPage = 1,
  initialLimit = 100,
  status = "all"
) => {
  const [page, setPage] = useState<number>(initialPage);
  const [limit, setLimit] = useState<number>(initialLimit);

  const { data, error, isLoading, mutate: refetch } = useSWR<
    CategoryPaginatedResponse,
    ErrorType
  >(
    ["adminCategories", page, limit, status],
    () => categoryService.getAdminCategories(page, limit, status),
    {
      revalidateOnFocus: false,
      keepPreviousData: true,
    }
  );

  const goToPage = (newPage: number) => {
    window.scrollTo(0, 0);
    setPage(newPage);
  };

  const changeLimit = (newLimit: number) => setLimit(newLimit);

  return {
    categories: data?.data || [],
    totalCategories: data?.total || 0,
    loading: isLoading,
    error,
    refetch,
    page,
    limit,
    goToPage,
    changeLimit,
  };
};

export const useCategoryById = (id: number | null, isAdmin = true) => {
  const { data, error, isLoading } = useSWR(
    id ? ["category", id, isAdmin] : null,
    () => categoryService.getCategoryById(id as number, isAdmin),
    {
      revalidateOnFocus: false,
    }
  );

  return {
    category: data || null,
    loading: isLoading,
    error,
  };
};

export const useCreateCategory = () => {
  const { trigger, isMutating, error } = useSWRMutation<
    CategoryAdmin,
    ErrorType,
    string,
    CreateCategoryDTO
  >(
    "createCategory",
    async (_, { arg: formData }: { arg: CreateCategoryDTO }) => {
      return await categoryService.createCategory(formData);
    },
    {
      onSuccess: () => {
        invalidateCategoryCaches();
      },
    }
  );

  return {
    createCategory: trigger,
    loading: isMutating,
    error,
  };
};

export const useUpdateCategory = () => {
  const { trigger, isMutating, error } = useSWRMutation<
    CategoryAdmin,
    ErrorType,
    string,
    { categoryId: number; formData: CreateCategoryDTO }
  >(
    "updateCategory",
    async (
      _,
      {
        arg: { categoryId, formData },
      }: { arg: { categoryId: number; formData: CreateCategoryDTO } }
    ) => {
      const result = await categoryService.updateCategory(categoryId, formData);
      invalidateCategoryCaches(categoryId);
      return result;
    }
  );

  return {
    updateCategory: (categoryId: number, formData: CreateCategoryDTO) =>
      trigger({ categoryId, formData }),
    loading: isMutating,
    error,
  };
};

export const useDeleteCategory = () => {
  const { trigger, isMutating, error } = useSWRMutation<
    unknown,
    ErrorType,
    string,
    { id: number; hard?: boolean }
  >(
    "deleteCategory",
    async (_, { arg: { id, hard = false } }) => {
      return await categoryService.deleteCategory(id, hard);
    },
    {
      onSuccess: () => {
        invalidateCategoryCaches();
      },
    }
  );

  return {
    deleteCategory: (id: number, hard = false) => trigger({ id, hard }),
    loading: isMutating,
    error,
  };
};

export const useRestoreCategory = () => {
  const { trigger, isMutating, error } = useSWRMutation<
    CategoryAdmin,
    ErrorType,
    string,
    number
  >(
    "restoreCategory",
    async (_, { arg: id }: { arg: number }) => {
      const result = await categoryService.restoreCategory(id);
      invalidateCategoryCaches(id);
      return result;
    }
  );

  return {
    restoreCategory: trigger,
    loading: isMutating,
    error,
  };
};
