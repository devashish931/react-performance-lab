import { Route, Routes } from "react-router-dom";
import { lazy, Suspense } from "react";

const DashboardPage = lazy(() => import("../pages/dashboard/dashboardPage"));
const ProductsPage = lazy(() => import("../pages/products/productsPage"));
const OrdersPage = lazy(() => import("../pages/orders/ordersPage"));
const CustomersPage = lazy(() => import("../pages/customers/customersPage"));
const AnalyticsPage = lazy(() => import("../pages/analytics/analyticsPage"));
const PerformanceComparisonPage = lazy(
  () => import("../pages/performanceComparison/performanceComparisonPage")
);

export default function MainRouter() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/orders" element={<OrdersPage />} />
        <Route path="/customers" element={<CustomersPage />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
        <Route path="/performance-comparison" element={<PerformanceComparisonPage />} />
        <Route path="*" element={<DashboardPage />} />
      </Routes>
    </Suspense>
  );
}
