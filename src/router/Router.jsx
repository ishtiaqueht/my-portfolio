import React from "react";
import { createBrowserRouter } from "react-router";
import Home from "../pages/Home";
import ProjectDetails from "../pages/projectDetails";
import MainLayout from "../layout/MainLayout";
import ErrorPage from "../pages/ErrorPage";

// Router setup
const router = createBrowserRouter([
   {
    path: "/",
    element: <MainLayout />,
    errorElement:<ErrorPage />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/projects/:id",
        element: <ProjectDetails />,
      },
    ],
  },
]);

export default router;
