import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import MemorialPage from "./pages/memorial.tsx";
import ErrorBoundary from "./components/ErrorBoundary.tsx";
import { createBrowserRouter, RouterProvider } from "react-router";
import { loadMemorial } from "./lib/loader.ts";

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
    path: "*",
    element: <ErrorBoundary />,
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
