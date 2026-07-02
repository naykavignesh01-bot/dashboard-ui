import { Routes, Route, Navigate } from "react-router-dom";
import DashboardLayout from "../layout/DashboardLayout";

import Overview from "../pages/overview/Overview";
import Products from "../pages/products/Products";
import Users from "../pages/users/Users";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard/overview" />} />

      <Route path="/dashboard" element={<DashboardLayout />}>
        
        <Route path="overview" element={<Overview />} />
        <Route path="products" element={<Products />} />
        <Route path="users" element={<Users />} />

      </Route>
    </Routes>
  );
}