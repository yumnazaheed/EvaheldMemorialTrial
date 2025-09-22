import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider, Navigate } from "react-router";
import { loadMemorial } from "./lib/loader.ts";
import ErrorBoundary from "./components/shared/ErrorBoundary.tsx";
import MemorialPublishedPage from "./pages/public-memorial/MemorialPublishedPage.tsx";
import TributesPublishedPage from "./pages/public-memorial/TributesPublishedPage.tsx";
import ThemeDemoPage from "./pages/public-memorial/theme-demo.tsx";

const router = createBrowserRouter([
  // Public marketing pages
  {
    path: "/",
    // element: <PublicLayout />,
    children: [
      {
        index: true,
        element: (
          <div className="p-8">
            <h1 className="text-2xl font-bold">Home Page</h1>
            <p>Coming soon...</p>
          </div>
        ),
      },
      {
        path: "about",
        element: (
          <div className="p-8">
            <h1 className="text-2xl font-bold">About Page</h1>
            <p>Coming soon...</p>
          </div>
        ),
      },
      {
        path: "pricing",
        element: (
          <div className="p-8">
            <h1 className="text-2xl font-bold">Pricing Page</h1>
            <p>Coming soon...</p>
          </div>
        ),
      },
      {
        path: "contact",
        element: (
          <div className="p-8">
            <h1 className="text-2xl font-bold">Contact Page</h1>
            <p>Coming soon...</p>
          </div>
        ),
      },
      {
        path: "features",
        element: (
          <div className="p-8">
            <h1 className="text-2xl font-bold">Features Page</h1>
            <p>Coming soon...</p>
          </div>
        ),
      },
    ],
  },

  {
    path: "/memorial/:slug",
    loader: loadMemorial,
    errorElement: <ErrorBoundary />,
    hydrateFallbackElement: <div>Loading...</div>,
    element: <MemorialPublishedPage />,
  },
  {
    path: "/memorial/:slug/tributes",
    element: <TributesPublishedPage />,
    errorElement: <ErrorBoundary />,
  },

  // Theme demo (existing)
  {
    path: "/theme-demo",
    element: <ThemeDemoPage />,
  },

  // Protected dashboard routes
  {
    path: "/dashboard",
    // element: (
    //   <ProtectedRoute>
    //     <DashboardLayout />
    //   </ProtectedRoute>
    // ),
    children: [
      {
        index: true,
        element: (
          <div className="p-8">
            <h1 className="text-2xl font-bold">Dashboard Page</h1>
            <p>Coming soon...</p>
          </div>
        ),
      },
      {
        path: "create",
        element: (
          <div className="p-8">
            <h1 className="text-2xl font-bold">Create Memorial</h1>
            <p>Memorial creation form coming soon...</p>
          </div>
        ),
      },
    ],
  },

  // Individual memorial management
  {
    path: "/manage/:memorialId",
    // element: (
    //   <ProtectedRoute>
    //     <MemorialLayout />
    //   </ProtectedRoute>
    // ),
    children: [
      { index: true, element: <Navigate to="overview" replace /> },
      {
        path: "overview",
        element: (
          <div className="p-8">
            <h1 className="text-2xl font-bold">Overview</h1>
            <p>Overview coming soon...</p>
          </div>
        ),
      },
      {
        path: "memorial-page",
        element: (
          <div className="p-8">
            <h1 className="text-2xl font-bold">Memorial Page</h1>
            <p>Memorial page coming soon...</p>
          </div>
        ),
      },
      {
        path: "memorial-video",
        element: (
          <div className="p-8">
            <h1 className="text-2xl font-bold">Memorial Video</h1>
            <p>Memorial video coming soon...</p>
          </div>
        ),
      },
      {
        path: "memorial-booklet",
        element: (
          <div className="p-8">
            <h1 className="text-2xl font-bold">Memorial Booklet</h1>
            <p>Booklet creation coming soon...</p>
          </div>
        ),
      },
      {
        path: "qr-code",
        element: (
          <div className="p-8">
            <h1 className="text-2xl font-bold">QR Code</h1>
            <p>QR code coming soon...</p>
          </div>
        ),
      },
      {
        path: "tributes",
        element: (
          <div className="p-8">
            <h1 className="text-2xl font-bold">Tributes Management</h1>
            <p>Tributes management coming soon...</p>
          </div>
        ),
      },
      {
        path: "condolences",
        element: (
          <div className="p-8">
            <h1 className="text-2xl font-bold">Condolences</h1>
            <p>Condolences management coming soon...</p>
          </div>
        ),
      },
      {
        path: "settings",
        element: (
          <div className="p-8">
            <h1 className="text-2xl font-bold">Settings</h1>
            <p>Memorial settings coming soon...</p>
          </div>
        ),
      },
    ],
  },

  // System routes
  { path: "*", element: <ErrorBoundary /> },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
