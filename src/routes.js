import { Outlet } from 'react-router-dom';
import { DashboardLayout } from './layouts/dashboard/layout';
import NotFoundPage from './pages/404';
import OrdersPage from './pages/orders';
import ProductsPage from './pages/products';
import ProductTypes from './pages/product-types';
import Users from './pages/users';
import ReportsPage from './pages';
import ProfilePage from './pages/profile';
import LoginPage from './pages/login';
import ProtectedRoute from './protectedRoute'; // ✅ import the wrapper

export const routes = [
  {
    path: "login",
    element: <LoginPage />
  },
  {
    element: <ProtectedRoute />, // ✅ route guard
    children: [
      {
        element: (
          <DashboardLayout>
            <Outlet />
          </DashboardLayout>
        ),
        children: [
          { index: true, element: <ReportsPage /> },
          { path: "orders", element: <OrdersPage /> },
          { path: "products", element: <ProductsPage /> },
          { path: "product-types", element: <ProductTypes /> },
          { path: "users", element: <Users /> },
          { path: "profile", element: <ProfilePage /> },
          // { path: "sales", element: <Sales /> },
        ]
      }
    ]
  },
  {
    path: "*",
    element: <NotFoundPage />
  }
];
