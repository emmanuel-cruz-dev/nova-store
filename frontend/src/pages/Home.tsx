import { useBannerSlides, useProducts } from "../hooks";
import {
  BannerCarousel,
  BannerCarouselSkeleton,
  ProductSlideList,
  TestimonialSlider,
  FeaturesSection,
  SearchBar,
  Newsletter,
  Categories,
  FAQs,
  SEO,
} from "../components";

function Home() {
  const { products, loading: loadingProducts, error } = useProducts(1, 6);
  const { slides, loading: loadingBannerSlides } = useBannerSlides(7);

  return (
    <>
      <SEO title="Inicio" />
      <SearchBar />
      {loadingBannerSlides ? (
        <BannerCarouselSkeleton />
      ) : (
        slides.length > 0 && <BannerCarousel slides={slides} />
      )}

      <Categories
        eyebrow="Explorá por categoría"
        heading="Encontrá lo que estás buscando"
        categories={["hogar", "ropaMujer", "libros"]}
      />

      <ProductSlideList
        eyebrow="Selección especial"
        heading="Productos destacados"
        products={products}
        loading={loadingProducts}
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
