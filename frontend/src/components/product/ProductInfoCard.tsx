import { Link } from "react-router-dom";
import { Card, Button } from "react-bootstrap";
import { ToastContainer, Bounce } from "react-toastify";
import { LogIn } from "lucide-react";

import { useAuthStore } from "../../stores";
import { ProductInfoDisplay, ProductQuantitySelector } from "../index";
import { useProductCard, useProductQuantity } from "../../hooks";
import { ProductItemProps } from "../../types";

const ProductInfoCard = ({ product }: ProductItemProps) => {
  const { isAuthenticated } = useAuthStore();

  const { handleAddToCartClick } = useProductCard({
    id: product.id || 0,
    name: product.name || "",
    brand: product.brand || "",
    price: product.price || 0,
    category_id: product.category_id || 0,
    description: product.description || "",
    image: product.image || "",
  });

  const {
    quantity,
    isAddingToCart,
    handleIncrement,
    handleDecrement,
    handleQuantityChange,
    handleAddWithQuantity,
  } = useProductQuantity(product.stock, handleAddToCartClick);

  return (
    <Card className="shadow-sm border-0 mb-3">
      <Card.Body>
        <ProductInfoDisplay product={product} />

        {isAuthenticated ? (
          <ProductQuantitySelector
            quantity={quantity}
            stock={product.stock}
            isAddingToCart={isAddingToCart}
            onIncrement={handleIncrement}
            onDecrement={handleDecrement}
            onQuantityChange={handleQuantityChange}
            onAddToCart={handleAddWithQuantity}
          />
        ) : (
          <Link to="/login">
            <Button
              variant="primary"
              className="d-inline-flex justify-content-center align-items-center gap-2 w-100"
            >
              <LogIn size={20} />
              Inicia sesión para añadir al carrito
            </Button>
          </Link>
        )}
      </Card.Body>
      <ToastContainer
        position="bottom-left"
        pauseOnHover={true}
        theme="dark"
        transition={Bounce}
      />
    </Card>
  );
};

export default ProductInfoCard;
