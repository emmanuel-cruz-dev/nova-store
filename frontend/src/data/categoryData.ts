import { CategoryDataProps } from "../types";
import TecnologiaImg from "../assets/categories/tecnologia.webp";
import GamingImg from "../assets/categories/gaming.webp";
import MujeresImg from "../assets/categories/indumentaria-femenina.webp";
import HombresImg from "../assets/categories/indumentaria-masculina.webp";
import HogarImg from "../assets/categories/hogar.webp";
import LibrosImg from "../assets/categories/libros.webp";

export const categoryData: Record<string, CategoryDataProps> = {
  tecnologia: {
    id: 1,
    name: "Tecnología",
    image: TecnologiaImg,
  },
  gaming: {
    id: 2,
    name: "Gaming",
    image: GamingImg,
  },
  libros: {
    id: 4,
    name: "Libros",
    image: LibrosImg,
  },
  hogar: {
    id: 5,
    name: "Hogar",
    image: HogarImg,
  },
  ropaHombre: {
    id: 7,
    name: "Ropa de hombre",
    image: HombresImg,
  },
  ropaMujer: {
    id: 8,
    name: "Ropa de mujer",
    image: MujeresImg,
  },
};
