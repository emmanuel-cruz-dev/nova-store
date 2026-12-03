import { CategoryDataProps } from "../types";
import TecnologiaImg from "../assets/categories/tecnologia.webp";
import GamingImg from "../assets/categories/gaming.webp";
import HombresImg from "../assets/categories/indumentaria-femenina.webp";

export const categoryData: Record<string, CategoryDataProps> = {
  electronics: {
    id: 1,
    name: "Electrónica",
    image: TecnologiaImg,
  },
  gaming: {
    id: 2,
    name: "Gaming",
    image: GamingImg,
  },
  clothing: {
    id: 3,
    name: "Indumentaria",
    image: HombresImg,
  },
};
