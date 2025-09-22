import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import MemorialPage from "./pages/memorial.tsx";
import TributesPage from "./pages/tributes.tsx";
import ErrorBoundary from "./components/ErrorBoundary.tsx";
import { createBrowserRouter, RouterProvider } from "react-router";
import { loadMemorial } from "./lib/loader.ts";
import ThemeDemoPage from "./pages/theme-demo.tsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <div>Home</div>,
  },
  {
    path: "/memorial/:slug",
    loader: loadMemorial,
    errorElement: <ErrorBoundary />,
    hydrateFallbackElement: <div>Loading...</div>,
    element: <MemorialPage />,
  },
  {
    path: "/memorial/:slug/tributes",
    element: <TributesPage />,
    errorElement: <ErrorBoundary />,
  },
  {
    path: "/theme-demo",
    element: <ThemeDemoPage />,
  },
  {
    path: "*",
    element: <ErrorBoundary />,
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
