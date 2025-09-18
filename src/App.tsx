import { RouterProvider, createBrowserRouter } from "react-router";
import { loadMemorial } from "./lib/loader";
import MemorialPage from "./pages/memorial";

const router = createBrowserRouter([
  {
    path: "/",
    element: <div>Home</div>,
  },
  {
    path: "/memorial/:slug",
    loader: loadMemorial,
    hydrateFallbackElement: <div>Loading...</div>,
    element: <MemorialPage />,
  },
  {
    path: "*",
    element: <div>Not Found</div>,
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
