import { useMemo } from "react";

import { useCategories } from "../categories/useCategories";
import { BannerSlide } from "../../types";

const buttonTexts = ["Descubrir", "Ver", "Explorar"];

export const useBannerSlides = (maxSlides = 5) => {
  const { categories, loading, error } = useCategories();

  const slides = useMemo<BannerSlide[]>(
    () =>
      categories
        .filter((c) => c.productCount > 0)
        .slice(0, maxSlides)
        .map((c, i) => ({
          image: c.image!,
          title: c.name,
          description: c.description,
          buttonText: `${
            buttonTexts[i % buttonTexts.length]
          } ${c.name.toLowerCase()}`,
          buttonLink: `/products?category_id=${c.id}`,
          imagePosition: i % 2 === 0 ? "right" : "left",
        })),
    [categories, maxSlides]
  );

  return { slides, loading, error };
};
