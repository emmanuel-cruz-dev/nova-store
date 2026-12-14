import {
  User,
  LogOut,
  Boxes,
  Users,
  ClipboardList,
  Tags,
  Heart,
  LayoutDashboard,
} from "lucide-react";

import { MenuItem } from "../types";

export const adminMenuItems: MenuItem[] = [
  { id: "dashboard", icon: LayoutDashboard, label: "Panel de control" },
  { id: "orders", icon: ClipboardList, label: "Órdenes" },
  { id: "products", icon: Boxes, label: "Productos" },
  { id: "categories", icon: Tags, label: "Categorías" },
  { id: "users", icon: Users, label: "Usuarios" },
  { id: "profile", icon: User, label: "Mi perfil" },
  { id: "logout", icon: LogOut, label: "Cerrar sesión" },
];

export const ADMIN_SECTION_TITLES: Record<string, string> = {
  dashboard: "Panel de control",
  orders: "Órdenes",
  products: "Productos",
  categories: "Categorías",
  users: "Usuarios",
  profile: "Mi perfil",
};

export const userMenuItems: MenuItem[] = [
  { id: "profile", icon: User, label: "Mi perfil" },
  { id: "orders", icon: ClipboardList, label: "Órdenes" },
  { id: "favorites", icon: Heart, label: "Favoritos" },
  { id: "logout", icon: LogOut, label: "Cerrar sesión" },
];

export const USER_SECTION_TITLES: Record<string, string> = {
  profile: "Mi perfil",
  favorites: "Favoritos",
  orders: "Órdenes",
};
