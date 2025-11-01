import { createBrowserRouter, Navigate } from "react-router";
import { DashboardPage } from "./pages/dashboard/dashboard";
import { useAuth } from "./context/auth.context";
import type { JSX } from "react";
import { LoginPage } from "./pages/login/login";

const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" />;
};

const routes = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/login" />,
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/dashboard",
    element: (
      <ProtectedRoute>
        <DashboardPage />
      </ProtectedRoute>
    ),
  },
]);
export default routes;
