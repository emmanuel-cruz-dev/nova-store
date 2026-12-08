import { axiosInstance } from "../index";
import { Category, DashboardStats, TopProduct } from "../../types";

interface BackendDashboardStatistics {
  orders: {
    total: number;
    pending: number;
    processing: number;
    completed: number;
    cancelled: number;
    status_distribution: Record<string, number>;
  };
  revenue: {
    total: number;
    average_order_value: number;
  };
  products: {
    total: number;
    active: number;
    low_stock: number;
  };
  users: {
    customers: number;
    admins: number;
    super_admins: number;
    total: number;
  };
}

interface BackendTopProduct {
  id: number;
  name: string;
  category: Category;
  image?: string | null;
  total_sold: number;
  revenue: number;
}

const getDashboardStats = async (): Promise<DashboardStats> => {
  try {
    const [statsRes, topProductsRes] = await Promise.all([
      axiosInstance.get<BackendDashboardStatistics>("/dashboard/statistics"),
      axiosInstance.get<BackendTopProduct[]>("/dashboard/top-products?limit=5"),
    ]);

    const stats = statsRes.data;
    const totalOrders = stats.orders.total;
    const dist = stats.orders.status_distribution || {};

    const baseStatuses = [
      "pending",
      "processing",
      "shipped",
      "completed",
      "cancelled",
    ];

    const ordersByStatus = baseStatuses.map((status) => {
      const count =
        dist[status] ??
        (stats.orders[status as keyof typeof stats.orders] as number) ??
        0;
      return {
        status,
        count,
        percentage: totalOrders > 0 ? (count / totalOrders) * 100 : 0,
      };
    });

    const topProducts: TopProduct[] = (topProductsRes.data || []).map((p) => ({
      id: p.id,
      name: p.name,
      category: p.category,
      unitsSold: p.total_sold ?? 0,
      revenue: p.revenue ?? 0,
      image: p.image || "",
    }));

    return {
      sales: {
        totalRevenue: stats.revenue.total,
        averageOrderValue: stats.revenue.average_order_value,
        totalSales: stats.orders.completed,
      },
      products: {
        totalProducts: stats.products.total,
        activeProducts: stats.products.active,
        inactiveProducts: Math.max(
          0,
          stats.products.total - stats.products.active
        ),
        lowStockProducts: stats.products.low_stock,
        topProducts,
      },
      orders: {
        totalOrders,
        pendingOrders: stats.orders.pending,
        processingOrders: stats.orders.processing,
        completedOrders: stats.orders.completed,
        cancelledOrders: stats.orders.cancelled,
        ordersByStatus,
      },
      users: {
        totalUsers: stats.users.total,
        totalCustomers: stats.users.customers,
        totalAdmins: stats.users.admins,
        totalSuperAdmins: stats.users.super_admins,
      },
    };
  } catch (error) {
    console.error("Error fetching dashboard stats", error);
    throw error;
  }
};

export const dashboardService = {
  getDashboardStats,
};
