import { useProducts } from "../hooks";
import {
  BannerCarousel,
  ProductSlideList,
  TestimonialSlider,
  FeaturesSection,
  Newsletter,
  Categories,
  FAQs,
} from "../components";
import { bannerSlides } from "../data/bannerSlides";

function Home() {
  const { products, loading, error } = useProducts(1, 6);

  return (
    <>
      <BannerCarousel slides={bannerSlides} />

      <Categories
        eyebrow="Explorá por categoría"
        heading="Encontrá lo que estás buscando"
        categories={["hogar", "ropaMujer", "libros"]}
      />

      <ProductSlideList
        eyebrow="Selección especial"
        heading="Productos destacados"
        products={products}
        loading={loading}
        error={error as Error}
      />

      <FeaturesSection />
      <TestimonialSlider />

      <Categories
        eyebrow="Para cada estilo"
        heading="Productos para todos los gustos"
        categories={["gaming", "ropaHombre", "tecnologia"]}
      />

      <FAQs />
      <Newsletter />
    </>
  );
}

export default Home;
