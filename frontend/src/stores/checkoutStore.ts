import { create } from "zustand";
import { toast } from "react-toastify";
import { mutate } from "swr";

import { getApiErrorDetail, orderService } from "../api";
import {
  CheckoutPayload,
  CheckoutState,
  CreateOrderDTO,
  OrderItem,
} from "../types";

export const calculateOrderShipping = (itemsCount: number): number => {
  if (itemsCount <= 0) return 0;
  return Number((5.99 + 0.99 * itemsCount).toFixed(2));
};

export const calculateOrderTax = (subtotal: number): number => {
  return Number((subtotal * 0.1).toFixed(2));
};

export const useCheckoutStore = create<CheckoutState>((set) => ({
  showModal: false,
  orderData: null,
  isProcessing: false,

  setShowModal: (show) => set({ showModal: show }),

  setOrderData: (data) => set({ orderData: data }),

  calculateTotal: (cartTotal: number, itemsCount = 1) => {
    if (cartTotal <= 0) return 0;
    const shipping = calculateOrderShipping(itemsCount);
    const tax = calculateOrderTax(cartTotal);
    return Number((cartTotal + shipping + tax).toFixed(2));
  },

  handleCheckout: async (
    userId,
    cart,
    getCartTotal,
    getCartItemsCount,
    handleClearCart,
    checkoutDetails?: CheckoutPayload
  ) => {
    if (!userId) {
      toast.error("Debes iniciar sesión para realizar una compra");
      return;
    }

    if (cart.length === 0) {
      toast.error("Tu carrito está vacío");
      return;
    }

    if (!checkoutDetails?.shippingInfo) {
      toast.error("Completa los datos de envío para continuar");
      return;
    }

    set({ isProcessing: true });

    try {
      const subtotal = getCartTotal();
      const itemsCount = getCartItemsCount();
      const shipping = calculateOrderShipping(itemsCount);
      const tax = calculateOrderTax(subtotal);
      const estimatedTotal = Number((subtotal + shipping + tax).toFixed(2));

      const orderItems: OrderItem[] = cart.map((item) => ({
        productId: item.id,
        productTitle: item.name,
        productImage: item.image || "",
        quantity: item.quantity,
        price: item.price,
      }));

      const newOrder: CreateOrderDTO = {
        userId,
        items: orderItems,
        subtotal,
        shipping,
        total: estimatedTotal,
        status: "pending",
        shippingInfo: checkoutDetails.shippingInfo,
        paymentMethod: checkoutDetails.paymentMethod,
        notes: checkoutDetails.notes,
      };

      const newOrderResponse = await orderService.createOrder(newOrder);

      await Promise.all([
        mutate(["orders", userId]),
        mutate("activeProducts"),
        mutate((key) => Array.isArray(key) && key[0] === "products"),
        mutate((key) => Array.isArray(key) && key[0] === "productsByCategory"),
      ]);

      set({
        orderData: {
          total: newOrderResponse.total,
          orderId: String(newOrderResponse.id),
          itemsCount,
        },
        showModal: true,
      });

      handleClearCart();
    } catch (error) {
      console.error("Error al procesar la orden:", error);
      toast.error(
        getApiErrorDetail(
          error,
          "Hubo un error al procesar tu orden. Intenta nuevamente."
        )
      );
      throw error;
    } finally {
      set({ isProcessing: false });
    }
  },

  handleCloseModal: () => {
    set({ showModal: false, orderData: null });
  },
}));
