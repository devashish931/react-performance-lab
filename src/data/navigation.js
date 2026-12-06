import { LayoutDashboard, Package, ShoppingCart, Users, ChartNoAxesCombined } from "lucide-react";

export const navigation = [
  { label: "Overview", icon: LayoutDashboard, path: "/" },
  { label: "Products", icon: Package, path: "/products" },
  { label: "Orders", icon: ShoppingCart, path: "/orders", count: 8 },
  { label: "Customers", icon: Users, path: "/customers" },
  { label: "Analytics", icon: ChartNoAxesCombined, path: "/analytics" },
  { label: "Performance Stats", icon: ChartNoAxesCombined, path: "/performance-comparison" },
];
