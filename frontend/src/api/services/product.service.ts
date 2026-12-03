import { AxiosError } from "axios";

import { axiosInstance } from "../index";
import { CreateProductDTO, Product, Category } from "../../types";

interface BackendProduct {
  id: number;
  name: string;
  description?: string | null;
  price: number;
  stock: number;
  stock_level: "critical" | "low" | "ok" | "high";
  category_id: number;
  category: Category;
  brand: string;
  is_active: boolean;
  image?: string | null;
  rating: number;
  created_at: string;
  updated_at: string;
}

interface PaginatedProductsResponse {
  items: BackendProduct[];
  total: number;
  page: number;
  limit: number;
  pages: number;
}

const mapBackendProduct = (product: BackendProduct): Product => ({
  id: product.id,
  name: product.name,
  brand: product.brand,
  price: product.price,
  category_id: product.category_id,
  category: product.category,
  description: product.description || "",
  image: product.image || "",
  stock: product.stock,
  stock_level: product.stock_level,
  rating: product.rating ?? 0,
  is_active: product.is_active,
  created_at: product.created_at,
  updated_at: product.updated_at,
});

const toBackendProductPayload = (formData: Partial<CreateProductDTO>) => {
  const payload: Record<string, unknown> = {};

  if (formData.name !== undefined) payload.name = formData.name;
  if (formData.description !== undefined)
    payload.description = formData.description || null;
  if (formData.price !== undefined) payload.price = formData.price;
  if (formData.stock !== undefined) payload.stock = formData.stock;
  if (formData.category_id !== undefined)
    payload.category_id = formData.category_id;
  if (formData.brand !== undefined) payload.brand = formData.brand;
  if (formData.is_active !== undefined) payload.is_active = formData.is_active;
  if (formData.image !== undefined) payload.image = formData.image || null;
  if (formData.rating !== undefined) payload.rating = formData.rating;

  return payload;
};

const getAllProducts = async (): Promise<Product[]> => {
  try {
    const response = await axiosInstance.get<PaginatedProductsResponse>(
      "/products?page=1&limit=100"
    );

    if (!response.data) {
      throw new Error("Empty response from server");
    }

    return (response.data.items || []).map(mapBackendProduct);
  } catch (error) {
    console.error("Error fetching products", error);
    throw error;
  }
};

const getProducts = async (page: number, limit: number, status = "true") => {
  try {
    const endpoint =
      status === "all"
        ? `/products/admin/all?page=${page}&limit=${limit}`
        : status === "false"
        ? `/products/admin/all?page=${page}&limit=${limit}&is_active=false`
        : `/products?page=${page}&limit=${limit}`;

    const response = await axiosInstance.get<PaginatedProductsResponse>(
      endpoint
    );

    if (!response.data) {
      throw new Error("Empty response from server");
    }

    return {
      data: (response.data.items || []).map(mapBackendProduct),
      total: response.data.total ?? 0,
    };
  } catch (error: unknown) {
    console.error("Error fetching products", error);

    if (error instanceof AxiosError) {
      throw new Error(`Server error: ${error.response?.status}`);
    }
    throw error;
  }
};

const getProductById = async (
  id: number,
  isAdmin = false
): Promise<Product> => {
  try {
    const url = isAdmin ? `/products/admin/${id}` : `/products/${id}`;
    const response = await axiosInstance.get<BackendProduct>(url);

    if (!response.data) {
      throw new Error("Empty response from server");
    }

    return mapBackendProduct(response.data);
  } catch (error) {
    console.error("Error fetching product", error);
    throw error;
  }
};

const getActiveProducts = async (): Promise<Product[]> => {
  try {
    const response = await axiosInstance.get<PaginatedProductsResponse>(
      "/products?page=1&limit=100"
    );

    if (!response.data) {
      throw new Error("Empty response from server");
    }

    return (response.data.items || []).map(mapBackendProduct);
  } catch (error) {
    console.error("Error fetching products", error);
    throw error;
  }
};

const getProductsByCategory = async (
  category_id: number | null
): Promise<Product[]> => {
  try {
    const url = category_id
      ? `/products?category_id=${category_id}&page=1&limit=100`
      : "/products?page=1&limit=100";

    const response = await axiosInstance.get<PaginatedProductsResponse>(url);

    if (!response.data) {
      throw new Error("Empty response from server");
    }

    return (response.data.items || []).map(mapBackendProduct);
  } catch (error) {
    console.error("Error fetching products", error);
    throw error;
  }
};

