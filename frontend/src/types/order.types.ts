export type OrderStatusType =
  | "pending"
  | "processing"
  | "shipped"
  | "completed"
  | "cancelled";

export type PaymentMethod =
  | "credit_card"
  | "debit_card"
  | "paypal"
  | "cash_on_delivery";

export interface ShippingInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface OrderItem {
  productId: number;
  productTitle: string;
  productImage: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  userId: number;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  tax?: number;
  total: number;
  status: OrderStatusType;
  paymentMethod?: PaymentMethod;
  paymentStatus?: string;
  shippingInfo?: ShippingInfo;
  notes?: string | null;
  createdAt: string;
  updatedAt?: string;
  userName?: string;
  userEmail?: string;
}

export interface CreateOrderDTO {
  userId: number;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  total: number;
  status: "pending";
  shippingInfo?: ShippingInfo;
  paymentMethod?: PaymentMethod;
  notes?: string;
}
