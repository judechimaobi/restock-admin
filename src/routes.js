import { Outlet } from 'react-router-dom';
import { DashboardLayout } from './layouts/dashboard/layout';
import NotFoundPage from './pages/404';
import OrdersPage from './pages/orders';
import OrderDetails from './pages/order-details';
import ProductsPage from './pages/products';
import ProductTypes from './pages/product-types';
import BundlesPage from './pages/bundles';
import BundleDetailsPage from './pages/bundle-details';
import Users from './pages/users';
import ReportsPage from './pages';
import ProfilePage from './pages/profile';
import LoginPage from './pages/login';
import ProtectedRoute from './protectedRoute';

export const routes = [
  {
    path: "login",
    element: <LoginPage />
  },
  {
    element: <ProtectedRoute />, // route guard
    children: [
      {
        element: (
          <DashboardLayout>
            <Outlet />
          </DashboardLayout>
        ),
        children: [
          { index: true, element: <ReportsPage /> },
          // { path: "orders", element: <OrdersPage /> },
          {
            path: "orders",
            children: [
              { index: true, element: <OrdersPage /> },
              { path: "order-details", element: <OrderDetails /> },
            ],
          },
          {
            path: "products",
            children: [
              { index: true, element: <ProductsPage /> },
              { path: "product-types", element: <ProductTypes /> },
            ],
          },
          {
            path: "bundles",
            children: [
              { index: true, element: <BundlesPage /> },
              { path: "bundle-details", element: <BundleDetailsPage /> },
            ],
          },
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
