import { axiosInstance } from "../index";

interface BackendCategory {
  id: number;
  name: string;
  slug: string;
  description?: string | null;
  image?: string | null;
  is_active: boolean;
  product_count: number;
}

interface PaginatedCategoriesResponse {
  items: BackendCategory[];
  total: number;
  page: number;
  limit: number;
  pages: number;
}

export interface CategoryItem {
  id: number;
  name: string;
  slug: string;
  productCount: number;
}

const getCategories = async (): Promise<CategoryItem[]> => {
  try {
    const response = await axiosInstance.get<PaginatedCategoriesResponse>(
      "/categories?page=1&limit=100&sort_by=name&sort_order=asc"
    );

    if (!response.data) {
      throw new Error("Empty response from server");
    }

    return (response.data.items || [])
      .filter((category) => category.is_active)
      .map((category) => ({
        id: category.id,
        name: category.name,
        slug: category.slug,
        productCount: category.product_count,
      }));
  } catch (error) {
    console.error("Error fetching categories", error);
    throw error;
  }
};

export const categoryService = { getCategories };
