import { useParams } from "react-router-dom";

import { useProductById, useProductsByCategory } from "../hooks";
import { ProductSlideList, ProductDetailsCard, SEO } from "../components";

function Product() {
  const { id } = useParams();
  const idNumber = Number(id);
  const { product, loading } = useProductById(idNumber);
  const productCategory = product?.category_id;
  const {
    products,
    loading: isProductsLoading,
    error,
  } = useProductsByCategory(productCategory || undefined);

  return (
    <>
      <SEO
        title={product?.name ?? "Detalle de producto"}
        description={product?.description?.slice(0, 155)}
        image={product?.image}
      />
      <section className="mb-4">
        <ProductDetailsCard product={product} isLoading={loading} />
        {productCategory && (
          <article>
            <ProductSlideList
              eyebrow="También te puede interesar"
              heading="Productos Relacionados"
              products={products}
              loading={isProductsLoading}
              error={error}
            />
          </article>
        )}
      </section>
    </>
  );
}

export default Product;
