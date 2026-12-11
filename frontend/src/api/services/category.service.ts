import { AxiosError } from "axios";

import { axiosInstance } from "../index";
import {
  CategoryAdmin,
  CategoryPaginatedResponse,
  CreateCategoryDTO,
} from "../../types";

interface BackendCategory {
  id: number;
  name: string;
  slug: string;
  description?: string | null;
  image?: string | null;
  is_active: boolean;
  product_count?: number;
  created_at: string;
  updated_at?: string | null;
}

interface PaginatedCategoriesResponse {
  items: BackendCategory[];
  total: number;
  page: number;
  limit: number;
  pages: number;
}

interface CategoriesResponse {
  categories: BackendCategory[];
}

export interface CategoryItem {
  id: number;
  name: string;
  slug: string;
  description: string;
  image: string | null;
  productCount: number;
}

const mapBackendCategory = (category: BackendCategory): CategoryAdmin => ({
  id: category.id,
  name: category.name,
  slug: category.slug,
  description: category.description || "",
  image: category.image || "",
  is_active: category.is_active,
  product_count: category.product_count ?? 0,
  created_at: category.created_at,
  updated_at: category.updated_at ?? null,
});

const toBackendCategoryPayload = (
  formData: Partial<CreateCategoryDTO>,
  isUpdate = false
) => {
  const payload: Record<string, unknown> = {};

  if (formData.name !== undefined) {
    payload.name = formData.name.trim();
  }

  if (formData.slug !== undefined) {
    const trimmedSlug = formData.slug.trim();
    if (trimmedSlug) {
      payload.slug = trimmedSlug;
    } else if (!isUpdate) {
      payload.slug = null;
    }
  }

  if (formData.description !== undefined) {
    payload.description = formData.description.trim() || null;
  }

  if (formData.image !== undefined) {
    payload.image = formData.image.trim() || null;
  }

  if (formData.is_active !== undefined) {
    payload.is_active = formData.is_active;
  }

  return payload;
};

const getCategories = async (): Promise<CategoryItem[]> => {
  try {
    const response = await axiosInstance.get<CategoriesResponse>(
      "/categories/all"
    );

    if (!response.data) {
      throw new Error("Empty response from server");
    }

    return (response.data.categories || []).map((category) => ({
      id: category.id,
      name: category.name,
      slug: category.slug,
      description: category.description || "",
      image: category.image || null,
      productCount: category.product_count ?? 0,
    }));
  } catch (error) {
    console.error("Error fetching categories", error);
    throw error;
  }
};

const getAdminCategories = async (
  page = 1,
  limit = 100,
  status = "all"
): Promise<CategoryPaginatedResponse> => {
  try {
    const params = new URLSearchParams({
      page: String(page),
      limit: String(limit),
      sort_by: "name",
      sort_order: "asc",
    });

    if (status === "true" || status === "false") {
      params.set("is_active", status);
    }

    const response = await axiosInstance.get<PaginatedCategoriesResponse>(
      `/categories/admin/all?${params.toString()}`
    );

    if (!response.data) {
      throw new Error("Empty response from server");
    }

    return {
      data: (response.data.items || []).map(mapBackendCategory),
      total: response.data.total ?? 0,
    };
  } catch (error: unknown) {
    console.error("Error fetching admin categories", error);

    if (error instanceof AxiosError) {
      throw new Error(
        error.response?.data?.detail ||
          `Server error: ${error.response?.status}`
      );
    }
    throw error;
  }
};

const getCategoryById = async (
  id: number,
  isAdmin = true
): Promise<CategoryAdmin> => {
  try {
    const url = isAdmin ? `/categories/admin/${id}` : `/categories/${id}`;
    const response = await axiosInstance.get<BackendCategory>(url);

    if (!response.data) {
      throw new Error("Empty response from server");
    }

    return mapBackendCategory(response.data);
  } catch (error) {
    console.error("Error fetching category", error);
    throw error;
  }
};

const createCategory = async (
  formData: CreateCategoryDTO
): Promise<CategoryAdmin> => {
  try {
    const response = await axiosInstance.post<BackendCategory>(
      "/categories",
      toBackendCategoryPayload(formData, false)
    );

    if (!response.data) {
      throw new Error("Empty response from server");
    }

    return mapBackendCategory(response.data);
  } catch (error) {
    console.error("Error creating category", error);
    throw error;
  }
};

const updateCategory = async (
  categoryId: number,
  formData: CreateCategoryDTO
): Promise<CategoryAdmin> => {
  try {
    const response = await axiosInstance.put<BackendCategory>(
      `/categories/${categoryId}`,
      toBackendCategoryPayload(formData, true)
    );

    if (!response.data) {
      throw new Error("Empty response from server");
    }

    return mapBackendCategory(response.data);
  } catch (error) {
    console.error("Error updating category", error);
    throw error;
  }
};

const deleteCategory = async (id: number, hard = false) => {
  try {
    const response = await axiosInstance.delete(
      `/categories/${id}?hard=${hard}`
    );

    if (!response.data) {
      throw new Error("Empty response from server");
    }

    return response.data;
  } catch (error) {
    console.error("Error deleting category", error);
    throw error;
  }
};

const restoreCategory = async (id: number): Promise<CategoryAdmin> => {
  try {
    const response = await axiosInstance.post<BackendCategory>(
      `/categories/${id}/restore`
    );

    if (!response.data) {
      throw new Error("Empty response from server");
    }

    return mapBackendCategory(response.data);
  } catch (error) {
    console.error("Error restoring category", error);
    throw error;
  }
};

const bulkUpdateStatus = async (categoryIds: number[], isActive: boolean) => {
  let successCount = 0;

  for (const id of categoryIds) {
    try {
      await axiosInstance.put(`/categories/${id}`, { is_active: isActive });
      successCount++;
    } catch (err) {
      console.error(`Error updating category ${id}`, err);
    }
  }

  return {
    success: successCount === categoryIds.length,
    count: successCount,
  };
};

const bulkDelete = async (categoryIds: number[], hard = false) => {
  let successCount = 0;

  for (const id of categoryIds) {
    try {
      await axiosInstance.delete(`/categories/${id}?hard=${hard}`);
      successCount++;
    } catch (error) {
      console.error(`Error deleting category ${id}`, error);
    }
  }

  return {
    success: successCount === categoryIds.length,
    count: successCount,
  };
};

export const categoryService = {
  getCategories,
  getAdminCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
  restoreCategory,
  bulkUpdateStatus,
  bulkDelete,
};
