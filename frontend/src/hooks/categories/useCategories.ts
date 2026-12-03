import useSWR from "swr";

import { categoryService } from "../../api";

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