const deleteProduct = async (id: number) => {
  try {
    const response = await axiosInstance.delete(`/products/${id}`);

    if (!response.data) {
      throw new Error("Empty response from server");
    }

    return response.data;
  } catch (error) {
    console.error("Error deleting product", error);
    throw error;
  }
};

const updateProduct = async (productId: number, formData: CreateProductDTO) => {
  try {
    const response = await axiosInstance.put<BackendProduct>(
      `/products/${productId}`,
      toBackendProductPayload(formData)
    );

    if (!response.data) {
      throw new Error("Empty response from server");
    }

    return mapBackendProduct(response.data);
  } catch (error) {
    console.error("Error updating product", error);
    throw error;
  }
};

const createProduct = async (formData: CreateProductDTO) => {
  try {
    const response = await axiosInstance.post<BackendProduct>(
      "/products",
      toBackendProductPayload(formData)
    );

    if (!response.data) {
      throw new Error("Empty response from server");
    }

    return mapBackendProduct(response.data);
  } catch (error) {
    console.error("Error creating product", error);
    throw error;
  }
};

const bulkUpdateStatus = async (productIds: number[], isActive: boolean) => {
  let successCount = 0;

  for (const id of productIds) {
    try {
      await axiosInstance.put(`/products/${id}`, { is_active: isActive });
      successCount++;
    } catch (err) {
      console.error(`Error updating product ${id}`, err);
    }
  }

  return {
    success: successCount === productIds.length,
    count: successCount,
  };
};

const bulkDelete = async (productIds: number[]) => {
  let successCount = 0;

  for (const id of productIds) {
    try {
      await axiosInstance.delete(`/products/${id}`);
      successCount++;
    } catch (error) {
      console.error(`Error deleting product ${id}`, error);
    }
  }

  return {
    success: successCount === productIds.length,
    count: successCount,
  };
};

const bulkUpdateStock = async (
  products: Product[],
  adjustmentData: { type: string; value: number }
) => {
  let successCount = 0;

  for (const product of products) {
    try {
      let newStock = product.stock;

      if (adjustmentData.type === "increase") {
        newStock = product.stock + adjustmentData.value;
      } else if (adjustmentData.type === "decrease") {
        newStock = Math.max(0, product.stock - adjustmentData.value);
      } else if (adjustmentData.type === "set") {
        newStock = adjustmentData.value;
      }

      await axiosInstance.put(`/products/${product.id}`, { stock: newStock });
      successCount++;
    } catch (err) {
      console.error(`Error updating stock for product ${product.id}`, err);
    }
  }

  return {
    success: successCount === products.length,
    count: successCount,
  };
};

const bulkApplyDiscount = async (
  products: Product[],
  discountData: { type: string; value: number }
) => {
  let successCount = 0;

  for (const product of products) {
    try {
      let newPrice = product.price;

      if (discountData.type === "percentage") {
        newPrice = product.price * (1 - discountData.value / 100);
      } else if (discountData.type === "fixed") {
        newPrice = Math.max(0.01, product.price - discountData.value);
      }

      await axiosInstance.put(`/products/${product.id}`, {
        price: Math.max(0.01, Number(newPrice.toFixed(2))),
      });
      successCount++;
    } catch (err) {
      console.error(`Error applying discount to product ${product.id}`, err);
    }
  }

  return {
    success: successCount === products.length,
    count: successCount,
  };
};

const bulkAdjustPrices = async (
  products: Product[],
  adjustmentData: { type: string; percentage: number }
) => {
  let successCount = 0;

  for (const product of products) {
    try {
      let newPrice = product.price;

      if (adjustmentData.type === "increase") {
        newPrice = product.price * (1 + adjustmentData.percentage / 100);
      } else if (adjustmentData.type === "decrease") {
        newPrice = product.price * (1 - adjustmentData.percentage / 100);
      }

      await axiosInstance.put(`/products/${product.id}`, {
        price: Math.max(0.01, Number(newPrice.toFixed(2))),
      });
      successCount++;
    } catch (err) {
      console.error(`Error adjusting price for product ${product.id}`, err);
    }
  }

  return {
    success: successCount === products.length,
    count: successCount,
  };
};

export const productService = {
  getAllProducts,
  getProducts,
  getProductById,
  getActiveProducts,
  getProductsByCategory,
  deleteProduct,
  updateProduct,
  createProduct,
  bulkUpdateStatus,
  bulkDelete,
  bulkUpdateStock,
  bulkApplyDiscount,
  bulkAdjustPrices,
};
