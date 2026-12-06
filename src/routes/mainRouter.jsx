import { Route, Routes } from "react-router-dom";
import { lazy, Suspense } from "react";

const DashboardPage = lazy(() => import("../pages/dashboard/dashboardPage"));
const ProductsPage = lazy(() => import("../pages/products/productsPage"));
const OrdersPage = lazy(() => import("../pages/orders/components/ordersPage"));
const CustomersPage = lazy(() => import("../pages/customers/components/customersPage"));
const AnalyticsPage = lazy(() => import("../pages/analytics/analyticsPage"));

export default function MainRouter() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/orders" element={<OrdersPage />} />
        <Route path="/customers" element={<CustomersPage />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
        <Route path="*" element={<DashboardPage />} />
      </Routes>
    </Suspense>
  );
}
