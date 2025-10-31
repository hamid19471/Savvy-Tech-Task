import { LoginPage } from "./pages/login";
import { createBrowserRouter, Navigate } from "react-router";
import { DashboardPage } from "./pages/dashboard";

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
    element: <DashboardPage />,
  },
]);
export default routes;
