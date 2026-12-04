import {
  Order,
  CreateOrderDTO,
  OrderStatusType,
  PaymentMethod,
} from "../../types";
import { axiosInstance } from "../index";

interface BackendOrderItem {
  id: number;
  order_id: number;
  product_id: number;
  product_name: string;
  product_price: number;
  product_image?: string | null;
  quantity: number;
  subtotal: number;
}

interface BackendShippingInfo {
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zip_code: string;
  country: string;
}

interface BackendOrderResponse {
  id: number;
  user_id?: number | null;
  status: OrderStatusType;
  total: number;
  subtotal: number;
  tax: number;
  shipping_cost: number;
  shipping_info: BackendShippingInfo;
  payment_method: PaymentMethod;
  payment_status: string;
  notes?: string | null;
  created_at: string;
  updated_at?: string | null;
  items: BackendOrderItem[];
}

interface BackendOrderSummary {
  id: number;
  user_id?: number | null;
  status: OrderStatusType;
  total: number;
  created_at: string;
  items_count: number;
  customer_name: string;
}

interface PaginatedOrderSummaryResponse {
  items: BackendOrderSummary[];
  total: number;
  page: number;
  limit: number;
  pages: number;
}

const mapBackendOrder = (order: BackendOrderResponse): Order => ({
  id: String(order.id),
  userId: order.user_id ?? 0,
  items: (order.items || []).map((item) => ({
    productId: item.product_id,
    productTitle: item.product_name,
    productImage: item.product_image || "",
    quantity: item.quantity,
    price: item.product_price,
  })),
  subtotal: order.subtotal,
  shipping: order.shipping_cost,
  tax: order.tax,
  total: order.total,
  status: order.status,
  paymentMethod: order.payment_method,
  paymentStatus: order.payment_status,
  shippingInfo: order.shipping_info
    ? {
        firstName: order.shipping_info.first_name,
        lastName: order.shipping_info.last_name,
        email: order.shipping_info.email,
        phone: order.shipping_info.phone,
        address: order.shipping_info.address,
        city: order.shipping_info.city,
        state: order.shipping_info.state,
        zipCode: order.shipping_info.zip_code,
        country: order.shipping_info.country,
      }
    : undefined,
  notes: order.notes ?? undefined,
  createdAt: order.created_at,
  updatedAt: order.updated_at ?? undefined,
  userName: order.shipping_info
    ? `${order.shipping_info.first_name} ${order.shipping_info.last_name}`
    : undefined,
  userEmail: order.shipping_info?.email,
});

const getUserOrders = async (): Promise<Order[]> => {
  try {
    const { data } = await axiosInstance.get<PaginatedOrderSummaryResponse>(
      "/orders?page=1&limit=100"
    );

    console.log("data en el servicio:", data);
    const summaries = data.items || [];
    const detailedOrders = await Promise.all(
      summaries.map((summary) =>
        axiosInstance
          .get<BackendOrderResponse>(`/orders/${summary.id}`)
          .then((res) => mapBackendOrder(res.data))
      )
    );

    return detailedOrders;
  } catch (error) {
    console.error("Error fetching user orders", error);
    throw error;
  }
};

const createOrder = async (order: CreateOrderDTO): Promise<Order> => {
  try {
    if (!order.shippingInfo) {
      throw new Error("Shipping information is required");
    }

    const payload = {
      items: order.items.map((item) => ({
        product_id: item.productId,
        quantity: item.quantity,
      })),
      shipping_info: {
        first_name: order.shippingInfo.firstName,
        last_name: order.shippingInfo.lastName,
        email: order.shippingInfo.email,
        phone: order.shippingInfo.phone,
        address: order.shippingInfo.address,
        city: order.shippingInfo.city,
        state: order.shippingInfo.state,
        zip_code: order.shippingInfo.zipCode,
        country: order.shippingInfo.country,
      },
      payment_method: order.paymentMethod || "credit_card",
      notes: order.notes || null,
    };

    const { data } = await axiosInstance.post<BackendOrderResponse>(
      "/orders",
      payload
    );

    return mapBackendOrder(data);
  } catch (error) {
    console.error("Error creating order", error);
    throw error;
  }
};

const getOrderById = async (orderId: string): Promise<Order> => {
  try {
    const { data } = await axiosInstance.get<BackendOrderResponse>(
      `/orders/${orderId}`
    );
    return mapBackendOrder(data);
  } catch (error) {
    console.error("Error fetching order", error);
    throw error;
  }
};

const updateOrderStatus = async (
  orderId: string,
  status: Order["status"]
): Promise<Order> => {
  try {
    const { data } = await axiosInstance.patch<BackendOrderResponse>(
      `/orders/admin/${orderId}/status`,
      { status }
    );
    return mapBackendOrder(data);
  } catch (error) {
    console.error("Error updating order status", error);
    throw error;
  }
};

const cancelOrder = async (orderId: string): Promise<Order> => {
  try {
    const { data } = await axiosInstance.post<BackendOrderResponse>(
      `/orders/${orderId}/cancel`
    );
    return mapBackendOrder(data);
  } catch (error) {
    console.error("Error cancelling order", error);
    throw error;
  }
};

const deleteOrder = async (orderId: string) => {
  return cancelOrder(orderId);
};

const getAllOrders = async (): Promise<Order[]> => {
  try {
    const { data } = await axiosInstance.get<PaginatedOrderSummaryResponse>(
      "/orders/admin/all?page=1&limit=100"
    );

    const summaries = data.items || [];
    const detailedOrders = await Promise.all(
      summaries.map((summary) =>
        axiosInstance
          .get<BackendOrderResponse>(`/orders/admin/${summary.id}`)
          .then((res) => mapBackendOrder(res.data))
      )
    );

    return detailedOrders;
  } catch (error) {
    console.error("Error fetching all orders", error);
    throw error;
  }
};

export const orderService = {
  getUserOrders,
  createOrder,
  getOrderById,
  updateOrderStatus,
  cancelOrder,
  deleteOrder,
  getAllOrders,
};
