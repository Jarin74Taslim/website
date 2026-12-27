import { createBrowserRouter } from "react-router";
import MainLayout from "./layout/MainLayout";
import AuthLayout from "./layout/AuthLayout";
import DashbordLayout from "./layout/DashbordLayout";
import NotFound from "./NotFound";
import Home from "./pages/Home";
import Listing from "./pages/Listing";
import Details from "./pages/Details";
import Login from "./pages/Login";
import Registration from "./pages/Registration";
import { Overview, Tenants, Payments } from "./pages/Dashboard";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <NotFound />,
    children: [
      { index: true, element: <Home /> },
      { path: "listing", element: <Listing /> },
      { path: "listing/:id", element: <Details /> },
      { element: <AuthLayout />, children: [{ path: "login", element: <Login /> }, { path: "registration", element: <Registration /> }] },
      { path: "dashboard", element: <DashbordLayout />, children: [
        { index: true, element: <Overview /> },
        { path: "tenants", element: <Tenants /> },
        { path: "payments", element: <Payments /> },
      ] },
      { path: "*", element: <NotFound /> },
    ],
  },
]);
