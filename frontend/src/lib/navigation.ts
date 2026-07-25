import {
  LayoutDashboard,
  Building2,
  FolderTree,
  Package,
  ClipboardList,
  BarChart3,
  FileText,
  Settings,
  ShoppingCart,
  User,
  Bell,
} from "lucide-react";
import type { NavItem } from "@/components/app-shell";

export const adminNav: NavItem[] = [
  { label: "Dashboard", to: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Companies", to: "/admin/companies", icon: Building2 },
  { label: "Categories", to: "/admin/categories", icon: FolderTree },
  { label: "Products", to: "/admin/products", icon: Package },
  { label: "Orders", to: "/admin/orders", icon: ClipboardList },
  { label: "Reports", to: "/admin/reports", icon: BarChart3 },
  { label: "CMS", to: "/admin/cms", icon: FileText },
  { label: "Settings", to: "/admin/settings", icon: Settings },
];

export const companyNav: NavItem[] = [
  { label: "Dashboard", to: "/company/dashboard", icon: LayoutDashboard },
  { label: "Browse Store", to: "/products", icon: Package },
  { label: "Cart", to: "/company/cart", icon: ShoppingCart },
  { label: "Orders", to: "/company/orders", icon: ClipboardList },
  { label: "Order History", to: "/company/order-history", icon: ClipboardList },
  { label: "Notifications", to: "/company/notifications", icon: Bell },
  { label: "Profile", to: "/company/profile", icon: User },
];

