import * as React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { AdminLayout } from '../layouts/AdminLayout';
import { AdminDashboard } from '../pages/admin/AdminDashboard';
import { ProductsPage } from '../pages/admin/ProductsPage';
import { AddProductPage } from '../pages/admin/AddProductPage';
import { EditProductPage } from '../pages/admin/EditProductPage';
import { CategoriesPage } from '../pages/admin/CategoriesPage';
import { AddCategoryPage } from '../pages/admin/AddCategoryPage';
import { EditCategoryPage } from '../pages/admin/EditCategoryPage';
import { OrdersPage } from '../pages/admin/OrdersPage';
import { OffersPage } from '../pages/admin/OffersPage';
import { AddOfferPage } from '../pages/admin/AddOfferPage';
import { EditOfferPage } from '../pages/admin/EditOfferPage';

function ProtectedAdminRoute({ children }: { children: React.ReactNode }) {
  const { user, isAuthenticated, isLoading } = useAuth();

  // Show loading spinner while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (user?.role !== 'admin') {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}

export function AdminRoutes() {
  return (
    <ProtectedAdminRoute>
      <AdminLayout>
        <Routes>
          <Route path="/" element={<AdminDashboard />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products/new" element={<AddProductPage />} />
          <Route path="/products/:id/edit" element={<EditProductPage />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/categories/new" element={<AddCategoryPage />} />
          <Route path="/categories/:id/edit" element={<EditCategoryPage />} />
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/offers" element={<OffersPage />} />
          <Route path="/offers/new" element={<AddOfferPage />} />
          <Route path="/offers/:id/edit" element={<EditOfferPage />} />
        </Routes>
      </AdminLayout>
    </ProtectedAdminRoute>
  );
}
