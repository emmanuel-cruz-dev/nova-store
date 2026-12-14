import { useState } from "react";
import { Link } from "react-router-dom";
import { Card, Button, Col, Spinner } from "react-bootstrap";
import { motion } from "motion/react";
import { ArrowLeft } from "lucide-react";
import { toast } from "react-toastify";

import { useAuthStore, useCheckoutStore } from "../../stores";
import {
  calculateOrderShipping,
  calculateOrderTax,
} from "../../stores/checkoutStore";
import { useCart } from "../../hooks";
import ShippingCheckoutModal from "../modals/ShippingCheckoutModal";
import { formatPrice } from "../../utils";
import { CheckoutPayload } from "../../types";

function OrderSummary() {
  const { user } = useAuthStore();
  const { cart, getCartTotal, getCartItemsCount, handleClearCart } = useCart();
  const { isProcessing, calculateTotal, handleCheckout } = useCheckoutStore();
  const [showShippingModal, setShowShippingModal] = useState(false);

  const subtotal = getCartTotal();
  const itemsCount = getCartItemsCount();
  const shipping = calculateOrderShipping(itemsCount);
  const tax = calculateOrderTax(subtotal);
  const estimatedTotal = calculateTotal(subtotal, itemsCount);

  const onOpenCheckout = () => {
    if (!user?.id) {
      toast.error("Debes iniciar sesión para realizar una compra");
      return;
    }
    setShowShippingModal(true);
  };

  const onConfirmCheckout = async (payload: CheckoutPayload) => {
    if (!user?.id) return;
    try {
      await handleCheckout(
        user.id,
        cart,
        getCartTotal,
        getCartItemsCount,
        handleClearCart,
        payload
      );
      setShowShippingModal(false);
    } catch {
      console.error("Ocurrió un error");
    }
  };

  return (
    <>
      <Col lg={4}>
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
          style={{ width: "100%" }}
        >
          <Card
            className="shadow-sm border-0"
            style={{ top: "100px", position: "sticky" }}
          >
            <Card.Body>
              <h2
                className="mb-4 custom__text-primary"
                style={{ fontSize: "1.5rem" }}
              >
                Resumen del pedido
              </h2>

              <ul className="d-flex justify-content-between mb-2 list-unstyled">
                <li className="custom__text-muted">Subtotal</li>
                <li className="fw-semibold">${formatPrice(subtotal)}</li>
              </ul>

              <ul className="d-flex justify-content-between mb-2 list-unstyled">
                <li className="custom__text-muted">Envío</li>
                <li className="fw-semibold">${formatPrice(shipping)}</li>
              </ul>

              <ul className="d-flex justify-content-between mb-2 list-unstyled">
                <li className="custom__text-muted">Impuestos (10%)</li>
                <li className="fw-semibold">${formatPrice(tax)}</li>
              </ul>

              <hr />

              <ul className="d-flex justify-content-between mb-4 list-unstyled">
                <li className="fw-bold fs-5">Total</li>
                <li className="fw-bold fs-5 custom__text-primary">
                  ${formatPrice(estimatedTotal)}
                </li>
              </ul>

              <Button
                variant="primary"
                className="w-100 mb-3"
                onClick={onOpenCheckout}
                disabled={cart.length === 0 || isProcessing}
              >
                {isProcessing ? (
                  <>
                    <Spinner
                      as="span"
                      animation="border"
                      size="sm"
                      role="status"
                      aria-hidden="true"
                      className="me-2"
                    />
                    Procesando...
                  </>
                ) : (
                  "Finalizar compra"
                )}
              </Button>

              <Link to="/products" className="text-decoration-none">
                <Button
                  variant="outline-secondary py-2"
                  size="sm"
                  className="w-100"
                >
                  <ArrowLeft size={16} className="me-2" aria-hidden="true" />
                  Seguir comprando
                </Button>
              </Link>
            </Card.Body>
          </Card>
        </motion.div>
      </Col>

      <ShippingCheckoutModal
        show={showShippingModal}
        onHide={() => setShowShippingModal(false)}
        user={user}
        isProcessing={isProcessing}
        onConfirm={onConfirmCheckout}
      />
    </>
  );
}

export default OrderSummary;
