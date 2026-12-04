import { OrderData, CartItem } from "./cart.types";
import { PaymentMethod, ShippingInfo } from "./order.types";

export interface CheckoutPayload {
  shippingInfo: ShippingInfo;
  paymentMethod: PaymentMethod;
  notes?: string;
}

export interface CheckoutState {
  showModal: boolean;
  orderData: OrderData | null;
  isProcessing: boolean;

  setShowModal: (show: boolean) => void;
  setOrderData: (data: OrderData | null) => void;
  handleCheckout: (
    userId: number,
    cart: CartItem[],
    getCartTotal: () => number,
    getCartItemsCount: () => number,
    handleClearCart: () => void,
    checkoutDetails?: CheckoutPayload
  ) => Promise<void>;
  handleCloseModal: () => void;
  calculateTotal: (cartTotal: number, itemsCount?: number) => number;
}
