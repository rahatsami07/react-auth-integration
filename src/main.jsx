import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Roots from "./assets/Layout/Roots.jsx";
import Home from "./components/Home/Home.jsx";
import Login from "./components/Login/Login.jsx";
import Register from "./components/Register/Register.jsx";
import AuthProvider from "./contexts/authProvider.jsx";
import ProvetRoutes from "./Routes/ProvetRoutes.jsx";
import Orders from "./components/Orders/Orders.jsx";
import Profile from "./components/Profile/Profile.jsx";
import Dashboard from "./components/Dashboard/Dashboard.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Roots,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "login",
        Component: Login,
      },
      {
        path: "register",
        Component: Register,
      },
      {
        path: "orders",
        element: (
          <ProvetRoutes>
            <Orders></Orders>
          </ProvetRoutes>
        ),
      },
      {
        path: "profile",
        element: (
          <ProvetRoutes>
            <Profile></Profile>
          </ProvetRoutes>
        ),
      },
      {
        path: "dashboard",
        element: (
          <ProvetRoutes>
            <Dashboard></Dashboard>
          </ProvetRoutes>
        ),
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>
);
