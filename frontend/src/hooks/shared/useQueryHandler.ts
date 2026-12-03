import { useSearchParams } from "react-router-dom";

const parseCategoryId = (value: string | null): number | null => {
  if (value === null || value === "" || value === "null") return null;
  const parsed = Number(value);
  return Number.isNaN(parsed) ? null : parsed;
};

export const useQueryHandler = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const selectedCategory_id = parseCategoryId(searchParams.get("category_id"));

  const handleCategoryClick = (category_id: number | null) => {
    if (category_id === null) {
      setSearchParams({});
    } else {
      setSearchParams({ category_id: String(category_id) });
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return { selectedCategory_id, handleCategoryClick };
};
