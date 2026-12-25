import { createBrowserRouter } from "react-router";
import MainLayout from "./layouts/MainLayout";
import RouteErrorBoundary from "./errors/RouteErrorBoundary";
import RouteLoading from "./errors/RouteLoading";
import HomePage from "@/pages/home/HomePage";

function lazyPage(importer) {
  return async () => {
    const mod = await importer();
    return { Component: mod.default };
  };
}

// Created once outside React render cycles so provider updates (language, theme,
// audio, toast) never recreate the router or remount the active route tree.
export const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    ErrorBoundary: RouteErrorBoundary,
    HydrateFallback: RouteLoading,
    children: [
      {
        index: true,
        Component: HomePage,
        ErrorBoundary: RouteErrorBoundary,
      },
      {
        path: "about",
        lazy: lazyPage(() => import("@/pages/about/AboutPage")),
        ErrorBoundary: RouteErrorBoundary,
      },
      {
        path: "development",
        lazy: lazyPage(() => import("@/pages/development/DevelopmentPage")),
        ErrorBoundary: RouteErrorBoundary,
      },
      {
        path: "robotics",
        lazy: lazyPage(() => import("@/pages/robotics/RoboticsPage")),
        ErrorBoundary: RouteErrorBoundary,
      },
      {
        path: "embedded",
        lazy: lazyPage(() => import("@/pages/embedded/EmbeddedPage")),
        ErrorBoundary: RouteErrorBoundary,
      },
      {
        path: "teaching",
        lazy: lazyPage(() => import("@/pages/teaching/TeachingPage")),
        ErrorBoundary: RouteErrorBoundary,
      },
      {
        path: "creative",
        lazy: lazyPage(() => import("@/pages/creative/CreativePage")),
        ErrorBoundary: RouteErrorBoundary,
      },
      {
        path: "contact",
        lazy: lazyPage(() => import("@/pages/contact/ContactPage")),
        ErrorBoundary: RouteErrorBoundary,
      },
      {
        path: "projects/:slug",
        lazy: lazyPage(() => import("@/pages/project-detail/ProjectDetailPage")),
        ErrorBoundary: RouteErrorBoundary,
      },
      {
        path: "*",
        lazy: lazyPage(() => import("@/pages/not-found/NotFoundPage")),
        ErrorBoundary: RouteErrorBoundary,
      },
    ],
  },
]);
